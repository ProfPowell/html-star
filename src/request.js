/**
 * request.js - HTTP requests, content swapping, and View Transitions
 *
 * Handles:
 * - URL inference from href/action/formaction
 * - Method inference from method/formmethod
 * - Fetch with proper headers
 * - Content swapping with multiple strategies
 * - View Transitions API integration
 */

import { resolve, hasAttr } from './cascade.js';
import { updateHistory } from './navigation.js';
import { getFromCache, setInCache, parseDuration } from './cache.js';
import { swapWithTransition, hasViewTransitions } from './transitions.js';

/**
 * Get URL from an element
 * Priority: data-href > href > action > formAction
 *
 * @param {HTMLElement} el
 * @returns {string|null}
 */
export function getURL(el) {
  return el.dataset.href || el.href || el.action || el.formAction || null;
}

/**
 * Get HTTP method from an element
 * Priority: data-method > method > formMethod > GET
 *
 * @param {HTMLElement} el
 * @returns {string}
 */
export function getMethod(el) {
  return (el.dataset.method || el.method || el.formMethod || 'GET').toUpperCase();
}

/**
 * Check if we should skip processing this element
 *
 * Skip conditions:
 * - Explicit opt-out (data-target="")
 * - No URL
 * - External URL (different origin)
 * - Anchor link (same page hash)
 * - Download attribute
 * - target="_blank"
 *
 * @param {HTMLElement} el
 * @param {string} url
 * @returns {boolean}
 */
export function shouldSkip(el, url) {
  // Explicit opt-out
  if (resolve(el, 'target') === '') return true;

  // No URL
  if (!url) return true;

  // URL checks
  try {
    const u = new URL(url, location.href);
    // External URL
    if (u.origin !== location.origin) return true;
    // Anchor link on same page
    if (u.hash && u.pathname === location.pathname) return true;
  } catch {
    return true;
  }

  // Download attribute
  if (el.hasAttribute('download')) return true;

  // Opens in new window
  if (el.target === '_blank') return true;

  return false;
}

/**
 * Swap content into a target element
 *
 * Strategies:
 * - inner: Replace innerHTML (default)
 * - outer: Replace entire element
 * - prepend: Insert at beginning
 * - append: Insert at end
 * - before: Insert before element
 * - after: Insert after element
 * - delete: Remove target
 * - none: Do nothing
 *
 * @param {HTMLElement} target - Target element
 * @param {string} html - HTML content to swap
 * @param {string} strategy - Swap strategy
 * @returns {Promise}
 */
export function swap(target, html, strategy = 'inner') {
  const doSwap = () => {
    switch (strategy) {
      case 'outer':
        target.outerHTML = html;
        break;
      case 'prepend':
        target.insertAdjacentHTML('afterbegin', html);
        break;
      case 'append':
      case 'beforeend':
        target.insertAdjacentHTML('beforeend', html);
        break;
      case 'before':
      case 'beforebegin':
        target.insertAdjacentHTML('beforebegin', html);
        break;
      case 'after':
      case 'afterend':
        target.insertAdjacentHTML('afterend', html);
        break;
      case 'delete':
        target.remove();
        break;
      case 'none':
        break;
      default:
        target.innerHTML = html;
    }
  };

  // Check if transitions are disabled
  const transitionsDisabled = resolve(target, 'transitions') === 'false';

  if (transitionsDisabled) {
    doSwap();
    return Promise.resolve();
  }

  // Use swapWithTransition which handles View Transitions API with CSS fallback
  return swapWithTransition(target, doSwap, {
    skipFallback: strategy === 'outer' || strategy === 'delete' // Skip fallback for element replacement
  });
}

/**
 * Extract a fragment from HTML using a selector
 *
 * @param {string} html - Full HTML response
 * @param {string} selector - CSS selector for fragment
 * @returns {string} - Extracted innerHTML or original if not found
 */
export function extractFragment(html, selector) {
  if (!selector) return html;

  const doc = new DOMParser().parseFromString(html, 'text/html');
  const fragments = doc.querySelectorAll(selector);

  if (fragments.length > 0) {
    // Return innerHTML to avoid nesting when target matches selector
    return Array.from(fragments).map(f => f.innerHTML).join('');
  }

  return html;
}

/**
 * Process out-of-band swaps
 * Elements with id attribute in response are swapped into matching elements
 *
 * @param {string} html - HTML response
 * @returns {string} - HTML with OOB elements removed
 */
export function processOOB(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const oobElements = doc.querySelectorAll('[data-oob]');

  for (const el of oobElements) {
    const id = el.id;
    if (id) {
      const target = document.getElementById(id);
      if (target) {
        const strategy = el.dataset.swap || 'outer';
        swap(target, el.outerHTML, strategy);
      }
    }
    el.remove();
  }

  return doc.body.innerHTML;
}

