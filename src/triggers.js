/**
 * triggers.js - Event binding for various trigger types
 *
 * Supports:
 * - click (default for links/buttons)
 * - submit (default for forms)
 * - change (for selects/checkboxes)
 * - input (debounced, for text inputs)
 * - visible (IntersectionObserver)
 * - load (immediate on init)
 */

import { resolve, DEFAULTS } from './cascade.js';
import { handleRequest, getURL } from './request.js';

// Track initialized elements to avoid double-binding
const INIT_KEY = '_htmlstar';

/**
 * Create a debounced version of a function
 *
 * @param {Function} fn - Function to debounce
 * @param {number} ms - Delay in milliseconds
 * @returns {Function}
 */
export function debounce(fn, ms) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), ms);
  };
}

/**
 * Initialize click handlers for links and buttons
 *
 * @param {HTMLElement|Document} root - Root element to search within
 * @param {Function} onInit - Callback for reinitializing new content
 */
export function initClickTriggers(root, onInit) {
  const elements = root.querySelectorAll('a[href], button[formaction], [data-href]:not([data-trigger])');

  for (const el of elements) {
    if (el[INIT_KEY]) continue;
    el[INIT_KEY] = true;

    // Only bind if element has a target (directly or inherited)
    const target = resolve(el, 'target');
    if (!target) continue;

    el.addEventListener('click', e => handleRequest(el, e, onInit));
  }
}

/**
 * Initialize submit handlers for forms
 *
 * @param {HTMLElement|Document} root - Root element to search within
 * @param {Function} onInit - Callback for reinitializing new content
 */
export function initSubmitTriggers(root, onInit) {
  const forms = root.querySelectorAll('form[action]');

  for (const form of forms) {
    if (form[INIT_KEY]) continue;
    form[INIT_KEY] = true;

    // Only bind if form has a target
    const target = resolve(form, 'target');
    if (!target) continue;

    form.addEventListener('submit', e => handleRequest(form, e, onInit));
  }
}

/**
 * Initialize input triggers (debounced)
 *
 * @param {HTMLElement|Document} root - Root element to search within
 * @param {Function} onInit - Callback for reinitializing new content
 */
export function initInputTriggers(root, onInit) {
  const elements = root.querySelectorAll('[data-trigger="input"]');

  for (const el of elements) {
    if (el[INIT_KEY]) continue;
    el[INIT_KEY] = true;

    const debounceMs = parseInt(resolve(el, 'debounce'), 10) || DEFAULTS.debounce;
    const handler = debounce(e => handleRequest(el, e, onInit), debounceMs);

    el.addEventListener('input', handler);
  }
}

/**
 * Initialize change triggers
 *
 * @param {HTMLElement|Document} root - Root element to search within
 * @param {Function} onInit - Callback for reinitializing new content
 */
export function initChangeTriggers(root, onInit) {
  const elements = root.querySelectorAll('[data-trigger="change"]');

  for (const el of elements) {
    if (el[INIT_KEY]) continue;
    el[INIT_KEY] = true;

    el.addEventListener('change', e => handleRequest(el, e, onInit));
  }
}

/**
 * Initialize visible triggers (IntersectionObserver)
 *
 * @param {HTMLElement|Document} root - Root element to search within
 * @param {Function} onInit - Callback for reinitializing new content
 */
export function initVisibleTriggers(root, onInit) {
  const elements = root.querySelectorAll('[data-trigger="visible"]');
  if (elements.length === 0) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        handleRequest(entry.target, null, onInit);
        observer.unobserve(entry.target);
      }
    }
  }, {
    rootMargin: '100px' // Trigger slightly before visible
  });

  for (const el of elements) {
    if (el[INIT_KEY]) continue;
    el[INIT_KEY] = true;
    observer.observe(el);
  }
}

/**
 * Initialize load triggers (immediate)
 *
 * @param {HTMLElement|Document} root - Root element to search within
 * @param {Function} onInit - Callback for reinitializing new content
 */
export function initLoadTriggers(root, onInit) {
  const elements = root.querySelectorAll('[data-trigger="load"]');

  for (const el of elements) {
    if (el[INIT_KEY]) continue;
    el[INIT_KEY] = true;

    // Execute immediately
    handleRequest(el, null, onInit);
  }
}

/**
 * Initialize all trigger types
 *
 * @param {HTMLElement|Document} root - Root element to search within
 * @param {Function} onInit - Callback for reinitializing new content
 */
export function initTriggers(root, onInit) {
  initClickTriggers(root, onInit);
  initSubmitTriggers(root, onInit);
  initInputTriggers(root, onInit);
  initChangeTriggers(root, onInit);
  initVisibleTriggers(root, onInit);
  initLoadTriggers(root, onInit);
}
