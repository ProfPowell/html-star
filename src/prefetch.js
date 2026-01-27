/**
 * prefetch.js - Prefetch links on hover
 *
 * Preloads content when user hovers over links to improve perceived performance.
 * Uses the cache module to store prefetched content.
 */

import { resolve } from './cascade.js';
import { getURL, shouldSkip, getMethod } from './request.js';
import { setInCache, getFromCache, parseDuration } from './cache.js';

const INIT_KEY = '_htmlstarPrefetch';

/**
 * Set of URLs currently being prefetched (to avoid duplicate requests)
 */
const prefetching = new Set();

/**
 * Prefetch a URL and store in cache
 *
 * @param {string} url
 * @param {number} ttl - Cache TTL in milliseconds
 * @returns {Promise<void>}
 */
async function prefetchURL(url, ttl) {
  // Skip if already in cache
  if (getFromCache(url, 'GET')) return;

  // Skip if already prefetching
  if (prefetching.has(url)) return;

  prefetching.add(url);

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'X-Requested-With': 'htmlstar',
        'Purpose': 'prefetch'
      },
      priority: 'low'
    });

    if (res.ok) {
      const html = await res.text();
      setInCache(url, 'GET', html, ttl);
    }
  } catch {
    // Silently fail - prefetch is best-effort
  } finally {
    prefetching.delete(url);
  }
}

/**
 * Handle mouseenter event for prefetching
 *
 * @param {HTMLElement} el
 */
function handleMouseEnter(el) {
  const url = getURL(el);
  if (!url) return;

  // Only prefetch GET requests
  if (getMethod(el) !== 'GET') return;

  // Check if should skip (external, download, etc.)
  if (shouldSkip(el, url)) return;

  // Get prefetch config
  const prefetchConfig = resolve(el, 'prefetch');
  if (prefetchConfig === 'false' || prefetchConfig === '') return;

  // Determine TTL (default 5 minutes for prefetch)
  const cacheConfig = resolve(el, 'cache') || '5m';
  const ttl = parseDuration(cacheConfig);

  if (ttl > 0) {
    prefetchURL(url, ttl);
  }
}

/**
 * Initialize prefetch listeners on elements
 *
 * @param {HTMLElement|Document} root
 */
export function initPrefetch(root = document) {
  // Find elements that could trigger requests
  const selector = 'a[href], [data-href]';
  const elements = root === document
    ? document.querySelectorAll(selector)
    : root.matches?.(selector)
      ? [root, ...root.querySelectorAll(selector)]
      : root.querySelectorAll(selector);

  for (const el of elements) {
    // Skip if already initialized
    if (el[INIT_KEY]) continue;
    el[INIT_KEY] = true;

    // Check if prefetch is enabled for this element (via cascade)
    // We still add the listener to check at hover time (config may cascade)
    el.addEventListener('mouseenter', () => handleMouseEnter(el), { once: false });
  }
}

/**
 * Manually prefetch a URL
 *
 * @param {string} url
 * @param {string|number} ttl - TTL string (e.g., "5m") or milliseconds
 * @returns {Promise<void>}
 */
export function prefetch(url, ttl = '5m') {
  const ttlMs = typeof ttl === 'string' ? parseDuration(ttl) : ttl;
  return prefetchURL(url, ttlMs);
}
