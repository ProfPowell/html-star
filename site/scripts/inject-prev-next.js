#!/usr/bin/env node
/**
 * Inject prevNextHtml frontmatter into each src/docs/*.md based on the
 * sequential order defined in navigation.json. The docs layout renders
 * ${prevNextHtml} verbatim; flat string fields are required because cook's
 * per-page template-string replacement does not support nested lookups.
 *
 * Idempotent: running with unchanged navigation produces unchanged files.
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { fileURLToPath } from 'node:url';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NAV_PATH = path.join(SITE_DIR, 'src/data/navigation.json');
const DOCS_DIR = path.join(SITE_DIR, 'src/docs');

const SEQUENTIAL_SECTIONS = [
  'Getting Started',
  'Core Concepts',
  'Features',
  'Reference',
  'Server Patterns',
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPrevNext(prev, next) {
  if (!prev && !next) return '';

  const prevHtml = prev
    ? `<a href="${prev.href}" class="nav-link nav-link-prev">
      <layout-stack data-layout-gap="2xs">
        <span class="nav-label">Previous</span>
        <span class="nav-title">${escapeHtml(prev.title)}</span>
      </layout-stack>
    </a>`
    : '<span></span>';

  const nextHtml = next
    ? `<a href="${next.href}" class="nav-link nav-link-next">
      <layout-stack data-layout-gap="2xs">
        <span class="nav-label">Next</span>
        <span class="nav-title">${escapeHtml(next.title)}</span>
      </layout-stack>
    </a>`
    : '<span></span>';

  return `<nav class="prev-next-nav" aria-label="Page navigation" data-select="#content">
  <layout-grid data-layout-columns="2" data-layout-gap="m">
    ${prevHtml}
    ${nextHtml}
  </layout-grid>
</nav>`;
}

async function main() {
  const nav = JSON.parse(await fs.readFile(NAV_PATH, 'utf8'));

  const ordered = [];
  for (const sectionTitle of SEQUENTIAL_SECTIONS) {
    const section = nav.sections.find((s) => s.title === sectionTitle);
    if (section) ordered.push(...section.links);
  }

  const byHref = new Map(ordered.map((link, i) => [link.href, i]));

  const files = (await fs.readdir(DOCS_DIR)).filter((f) => f.endsWith('.md'));
  let updated = 0;

  for (const file of files) {
    const filePath = path.join(DOCS_DIR, file);
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = matter(raw);

    const slug = file.replace(/\.md$/, '');
    const href = `/docs/${slug}/`;
    const idx = byHref.get(href);

    let prev = null;
    let next = null;
    if (idx !== undefined) {
      if (idx > 0) prev = ordered[idx - 1];
      if (idx < ordered.length - 1) next = ordered[idx + 1];
    }

    const prevNextHtml = renderPrevNext(prev, next);

    if (parsed.data.prevNextHtml === prevNextHtml) continue;

    parsed.data.prevNextHtml = prevNextHtml;
    const out = matter.stringify(parsed.content, parsed.data);
    await fs.writeFile(filePath, out, 'utf8');
    updated++;
  }

  console.log(`[inject-prev-next] updated ${updated}/${files.length} files`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
