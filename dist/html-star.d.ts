/**
 * html★ (htmlstar)
 * A platform-native hypermedia framework for modern browsers
 *
 * @version 0.5.0
 * @license MIT
 */

// --- Cascade ---

/** Built-in default values for cascading attributes */
export const DEFAULTS: Readonly<{
  swap: string;
  transitions: string;
  debounce: number;
}>;

/**
 * Resolve an attribute value by walking up the DOM tree.
 * Priority (lowest to highest): defaults → config → ancestors → element
 */
export function resolve(el: HTMLElement, attr: string): string | null;

/**
 * Check if an attribute has a truthy value (present or not "false")
 */
export function hasAttr(el: HTMLElement, attr: string): boolean;

/**
 * Resolve all relevant attributes for an element
 */
export function resolveAll(el: HTMLElement): Record<string, string>;

// --- Config ---

interface HTMLStarConfig {
  defaults: Record<string, string>;
  selectors: Record<string, Record<string, string>>;
}

/** Get merged configuration from meta tags and JSON config blocks */
export function getConfig(refresh?: boolean): HTMLStarConfig;

/** Clear cached configuration */
export function clearConfigCache(): void;

// --- Request ---

/** Get URL from an element (data-href > href > action > formAction) */
export function getURL(el: HTMLElement): string | null;

/** Get HTTP method from an element (data-method > method > formMethod > GET) */
export function getMethod(el: HTMLElement): string;

/** Check if processing should be skipped for this element */
export function shouldSkip(el: HTMLElement, url: string): boolean;

/**
 * Swap content into a target element using the specified strategy.
 * Strategies: inner, outer, prepend, append, before, after, delete, none
 */
export function swap(target: HTMLElement, html: string, strategy?: string): Promise<void>;

/**
 * Handle a request for an element.
 * Fetches content, manages cache, swaps into target, and handles loading/error states.
 */
export function handleRequest(
  el: HTMLElement,
  e: Event | null,
  onInit?: (root: HTMLElement) => void
): Promise<void>;

/** Register a custom swap strategy */
export function registerSwapStrategy(
  name: string,
  handler: (target: HTMLElement, html: string, context?: { strategy: string }) => void
): void;

/** Unregister a custom swap strategy */
export function unregisterSwapStrategy(name: string): void;

// --- Triggers ---

/** Create a debounced version of a function */
export function debounce<T extends (...args: any[]) => any>(fn: T, ms: number): T;

// --- State ---

/** Clear persisted value for an element */
export function clearPersisted(el: HTMLElement): void;

/** Clear all persisted values matching a prefix */
export function clearPersistedByPrefix(prefix: string, scope?: 'local' | 'session'): void;

// --- SSE ---

/** Close an SSE connection for an element */
export function closeSSE(el: HTMLElement): void;

/** Close all active SSE connections */
export function closeAllSSE(): void;

/** Stop polling for an element */
export function stopPolling(el: HTMLElement): void;

// --- Navigation ---

/** Whether the Navigation API is available */
export const hasNavigationAPI: boolean;

/** Update browser history based on element attributes */
export function updateHistory(
  el: HTMLElement,
  url: string,
  state: { target: string; swap: string; select?: string }
): void;

// --- Prefetch ---

/** Manually prefetch a URL and store in cache */
export function prefetch(url: string, ttl?: string | number): Promise<void>;

// --- Cache ---

interface CacheEntry {
  html: string;
  isStale: boolean;
}

interface CacheOptions {
  allowStale?: boolean;
  storage?: 'memory' | 'session';
}

interface CacheConfig {
  ttl: number;
  swr: boolean;
}

interface CacheStats {
  size: number;
  keys: string[];
}

/** Parse a duration string (e.g. "30s", "5m", "1h", "1d") to milliseconds */
export function parseDuration(duration: string | number | boolean | null | undefined): number;

/** Parse a cache config string (e.g. "5m", "swr:5m", "swr") */
export function parseCacheConfig(config: string | null | undefined): CacheConfig;

/** Get cached response if valid */
export function getFromCache(
  url: string,
  method?: string,
  options?: CacheOptions
): CacheEntry | null;

/** Store response in cache */
export function setInCache(
  url: string,
  method: string,
  html: string,
  ttl: number,
  storage?: 'memory' | 'session'
): void;

/** Invalidate a specific cache entry */
export function invalidateCache(url: string, method?: string): void;

/** Invalidate all cache entries matching a URL pattern */
export function invalidateCacheByPattern(pattern: string | RegExp): void;

/** Clear entire cache (memory and sessionStorage) */
export function clearCache(): void;

/** Get cache statistics */
export function getCacheStats(): CacheStats;

// --- Transitions ---

/** Check if the View Transitions API is available */
export function hasViewTransitions(): boolean;

/** Perform a swap wrapped in a View Transition (or CSS fallback) */
export function swapWithTransition(
  target: HTMLElement,
  doSwap: () => void,
  options?: { duration?: number; skipFallback?: boolean }
): Promise<void>;

/** Set a view-transition-name on an element */
export function setTransitionName(el: HTMLElement, name: string): void;

/** Clear the view-transition-name from an element */
export function clearTransitionName(el: HTMLElement): void;

/** Inject default View Transition CSS styles */
export function injectDefaultStyles(): void;

// --- Init ---

/** Initialize htmlstar on a root element */
export function init(root?: HTMLElement | Document): void;

// --- Default export ---

interface HTMLStar {
  // Core
  init: typeof init;
  resolve: typeof resolve;
  hasAttr: typeof hasAttr;
  resolveAll: typeof resolveAll;
  swap: typeof swap;

  // Config
  getConfig: typeof getConfig;
  clearConfigCache: typeof clearConfigCache;

  // Request
  getURL: typeof getURL;
  getMethod: typeof getMethod;
  shouldSkip: typeof shouldSkip;
  handleRequest: typeof handleRequest;
  registerSwapStrategy: typeof registerSwapStrategy;
  unregisterSwapStrategy: typeof unregisterSwapStrategy;

  // Utilities
  debounce: typeof debounce;

  // State
  clearPersisted: typeof clearPersisted;
  clearPersistedByPrefix: typeof clearPersistedByPrefix;

  // SSE
  closeSSE: typeof closeSSE;
  closeAllSSE: typeof closeAllSSE;
  stopPolling: typeof stopPolling;

  // Navigation
  hasNavigationAPI: typeof hasNavigationAPI;
  updateHistory: typeof updateHistory;

  // Prefetch
  prefetch: typeof prefetch;

  // Cache
  getFromCache: typeof getFromCache;
  setInCache: typeof setInCache;
  invalidateCache: typeof invalidateCache;
  invalidateCacheByPattern: typeof invalidateCacheByPattern;
  clearCache: typeof clearCache;
  getCacheStats: typeof getCacheStats;
  parseDuration: typeof parseDuration;
  parseCacheConfig: typeof parseCacheConfig;

  // Transitions
  hasViewTransitions: typeof hasViewTransitions;
  swapWithTransition: typeof swapWithTransition;
  setTransitionName: typeof setTransitionName;
  clearTransitionName: typeof clearTransitionName;
  injectDefaultStyles: typeof injectDefaultStyles;

  // Version
  version: string;

  // Defaults
  DEFAULTS: typeof DEFAULTS;
}

declare const htmlstar: HTMLStar;
export default htmlstar;

// Global augmentation for non-module usage
declare global {
  interface Window {
    htmlstar: HTMLStar;
  }
}
