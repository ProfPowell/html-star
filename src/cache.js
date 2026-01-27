/**
 * cache.js - Request response caching
 *
 * Provides in-memory caching for fetch responses with configurable TTL.
 * Supports time-based expiration and manual invalidation.
 */

/**
 * Parse duration string to milliseconds
 * Supports: 30s, 5m, 1h, 1d
 *
 * @param {string} duration - Duration string
 * @returns {number} - Milliseconds
 */
export function parseDuration(duration) {
  if (!duration || duration === 'false') return 0;
  if (duration === 'true') return 5 * 60 * 1000; // Default 5 minutes

  const match = duration.match(/^(\d+)(s|m|h|d)?$/);
  if (!match) return 0;

  const value = parseInt(match[1], 10);
  const unit = match[2] || 's';

  switch (unit) {
    case 's': return value * 1000;
    case 'm': return value * 60 * 1000;
    case 'h': return value * 60 * 60 * 1000;
    case 'd': return value * 24 * 60 * 60 * 1000;
    default: return value * 1000;
  }
}

/**
 * Cache storage
 * Key: URL + method
 * Value: { html, timestamp, ttl }
 */
const cache = new Map();

/**
 * Generate cache key from URL and method
 *
 * @param {string} url
 * @param {string} method
 * @returns {string}
 */
function getCacheKey(url, method = 'GET') {
  return `${method}:${url}`;
}

/**
 * Get cached response if valid
 *
 * @param {string} url
 * @param {string} method
 * @returns {string|null} - Cached HTML or null if not found/expired
 */
export function getFromCache(url, method = 'GET') {
  const key = getCacheKey(url, method);
  const entry = cache.get(key);

  if (!entry) return null;

  // Check expiration
  if (Date.now() > entry.timestamp + entry.ttl) {
    cache.delete(key);
    return null;
  }

  return entry.html;
}

/**
 * Store response in cache
 *
 * @param {string} url
 * @param {string} method
 * @param {string} html
 * @param {number} ttl - Time to live in milliseconds
 */
export function setInCache(url, method, html, ttl) {
  if (ttl <= 0) return;

  const key = getCacheKey(url, method);
  cache.set(key, {
    html,
    timestamp: Date.now(),
    ttl
  });
}

/**
 * Invalidate a specific cache entry
 *
 * @param {string} url
 * @param {string} method
 */
export function invalidateCache(url, method = 'GET') {
  cache.delete(getCacheKey(url, method));
}

/**
 * Invalidate all cache entries matching a URL pattern
 *
 * @param {string|RegExp} pattern - URL pattern to match
 */
export function invalidateCacheByPattern(pattern) {
  const regex = typeof pattern === 'string' ? new RegExp(pattern) : pattern;

  for (const key of cache.keys()) {
    const url = key.replace(/^[A-Z]+:/, ''); // Remove method prefix
    if (regex.test(url)) {
      cache.delete(key);
    }
  }
}

/**
 * Clear entire cache
 */
export function clearCache() {
  cache.clear();
}

/**
 * Get cache statistics
 *
 * @returns {{ size: number, keys: string[] }}
 */
export function getCacheStats() {
  return {
    size: cache.size,
    keys: Array.from(cache.keys())
  };
}
