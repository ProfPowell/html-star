---
title: Installation
description: Add html-star to your project in seconds
section: Getting Started
order: 2
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/introduction/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">Introduction</span>
        </layout-stack>
      </a>
      <a href="/docs/quick-start/" class="nav-link nav-link-next">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Next</span>
          <span class="nav-title">Quick Start</span>
        </layout-stack>
      </a>
    </layout-grid>
  </nav>
---

Add html★ to your project in seconds. No build step required.

## CDN (Recommended)

The fastest way to get started is via CDN. Add a script tag before `</body>`:

```html
<script defer src="https://unpkg.com/html-star@0.5"></script>
```

Or use jsDelivr:

```html
<script defer src="https://cdn.jsdelivr.net/npm/html-star@0.5"></script>
```

> **Tip:** Pin to a major.minor version (e.g. `@0.5`) to avoid unexpected breaking changes while still receiving patch updates.

## npm

If you prefer npm:

```bash
npm install html-star
```

Then import it in your JavaScript:

```javascript
import htmlstar from 'html-star';
```

html★ auto-initializes on import — no setup code needed.

## Download

You can also download the files directly:

- [html-star.js](/dist/html-star.js) — ES Module build (~8.7KB gzipped). Use with `<script type="module">`.
- [html-star.umd.cjs](/dist/html-star.umd.cjs) — UMD build (~7.7KB gzipped). Use with a regular `<script>` tag.

## Verification

To verify html★ is loaded correctly, open your browser console and type:

```javascript
console.log(htmlstar.version); // Should print "0.5.0"
```

## Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|:---|:---|:---|:---|:---|
| Core (fetch, data-*) | ✓ | ✓ | ✓ | ✓ |
| View Transitions | 111+ | 133+ | 18+ | 111+ |
| CSS Fallback | ✓ | ✓ | ✓ | ✓ |
| dialog.showModal() | ✓ | ✓ | 15.4+ | ✓ |

> **Graceful Degradation:** All modern browsers support the native View Transitions API. In older browsers, html★ automatically falls back to CSS-based crossfade animations — no errors, no broken layouts, just smooth transitions everywhere.

## Next Steps

Now that html★ is installed, head to the [Quick Start guide](/docs/quick-start/) to build your first enhanced page.
