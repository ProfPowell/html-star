# html-star Review (Codex)

## Overview
html-star is a platform-native hypermedia framework that enhances HTML with data-* attributes and a DOM attribute cascade. The codebase is modular and browser-API-first, with core functionality split across `src/` modules:
- `src/index.js` wires auto-init and exports the public API.
- `src/cascade.js` resolves data-* attributes via DOM inheritance and defaults.
- `src/request.js` handles URL/method inference, fetch, swapping, and View Transitions.
- `src/triggers.js` binds implicit and explicit event triggers.
- `src/navigation.js` integrates with the Navigation API / History API.
- `src/state.js` implements persistence via localStorage/sessionStorage.
- `src/sse.js` and `src/prefetch.js` handle streaming/polling and prefetching.
- `src/cache.js` provides in-memory caching helpers.
- `src/transitions.js` provides View Transitions fallback classes.

The architecture is clean and dependency-light, with unit tests and E2E examples. The overall design goal (small, declarative, progressive enhancement) comes through clearly.

## Strengths
- Clear separation of concerns across small modules and a thin `src/index.js` entry point.
- Solid progressive enhancement posture: links and forms work without JS.
- Good use of modern platform APIs (Navigation API, View Transitions, IntersectionObserver).
- Unit tests cover core utilities and request flow in a pragmatic way.

## Things That Could Be Fixed
1. Config cascade and selector rules are not actually used.
   `src/config.js` exports `getConfigForElement()` and describes JSON selector-based configuration, but `src/cascade.js` never calls it. The README’s “JSON Configuration Block” is effectively a no-op in the current runtime. Decide whether to implement selector config in `resolve()` or remove the feature from docs and code.

2. README version and feature drift.
   The README says version 0.2.0 while `package.json` and `src/index.js` are 0.3.0. Several runtime features (`data-cache`, `data-prefetch`, `data-send-headers`, `data-instant`, `data-sse-events`) are implemented but missing from documentation. The documented skip rule “Non-GET with no form” is not enforced in `src/request.js`. Align docs and runtime in one direction.

3. Instant trigger logic treats `data-instant="false"` as enabled and can block normal navigation.
   In `src/triggers.js`, `resolve(el, 'instant') !== null` enables instant mode even when the value is `"false"`. In addition, the click handler always `preventDefault()` when instant is enabled, even if `handleRequest()` decides to skip (external links, anchors, data-target=""). This can stop normal navigation unintentionally. Use `hasAttr(el, 'instant')` and only prevent default on click when the request is actually handled.

4. Prefetch and cache defaults are out of sync.
   `src/prefetch.js` defaults to prefetch-on-hover for all eligible links, but `src/request.js` only reads from cache when `data-cache` resolves to a positive TTL. That means most prefetched responses are never used unless `data-cache` is explicitly set. Consider either defaulting `data-cache` for prefetched links or making prefetch opt-in.

5. `data-cache` boolean handling is inconsistent.
   When `data-cache` is present without a value, `resolve()` returns an empty string. In `src/request.js`, the empty string is falsy, so caching is disabled. This breaks the expected boolean-attribute semantics used elsewhere. Treat empty string as `true` (default TTL) or normalize in `parseDuration()`.

6. Error state is sticky.
   `handleRequest()` sets `data-error` and `data-error-message` on failure but never clears them on success. If a request fails once, the error state persists indefinitely. Clear error flags at the start of a new request or after a successful swap in `src/request.js`.

7. SSE and polling connections are not cleaned up when elements are removed.
   `src/sse.js` and the polling branch keep connections/intervals alive even when the target element is swapped out. Over time, this can leak network connections and timers. Consider a `MutationObserver` or a centralized registry to close/stop when nodes are detached.

8. Anchor skip rule may skip valid navigations with query strings.
   `shouldSkip()` treats any URL with a hash and the same pathname as an in-page anchor, even if the query string differs. A link like `/page?tab=2#section` will be skipped if you’re already on `/page?tab=1`. Compare both pathname and search to avoid false skips.

9. `src/config.js` comments imply HTML/body attributes are loaded there, but they aren’t.
   Either update the comments or integrate HTML/body handling consistently via `getConfig()` or `resolve()`.

## Opportunities for Expansion
1. Request lifecycle hooks and cancellation.
   Add events or callbacks such as `htmlstar:request-start`, `htmlstar:request-end`, and an `AbortController` mechanism to cancel stale requests. This would reduce race conditions when multiple clicks happen quickly.

2. Optional DOM morphing plugin.
   The README mentions morphing as an open question. A small optional adapter for idiomorph or similar would allow fine-grained updates while preserving the framework’s minimal core.

3. Built-in accessibility affordances.
   When `[data-loading]` is set, consider adding `aria-busy` and `aria-disabled` (especially for anchors) and a way to specify a loading region or spinner target via `data-loading-target`.

4. Smarter caching strategy.
   Support `stale-while-revalidate` or `cache-key` attributes, and optionally persist cache across reloads via `sessionStorage` or `Cache Storage` for GETs.

5. Declarative OOB targeting beyond IDs.
   Today OOB swaps rely on matching IDs. Allow `data-oob-target` selectors and `data-oob-swap` to target arbitrary elements.

6. Documented integration patterns and server conventions.
   Provide a short “server cookbook” with examples for `X-HTMLStar-Target`, `X-HTMLStar-Select`, redirect/refresh headers, and status handling. This would lower adoption friction.

7. Type definitions and stricter public API surface.
   Providing a `.d.ts` file (or generating types) would help editor support and enforce the intended public surface of `htmlstar`.

---

If you want, I can turn any of the “fix” items above into concrete PRs (tests + code), or prioritize them by impact/perf risk.
