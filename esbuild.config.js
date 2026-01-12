const esbuild = require('esbuild');
const fs = require('fs');
const zlib = require('zlib');

const isWatch = process.argv.includes('--watch');

// Common options
const common = {
  entryPoints: ['src/index.js'],
  bundle: true,
  target: ['es2020'],
  platform: 'browser',
};

// Build configurations
const builds = [
  // IIFE build (for <script> tags)
  {
    ...common,
    outfile: 'dist/html++.js',
    format: 'iife',
    globalName: 'HPP',
    minify: false,
    sourcemap: true,
  },
  // Minified IIFE build
  {
    ...common,
    outfile: 'dist/html++.min.js',
    format: 'iife',
    globalName: 'HPP',
    minify: true,
    sourcemap: true,
  },
  // ESM build
  {
    ...common,
    outfile: 'dist/html++.esm.js',
    format: 'esm',
    minify: false,
    sourcemap: true,
  },
  // Minified ESM build
  {
    ...common,
    outfile: 'dist/html++.esm.min.js',
    format: 'esm',
    minify: true,
    sourcemap: true,
  },
];

async function build() {
  console.log('Building html++...\n');

  for (const config of builds) {
    await esbuild.build(config);

    // Report file size
    const stats = fs.statSync(config.outfile);
    const gzipped = zlib.gzipSync(fs.readFileSync(config.outfile));

    console.log(`  ${config.outfile}`);
    console.log(`    Size: ${(stats.size / 1024).toFixed(2)} KB`);
    console.log(`    Gzip: ${(gzipped.length / 1024).toFixed(2)} KB\n`);
  }

  console.log('Build complete!');
}

async function watch() {
  console.log('Watching for changes...\n');

  const ctx = await esbuild.context({
    ...common,
    outfile: 'dist/html++.js',
    format: 'iife',
    globalName: 'HPP',
    minify: false,
    sourcemap: true,
  });

  await ctx.watch();
  console.log('Watching src/ for changes...');
}

if (isWatch) {
  watch();
} else {
  build();
}
