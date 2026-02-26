# html★ (html-star)

**A platform-native hypermedia framework for modern browsers**

Version: 0.3.0
Status: Active Development
Target Size: < 4KB gzipped

-----

## Philosophy

html-star enhances well-written HTML with declarative AJAX capabilities. It rewards semantic markup by inferring behavior from standard attributes, cascading configuration down the DOM like CSS, and leveraging modern platform APIs.

### Core Principles

1. **Inference over annotation** — URLs from `href`/`action`, methods from `method`/`formmethod`
1. **Cascade over repetition** — Parent attributes flow to children; override when needed
1. **Platform over abstraction** — View Transitions, Navigation API, Dialog, Popover
1. **Valid HTML only** — All configuration via `data-*` attributes or `<meta>` tags
1. **Progressive enhancement** — Links work without JS; JS makes them better

### The Key Insight

This nav requires **one attribute** to AJAX-enable five links:

```html
<nav data-target="#main" data-push>
  <a href="/">Home</a>
  <a href="/users">Users</a>
  <a href="/settings">Settings</a>
  <a href="/about">About</a>
  <a href="/help">Help</a>
</nav>

<main id="main"><!-- Content loads here --></main>
```

Without JS, they're normal links. With JS, they become SPA navigation.

-----

## How It Works

```
┌─────────────────────────────────────────────────────────────────────┐
│                           REQUEST FLOW                               │
└─────────────────────────────────────────────────────────────────────┘

  User clicks: <a href="/users">

         │
         ▼
  ┌─────────────────────────────────────────┐
  │ 1. ACTIVATION CHECK                     │
  │    - Has data-target (self or ancestor)?│
  │    - Not skipped? (external, anchor,    │
  │      download, data-target="")          │
  └─────────────────────────────────────────┘
         │ Yes
         ▼
  ┌─────────────────────────────────────────┐
  │ 2. RESOLVE ATTRIBUTES (cascade)         │
  │    - Walk up DOM for data-target        │
  │    - Walk up DOM for data-swap          │
  │    - Walk up DOM for data-push          │
  │    - Infer URL from href/action         │
  │    - Infer method from method attr      │
  └─────────────────────────────────────────┘
         │
         ▼
  ┌─────────────────────────────────────────┐
  │ 3. REQUEST                              │
  │    - Set [data-loading] on element      │
  │    - fetch(url, { method, headers })    │
  │    - Include form data if POST          │
  └─────────────────────────────────────────┘
         │
         ▼
  ┌─────────────────────────────────────────┐
  │ 4. SWAP (with View Transitions)         │
  │    - Set [data-swapping] on target      │
  │    - document.startViewTransition()     │
  │    - swap(target, html, strategy)       │
  │    - Process OOB swaps                  │
  └─────────────────────────────────────────┘
         │
         ▼
  ┌─────────────────────────────────────────┐
  │ 5. POST-SWAP                            │
  │    - If data-push: history.pushState()  │
  │    - If target is <dialog>: showModal() │
  │    - Remove [data-loading/swapping]     │
  │    - Set [data-success] briefly         │
  │    - Re-initialize new elements         │
  └─────────────────────────────────────────┘
```

-----

## Configuration Layers

Configuration cascades from global to local, highest priority wins:

```
┌─────────────────────────────────────────────────────────────────────┐
│                    CONFIGURATION PRIORITY                            │
│                    (lowest → highest)                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  1. Built-in defaults                                               │
│     └── swap: "inner", transitions: true, debounce: 300ms           │
│                                                                      │
│  2. Meta tags + JSON config                                         │
│     └── Defaults + selector rules                                   │
│                                                                      │
│  3. <html>/<body>/ancestor data-* (nearest wins)                     │
│     └── Section/region configuration                                │
│                                                                      │
│  4. Element's own data-*                                            │
│     └── Highest specificity, always wins                            │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Meta Tags

```html
<head>
  <meta name="htmlstar:target" content="#main">
  <meta name="htmlstar:swap" content="inner">
  <meta name="htmlstar:transitions" content="true">
