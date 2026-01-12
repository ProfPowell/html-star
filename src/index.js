/**
 * html++ v2
 * A platform-native hypermedia framework for modern browsers
 *
 * @version 0.2.0
 * @license MIT
 */

import { resolve, hasAttr, resolveAll, DEFAULTS } from './cascade.js';
import { getConfig, clearConfigCache } from './config.js';
import { swap, handleRequest, getURL, getMethod, shouldSkip } from './request.js';
import { initTriggers, debounce } from './triggers.js';
import { initPersistence, clearPersisted, clearPersistedByPrefix } from './state.js';
import { initSSE, initPolling, closeSSE, closeAllSSE, stopPolling } from './sse.js';

/**
 * Initialize html++ on a root element
 * Called automatically on DOMContentLoaded, and after swaps
 *
 * @param {HTMLElement|Document} root - Root element to initialize
 */
function init(root = document) {
  // Initialize all trigger types
  initTriggers(root, init);

  // Initialize persistence
  initPersistence(root);

  // Initialize SSE and polling
  initSSE(root);
  initPolling(root, init);
}

/**
 * Handle browser back/forward navigation
 * Reloads the page to ensure correct state
 */
function handlePopState() {
  location.reload();
}

/**
 * Auto-initialize when DOM is ready
 */
function autoInit() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }

  // Handle back/forward navigation
  window.addEventListener('popstate', handlePopState);
}

// Auto-initialize
autoInit();

// Export public API
const HPP = {
  // Core
  init,
  resolve,
  hasAttr,
  resolveAll,
  swap,

  // Config
  getConfig,
  clearConfigCache,

  // Request helpers
  getURL,
  getMethod,
  shouldSkip,
  handleRequest,

  // Utilities
  debounce,

  // State
  clearPersisted,
  clearPersistedByPrefix,

  // SSE
  closeSSE,
  closeAllSSE,
  stopPolling,

  // Version
  version: '0.2.0',

  // Defaults (read-only reference)
  DEFAULTS: Object.freeze({ ...DEFAULTS })
};

// Expose globally for non-module usage
if (typeof window !== 'undefined') {
  window.HPP = HPP;
}

export default HPP;
export {
  init,
  resolve,
  hasAttr,
  resolveAll,
  swap,
  getConfig,
  clearConfigCache,
  getURL,
  getMethod,
  shouldSkip,
  handleRequest,
  debounce,
  clearPersisted,
  clearPersistedByPrefix,
  closeSSE,
  closeAllSSE,
  stopPolling,
  DEFAULTS
};