/**
 * Handle a request for an element
 *
 * @param {HTMLElement} el - Triggering element
 * @param {Event} e - Original event (will be prevented)
 * @param {Function} onInit - Callback to reinitialize new elements
 * @returns {Promise}
 */
export async function handleRequest(el, e, onInit) {
  const url = getURL(el);
  if (shouldSkip(el, url)) return;

  e?.preventDefault();

  // Check for confirmation
  const confirmMsg = resolve(el, 'confirm');
  if (confirmMsg && !confirm(confirmMsg)) return;

  // Resolve target
  const targetSelector = resolve(el, 'target');
  if (!targetSelector) return;

  const target = targetSelector === 'self'
    ? el
    : document.querySelector(targetSelector);

  if (!target) {
    console.warn(`htmlstar: target "${targetSelector}" not found`);
    return;
  }

  const method = getMethod(el);
  const swapStrategy = resolve(el, 'swap') || 'inner';

  // Set loading state
  el.dataset.loading = '';
  if (hasAttr(el, 'disable')) {
    el.disabled = true;
  }

  try {
    // Build request options
    const opts = {
      method,
      headers: {
        'X-Requested-With': 'htmlstar'
      }
    };

    // Parse custom headers
    const customHeaders = el.dataset.headers;
    if (customHeaders) {
      try {
        Object.assign(opts.headers, JSON.parse(customHeaders));
      } catch (e) {
        console.warn('htmlstar: Invalid headers JSON', e);
      }
    }

    // Include form data for non-GET requests
    if (method !== 'GET') {
      const form = el.closest('form');
      if (form) {
        opts.body = new FormData(form);
      }
    }

    // Include additional inputs
    const includeSelector = el.dataset.include;
    if (includeSelector) {
      const formData = opts.body || new FormData();
      const inputs = includeSelector === 'self'
        ? [el]
        : document.querySelectorAll(includeSelector);

      for (const input of inputs) {
        if (input.name) {
          formData.append(input.name, input.value);
        }
      }

      if (method === 'GET') {
        // Append to URL as query params
        const params = new URLSearchParams(formData);
        const separator = url.includes('?') ? '&' : '?';
        opts.url = url + separator + params.toString();
      } else {
        opts.body = formData;
      }
    }

    // Make request
    const finalURL = opts.url || url;

    // Check cache for GET requests
    const cacheConfig = resolve(el, 'cache');
    const cacheTTL = cacheConfig ? parseDuration(cacheConfig) : 0;
    let html;

    if (method === 'GET' && cacheTTL > 0) {
      const cached = getFromCache(finalURL, method);
      if (cached) {
        html = cached;
      }
    }

    // Fetch if not cached
    if (!html) {
      const res = await fetch(finalURL, opts);

      if (!res.ok) {
        throw new Error(res.statusText);
      }

      html = await res.text();

      // Cache GET responses
      if (method === 'GET' && cacheTTL > 0) {
        setInCache(finalURL, method, html, cacheTTL);
      }
    }

    // Process out-of-band swaps
    if (hasAttr(el, 'oob')) {
      html = processOOB(html);
    }

    // Extract fragment if specified (uses cascade)
    const selectSelector = resolve(el, 'select');
    if (selectSelector) {
      html = extractFragment(html, selectSelector);
    }

    // Save parent for outer swap (target will be detached)
    const initTarget = swapStrategy === 'outer' ? target.parentElement : target;

    // Perform swap
    target.dataset.swapping = '';
    await swap(target, html, swapStrategy);
    if (swapStrategy !== 'outer') {
      delete target.dataset.swapping;
    }

    // Auto-open dialog
    if (target.tagName === 'DIALOG' && !target.open) {
      target.showModal();
    }

    // Update history with state for back/forward navigation
    updateHistory(el, finalURL, {
      target: targetSelector,
      swap: swapStrategy
    });

    // Success state (skip for outer swap as target is detached)
    if (swapStrategy !== 'outer') {
      target.dataset.success = '';
      setTimeout(() => delete target.dataset.success, 2000);
    }

    // Reinitialize new content
    if (onInit && initTarget) {
      onInit(initTarget);
    }

  } catch (err) {
    el.dataset.error = '';
    el.dataset.errorMessage = err.message;
    target.dataset.error = '';
    console.error('htmlstar:', err);
  } finally {
    delete el.dataset.loading;
    if (hasAttr(el, 'disable')) {
      el.disabled = false;
    }
  }
}
