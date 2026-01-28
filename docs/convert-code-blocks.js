#!/usr/bin/env node
/**
 * Script to convert <pre><code> blocks to <code-block> web components
 *
 * Transformations:
 * 1. Convert <pre><code>...</code></pre> to <code-block language="...">...</code-block>
 * 2. Decode HTML entities (&lt; -> <, &gt; -> >, &amp; -> &, etc.)
 * 3. Remove leading whitespace added for alignment
 * 4. Add script import for code-block component
 */

const fs = require('fs');
const path = require('path');

// Decode HTML entities
function decodeEntities(str) {
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

// Detect language from code content
function detectLanguage(code) {
  const trimmed = code.trim();

  // HTML detection
  if (trimmed.startsWith('<') && (
    trimmed.includes('</') ||
    trimmed.includes('/>') ||
    trimmed.match(/^<[a-z!]/i)
  )) {
    return 'html';
  }

  // CSS detection
  if (trimmed.match(/^[.#@a-z\[\*:]/i) && trimmed.includes('{') && trimmed.includes('}')) {
    return 'css';
  }
  if (trimmed.match(/::view-transition|@keyframes|@media/)) {
    return 'css';
  }

  // Bash/Shell detection
  if (trimmed.startsWith('npm ') ||
      trimmed.startsWith('npx ') ||
      trimmed.match(/^(const|npm|npx|cd|mkdir|ls|git|curl|echo)\s/) ||
      trimmed.includes('npm install')) {
    // Check if it's actually JavaScript
    if (trimmed.includes('const ') || trimmed.includes('import ') || trimmed.includes('function ')) {
      return 'javascript';
    }
    return 'bash';
  }

  // JavaScript detection
  if (trimmed.match(/^(const|let|var|function|import|export|\/\/|async|await|console|htmlstar|document|window)/)) {
    return 'javascript';
  }
  if (trimmed.includes('htmlstar.') || trimmed.includes('document.') || trimmed.includes('console.')) {
    return 'javascript';
  }

  // Server-side code detection (Node.js)
  if (trimmed.includes('app.get(') || trimmed.includes('res.write(') || trimmed.includes('req.')) {
    return 'javascript';
  }

  // SSE event format
  if (trimmed.match(/^(event:|data:)/)) {
    return 'text';
  }

  // ASCII art / diagrams
  if (trimmed.includes('─') || trimmed.includes('│') || trimmed.includes('▼')) {
    return 'text';
  }

  // Default to HTML for doc examples
  return 'html';
}

// Remove common leading whitespace
function dedent(code) {
  const lines = code.split('\n');

  // Find minimum indentation (ignoring empty lines)
  let minIndent = Infinity;
  for (const line of lines) {
    if (line.trim() === '') continue;
    const match = line.match(/^(\s*)/);
    if (match) {
      minIndent = Math.min(minIndent, match[1].length);
    }
  }

  if (minIndent === Infinity || minIndent === 0) {
    return code;
  }

  // Remove that amount of leading whitespace from each line
  return lines.map(line => {
    if (line.trim() === '') return '';
    return line.slice(minIndent);
  }).join('\n');
}

// Process a single file
function processFile(filePath) {
  console.log(`Processing: ${filePath}`);
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Convert all <pre><code>...</code></pre> blocks
  const preCodeRegex = /<pre><code>([\s\S]*?)<\/code><\/pre>/g;

  content = content.replace(preCodeRegex, (match, codeContent) => {
    modified = true;

    // Decode HTML entities
    let decoded = decodeEntities(codeContent);

    // Dedent the code
    decoded = dedent(decoded);

    // Trim leading/trailing whitespace
    decoded = decoded.trim();

    // Detect language
    const language = detectLanguage(decoded);

    return `<code-block language="${language}">\n${decoded}\n</code-block>`;
  });

  // Add the code-block script import if not already present and if we made changes
  if (modified && !content.includes('/packages/code-block/dist/code-block.js')) {
    // Add after the html-star script
    content = content.replace(
      /<script type="module" src="\/dist\/html-star\.js"><\/script>/,
      '<script type="module" src="/dist/html-star.js"></script>\n  <script type="module" src="/packages/code-block/dist/code-block.js"></script>'
    );
  }

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`  Updated: ${filePath}`);
  } else {
    console.log(`  No changes: ${filePath}`);
  }

  return modified;
}

// Main
const docsDir = path.join(__dirname);
const pagesDir = path.join(docsDir, 'pages');

// Process index.html
const indexPath = path.join(docsDir, 'index.html');
if (fs.existsSync(indexPath)) {
  processFile(indexPath);
}

// Process all pages
if (fs.existsSync(pagesDir)) {
  const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.html'));
  for (const file of files) {
    processFile(path.join(pagesDir, file));
  }
}

console.log('\nDone!');
