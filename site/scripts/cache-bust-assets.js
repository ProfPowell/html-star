#!/usr/bin/env node
/**
 * Append ?v=<build-id> to every /assets/css/, /assets/js/, /assets/vendor/,
 * /favicon, and /pagefind URL referenced in dist/**.html. CF Pages keys its
 * edge cache on full URL, so a new build-id forces a fresh fetch on every
 * deploy without depending on Cache-Control.
 *
 * The build-id is derived from the current git HEAD (short sha), or a
 * timestamp if we're not inside a git working tree (CF clones do have git).
 *
 * Idempotent within a single build: existing ?v=... markers are stripped
 * before re-applying so re-running this script does not pile up tokens.
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(SITE_DIR, 'dist');

let buildId;
try {
  buildId = execSync('git rev-parse --short=8 HEAD', { cwd: SITE_DIR }).toString().trim();
} catch {
  buildId = Date.now().toString(36);
}

// Match attribute values that point at any of our cache-busted asset paths.
// Only target paths that end in a known file extension so directory-style
// values (e.g. data-icon-path="/assets/vendor/vanilla-breeze/icons") aren't
// rewritten and broken.
const ASSET_PATTERN = /(?<=["'(])(\/(?:assets\/(?:css|js|vendor)|pagefind|favicon)[^"'?\s)]*\.(?:css|js|svg|json|woff2?|map))(\?[^"'\s)]*)?/g;

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(full));
    else if (entry.isFile() && full.endsWith('.html')) out.push(full);
  }
  return out;
}

const files = await walk(DIST);
let touched = 0;
for (const file of files) {
  const src = await fs.readFile(file, 'utf8');
  const next = src.replace(ASSET_PATTERN, (_, url) => `${url}?v=${buildId}`);
  if (next !== src) {
    await fs.writeFile(file, next, 'utf8');
    touched++;
  }
}

console.log(`[cache-bust] tagged assets in ${touched}/${files.length} HTML files with v=${buildId}`);
