# New Ideas for html★

Ideas for potential improvements based on reviewing Alpine.js patterns and the Montane v3 concept document.

## Current State

html★ is a ~5KB hypermedia library focused on:
- Attribute cascade (resolve attributes up the DOM tree)
- URL/method inference from HTML structure
- Swap strategies (innerHTML, outerHTML, beforebegin, etc.)
- View Transitions API integration
- Triggers: click, submit, change, input, visible, load
- Persistence: data-persist with localStorage/sessionStorage
- SSE and polling
- Navigation API support

Philosophy: **Platform-native, hypermedia-focused, zero JavaScript required for authors**.

## Ideas from Alpine.js

### 1. Magic Properties (Low Priority)

Alpine provides `$el`, `$refs`, `$dispatch`, `$nextTick`. html★ could expose similar helpers for advanced use cases, but this goes against the "no JavaScript" philosophy.

**Verdict**: Skip. Users who need this should use Alpine or vanilla JS.

### 2. Declarative Transitions (Medium Priority)

Alpine's `x-transition` allows:
```html
<div x-show="open" x-transition.opacity.duration.300ms>
```

html★ already uses View Transitions API. Could add simpler CSS-class-based transitions for non-view-transition scenarios.

**Potential**: Add `data-transition` for element-level CSS transitions during swaps.

```html
<div data-target="#content"
     data-transition="fade"
     data-transition-duration="300">
```

This would add/remove CSS classes during swap operations.

### 3. Persist Plugin Pattern (Already Have)

Alpine's Persist plugin saves state to localStorage. html★ already has `data-persist` which is simpler and more focused.

**Verdict**: Already solved. Our approach is better for hypermedia.

### 4. Debounce/Throttle Modifiers (Medium Priority)

Alpine allows:
```html
<input @input.debounce.500ms="search">
```

html★ could add similar modifiers to triggers:

```html
<input data-trigger="input debounce:500" data-action="/search">
```

**Potential**: Extend trigger syntax to support modifiers.

### 5. Global Store (Low Priority)

Alpine.store provides global reactive state. Goes against html★'s hypermedia philosophy where state lives on the server.

**Verdict**: Skip. If users need client-side state, they should use a dedicated solution.

## Ideas from Montane v3 Concept

### 1. Site Mode vs App Mode (Not Applicable)

Montane proposes two distinct modes:
- Site Mode: Progressive enhancement (what html★ already does)
- App Mode: JavaScript-required, local-first, offline

html★ is firmly in "Site Mode" territory. App Mode would be a different library.

**Verdict**: Stay focused on progressive enhancement. Don't try to do both.

### 2. `enhance()` Pattern (Already Have)

Montane's `enhance('[data-enhance="form"]', callback)` is similar to what html★ does automatically. Users can always add vanilla JS for custom enhancements.

**Verdict**: No change needed.

### 3. Islands Architecture (Natural Fit)

html★ naturally supports islands - you add `data-` attributes only where needed. Static content stays static.

**Verdict**: Already supported. Could document this pattern better.

### 4. Error Boundaries (Low Priority)

Montane proposes:
```javascript
errorBoundary(component, fallback)
```

html★ handles errors by logging to console. Could add `data-error` attribute to show fallback content on request failure.

**Potential**:
```html
<div data-target="#content" data-error="#error-message">
  Click me
</div>
<template id="error-message">
  <p>Something went wrong. <button data-retry>Retry</button></p>
</template>
```

### 5. Offline Queue (Out of Scope)

Montane's background sync queue is App Mode territory. html★ is designed for server-rendered sites that assume connectivity.

**Verdict**: Skip. Doesn't fit the philosophy.

### 6. Enhanced Navigation with Prefetching (High Priority)

Montane mentions enhanced navigation. html★ has Navigation API support but could add:

**Potential features**:
- `data-prefetch` - Prefetch link targets on hover/visibility
- `data-preload` - Preload during idle time
- `data-instant` - Navigate on mousedown instead of click

```html
<a href="/about" data-prefetch="hover">About</a>
<a href="/contact" data-prefetch="visible">Contact</a>
```

This fits the hypermedia philosophy and improves perceived performance.

## Prioritized Recommendations

### High Priority

1. **Prefetching** - Add `data-prefetch` for links
   - `hover` - Prefetch on hover (200ms delay)
   - `visible` - Prefetch when visible (IntersectionObserver)
   - `instant` - Navigate on mousedown
   - Fits hypermedia philosophy, big UX win

### Medium Priority

2. **Trigger Modifiers** - Extend trigger syntax
   - `debounce:500` - Debounce by 500ms
   - `throttle:200` - Throttle to 200ms
   - `once` - Only trigger once
   - `delay:100` - Delay before triggering

3. **CSS Transitions** - Add `data-transition` for swap animations
   - Class-based transitions for browsers without View Transitions
   - `fade`, `slide`, custom class names
   - Duration/easing options

4. **Error Handling** - Add `data-error` for failure states
   - Show template or element on request failure
   - Optional retry mechanism

### Low Priority / Skip

5. **Magic properties** - Skip (goes against no-JS philosophy)
6. **Global store** - Skip (state belongs on server)
7. **App mode** - Skip (different library territory)
8. **Offline support** - Skip (assumes connectivity)

## Implementation Order

If implementing these ideas:

1. **Prefetching** - Highest ROI, fits philosophy perfectly
2. **Trigger modifiers** - Natural extension of existing system
3. **Error handling** - Improves robustness
4. **CSS transitions** - Fallback for View Transitions

## Size Budget

Current: ~5KB minified/gzipped

Budget for new features:
- Prefetching: ~500 bytes
- Trigger modifiers: ~300 bytes
- Error handling: ~400 bytes
- CSS transitions: ~400 bytes

Total: ~1.6KB additional, staying under 7KB target.

## Conclusion

html★ should stay focused on its core mission: **platform-native hypermedia enhancement**.

The most valuable additions would be:
1. **Prefetching** - Makes navigation feel instant
2. **Trigger modifiers** - Convenience without complexity
3. **Better error UX** - Graceful degradation

Avoid scope creep into Alpine.js territory (client-side reactivity) or App Mode territory (offline-first, local storage). These are solved by other tools.
