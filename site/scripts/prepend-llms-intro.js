#!/usr/bin/env node
/**
 * Prepend a curated intro to Cook's auto-generated dist/llms.txt and
 * dist/llms-full.txt. Cook lists pages by section but lacks a project
 * blurb that LLMs benefit from for context.
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(SITE_DIR, 'dist');

const INTRO = `# html★

> html★ is a platform-native hypermedia framework that enhances HTML with declarative AJAX capabilities via data-* attributes. It rewards semantic markup by inferring behavior from standard attributes, cascading configuration down the DOM like CSS, and leveraging modern platform APIs like View Transitions.

html★ sends \`X-Requested-With: htmlstar\` on requests and swaps HTML fragments into the page. It follows five core principles: inference over annotation, cascade over repetition, platform over abstraction, valid HTML only, and progressive enhancement.

`;

async function prepend(file) {
  const filePath = path.join(DIST, file);
  const existing = await fs.readFile(filePath, 'utf8');
  // Strip Cook's default `# Site` heading; our intro replaces it.
  const stripped = existing.replace(/^# Site[^\n]*\n+/, '');
  await fs.writeFile(filePath, INTRO + stripped, 'utf8');
}

await prepend('llms.txt');
await prepend('llms-full.txt');
console.log('[prepend-llms-intro] updated llms.txt and llms-full.txt');
