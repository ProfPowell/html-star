---
title: JavaScript API
description: html-star JavaScript API reference
section: Reference
order: 15
prevNextHtml: >-
  <nav class="prev-next-nav" aria-label="Page navigation"
  data-select="#content">
    <layout-grid data-layout-columns="2" data-layout-gap="m">
      <a href="/docs/attributes/" class="nav-link nav-link-prev">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Previous</span>
          <span class="nav-title">All Attributes</span>
        </layout-stack>
      </a>
      <a href="/docs/css/" class="nav-link nav-link-next">
        <layout-stack data-layout-gap="2xs">
          <span class="nav-label">Next</span>
          <span class="nav-title">CSS Integration</span>
        </layout-stack>
      </a>
    </layout-grid>
  </nav>
---

html★ exposes a simple JavaScript API for programmatic control.

## Global Object

When loaded via script tag, html★ exposes the `htmlstar` global:

```javascript
console.log(htmlstar.version); // "0.5.0"
```

When using ES modules:

```javascript
import htmlstar from 'html-star';
// or
import { init, resolve, swap } from 'html-star';
```

## Core Functions

### htmlstar.init(root)

Initialize html★ on a DOM subtree. Called automatically on page load and after swaps.

```javascript
// Initialize new dynamically added content
const newContent = document.getElementById('dynamic-content');
htmlstar.init(newContent);
```

### htmlstar.resolve(element, attribute)

Resolve an attribute value by walking up the DOM tree.

```javascript
const link = document.querySelector('a');
const target = htmlstar.resolve(link, 'target');  // e.g., "#main"
const swap = htmlstar.resolve(link, 'swap');      // e.g., "inner"
```

### htmlstar.hasAttr(element, attribute)

Check if an element has a truthy attribute value.

```javascript
if (htmlstar.hasAttr(link, 'push')) {
  console.log('This link pushes to history');
}
```

### htmlstar.resolveAll(element)

Get all resolved attributes for an element.

```javascript
const attrs = htmlstar.resolveAll(link);
// { target: "#main", swap: "inner", push: "", transitions: "true" }
```

## Swap Function

### htmlstar.swap(target, html, strategy)

Swap content into an element. Returns a Promise.

```javascript
const target = document.getElementById('content');
await htmlstar.swap(target, '<p>New content</p>', 'inner');

// With View Transitions (if supported)
await htmlstar.swap(target, html, 'append');
```

## Request Functions

### htmlstar.getURL(element)

Get the URL from an element.

```javascript
const url = htmlstar.getURL(link); // From href, action, or data-href
```

### htmlstar.getMethod(element)

Get the HTTP method for an element.

```javascript
const method = htmlstar.getMethod(form); // "POST"
```

### htmlstar.shouldSkip(element, url)

Check if an element should be skipped by htmlstar.

```javascript
if (htmlstar.shouldSkip(link, link.href)) {
  console.log('External link or opt-out');
}
```

## Persistence Functions

### htmlstar.clearPersisted(element)

Clear the persisted value for an element.

```javascript
const input = document.querySelector('[data-persist]');
htmlstar.clearPersisted(input);
```

### htmlstar.clearPersistedByPrefix(prefix, scope)

Clear all persisted values matching a prefix.

```javascript
// Clear all "draft-" values from localStorage
htmlstar.clearPersistedByPrefix('draft-');

// Clear from sessionStorage
htmlstar.clearPersistedByPrefix('temp-', 'session');
```

## SSE Functions

### htmlstar.closeSSE(element)

Close an SSE connection for an element.

```javascript
const feed = document.querySelector('[data-sse]');
htmlstar.closeSSE(feed);
```

### htmlstar.closeAllSSE()

Close all SSE connections.

```javascript
htmlstar.closeAllSSE();
```

### htmlstar.stopPolling(element)

Stop polling for an element.

```javascript
const status = document.querySelector('[data-poll]');
htmlstar.stopPolling(status);
```

## Cache Functions

### htmlstar.clearCache()

Clear the entire response cache (memory and sessionStorage).

