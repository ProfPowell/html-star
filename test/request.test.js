import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  getURL,
  getMethod,
  shouldSkip,
  swap,
  extractFragment,
  handleRequest,
  registerSwapStrategy,
  unregisterSwapStrategy
} from '../src/request.js';
import { setInCache, clearCache } from '../src/cache.js';

describe('request.js', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
    vi.restoreAllMocks();
    clearCache();
  });

  describe('getURL()', () => {
    it('should get URL from href attribute', () => {
      container.innerHTML = '<a href="/users">Link</a>';
      const el = container.querySelector('a');
      expect(getURL(el)).toBe('http://localhost:3000/users');
    });

    it('should get URL from action attribute', () => {
      container.innerHTML = '<form action="/submit"></form>';
      const el = container.querySelector('form');
      expect(getURL(el)).toBe('http://localhost:3000/submit');
    });

    it('should get URL from data-href attribute', () => {
      container.innerHTML = '<div data-href="/api/data">Div</div>';
      const el = container.querySelector('div');
      expect(getURL(el)).toBe('/api/data');
    });

    it('should prefer data-href over href', () => {
      container.innerHTML = '<a href="/users" data-href="/api/users">Link</a>';
      const el = container.querySelector('a');
      expect(getURL(el)).toBe('/api/users');
    });

    it('should return null for element without URL', () => {
      container.innerHTML = '<div>Div</div>';
      const el = container.querySelector('div');
      expect(getURL(el)).toBe(null);
    });
  });

  describe('getMethod()', () => {
    it('should default to GET', () => {
      container.innerHTML = '<a href="/test">Link</a>';
      const el = container.querySelector('a');
      expect(getMethod(el)).toBe('GET');
    });

    it('should get method from form method attribute', () => {
      container.innerHTML = '<form action="/submit" method="post"></form>';
      const el = container.querySelector('form');
      expect(getMethod(el)).toBe('POST');
    });

    it('should get method from data-method attribute', () => {
      container.innerHTML = '<a href="/delete" data-method="delete">Delete</a>';
      const el = container.querySelector('a');
      expect(getMethod(el)).toBe('DELETE');
    });

    it('should uppercase the method', () => {
      container.innerHTML = '<a href="/test" data-method="put">Put</a>';
      const el = container.querySelector('a');
      expect(getMethod(el)).toBe('PUT');
    });
  });

  describe('shouldSkip()', () => {
    it('should skip external URLs', () => {
      container.innerHTML = '<a href="https://external.com/page" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, 'https://external.com/page')).toBe(true);
    });

    it('should skip anchor links on same page', () => {
      container.innerHTML = '<a href="#section" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '#section')).toBe(true);
    });

    it('should not skip anchor links when search differs', () => {
      window.history.replaceState({}, '', '/page?tab=1');
      container.innerHTML = '<a href="/page?tab=2#section" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '/page?tab=2#section')).toBe(false);
    });

    it('should skip anchor links when pathname and search match', () => {
      window.history.replaceState({}, '', '/page?tab=1');
      container.innerHTML = '<a href="/page?tab=1#section" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '/page?tab=1#section')).toBe(true);
    });

    it('should skip download links', () => {
      container.innerHTML = '<a href="/file.pdf" download data-target="#main">Download</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '/file.pdf')).toBe(true);
    });

    it('should skip target="_blank" links', () => {
      container.innerHTML = '<a href="/page" target="_blank" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '/page')).toBe(true);
    });

    it('should skip elements with data-target=""', () => {
      container.innerHTML = '<a href="/page" data-target="">Link</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '/page')).toBe(true);
    });

    it('should skip when URL is null', () => {
      container.innerHTML = '<div data-target="#main">Div</div>';
      const el = container.querySelector('div');
      expect(shouldSkip(el, null)).toBe(true);
    });

    it('should skip non-GET without form or include', () => {
      container.innerHTML = '<a href="/delete" data-target="#main" data-method="delete">Delete</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '/delete')).toBe(true);
    });

    it('should not skip non-GET with include', () => {
      container.innerHTML = '<a href="/delete" data-target="#main" data-method="delete" data-include="self">Delete</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '/delete')).toBe(false);
    });

    it('should not skip valid internal URLs', () => {
      container.innerHTML = '<a href="/users" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(shouldSkip(el, '/users')).toBe(false);
    });
  });

  describe('swap()', () => {
    it('should swap innerHTML by default', async () => {
      container.innerHTML = '<div id="target">Old content</div>';
      const target = container.querySelector('#target');

      await swap(target, '<p>New content</p>', 'inner');

      expect(target.innerHTML).toBe('<p>New content</p>');
    });

    it('should swap outerHTML with "outer" strategy', async () => {
      container.innerHTML = '<div id="target">Old content</div>';
      const target = container.querySelector('#target');

      await swap(target, '<span id="new">New content</span>', 'outer');

      expect(container.querySelector('#new')).not.toBe(null);
      expect(container.querySelector('#target')).toBe(null);
    });

    it('should prepend with "prepend" strategy', async () => {
      container.innerHTML = '<ul id="target"><li>Existing</li></ul>';
      const target = container.querySelector('#target');

      await swap(target, '<li>New</li>', 'prepend');

      expect(target.children[0].textContent).toBe('New');
      expect(target.children[1].textContent).toBe('Existing');
    });

    it('should append with "append" strategy', async () => {
      container.innerHTML = '<ul id="target"><li>Existing</li></ul>';
      const target = container.querySelector('#target');

      await swap(target, '<li>New</li>', 'append');

      expect(target.children[0].textContent).toBe('Existing');
      expect(target.children[1].textContent).toBe('New');
    });

    it('should insert before with "before" strategy', async () => {
      container.innerHTML = '<div id="target">Target</div>';
      const target = container.querySelector('#target');

      await swap(target, '<p>Before</p>', 'before');

      expect(container.children[0].tagName).toBe('P');
      expect(container.children[1].id).toBe('target');
    });

    it('should insert after with "after" strategy', async () => {
      container.innerHTML = '<div id="target">Target</div>';
      const target = container.querySelector('#target');

      await swap(target, '<p>After</p>', 'after');

      expect(container.children[0].id).toBe('target');
      expect(container.children[1].tagName).toBe('P');
    });

    it('should remove element with "delete" strategy', async () => {
      container.innerHTML = '<div id="target">Target</div>';
      const target = container.querySelector('#target');

      await swap(target, '', 'delete');

      expect(container.querySelector('#target')).toBe(null);
    });

    it('should do nothing with "none" strategy', async () => {
      container.innerHTML = '<div id="target">Original</div>';
      const target = container.querySelector('#target');

      await swap(target, 'New content', 'none');

      expect(target.innerHTML).toBe('Original');
    });

    it('should use custom swap strategy when registered', async () => {
      container.innerHTML = '<div id="target">Original</div>';
      const target = container.querySelector('#target');

      registerSwapStrategy('custom', (el, html) => {
        el.dataset.custom = html;
      });

      await swap(target, 'Custom Content', 'custom');

      expect(target.dataset.custom).toBe('Custom Content');

      unregisterSwapStrategy('custom');
    });
  });

  describe('extractFragment()', () => {
    it('should extract fragment by selector', () => {
      const html = '<html><body><div id="main"><p>Content</p></div><div id="sidebar">Side</div></body></html>';
      const result = extractFragment(html, '#main');

      // Returns innerHTML of matched element(s) to avoid nesting
      expect(result).toBe('<p>Content</p>');
    });

    it('should return original if selector not found', () => {
      const html = '<div>Content</div>';
      const result = extractFragment(html, '#nonexistent');

      expect(result).toBe(html);
    });

    it('should return original if no selector provided', () => {
      const html = '<div>Content</div>';
      const result = extractFragment(html, null);

      expect(result).toBe(html);
    });
  });

  describe('handleRequest()', () => {
    it('should dispatch request lifecycle events and manage aria', async () => {
      container.innerHTML = `
        <a href="/test" data-target="#main" data-disable>Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');
      const target = container.querySelector('#main');

      const events = [];
      el.addEventListener('htmlstar:request-start', (e) => events.push(e));
      el.addEventListener('htmlstar:request-end', (e) => events.push(e));

      let resolveFetch;
      global.fetch = vi.fn(() => new Promise((resolve) => {
        resolveFetch = resolve;
      }));

      const requestPromise = handleRequest(el, new Event('click'), () => {});

      expect(el.getAttribute('aria-busy')).toBe('true');
      expect(el.getAttribute('aria-disabled')).toBe('true');
      expect(target.getAttribute('aria-busy')).toBe('true');

      resolveFetch({
        ok: true,
        status: 200,
        headers: new Headers(),
        text: () => Promise.resolve('<p>OK</p>')
      });

      await requestPromise;

      expect(el.getAttribute('aria-busy')).toBe(null);
      expect(el.getAttribute('aria-disabled')).toBe(null);
      expect(target.getAttribute('aria-busy')).toBe(null);

      expect(events.map(e => e.type)).toEqual(['htmlstar:request-start', 'htmlstar:request-end']);
      expect(events[0].detail.url).toContain('/test');
      expect(events[0].detail.method).toBe('GET');
      expect(events[0].detail.target).toBe('#main');
    });

    it('should dispatch error event on failure', async () => {
      container.innerHTML = `
        <a href="/fail" data-target="#main">Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');
      const target = container.querySelector('#main');

      const events = [];
      el.addEventListener('htmlstar:request-error', (e) => events.push(e));

      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        headers: new Headers(),
        text: () => Promise.resolve('Error')
      });

      await handleRequest(el, new Event('click'), () => {});

      expect(events).toHaveLength(1);
      expect(el.dataset.error).toBe('');
      expect(target.dataset.error).toBe('');
    });

    it('should abort prior request targeting the same element', async () => {
      container.innerHTML = `
        <a href="/slow" data-target="#main">Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');

      const events = [];
      el.addEventListener('htmlstar:request-abort', (e) => events.push(e));

      let call = 0;
      global.fetch = vi.fn((_, opts) => {
        call += 1;
        if (call === 1) {
          return new Promise((resolve, reject) => {
            const abort = () => reject(new DOMException('Aborted', 'AbortError'));
            if (opts?.signal) {
              if (opts.signal.aborted) return abort();
              opts.signal.addEventListener('abort', abort, { once: true });
            }
          });
        }

        return Promise.resolve({
          ok: true,
          status: 200,
          headers: new Headers(),
          text: () => Promise.resolve('<p>OK</p>')
        });
      });

      const first = handleRequest(el, new Event('click'), () => {});
      const second = handleRequest(el, new Event('click'), () => {});

      await Promise.all([first, second]);

      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('htmlstar:request-abort');
      expect(el.dataset.error).toBeUndefined();
    });

    it('should clear error state on new successful request', async () => {
      container.innerHTML = `
        <a href="/test" data-target="#main">Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');

      // Simulate prior error state
      el.dataset.error = '';
      el.dataset.errorMessage = 'old error';

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers(),
        text: () => Promise.resolve('<p>OK</p>')
      });

      await handleRequest(el, new Event('click'), () => {});

      expect(el.dataset.error).toBeUndefined();
      expect(el.dataset.errorMessage).toBeUndefined();
    });

    it('should clear target error state on new request', async () => {
      container.innerHTML = `
        <a href="/test" data-target="#main">Link</a>
        <div id="main" data-error></div>
      `;
      const el = container.querySelector('a');
      const target = container.querySelector('#main');

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers(),
        text: () => Promise.resolve('<p>OK</p>')
      });

      await handleRequest(el, new Event('click'), () => {});

      expect(target.dataset.error).toBeUndefined();
    });

    it('should serve prefetched content from cache without fetching', async () => {
      container.innerHTML = `
        <a href="/cached-page" data-target="#main" data-prefetch>Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');

      // Pre-populate cache (simulating a prior prefetch)
      setInCache('http://localhost:3000/cached-page', 'GET', '<p>Prefetched</p>', 300000);

      global.fetch = vi.fn();

      await handleRequest(el, new Event('click'), () => {});

      // Fetch should NOT have been called since content was in cache
      expect(global.fetch).not.toHaveBeenCalled();

      // Content should have been swapped in from cache
      const target = container.querySelector('#main');
      expect(target.innerHTML).toContain('Prefetched');
    });

    it('should serve content from cache when data-cache is set', async () => {
      container.innerHTML = `
        <a href="/cached-page" data-target="#main" data-cache="5m">Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');

      // Pre-populate cache
      setInCache('http://localhost:3000/cached-page', 'GET', '<p>Cached</p>', 300000);

      global.fetch = vi.fn();

      await handleRequest(el, new Event('click'), () => {});

      expect(global.fetch).not.toHaveBeenCalled();

      const target = container.querySelector('#main');
      expect(target.innerHTML).toContain('Cached');
    });

    // --- Error Boundaries ---

    it('should show error target on request failure', async () => {
      container.innerHTML = `
        <a href="/fail" data-target="#main" data-error-target="#error-box">Link</a>
        <div id="main"></div>
        <div id="error-box" hidden>Something went wrong</div>
      `;
      const el = container.querySelector('a');
      const errorBox = container.querySelector('#error-box');

      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        headers: new Headers()
      });

      await handleRequest(el, new Event('click'), () => {});

      expect(errorBox.hidden).toBe(false);
    });

    it('should hide error target on successful request', async () => {
      container.innerHTML = `
        <a href="/ok" data-target="#main" data-error-target="#error-box">Link</a>
        <div id="main"></div>
        <div id="error-box">Visible error</div>
      `;
      const el = container.querySelector('a');
      const errorBox = container.querySelector('#error-box');

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers(),
        text: () => Promise.resolve('<p>OK</p>')
      });

      await handleRequest(el, new Event('click'), () => {});

      expect(errorBox.hidden).toBe(true);
    });

    it('should wire up retry buttons inside error target', async () => {
      container.innerHTML = `
        <a href="/fail" data-target="#main" data-error-target="#error-box">Link</a>
        <div id="main"></div>
        <div id="error-box" hidden>
          <p>Error occurred</p>
          <button data-retry>Retry</button>
        </div>
      `;
      const el = container.querySelector('a');
      const errorBox = container.querySelector('#error-box');
      const retryBtn = container.querySelector('[data-retry]');

      let callCount = 0;
      global.fetch = vi.fn(() => {
        callCount++;
        if (callCount === 1) {
          return Promise.resolve({
            ok: false,
            status: 500,
            statusText: 'Server Error',
            headers: new Headers()
          });
        }
        return Promise.resolve({
          ok: true,
          status: 200,
          headers: new Headers(),
          text: () => Promise.resolve('<p>Recovered</p>')
        });
      });

      // First request fails
      await handleRequest(el, new Event('click'), () => {});
      expect(errorBox.hidden).toBe(false);

      // Click retry — triggers a new request
      retryBtn.click();

      // Wait for the retry request to complete
      await vi.waitFor(() => {
        expect(errorBox.hidden).toBe(true);
      });
    });

    // --- Loading Indicators ---

    it('should show and hide loading target during request', async () => {
      container.innerHTML = `
        <a href="/test" data-target="#main" data-loading-target="#spinner">Link</a>
        <div id="main"></div>
        <div id="spinner" hidden>Loading...</div>
      `;
      const el = container.querySelector('a');
      const spinner = container.querySelector('#spinner');

      let resolveRequest;
      global.fetch = vi.fn(() => new Promise(r => { resolveRequest = r; }));

      const requestPromise = handleRequest(el, new Event('click'), () => {});

      // Spinner should be visible during request
      expect(spinner.hidden).toBe(false);

      resolveRequest({
        ok: true,
        status: 200,
        headers: new Headers(),
        text: () => Promise.resolve('<p>Done</p>')
      });

      await requestPromise;

      // Spinner should be hidden after request
      expect(spinner.hidden).toBe(true);
    });

    it('should add and remove loading class during request', async () => {
      container.innerHTML = `
        <a href="/test" data-target="#main" data-loading-class="is-loading">Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');
      const target = container.querySelector('#main');

      let resolveRequest;
      global.fetch = vi.fn(() => new Promise(r => { resolveRequest = r; }));

      const requestPromise = handleRequest(el, new Event('click'), () => {});

      // Class should be present during request
      expect(el.classList.contains('is-loading')).toBe(true);
      expect(target.classList.contains('is-loading')).toBe(true);

      resolveRequest({
        ok: true,
        status: 200,
        headers: new Headers(),
        text: () => Promise.resolve('<p>Done</p>')
      });

      await requestPromise;

      // Class should be removed after request
      expect(el.classList.contains('is-loading')).toBe(false);
      expect(target.classList.contains('is-loading')).toBe(false);
    });

    // --- Queue Control ---

    it('should drop subsequent requests in "first" queue mode', async () => {
      container.innerHTML = `
        <a href="/test" data-target="#main" data-queue="first">Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');

      let resolveFirst;
      let callCount = 0;
      global.fetch = vi.fn(() => {
        callCount++;
        if (callCount === 1) {
          return new Promise(r => { resolveFirst = r; });
        }
        return Promise.resolve({
          ok: true,
          status: 200,
          headers: new Headers(),
          text: () => Promise.resolve('<p>Second</p>')
        });
      });

      // Start first request (will hang)
      const first = handleRequest(el, new Event('click'), () => {});

      // Second request should be dropped
      await handleRequest(el, new Event('click'), () => {});

      // Only one fetch should have been made
      expect(callCount).toBe(1);

      // Resolve first request
      resolveFirst({
        ok: true,
        status: 200,
        headers: new Headers(),
        text: () => Promise.resolve('<p>First</p>')
      });
      await first;
    });

    it('should allow concurrent requests in "all" queue mode', async () => {
      container.innerHTML = `
        <a href="/test" data-target="#main" data-queue="all">Link</a>
        <div id="main"></div>
      `;
      const el = container.querySelector('a');

      let callCount = 0;
      global.fetch = vi.fn(() => {
        callCount++;
        return Promise.resolve({
          ok: true,
          status: 200,
          headers: new Headers(),
          text: () => Promise.resolve(`<p>Call ${callCount}</p>`)
        });
      });

      await Promise.all([
        handleRequest(el, new Event('click'), () => {}),
        handleRequest(el, new Event('click'), () => {})
      ]);

      // Both fetches should have been made
      expect(callCount).toBe(2);
    });
  });
});
