---
title: "Installation"
description: "Add html-star to your project in seconds"
section: "Getting Started"
order: 2
---

Add html★ to your project in seconds. No build step required.

## CDN (Recommended)

The fastest way to get started is via CDN. Just add this script tag:

```html
<script src="https://unpkg.com/html-star"></script>
```

Or use jsDelivr:

```html
<script src="https://cdn.jsdelivr.net/npm/html-star"></script>
```

## npm

If you prefer npm:

```bash
npm install html-star
```

Then import it in your JavaScript:

```javascript
// ES Modules
import htmlstar from 'html-star';

// Or CommonJS
const htmlstar = require('html-star');
```

## Download

You can also download the files directly:

- [html-star.min.js](/dist/html-star.min.js) — Minified production build (~3.5KB gzipped)
- [html-star.js](/dist/html-star.js) — Development build with source maps
- [html-star.esm.js](/dist/html-star.esm.js) — ES Module build

## Verification

To verify html★ is loaded correctly, open your browser console and type:

```javascript
console.log(htmlstar.version); // Should print "0.2.0"
```

## Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|:---|:---|:---|:---|:---|
| Core (fetch, data-*) | ✓ | ✓ | ✓ | ✓ |
| View Transitions | 111+ | ✗* | 18+ | 111+ |
| dialog.showModal() | ✓ | ✓ | 15.4+ | ✓ |

*\* Firefox View Transitions behind flag, expected 2025.*

> **Graceful Degradation:** Core functionality works in all modern browsers. View Transitions are automatically skipped in unsupported browsers.

## Next Steps

Now that html★ is installed, head to the [Quick Start guide](/docs/quick-start/) to build your first enhanced page.
