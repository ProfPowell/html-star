# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.0] - 2026-02-24

### Added

- **Stale-While-Revalidate (SWR) caching**
  - `data-cache="swr:5m"` — serve stale content instantly, revalidate in background
  - Re-swaps the target if the background fetch returns different content
  - `parseCacheConfig()` exported for parsing cache config strings

- **Cache persistence**
  - `data-cache-storage="session"` — persist cached responses to sessionStorage
  - Survives soft navigations and tab refreshes
  - Cascades via attribute inheritance (set on a container, applies to all children)

- **Cache invalidation on mutations**
  - `data-cache-invalidate="/api/users,/api/posts"` — clear matching cache entries on POST/PUT/DELETE success
  - Supports comma-separated patterns with regex matching
  - Clears both in-memory and sessionStorage cache entries

- **Minified production build**
  - Enabled Vite minification for production output
  - ESM: 8.65KB gzipped (from 9KB unminified)
  - UMD: 7.67KB gzipped

### Changed

- `getFromCache()` now returns `{ html, isStale }` object instead of raw string (breaking for direct API users)
- `setInCache()` accepts optional `storage` parameter (`'memory'` or `'session'`)
- `invalidateCacheByPattern()` now also clears matching sessionStorage entries
- `clearCache()` now also clears sessionStorage entries with `htmlstar:cache:` prefix

### Fixed

- All 8 bugs from codex review verified fixed with test coverage
- `hasAttr()` correctly returns false for explicit `data-*="false"` values
- SSE cleanup observer properly disconnects on element removal

### Technical Details

- 130 unit tests (up from 123 in 0.3.0)
- New test coverage for `parseCacheConfig`, SWR `allowStale`, and cache object return type
- Bundle: 28.79KB raw / 8.65KB gzipped (ESM)

## [0.3.0] - 2026-01-26

### Added

- **Prefetch on Hover**
  - `data-prefetch` attribute for preloading links on hover
  - Improves perceived performance by fetching content before click
  - Stores prefetched content in memory cache for instant navigation
  - `htmlstar.prefetch(url, ttl)` for manual prefetching

- **Request Caching**
  - `data-cache` attribute with duration support (30s, 5m, 1h, 1d)
  - In-memory caching for GET request responses
  - Full cache API: `getFromCache`, `setInCache`, `invalidateCache`, `clearCache`
  - `invalidateCacheByPattern()` for bulk cache invalidation
  - `getCacheStats()` for debugging

### Technical Details

- New `src/cache.js` module for response caching
- New `src/prefetch.js` module for hover-based prefetching
- 23 new unit tests (81 total)
- Bundle size: ~5.4KB gzipped

## [0.2.0] - 2026-01-12

### Added

- **Core Library**
  - Attribute cascade system (CSS-like inheritance for data-* attributes)
  - URL and method inference from standard HTML attributes
  - 8 swap strategies: inner, outer, prepend, append, before, after, delete, none
  - View Transitions API integration with graceful fallback
  - Fragment selection with `data-select`
  - Out-of-band swaps with `data-oob`

- **Triggers**
  - Click (default for links/buttons)
  - Submit (default for forms)
  - Change (for selects/checkboxes)
  - Input (debounced, for live search)
  - Visible (IntersectionObserver for infinite scroll)
  - Load (immediate on initialization)

- **History Management**
  - `data-push` for pushState navigation
  - `data-replace` for replaceState
  - Automatic back/forward handling

- **Persistence**
  - `data-persist` for localStorage/sessionStorage
  - `data-persist-scope` for storage type selection
  - Automatic restore on page load
  - Form reset clears persisted values

- **Real-time Updates**
  - Server-Sent Events (SSE) with `data-sse`
  - Polling with `data-poll`
  - Named event support for SSE

- **UX Features**
  - `data-confirm` for confirmation dialogs
  - `data-disable` for disabling elements during requests
  - Automatic dialog opening for `<dialog>` targets
  - CSS state attributes: `[data-loading]`, `[data-swapping]`, `[data-success]`, `[data-error]`

- **Configuration**
  - Meta tag configuration (`<meta name="htmlstar:*">`)
  - JSON configuration block (`<script type="htmlstar/config">`)
  - Built-in defaults with cascade override

- **JavaScript API**
  - `htmlstar.init()` for manual initialization
  - `htmlstar.resolve()` for attribute resolution
  - `htmlstar.swap()` for programmatic swapping
  - Persistence and SSE management functions

- **Examples**
  - SPA Navigation with View Transitions
  - Forms with validation and persistence
  - Live Search with debounced input
  - Infinite Scroll with IntersectionObserver
  - Dashboard combining all features

- **Documentation**
  - Interactive documentation site (built with htmlstar)
  - Complete API reference
  - CSS integration guide

- **Testing**
  - Unit tests with Vitest (48 tests)
  - E2E tests with Playwright
  - CI workflow with GitHub Actions

### Technical Details

- Bundle size: ~3.5KB gzipped (under 4KB target)
- No dependencies
- No build step required for usage
- ES Module and IIFE builds
- Works in all modern browsers
- View Transitions gracefully degrade in unsupported browsers

## [0.1.0] - Initial Development

- Initial proof of concept
- Basic fetch and swap functionality

---

## Roadmap

### [0.5.0] - Planned
- Error boundaries (`data-error-target`)
- Server integration guide + headers cookbook
- TypeScript declarations
- Request queue / concurrency control
- Loading indicators (`data-loading-target`, `data-loading-class`)

### [1.0.0] - Planned
- Stable API freeze
- Full E2E test coverage
- Performance benchmarks
- Accessibility audit
- npm publish
