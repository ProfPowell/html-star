# Smarter Caching Strategy (Spec)

## Purpose
Define an opt-in, deterministic caching layer for html-star that improves perceived performance while preserving progressive enhancement. This spec covers:
- Stale-While-Revalidate (SWR) behavior
- Cache persistence options
- Cache keys and invalidation
- Optional integration points for Service Workers (SW)

This document is a design target for later implementation.

## Goals
- Provide **opt-in** caching that does not surprise users.
- Support **SWR** for fast responses with eventual freshness.
- Allow **persistent caching** across reloads (session or Cache Storage).
- Provide **explicit invalidation** for mutating requests.
- Be safe by default (no caching unless enabled).

## Non-Goals
- Full offline support (out of scope for this spec).
- Automatic heuristic caching for all requests.
- Complex HTTP cache emulation (ETag, Cache-Control) beyond minimal optional support.

## Current Behavior (Baseline)
- In-memory cache only, cleared on reload.
- `data-cache` controls TTL; `data-cache="true"` uses a default TTL.
- Prefetch writes to cache; reads only happen if caching is enabled.

## Proposed Configuration

### Attributes
1. `data-cache`
   - `false` | empty | not present: no caching (default)
   - `true` or empty string: cache with default TTL (`5m`)
   - duration (e.g., `30s`, `5m`, `1h`, `1d`)
   - `swr:<duration>`: enable SWR with stale TTL window

2. `data-cache-storage`
   - `memory` (default)
   - `session` (sessionStorage)
   - `cache` (Cache Storage API)

3. `data-cache-key`
   - Overrides URL-based key.
   - Useful for normalizing different URLs into the same cache entry.

4. `data-cache-vary`
   - Comma-separated header or attribute names to vary cache by.
   - Example: `data-cache-vary="Accept-Language, X-User"`

5. `data-cache-invalidate`
   - Comma-separated patterns or exact keys to invalidate on success.
   - Example: `data-cache-invalidate="/users,/settings"`

### Defaults
- Caching is **disabled unless `data-cache` is present**.
- `data-cache="true"` maps to a default TTL of `5m`.
- `data-cache="swr:5m"` returns cached content immediately if present, then revalidates.

## Cache Key Resolution
Cache key is derived in this order:
1. `data-cache-key` (explicit)
2. URL + method + serialized query parameters
3. If `data-cache-vary` is set, append a hash of the specified header/attribute values

Key format (conceptual):
```
<method>:<url>?<query>#<vary-hash>
```

## SWR Behavior
When `data-cache="swr:<ttl>"`:
1. If cached content exists and is not expired:
   - Immediately render cached content.
   - Dispatch `htmlstar:request-start` with `fromCache: true`.
   - Trigger background fetch to revalidate.
2. On background fetch success:
   - If response differs, swap in new content.
   - Dispatch `htmlstar:request-end` with `fromCache: false`.
3. If no cache entry exists:
   - Perform normal fetch, then cache and swap.

**Important:** SWR should be opt-in due to double swaps.

## Persistent Storage

### sessionStorage
- Pros: simple, cleared when tab closes.
- Cons: size limits, string-only storage.

### Cache Storage API
- Pros: more robust, aligned with fetch semantics.
- Cons: more complexity, different behaviors across browsers.

Implementation option:
- Start with `sessionStorage` as the first persistent backend.
- Optionally support `Cache Storage` as a second backend if needed.

## Invalidation Semantics

- When a non-GET request succeeds, invalidate any keys/patterns in `data-cache-invalidate`.
- If no explicit invalidation is set, do nothing (avoid unexpected cache clearing).

## Interaction With Prefetch
- Prefetch writes to cache **only if caching is enabled** (explicit `data-cache`).
- If `data-cache="swr:..."`, prefetch primes the cache for immediate SWR usage.

## Event Contract
- `htmlstar:request-start` should include `fromCache: true` if serving stale.
- `htmlstar:request-end` should include `fromCache: false` if it was a network refresh.
- `htmlstar:request-error` should include `fromCache: false`.

## Service Worker Considerations

### When SW is Helpful
- Full offline support (out of scope but enabled by SW).
- Shared cache across tabs and page reloads.
- Background revalidation and pre-caching of routes.

### Risks/Complexity
- Requires explicit SW registration and lifecycle management.
- Harder debugging and opaque failures.
- Cache invalidation becomes more complex (multiple layers).

### Proposed Approach
- Do **not** require SW for this feature.
- If a SW is present, html-star should remain compatible and avoid conflict:
  - Use predictable request headers (`X-Requested-With: htmlstar`).
  - Avoid overriding native cache headers unless explicitly configured.
- Consider a future optional integration:
  - `data-cache-storage="sw"` or `data-cache-mode="sw"` (future)
  - This would delegate caching decisions to the SW (not part of this spec).

### Recommendation
Implement smarter caching first in-process (memory/session/cache). Treat SW as an advanced optional layer later.

## Open Questions
- Should SWR “freshness” compare content hashes before swapping?
- Do we add a `data-cache-max-size` and LRU eviction policy?
- Should `data-cache-invalidate` accept regex syntax or exact prefixes only?

## Suggested Rollout Plan
1. Implement `data-cache="swr:..."` and `data-cache-storage="session"`.
2. Add cache key + vary support.
3. Add invalidation hooks for non-GET requests.
4. Document SW compatibility and leave SW delegation as future work.
