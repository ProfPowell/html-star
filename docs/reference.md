# html++ API Reference

## Attributes

### Request Attributes

| Attribute | Values | Description |
|-----------|--------|-------------|
| `data-href` | URL | Explicit URL (overrides href/action) |
| `data-method` | get, post, put, patch, delete | HTTP method |
| `data-headers` | JSON | Additional headers |
| `data-include` | selector | Include inputs from selector |

### Response Attributes

| Attribute | Values | Inherits | Description |
|-----------|--------|----------|-------------|
| `data-target` | CSS selector, `self` | ✅ | Where to swap content |
| `data-swap` | inner, outer, prepend, append, before, after, delete, none | ✅ | Swap strategy |
| `data-select` | CSS selector | ❌ | Extract fragment from response |
| `data-oob` | true | ❌ | Process out-of-band swaps |

### Behavior Attributes

| Attribute | Values | Inherits | Description |
|-----------|--------|----------|-------------|
| `data-trigger` | click, submit, change, input, visible, load | ❌ | Event trigger |
| `data-push` | (boolean) | ✅ | Update browser URL |
| `data-replace` | (boolean) | ✅ | Replace history entry |
| `data-confirm` | message | ✅ | Show confirmation dialog |
| `data-disable` | (boolean) | ❌ | Disable element during request |
| `data-transitions` | (boolean) | ✅ | Use View Transitions API |

### State Attributes

| Attribute | Values | Description |
|-----------|--------|-------------|
| `data-persist` | key | Persist value to storage |
| `data-persist-scope` | local, session | Storage type |

### Streaming Attributes

| Attribute | Values | Description |
|-----------|--------|-------------|
| `data-sse` | URL | Server-sent events source |
| `data-poll` | interval | Polling interval (e.g., "5s") |

## State Attributes (Set by html++)

| Attribute | When Set |
|-----------|----------|
| `[data-loading]` | Request in progress |
| `[data-swapping]` | Swap in progress |
| `[data-success]` | Swap completed (brief) |
| `[data-error]` | Request failed |

## JavaScript API

### Core

```javascript
HPP.init(root)           // Initialize html++ on a subtree
HPP.resolve(el, attr)    // Resolve attribute walking up DOM
HPP.hasAttr(el, attr)    // Check if attribute is truthy
HPP.resolveAll(el)       // Get all resolved attributes
```

### Swapping

```javascript
HPP.swap(target, html, strategy)  // Swap content (returns Promise)
```

### Request Helpers

```javascript
HPP.getURL(el)           // Get URL from element
HPP.getMethod(el)        // Get HTTP method
HPP.shouldSkip(el, url)  // Check if should skip processing
```

### Persistence

```javascript
HPP.clearPersisted(el)                    // Clear element's persisted value
HPP.clearPersistedByPrefix(prefix, scope) // Clear by prefix
```

### SSE/Polling

```javascript
HPP.closeSSE(el)      // Close SSE connection
HPP.closeAllSSE()     // Close all SSE connections
HPP.stopPolling(el)   // Stop polling for element
```

### Utilities

```javascript
HPP.debounce(fn, ms)  // Create debounced function
HPP.getConfig()       // Get current config
HPP.clearConfigCache() // Clear config cache
```

### Constants

```javascript
HPP.version   // Library version ("0.2.0")
HPP.DEFAULTS  // Built-in defaults (read-only)
```

## Configuration

### Meta Tags

```html
<meta name="html++:target" content="#main">
<meta name="html++:swap" content="inner">
<meta name="html++:transitions" content="true">
```

### JSON Config Block

```html
<script type="html++/config">
{
  "defaults": {
    "target": "#main",
    "swap": "inner"
  },
  "selectors": {
    "nav a": { "push": true },
    ".danger-zone *": { "confirm": "Are you sure?" }
  }
}
</script>
```

## Swap Strategies

| Strategy | Description |
|----------|-------------|
| `inner` | Replace innerHTML (default) |
| `outer` | Replace entire element |
| `prepend` | Insert at beginning |
| `append` | Insert at end |
| `before` | Insert before element |
| `after` | Insert after element |
| `delete` | Remove element |
| `none` | Don't swap |

## Trigger Events

| Trigger | When Fired |
|---------|------------|
| `click` | Element clicked (default for links/buttons) |
| `submit` | Form submitted (default for forms) |
| `change` | Value changed and blurred |
| `input` | Value changed (debounced) |
| `visible` | Element enters viewport |
| `load` | Immediately on init |

## CSS Selectors

```css
/* Loading state */
[data-loading] { opacity: 0.5; }

/* Swapping state */
[data-swapping] { }

/* Success flash */
[data-success] { }

/* Error state */
[data-error] { outline: 2px solid red; }

/* SSE states */
[data-sse-connected] { }
[data-sse-error] { }
```

## Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Core | ✅ | ✅ | ✅ | ✅ |
| View Transitions | 111+ | ❌* | 18+ | 111+ |
| dialog.showModal() | ✅ | ✅ | 15.4+ | ✅ |

*Firefox View Transitions expected 2025
