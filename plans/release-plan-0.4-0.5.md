# Release Plan: 0.4.0 and 0.5.0

## Current State (0.3.0)

- **Source**: 2,267 lines across 11 modules
- **Bundle**: 36KB raw / 9KB gzipped (above 4KB target — needs audit)
- **Tests**: 123 passing (8 test files + E2E suite)
- **Bugs**: All 8 codex-review bugs verified fixed with test coverage
- **Docs**: Astro site with full docs + 6 interactive examples

---

## 0.4.0 — Smarter Caching & Bundle Diet

**Theme**: Performance and size optimization. Ship the caching improvements designed in `smarter-caching-spec.md` and bring the bundle back toward the 4KB target.

### Features

1. **Stale-While-Revalidate (SWR)**
   - `data-cache="swr:5m"` — serve stale, revalidate in background
   - Dispatch `htmlstar:request-start` with `fromCache: true` on stale serve
   - Re-swap if background fetch returns different content
   - ~200 bytes estimated

2. **Cache persistence**
   - `data-cache-storage="session"` — persist cache to sessionStorage
   - Survives soft navigations and tab refreshes
   - ~150 bytes estimated

3. **Cache invalidation on mutation**
   - `data-cache-invalidate="/users,/settings"` — clear cache keys on POST/PUT/DELETE success
   - Pattern matching for related endpoints
   - ~100 bytes estimated

4. **Optional idiomorph integration**
   - `data-swap="morph"` already falls back to innerHTML if no library found
   - Document the integration pattern with Idiomorph
   - No new code — just docs and an example

5. **Bundle size audit**
   - Profile tree-shaking: are unused modules eliminated?
   - Audit transitions.js CSS injection — can it be deferred?
   - Consider splitting navigation.js (Navigation API polyfill logic)
   - Target: ≤ 6KB gzipped

### Tests to Add
- SWR: serve stale → background revalidate → re-swap
- Cache persistence: write to sessionStorage, read back after clear
- Invalidation: POST success clears matching GET cache entries
- Bundle size CI check (fail if > target)

### Docs to Update
- Caching guide page in Astro site
- Idiomorph integration example
- Update size claims on landing page if needed

---

## 0.5.0 — Error UX, Server Integration & DX

**Theme**: Production readiness. Better error handling, server-side conventions, and developer experience.

### Features

1. **Error boundaries**
   - `data-error-target="#error-msg"` — show a fallback element on request failure
   - `data-retry` attribute on buttons inside error templates
   - Auto-clear error UI on successful retry
   - ~200 bytes estimated

2. **Server integration guide + headers**
   - Document `X-HTMLStar-Target`, `X-HTMLStar-Select`, `X-HTMLStar-Redirect`, `X-HTMLStar-Refresh`, `X-HTMLStar-Retarget`
   - Express/Hono/PHP middleware examples in `examples/server/`
   - Server response patterns cookbook

3. **TypeScript declarations**
   - Ship `html-star.d.ts` for editor support
   - Document the public API surface
   - ~0 bytes (types only)

4. **Request queue / concurrency control**
   - `data-queue="first"` — drop subsequent requests while one is in-flight
   - `data-queue="last"` — abort prior, keep latest (current behavior for same-target)
   - `data-queue="all"` — allow concurrent
   - ~150 bytes estimated

5. **Loading indicators**
   - `data-loading-target="#spinner"` — show/hide a loading element
   - `data-loading-class="is-loading"` — add class to element during request
   - Works with existing `[data-loading]` CSS state
   - ~100 bytes estimated

### Tests to Add
- Error boundary: show fallback on failure, clear on retry success
- Queue modes: first drops, last aborts, all concurrent
- Loading indicators: target shown/hidden, class added/removed
- TypeScript: compile a .ts file importing html-star (CI check)

### Docs to Update
- Error handling guide
- Server integration cookbook
- TypeScript usage guide
- Update API reference

---

## Road to 1.0.0 RC

After 0.5.0, the remaining work for 1.0 is:

1. **API freeze** — no breaking changes after this point
2. **Full E2E test coverage** — every example exercised in Playwright
3. **Performance benchmarks** — swap speed, memory usage, connection limits
4. **Accessibility audit** — ARIA patterns, focus management, screen reader testing
5. **Cross-browser testing** — Chrome, Firefox, Safari, Edge
6. **npm publish** — package, CDN links (unpkg, jsDelivr)
7. **GitHub Actions CI** — test, build, size check, publish

### Success Criteria for 1.0

| Metric                 | Target    |
|------------------------|-----------|
| Bundle size (gzip)     | ≤ 6KB     |
| Unit test count        | ≥ 150     |
| E2E test count         | ≥ 30      |
| Lighthouse perf        | > 95      |
| Zero known bugs        | Yes       |
| TypeScript declarations| Shipped   |
| npm published          | Yes       |
