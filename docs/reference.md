# htmlstar API Reference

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

### Performance Attributes

| Attribute | Values | Inherits | Description |
|-----------|--------|----------|-------------|
| `data-prefetch` | (boolean) | ✅ | Prefetch on hover |
| `data-cache` | duration (e.g., "5m", "1h") | ✅ | Cache responses for duration |

### Streaming Attributes

| Attribute | Values | Description |
|-----------|--------|-------------|
| `data-sse` | URL | Server-sent events source |
| `data-poll` | interval | Polling interval (e.g., "5s") |

## State Attributes (Set by htmlstar)

| Attribute | When Set |
|-----------|----------|
| `[data-loading]` | Request in progress |
| `[data-swapping]` | Swap in progress |
| `[data-success]` | Swap completed (brief) |
| `[data-error]` | Request failed |

## JavaScript API

### Core

```javascript
htmlstar.init(root)           // Initialize htmlstar on a subtree
htmlstar.resolve(el, attr)    // Resolve attribute walking up DOM
htmlstar.hasAttr(el, attr)    // Check if attribute is truthy
htmlstar.resolveAll(el)       // Get all resolved attributes
```

### Swapping

```javascript
htmlstar.swap(target, html, strategy)  // Swap content (returns Promise)
```

### Request Helpers

```javascript
htmlstar.getURL(el)           // Get URL from element
htmlstar.getMethod(el)        // Get HTTP method
htmlstar.shouldSkip(el, url)  // Check if should skip processing
```

### Persistence

```javascript
htmlstar.clearPersisted(el)                    // Clear element's persisted value
htmlstar.clearPersistedByPrefix(prefix, scope) // Clear by prefix
```

### SSE/Polling

```javascript
htmlstar.closeSSE(el)      // Close SSE connection
htmlstar.closeAllSSE()     // Close all SSE connections
htmlstar.stopPolling(el)   // Stop polling for element
```

### Prefetch

```javascript
htmlstar.prefetch(url, ttl)  // Manually prefetch a URL
```

### Cache

```javascript
htmlstar.getFromCache(url, method)           // Get cached response
htmlstar.setInCache(url, method, html, ttl)  // Store in cache
htmlstar.invalidateCache(url, method)        // Invalidate specific entry
htmlstar.invalidateCacheByPattern(pattern)   // Invalidate by URL pattern
htmlstar.clearCache()                        // Clear entire cache
htmlstar.getCacheStats()                     // Get cache statistics
htmlstar.parseDuration(str)                  // Parse duration string to ms
```

### Utilities

```javascript
htmlstar.debounce(fn, ms)  // Create debounced function
htmlstar.getConfig()       // Get current config
htmlstar.clearConfigCache() // Clear config cache
```

### Constants

```javascript
htmlstar.version   // Library version ("0.2.0")
htmlstar.DEFAULTS  // Built-in defaults (read-only)
```

## Configuration

### Meta Tags

```html
<meta name="htmlstar:target" content="#main">
<meta name="htmlstar:swap" content="inner">
<meta name="htmlstar:transitions" content="true">
```

### JSON Config Block

```html
<script type="htmlstar/config">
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