</head>
```

### JSON Configuration Block

```html
<script type="htmlstar/config">
{
  "defaults": {
    "target": "#main",
    "swap": "inner"
  },
  "selectors": {
    "nav a": { "push": true },
    "aside a": { "target": "#sidebar" },
    ".danger-zone *": { "confirm": "Are you sure?" }
  }
}
</script>
```

Selector rules apply to matching elements, but `data-*` attributes still override them.
Attribute keys can be written in either kebab-case (`persist-scope`) or camelCase (`persistScope`).

### HTML/Body Attributes

```html
<html lang="en" data-transitions data-swap="inner">
<body data-target="#app">
```

-----

## Attribute Inheritance

Attributes cascade down the DOM tree. Children inherit from ancestors; explicit attributes override.

```
┌─────────────────────────────────────────────────────────────────────┐
│                    INHERITANCE EXAMPLE                               │
└─────────────────────────────────────────────────────────────────────┘

    <html>
       │
       ├── data-swap="inner"              (global default)
       │
       └── <body>
              │
              ├── data-target="#main"     (all descendants target #main)
              │
              ├── <nav data-push>
              │      │
              │      ├── <a href="/">Home</a>     → #main, pushes
              │      ├── <a href="/users">        → #main, pushes
              │      └── <a href="/login"         → #modal (override)
              │            data-target="#modal">
              │
              └── <aside data-target="#sidebar">
                     │
                     └── <a href="/help">          → #sidebar
```

### Inheritable Attributes

|Attribute            |Inherits|Rationale                            |
|---------------------|--------|-------------------------------------|
|`data-target`        |✅     |Container defines where children load|
|`data-swap`          |✅     |Consistent swap strategy for section |
|`data-select`        |✅     |Region-level fragment selection      |
|`data-push`          |✅     |Navigation sections push history     |
|`data-replace`       |✅     |Section-wide history replacement     |
|`data-confirm`       |✅     |Dangerous zones require confirmation |
|`data-transitions`   |✅     |Enable/disable view transitions      |
|`data-prefetch`      |✅     |Enable prefetch for a region         |
|`data-cache`         |✅     |Cache policy per region              |
|`data-send-headers`  |✅     |Send target/select headers in region |
|`data-instant`       |✅     |Instant mode for a region            |
|`data-trigger`       |❌     |Element-specific                     |
|`data-persist`       |❌     |Must be explicit                     |
|`data-persist-scope` |❌     |Must be explicit                     |
|`data-headers`       |❌     |Request-specific                     |
|`data-include`       |❌     |Request-specific                     |

### Opting Out

Empty string breaks inheritance:

```html
<nav data-target="#main" data-push>
  <a href="/dashboard">Dashboard</a>
  <a href="/logout" data-target="">Logout</a>  <!-- Full page nav -->
</nav>
```

-----

## Inference Rules

htmlstar infers from standard HTML attributes:

|Element           |URL Source  |Method Source     |
|------------------|------------|------------------|
|`<a>`             |`href`      |GET (implicit)    |
|`<form>`          |`action`    |`method` attribute|
|`<button>` in form|`formaction`|`formmethod`      |
|Other             |`data-href` |`data-method`     |

### Activation

An element is "activated" when:

1. It has `data-target` (directly or inherited)
1. It has a resolvable URL (`href`, `action`, `formaction`, or `data-href`)

### Skip Rules

htmlstar skips elements automatically:

|Condition           |Example                   |Reason            |
|--------------------|--------------------------|------------------|
|External URL        |`href="https://other.com"`|Different origin  |
|Anchor link         |`href="#section"`         |In-page navigation|
|Download            |`<a download>`            |File download     |
|Target              |`target="_blank"`         |Opens new window  |
|Explicit opt-out    |`data-target=""`          |Developer disabled|
|Non-GET without form/include|DELETE without form or include|Safety|

-----

## Attributes Reference

### Request Attributes

|Attribute     |Values                       |Description                         |
|--------------|-----------------------------|------------------------------------|
|`data-href`   |URL                          |Explicit URL (overrides href/action)|
|`data-method` |get, post, put, patch, delete|HTTP method                         |
|`data-headers`|JSON                         |Additional headers                  |
|`data-include`|selector, `self`             |Include inputs from selector        |
|`data-send-headers`|(boolean)                 |Send target/select headers to server|

### Response Attributes

|Attribute    |Values                                                    |Description                   |
|-------------|----------------------------------------------------------|------------------------------|
|`data-target`|CSS selector, `self`                                      |Where to swap content         |
|`data-swap`  |inner, outer, prepend, append, before, after, delete, none, morph*|Swap strategy           |
|`data-select`|CSS selector                                              |Extract fragment from response|
|`data-oob`   |true                                                      |Process out-of-band swaps     |

*`morph` requires a morphing strategy (e.g., global `Idiomorph`) or a registered custom strategy.

### Request Headers

- `X-Requested-With: htmlstar` is always sent.
- `X-HTMLStar-Target` is sent when `data-send-headers` is enabled.
- `X-HTMLStar-Select` is sent when `data-send-headers` is enabled and `data-select` resolves.

### Response Headers

|Header                |Description                               |
|----------------------|------------------------------------------|
|`X-HTMLStar-Redirect` |Client-side redirect to URL               |
|`X-HTMLStar-Refresh`  |Reload page when `true` or empty          |
|`X-HTMLStar-Retarget` |Override target selector for this response|

### Request Lifecycle Events

htmlstar dispatches bubbling events on the triggering element:

|Event|When it fires|
|-----|-------------|
|`htmlstar:request-start`|Before a request is sent|
|`htmlstar:request-end`|After a successful swap|
|`htmlstar:request-error`|When a request fails (non-abort)|
|`htmlstar:request-abort`|When a request is aborted|

Event `detail` includes: `id`, `url`, `method`, `target`, `swap`, `select`, and `element`.

### Cancellation

If a new request targets the same element, the previous in-flight request is aborted to prevent race conditions.

### Custom Swap Strategies (Morph)

`data-swap="morph"` is supported if a morphing library is available globally (e.g., `window.Idiomorph`).
You can also register your own swap handler:

```js
htmlstar.registerSwapStrategy('morph', (target, html) => {
  // your morphing logic
});
```

### Behavior Attributes

|Attribute         |Values                                     |Description                   |
|------------------|-------------------------------------------|------------------------------|
|`data-trigger`    |click, submit, change, input, visible, load|Event trigger                 |
|`data-trigger` modifiers|debounce:ms, throttle:ms, delay:ms, once|Trigger modifiers|
|`data-push`       |(boolean)                                  |Update browser URL            |
|`data-replace`    |(boolean)                                  |Replace history entry         |
|`data-confirm`    |message                                    |Show confirmation dialog      |
|`data-disable`    |(boolean)                                  |Disable element during request|
|`data-transitions`|(boolean)                                  |Use View Transitions API      |
|`data-instant`    |(boolean)                                  |Start on mousedown (faster UX)|
|`data-prefetch`   |hover, hover:300, visible, eager, false     |Prefetch GET into cache       |
|`data-cache`      |true, false, 30s, 5m, 1h, 1d                |Cache GET responses (default 5m when true/empty)|

### State Attributes

|Attribute           |Values        |Description             |
|--------------------|--------------|------------------------|
|`data-persist`      |key           |Persist value to storage|
|`data-persist-scope`|local, session|Storage type            |

### Streaming Attributes

|Attribute  |Values  |Description                  |
|-----------|--------|-----------------------------|
|`data-sse` |URL     |Server-sent events source    |
|`data-sse-events`|event1,event2|Listen to named SSE events|
|`data-poll`|interval|Polling interval (e.g., "5s")|

-----

## State Attributes (Set by htmlstar)

CSS can target these:

|Attribute        |When Set              |
|-----------------|----------------------|
|`[data-loading]` |Request in progress   |
|`[data-swapping]`|Swap in progress      |
|`[data-success]` |Swap completed (brief)|
|`[data-error]`   |Request failed        |
|`[data-error-message]`|Request failed (message)|
|`[data-sse-connected]`|SSE connected      |
|`[data-sse-error]`|SSE error            |
|`[data-poll-error]`|Polling error       |

`aria-busy` is set on the target during requests. When `data-disable` is used, `aria-disabled` is set on the triggering element.

```css
[data-loading] { opacity: 0.5; pointer-events: none; }
[data-swapping] { view-transition-name: content; }
[data-error] { outline: 2px solid red; }
```

-----

## Examples

### SPA Navigation

```html
<body data-target="#main">
  <nav data-push>
    <a href="/">Home</a>
    <a href="/users">Users</a>
    <a href="/settings">Settings</a>
  </nav>
  <main id="main"></main>
</body>
```

### Form Submission

```html
<form action="/users" method="post" data-target="#result">
  <input name="email" type="email" required>
  <button>Subscribe</button>
</form>
<div id="result"></div>
```

### Live Search

```html
<input type="search"
       data-href="/search"
       data-target="#results"
       data-trigger="input"
       data-include="self"
       name="q">
<div id="results"></div>
```

### Infinite Scroll

```html
<ul id="items">
  <li>Item 1</li>
  <li>Item 2</li>
</ul>
<div data-href="/items?page=2"
     data-trigger="visible"
     data-target="#items"
     data-swap="beforeend"
     data-select="li">
  Loading more...
</div>
```

### Modal Dialog

```html
<a href="/user/edit" data-target="#modal">Edit Profile</a>

<dialog id="modal"><!-- Content loads here, auto-opens --></dialog>
```

### SSE Notifications

```html
<ul id="notifications" data-sse="/events" data-swap="prepend">
  <!-- New items appear at top -->
</ul>
```

### Persisted Form Draft

```html
<form action="/posts" method="post" data-persist-scope="draft">
  <input name="title" data-persist="title">
  <textarea name="body" data-persist="body"></textarea>
  <button>Publish</button>
</form>
```

-----

## CSS Integration

```css
/* Loading states */
[data-loading] {
  opacity: 0.6;
  pointer-events: none;
}

/* Use :has() for parent awareness */
nav:has([data-loading]) {
  cursor: wait;
}

/* View Transitions */
#main {
  view-transition-name: main;
}

