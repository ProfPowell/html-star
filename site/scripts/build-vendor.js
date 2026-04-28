#!/usr/bin/env node
/**
 * Copies vendor assets from node_modules into cook-src/assets/vendor/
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
const vendorRoot = resolve(siteRoot, 'cook-src/assets/vendor');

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

console.log('[build-vendor] done');
