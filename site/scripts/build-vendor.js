#!/usr/bin/env node
/**
 * Copies vendor assets from node_modules into src/assets/vendor/
 * so Cook can ship them as static assets alongside the site build.
 *
 * Sources:
 *   vanilla-breeze/dist/cdn/        → assets/vendor/vanilla-breeze/
 *   @profpowell/code-block/dist/    → assets/vendor/code-block/
 *   @profpowell/browser-window/dist/→ assets/vendor/browser-window/
 *   ../dist/                        → assets/vendor/html-star/   (the local lib build)
 */

import { rm, mkdir, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const siteRoot = resolve(__dirname, '..');
const repoRoot = resolve(siteRoot, '..');
const vendorRoot = resolve(siteRoot, 'src/assets/vendor');

const targets = [
  {
    name: 'vanilla-breeze',
    src: resolve(siteRoot, 'node_modules/vanilla-breeze/dist/cdn'),
    dest: resolve(vendorRoot, 'vanilla-breeze'),
  },
  {
    name: 'code-block',
    src: resolve(siteRoot, 'node_modules/@profpowell/code-block/dist'),
    dest: resolve(vendorRoot, 'code-block'),
  },
  {
    name: 'browser-window',
    src: resolve(siteRoot, 'node_modules/@profpowell/browser-window/dist'),
    dest: resolve(vendorRoot, 'browser-window'),
  },
  {
    name: 'html-star',
    src: resolve(repoRoot, 'dist'),
    dest: resolve(vendorRoot, 'html-star'),
  },
];

await rm(vendorRoot, { recursive: true, force: true });
await mkdir(vendorRoot, { recursive: true });

for (const { name, src, dest } of targets) {
  if (!existsSync(src)) {
    console.warn(`[build-vendor] skip ${name}: source missing (${src})`);
    continue;
  }
  await cp(src, dest, { recursive: true });
  console.log(`[build-vendor] ${name} → ${dest.replace(siteRoot + '/', '')}`);
}

// Copy example apps into src/examples/<slug>/ so they ship alongside
// the wrapper pages. Cook converts crm.html → crm/index.html, leaving the
// app's own files (app.html, api/, etc.) untouched in the same directory.
const exampleSlugs = [
  'crm', 'shop', 'project-board', 'dashboard',
  'spa-nav', 'forms', 'live-search', 'infinite-scroll',
];
const examplesSrcRoot = resolve(repoRoot, 'examples');
const examplesDest = resolve(siteRoot, 'src/examples');
for (const slug of exampleSlugs) {
  const src = resolve(examplesSrcRoot, slug);
  if (!existsSync(src)) {
    console.warn(`[build-vendor] skip examples/${slug}: source missing (${src})`);
    continue;
  }
  const dest = resolve(examplesDest, slug);
  await rm(dest, { recursive: true, force: true });
  await cp(src, dest, { recursive: true, dereference: true });
  console.log(`[build-vendor] examples/${slug} → ${dest.replace(siteRoot + '/', '')}`);

  // The example apps live both at the repo root (where the e2e suite
  // runs them via Vite, which proxies /node_modules/* and /dist/*) and
  // copied here for the production docs site. Rewrite asset URLs in the
  // copy so they resolve against the in-tree vendor bundles in
  // /assets/vendor/. Source files stay untouched.
  await rewriteAssetPaths(dest);
}

async function rewriteAssetPaths(dir) {
  const { readdir, readFile, writeFile } = await import('node:fs/promises');
  const replacements = [
    [/\/node_modules\/vanilla-breeze\/dist\/cdn\//g, '/assets/vendor/vanilla-breeze/'],
    [/\/node_modules\/@profpowell\/code-block\/dist\//g, '/assets/vendor/code-block/'],
    [/\/node_modules\/@profpowell\/browser-window\/dist\//g, '/assets/vendor/browser-window/'],
    [/\/dist\/html-star\.js/g, '/assets/vendor/html-star/html-star.js'],
    [/\/dist\/html-star\.umd\.cjs/g, '/assets/vendor/html-star/html-star.umd.cjs'],
  ];
  let touched = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      touched += await rewriteAssetPaths(full);
      continue;
    }
    if (!entry.isFile() || !/\.(html|js|css)$/.test(entry.name)) continue;
    const original = await readFile(full, 'utf8');
    let next = original;
    for (const [pat, sub] of replacements) next = next.replace(pat, sub);
    if (next !== original) {
      await writeFile(full, next, 'utf8');
      touched++;
    }
  }
  return touched;
}

console.log('[build-vendor] done');
