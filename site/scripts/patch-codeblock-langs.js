#!/usr/bin/env node
/**
 * Patch @profpowell/code-block/ssr to register ruby and go highlight.js
 * languages. Cook's bundled SSR module only registers a fixed subset of
 * languages; our docs include ruby/go fences for server-side examples,
 * so without this patch every build emits "language not found" warnings
 * and ruby/go code renders without syntax highlighting.
 *
 * Idempotent: running on an already-patched file is a no-op.
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SSR_FILE = path.join(SITE_DIR, 'node_modules/cook-ssg/node_modules/@profpowell/code-block/ssr/index.js');

const PATCH_MARKER = '// extra-langs: ruby, go';
const IMPORTS = `import ruby from 'highlight.js/lib/languages/ruby'
import go from 'highlight.js/lib/languages/go'
${PATCH_MARKER}`;
const REGISTRATIONS = `hljs.registerLanguage('ruby', ruby)
hljs.registerLanguage('rb', ruby)
hljs.registerLanguage('go', go)
hljs.registerLanguage('golang', go)`;

const src = await fs.readFile(SSR_FILE, 'utf8');
if (src.includes(PATCH_MARKER)) {
  console.log('[patch-codeblock-langs] already patched');
  process.exit(0);
}

// Insert imports after the last `import` line in the language imports block,
// and registrations after the last hljs.registerLanguage call.
const patched = src
  .replace(
    /(import bash from 'highlight\.js\/lib\/languages\/bash'\n)/,
    `$1${IMPORTS}\n`,
  )
  .replace(
    /(hljs\.registerLanguage\('bash', bash\)\n)/,
    `$1${REGISTRATIONS}\n`,
  );

if (patched === src) {
  console.error('[patch-codeblock-langs] failed: anchor lines not found in SSR file');
  process.exit(1);
}

await fs.writeFile(SSR_FILE, patched, 'utf8');
console.log('[patch-codeblock-langs] registered ruby and go for SSR highlighting');