```javascript
htmlstar.clearCache();
```

### htmlstar.getCacheStats()

Get cache statistics.

```javascript
const stats = htmlstar.getCacheStats();
console.log(stats.size);  // number of cached entries
console.log(stats.keys);  // array of cache keys (e.g., ["GET:/api/users"])
```

### htmlstar.invalidateCacheByPattern(pattern)

Invalidate all cache entries whose URL matches a regex pattern.

```javascript
// Invalidate all /api/products entries
htmlstar.invalidateCacheByPattern('/api/products');

// Invalidate all API cache entries
htmlstar.invalidateCacheByPattern('/api/.*');
```

The pattern is converted to a `RegExp` if passed as a string. Also scans sessionStorage for persistent cache entries.

## Lifecycle Events

html★ dispatches Custom Events at key points during the request lifecycle. All request events (`htmlstar:request-*`) are dispatched on the triggering element with `bubbles: true` and `composed: true`, so they propagate up through the DOM and can be caught on any ancestor element.

### htmlstar:request-start

Fired when a request begins, before the fetch is made.

**Detail properties:** `id`, `url`, `method`, `target`, `swap`, `select`, `element`

```javascript
document.addEventListener('htmlstar:request-start', (e) => {
  console.log('Request started:', e.detail.url);
});
```

### htmlstar:request-end

Fired when a request completes successfully, after the content has been swapped in and history updated.

**Detail properties:** `id`, `url`, `method`, `target`, `swap`, `select`, `element`, `status`, `ok`, `fromCache`

The `fromCache` property is `true` when the response was served from cache rather than a live fetch. The `status` and `ok` properties reflect the HTTP response (these are undefined for cached responses).

### htmlstar:request-error

Fired when a request fails (network error, non-OK HTTP status, etc.).

**Detail properties:** `id`, `url`, `method`, `target`, `swap`, `select`, `element`, `error`

```javascript
document.addEventListener('htmlstar:request-error', (e) => {
  reportError(e.detail.error);
});
```

### htmlstar:request-abort

Fired when a request is aborted, for example by queue control replacing an in-flight request with a newer one.

**Detail properties:** `id`, `url`, `method`, `target`, `swap`, `select`, `element`

### htmlstar:navigated

Fired on `window` after history is updated following a successful request. Useful for updating active navigation state or other UI that depends on the current URL.

**Detail properties:** `url`, `target`, `swap`

```javascript
window.addEventListener('htmlstar:navigated', (e) => {
  console.log('Navigated to:', e.detail.url);
});
```

### Catching Events on Parent Elements

Because the request events bubble, you can listen on a parent element to handle events from all html★-enhanced elements within it:

```javascript
document.getElementById('app').addEventListener('htmlstar:request-start', (e) => {
  console.log('A request started from:', e.detail.element);
});
```

## Utility Functions

### htmlstar.debounce(fn, ms)

Create a debounced function.

```javascript
const debouncedSearch = htmlstar.debounce((query) => {
  console.log('Searching for:', query);
}, 300);

input.addEventListener('input', (e) => debouncedSearch(e.target.value));
```

### htmlstar.throttle(fn, ms)

Create a throttled function. Executes immediately on first call, then at most once per interval.

```javascript
const throttledScroll = htmlstar.throttle(() => {
  console.log('Scroll position:', window.scrollY);
}, 200);

window.addEventListener('scroll', throttledScroll);
```

## Configuration

### htmlstar.getConfig()

Get the current configuration.

```javascript
const config = htmlstar.getConfig();
// { defaults: {...}, selectors: {...} }
```

### htmlstar.clearConfigCache()

Clear the cached configuration (useful after dynamic config changes).

```javascript
htmlstar.clearConfigCache();
```

## Constants

### htmlstar.DEFAULTS

The built-in default values (read-only).

```javascript
console.log(htmlstar.DEFAULTS);
// { swap: "inner", transitions: "true", debounce: 300 }
```

### htmlstar.version

The library version.

```javascript
console.log(htmlstar.version); // "0.5.0"
```