::view-transition-old(main) {
  animation: fade-out 0.15s ease-out;
}

::view-transition-new(main) {
  animation: fade-in 0.15s ease-in;
}

/* Error styling */
[data-error]::after {
  content: attr(data-error-message);
  color: red;
}
```

-----

## Implementation

This is a simplified reference implementation for clarity. For full behavior, see `src/`.

```javascript
/**
 * htmlstar
 * ~150 lines core implementation
 */
const htmlstar = (() => {
  const DEFAULTS = { swap: 'inner', transitions: true, debounce: 300 };

  // Resolve attribute walking up DOM
  function resolve(el, attr) {
    let node = el;
    while (node && node !== document) {
      if (node.dataset[attr] !== undefined) return node.dataset[attr];
      node = node.parentElement;
    }
    // Check html element
    const html = document.documentElement;
    if (html.dataset[attr] !== undefined) return html.dataset[attr];
    // Check meta
    const meta = document.querySelector(`meta[name="htmlstar:${attr}"]`);
    if (meta) return meta.content;
    return DEFAULTS[attr] ?? null;
  }

  // Should we skip this element?
  function shouldSkip(el, url) {
    if (resolve(el, 'target') === '') return true;
    if (!url) return true;
    try {
      const u = new URL(url, location.href);
      if (u.origin !== location.origin) return true;
      if (u.hash && u.pathname === location.pathname) return true;
    } catch { return true; }
    if (el.hasAttribute('download')) return true;
    if (el.target === '_blank') return true;
    return false;
  }

  // Get URL from element
  function getURL(el) {
    return el.dataset.href || el.href || el.action || el.formAction || null;
  }

  // Get method
  function getMethod(el) {
    return (el.dataset.method || el.method || el.formMethod || 'GET').toUpperCase();
  }

  // Swap content
  function swap(target, html, strategy) {
    const doSwap = () => {
      switch (strategy) {
        case 'outer': target.outerHTML = html; break;
        case 'prepend': target.insertAdjacentHTML('afterbegin', html); break;
        case 'append': target.insertAdjacentHTML('beforeend', html); break;
        case 'before': target.insertAdjacentHTML('beforebegin', html); break;
        case 'after': target.insertAdjacentHTML('afterend', html); break;
        case 'delete': target.remove(); break;
        case 'none': break;
        default: target.innerHTML = html;
      }
    };

    if (resolve(target, 'transitions') !== 'false' && document.startViewTransition) {
      return document.startViewTransition(doSwap).finished;
    }
    doSwap();
    return Promise.resolve();
  }

  // Handle request
  async function handleRequest(el, e) {
    const url = getURL(el);
    if (shouldSkip(el, url)) return;

    e?.preventDefault();

    const targetSelector = resolve(el, 'target');
    const target = targetSelector === 'self' ? el : document.querySelector(targetSelector);
    if (!target) return console.warn(`htmlstar: target "${targetSelector}" not found`);

    const method = getMethod(el);
    const swapStrategy = resolve(el, 'swap') || 'inner';

    el.dataset.loading = '';

    try {
      const opts = { method, headers: { 'X-Requested-With': 'htmlstar' } };

      if (method !== 'GET' && el.closest('form')) {
        opts.body = new FormData(el.closest('form'));
      }

      const res = await fetch(url, opts);
      if (!res.ok) throw new Error(res.statusText);

      let html = await res.text();

      // Extract fragment if data-select
      const selectSelector = el.dataset.select;
      if (selectSelector) {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const fragment = doc.querySelector(selectSelector);
        html = fragment ? fragment.innerHTML : html;
      }

      target.dataset.swapping = '';
      await swap(target, html, swapStrategy);
      delete target.dataset.swapping;

      // Auto-open dialog
      if (target.tagName === 'DIALOG' && !target.open) {
        target.showModal();
      }

      // Push state
      if (resolve(el, 'push') !== null) {
        history.pushState({}, '', url);
      }

      target.dataset.success = '';
      setTimeout(() => delete target.dataset.success, 2000);

      // Re-init
      init(target);

    } catch (err) {
      el.dataset.error = '';
      el.dataset.errorMessage = err.message;
      console.error('htmlstar:', err);
    } finally {
      delete el.dataset.loading;
    }
  }

  // Debounce
  function debounce(fn, ms) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
  }

  // Initialize elements
  function init(root = document) {
    // Links and buttons
    root.querySelectorAll('a[href], button[formaction]').forEach(el => {
      if (el._htmlstar) return;
      el._htmlstar = true;
      el.addEventListener('click', e => handleRequest(el, e));
    });

    // Forms
    root.querySelectorAll('form[action]').forEach(el => {
      if (el._htmlstar) return;
      el._htmlstar = true;
      el.addEventListener('submit', e => handleRequest(el, e));
    });

    // Trigger: input (debounced)
    root.querySelectorAll('[data-trigger="input"]').forEach(el => {
      if (el._htmlstar) return;
      el._htmlstar = true;
      el.addEventListener('input', debounce(e => handleRequest(el, e), DEFAULTS.debounce));
    });

    // Trigger: visible
    const observer = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach(e => {
        handleRequest(e.target);
        observer.unobserve(e.target);
      });
    });
    root.querySelectorAll('[data-trigger="visible"]').forEach(el => observer.observe(el));

    // SSE
    root.querySelectorAll('[data-sse]').forEach(el => {
      if (el._htmlstarSSE) return;
      el._htmlstarSSE = true;
      const source = new EventSource(el.dataset.sse);
      source.onmessage = e => swap(el, e.data, resolve(el, 'swap') || 'prepend');
    });

    // Persist restore
    root.querySelectorAll('[data-persist]').forEach(el => {
      const key = el.dataset.persist;
      const scope = el.dataset.persistScope === 'session' ? sessionStorage : localStorage;
      const saved = scope.getItem(`htmlstar:${key}`);
      if (saved) el.value = saved;
      el.addEventListener('input', () => scope.setItem(`htmlstar:${key}`, el.value));
    });
  }

  // Auto-init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }

  // Handle back/forward
  window.addEventListener('popstate', () => location.reload());

  return { init, resolve, swap };
})();
```

-----

## Limitations

By design, htmlstar does not include:

1. **No DOM morphing** — Full swap only. Use idiomorph separately if needed.
1. **No request queue** — Multiple clicks fire multiple requests. Debounce at server.
1. **No offline** — No service worker integration.
1. **No WebSocket** — SSE only. WebSocket needs different paradigm.
1. **No reactivity** — No signals/state. Use a signals library if needed.

-----

## Browser Support

|Feature             |Chrome|Firefox|Safari|Edge|
|--------------------|------|-------|------|----|
|Core (fetch, data-*)|✅   |✅    |✅   |✅ |
|View Transitions    |111+  |❌*   |18+   |111+|
|dialog.showModal()  |✅   |✅    |15.4+ |✅ |
|IntersectionObserver|✅   |✅    |✅   |✅ |

*Firefox View Transitions shipped in Firefox 133+ (2025).

Graceful degradation: Core functionality works everywhere. View Transitions enhance where supported.

-----

## Comparison

|Feature          |HTMX      |Hotwired|Unpoly|htmlstar|
|-----------------|----------|--------|------|------|
|Size (gzip)      |14KB      |~20KB   |~40KB |~3KB  |
|Attribute cascade|❌       |❌     |❌   |✅   |
|URL inference    |❌       |Partial |❌   |✅   |
|View Transitions |Plugin    |Partial |❌   |Native|
|Valid HTML       |❌ (hx-*)|❌     |❌   |✅   |
|Dialog auto-open |❌       |❌     |✅   |✅   |

-----

## Open Questions

1. **Morphing** — Integrate idiomorph as optional addon?
1. **Animations** — Beyond View Transitions?
1. **Error handling** — Retry? Fallback content?
1. **Forms** — Reset on success? Preserve on error?
1. **CSP** — innerHTML requires `unsafe-inline`. Alternative?
1. **Caching policy** — Persistence, SWR, invalidation patterns?

-----

## Claude Code Project Plan

### Overview

Build html-star as a production-ready library using Claude Code for rapid, test-driven implementation.

### Repository Structure

```
html-star/
├── src/
│   ├── index.js           # Entry, auto-init, exports
│   ├── config.js          # Meta/JSON/attribute config loading
│   ├── cascade.js         # Attribute resolution up DOM
│   ├── request.js         # Fetch, swap, View Transitions
│   ├── triggers.js        # Event binding (click, submit, input, visible)
│   ├── state.js           # Persistence (localStorage/sessionStorage)
│   └── sse.js             # Server-sent events
├── dist/
│   ├── html-star.js          # Dev build (~8KB)
│   ├── html-star.min.js      # Production (~3KB gzip)
│   └── html-star.min.js.map
├── test/
│   ├── cascade.test.js
│   ├── request.test.js
│   ├── triggers.test.js
│   └── e2e/
├── examples/
│   ├── spa-nav/
│   ├── forms/
│   ├── live-search/
│   ├── infinite-scroll/
│   └── dashboard/
├── docs/
│   ├── index.html         # Docs site (uses htmlstar itself)
│   └── reference.md
├── package.json
├── esbuild.config.js
└── README.md
```

### Phase 1: Core (Week 1)

**Goal:** Working fetch + swap with cascade resolution.

```bash
claude "Initialize npm project with esbuild, vitest. No TypeScript."
claude "Implement src/cascade.js - resolve(el, attr) walks up DOM, checks meta tags"
claude "Implement src/config.js - load from meta tags, JSON script block, html/body attrs"
claude "Implement src/request.js - fetch URL, swap into target, View Transitions wrapper"
claude "Write unit tests for cascade.js covering inheritance, opt-out, defaults"
```

**Deliverables:**

- Core library working
- Links and forms enhanced
- Unit tests passing

### Phase 2: Features (Week 2)

**Goal:** Triggers, SSE, persistence, polish.

```bash
claude "Implement src/triggers.js - click, submit, input (debounced), visible (IntersectionObserver)"
claude "Implement src/sse.js - EventSource connection, swap on message"
claude "Implement src/state.js - persist/restore from storage, scoped keys"
claude "Add data-confirm support with native confirm()"
claude "Add data-disable support during requests"
```

**Deliverables:**

- All triggers working
- SSE working
- Persistence working

### Phase 3: Examples & Docs (Week 3)

**Goal:** Prove it works with real patterns.

```bash
claude "Create examples/spa-nav - 3-page SPA with nav, content area"
claude "Create examples/forms - create/edit forms with validation feedback"
claude "Create examples/live-search - search input with results"
claude "Create examples/infinite-scroll - load more on scroll"
claude "Create docs/index.html - documentation site using htmlstar for navigation"
```

**Deliverables:**

- 5 working examples
- Documentation site
- README with quick start

### Phase 4: Testing & Release (Week 4)

**Goal:** Production-ready release.

```bash
claude "Write E2E tests with Playwright for each example"
claude "Audit bundle size, optimize if over 4KB gzip"
claude "Setup GitHub Actions for CI (test, build, size check)"
claude "Setup npm publish workflow"
claude "Write CHANGELOG.md"
```

**Deliverables:**

- E2E tests passing
- CI/CD pipeline
- npm package published
- CDN links (unpkg, jsDelivr)

### Success Metrics

|Metric                    |Target   |
|--------------------------|---------|
|Bundle size (gzip)        |< 4KB    |
|Test coverage             |> 90%    |
|Lighthouse perf           |> 95     |
|Time to first working demo|< 2 hours|

### Post-Launch Roadmap

|Version|Features                                  |Status   |
|-------|------------------------------------------|---------|
|0.3.0  |Prefetch + request caching                |Done     |
|0.4.0  |Smarter caching (SWR), idiomorph          |Planned  |
|0.5.0  |Error UX, server integration, type defs   |Planned  |
|1.0.0  |Stable API, full docs, production ready   |Planned  |

-----

## License

MIT
