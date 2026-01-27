import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';

// Set up a fresh DOM for each test
let dom;
function setupDOM() {
  dom = new JSDOM('<!DOCTYPE html><html><body><div id="app"></div></body></html>', {
    url: 'http://localhost'
  });
  global.document = dom.window.document;
  global.window = dom.window;
}

describe('transitions.js', () => {
  beforeEach(() => {
    vi.resetModules();
    setupDOM();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('hasViewTransitions', () => {
    it('returns false when startViewTransition is not available', async () => {
      const { hasViewTransitions } = await import('../src/transitions.js');
      expect(hasViewTransitions()).toBe(false);
    });

    it('returns true when startViewTransition is available', async () => {
      document.startViewTransition = vi.fn();
      const { hasViewTransitions } = await import('../src/transitions.js');
      expect(hasViewTransitions()).toBe(true);
    });
  });

  describe('swapWithTransition', () => {
    it('performs swap without transitions when skipFallback is true', async () => {
      const { swapWithTransition } = await import('../src/transitions.js');
      const target = document.getElementById('app');
      const doSwap = vi.fn();

      await swapWithTransition(target, doSwap, { skipFallback: true });

      expect(doSwap).toHaveBeenCalled();
      expect(target.classList.contains('htmlstar-swapping')).toBe(false);
    });

    it('adds swapping class during transition', async () => {
      const { swapWithTransition } = await import('../src/transitions.js');
      const target = document.getElementById('app');
      const doSwap = vi.fn();

      // Use a very short duration for testing
      const promise = swapWithTransition(target, doSwap, { duration: 10 });

      // Check swapping class is added immediately
      expect(target.classList.contains('htmlstar-swapping')).toBe(true);

      // Wait for the swap to complete
      await promise;

      // Classes should be cleaned up after completion
      expect(target.classList.contains('htmlstar-swapping')).toBe(false);
      expect(target.classList.contains('htmlstar-settling')).toBe(false);
      expect(doSwap).toHaveBeenCalled();
    });

    it('uses View Transitions API when available', async () => {
      const finishedPromise = Promise.resolve();
      document.startViewTransition = vi.fn(() => ({
        finished: finishedPromise
      }));

      const { swapWithTransition } = await import('../src/transitions.js');
      const target = document.getElementById('app');
      const doSwap = vi.fn();

      await swapWithTransition(target, doSwap);

      expect(document.startViewTransition).toHaveBeenCalledWith(doSwap);
    });
  });

  describe('setTransitionName / clearTransitionName', () => {
    it('sets view-transition-name on element', async () => {
      const { setTransitionName, clearTransitionName } = await import('../src/transitions.js');
      const el = document.createElement('div');

      setTransitionName(el, 'my-element');
      expect(el.style.viewTransitionName).toBe('my-element');

      clearTransitionName(el);
      expect(el.style.viewTransitionName).toBe('');
    });
  });

  describe('injectDefaultStyles', () => {
    it('injects CSS styles into document head', async () => {
      const { injectDefaultStyles } = await import('../src/transitions.js');

      expect(document.getElementById('htmlstar-transitions-css')).toBeNull();

      injectDefaultStyles();

      const style = document.getElementById('htmlstar-transitions-css');
      expect(style).not.toBeNull();
      expect(style.textContent).toContain('htmlstar-swapping');
      expect(style.textContent).toContain('htmlstar-settling');
    });

    it('does not inject styles twice', async () => {
      const { injectDefaultStyles } = await import('../src/transitions.js');

      injectDefaultStyles();
      injectDefaultStyles();

      const styles = document.querySelectorAll('#htmlstar-transitions-css');
      expect(styles.length).toBe(1);
    });
  });
});
