/**
 * navigation.js - Navigation API abstraction with History API fallback
 *
 * Handles:
 * - Feature detection for Navigation API
 * - Unified history updates with state
 * - Back/forward navigation with content restoration
 * - Fallback to History API for older browsers
 */

import { swap } from './request.js';
import { hasAttr } from './cascade.js';

/**
 * Feature detection for Navigation API
 * @type {boolean}
 */
export const hasNavigationAPI = typeof window !== 'undefined'
  && 'navigation' in window;

/**
 * Reference to the onInit callback for reinitializing content
 * @type {Function|null}
 */
let initCallback = null;

/**
 * Update browser history with state
 *
 * For forward navigation (push/replace after content swap), we use History API
 * directly since the content swap has already happened. Navigation API's navigate()
 * would trigger a new navigation event which we don't want.
 *
 * Navigation API is only used for intercepting back/forward (traverse) navigation.
 *
 * @param {HTMLElement} el - Triggering element
 * @param {string} url - URL to navigate to
 * @param {Object} state - State to store with navigation
 * @param {string} state.target - Target selector
 * @param {string} state.swap - Swap strategy
 */
export function updateHistory(el, url, state) {
  const historyState = {
    ...state,
    scrollY: window.scrollY,
    timestamp: Date.now(),
    htmlStar: true  // Mark as html-star navigation for traverse detection
  };

  // Always use History API for forward navigation (push/replace)
  // Content swap has already happened, we just need to update URL and state
  if (hasAttr(el, 'push')) {
    history.pushState(historyState, '', url);
  } else if (hasAttr(el, 'replace')) {
    history.replaceState(historyState, '', url);
  }
}

/**
 * Handle back/forward navigation (traverse)
 *
 * @param {string} url - Destination URL
 * @param {Object} state - Stored state
 * @returns {Promise}
 */
async function handleTraverse(url, state) {
  if (!state?.htmlStar || !state?.target) {
    // Not an html-star navigation or no target, fall back to reload
    location.reload();
    return;
  }

  try {
    const response = await fetch(url, {
      headers: { 'X-Requested-With': 'htmlstar' }
    });

    if (!response.ok) {
      throw new Error(response.statusText);
    }

    const html = await response.text();
    const target = document.querySelector(state.target);

    if (target) {
      await swap(target, html, state.swap || 'inner');

      // Restore scroll position
      if (typeof state.scrollY === 'number') {
        window.scrollTo(0, state.scrollY);
      }

      // Reinitialize new content
      if (initCallback) {
        initCallback(target);
      }
    }
  } catch (err) {
    console.error('htmlstar: navigation error', err);
    // Fall back to reload on error
    location.reload();
  }
}

/**
 * Initialize modern Navigation API handler
 */
function initModern() {
  navigation.addEventListener('navigate', (event) => {
    // Only handle traverse (back/forward)
    if (event.navigationType !== 'traverse') return;
    if (!event.canIntercept) return;

    const state = event.destination.getState();
    if (!state?.htmlStar || !state?.target) return; // Not an html-star navigation

    event.intercept({
      scroll: 'after-transition',
      focusReset: 'after-transition',
      async handler() {
        await handleTraverse(event.destination.url, state);
      }
    });
  });
}

/**
 * Initialize legacy History API handler
 */
function initLegacy() {
  window.addEventListener('popstate', async (event) => {
    await handleTraverse(location.href, event.state);
  });
}

/**
 * Initialize navigation handling
 * Sets up either Navigation API or History API popstate listener
 *
 * @param {Function} onInit - Callback to reinitialize new content
 */
export function initNavigation(onInit) {
  initCallback = onInit;

  if (hasNavigationAPI) {
    initModern();
  } else {
    initLegacy();
  }
}
