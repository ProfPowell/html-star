import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { hasNavigationAPI, updateHistory, initNavigation } from '../src/navigation.js';

describe('navigation.js', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
    vi.restoreAllMocks();
  });

  describe('hasNavigationAPI', () => {
    it('should be a boolean', () => {
      expect(typeof hasNavigationAPI).toBe('boolean');
    });

    it('should detect Navigation API availability', () => {
      // In jsdom, Navigation API is not available
      expect(hasNavigationAPI).toBe(false);
    });
  });

  describe('updateHistory()', () => {
    beforeEach(() => {
      vi.spyOn(history, 'pushState');
      vi.spyOn(history, 'replaceState');
    });

    it('should call pushState when element has data-push', () => {
      container.innerHTML = '<a href="/test" data-push>Link</a>';
      const el = container.querySelector('a');

      updateHistory(el, '/test', { target: '#main', swap: 'inner' });

      expect(history.pushState).toHaveBeenCalled();
      const [state, , url] = history.pushState.mock.calls[0];
      expect(url).toBe('/test');
      expect(state.target).toBe('#main');
      expect(state.swap).toBe('inner');
      expect(state.htmlStar).toBe(true);
      expect(typeof state.scrollY).toBe('number');
      expect(typeof state.timestamp).toBe('number');
    });

    it('should call replaceState when element has data-replace', () => {
      container.innerHTML = '<a href="/test" data-replace>Link</a>';
      const el = container.querySelector('a');

      updateHistory(el, '/test', { target: '#main', swap: 'outer' });

      expect(history.replaceState).toHaveBeenCalled();
      const [state, , url] = history.replaceState.mock.calls[0];
      expect(url).toBe('/test');
      expect(state.target).toBe('#main');
      expect(state.swap).toBe('outer');
    });

    it('should not call history methods without data-push or data-replace', () => {
      container.innerHTML = '<a href="/test">Link</a>';
      const el = container.querySelector('a');

      updateHistory(el, '/test', { target: '#main' });

      expect(history.pushState).not.toHaveBeenCalled();
      expect(history.replaceState).not.toHaveBeenCalled();
    });

    it('should include scrollY in state', () => {
      // Mock scrollY
      Object.defineProperty(window, 'scrollY', { value: 500, writable: true });

      container.innerHTML = '<a href="/test" data-push>Link</a>';
      const el = container.querySelector('a');

      updateHistory(el, '/test', { target: '#main' });

      const [state] = history.pushState.mock.calls[0];
      expect(state.scrollY).toBe(500);
    });
  });

  describe('initNavigation()', () => {
    it('should set up popstate listener in legacy mode', () => {
      const addEventListenerSpy = vi.spyOn(window, 'addEventListener');

      initNavigation(() => {});

      expect(addEventListenerSpy).toHaveBeenCalledWith('popstate', expect.any(Function));
    });

    it('should accept an onInit callback', () => {
      const onInit = vi.fn();

      // Should not throw
      expect(() => initNavigation(onInit)).not.toThrow();
    });
  });

  describe('popstate handling (legacy)', () => {
    it('should handle popstate with no target by attempting reload', async () => {
      // We can't mock location.reload in jsdom, but we can verify
      // the fetch is NOT called when there's no target state
      const fetchSpy = vi.spyOn(global, 'fetch');

      // Initialize navigation
      initNavigation(() => {});

      // Simulate popstate with no state
      const event = new PopStateEvent('popstate', { state: null });
      window.dispatchEvent(event);

      // Give async handler time to run
      await new Promise(resolve => setTimeout(resolve, 10));

      // Fetch should NOT be called when there's no target
      expect(fetchSpy).not.toHaveBeenCalled();
    });

    it('should fetch and swap content when state has target and htmlStar marker', async () => {
      container.innerHTML = '<div id="main">Original</div>';

      const fetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue({
        ok: true,
        text: () => Promise.resolve('<p>New content</p>')
      });

      const onInit = vi.fn();
      initNavigation(onInit);

      // Simulate popstate with html-star state
      const event = new PopStateEvent('popstate', {
        state: { target: '#main', swap: 'inner', htmlStar: true }
      });
      window.dispatchEvent(event);

      // Give async handler time to run
      await new Promise(resolve => setTimeout(resolve, 50));

      expect(fetchSpy).toHaveBeenCalled();
    });
  });
});
