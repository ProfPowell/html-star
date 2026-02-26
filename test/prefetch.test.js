import { describe, it, expect, beforeEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';

// Set up DOM environment
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
  url: 'http://localhost'
});
global.document = dom.window.document;
global.window = dom.window;
global.location = dom.window.location;

// Mock fetch
global.fetch = vi.fn();

import { initPrefetch, prefetch } from '../src/prefetch.js';
import { getFromCache, clearCache } from '../src/cache.js';

describe('prefetch', () => {
  beforeEach(() => {
    clearCache();
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  describe('prefetch function', () => {
    it('fetches URL and stores in cache', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        text: () => Promise.resolve('<div>prefetched</div>')
      });

      await prefetch('/test-page', '5m');

      expect(fetch).toHaveBeenCalledWith('/test-page', expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({
          'X-Requested-With': 'htmlstar',
          'Purpose': 'prefetch'
        })
      }));

      const cached = getFromCache('/test-page', 'GET');
      expect(cached).not.toBeNull();
      expect(cached.html).toBe('<div>prefetched</div>');
    });

    it('skips if already in cache', async () => {
      // Pre-populate cache
      const { setInCache } = await import('../src/cache.js');
      setInCache('/cached-page', 'GET', '<div>cached</div>', 300000);

      await prefetch('/cached-page', '5m');

      expect(fetch).not.toHaveBeenCalled();
    });

    it('handles fetch errors gracefully', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      // Should not throw
      await expect(prefetch('/error-page', '5m')).resolves.toBeUndefined();
      expect(getFromCache('/error-page', 'GET')).toBeNull();
    });

    it('handles non-ok responses', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 404
      });

      await prefetch('/not-found', '5m');

      expect(getFromCache('/not-found', 'GET')).toBeNull();
    });
  });

  describe('initPrefetch', () => {
    it('initializes links with mouseenter listeners', () => {
      document.body.innerHTML = `
        <nav data-prefetch>
          <a href="/page1">Page 1</a>
          <a href="/page2">Page 2</a>
        </nav>
      `;

      initPrefetch(document);

      const links = document.querySelectorAll('a');
      for (const link of links) {
        expect(link._htmlstarPrefetch).toBe(true);
      }
    });

    it('does not double-initialize elements', () => {
      document.body.innerHTML = '<a href="/page" id="link" data-prefetch>Page</a>';
      const link = document.getElementById('link');

      initPrefetch(document);
      initPrefetch(document);

      expect(link._htmlstarPrefetch).toBe(true);
      // Would throw or create duplicates if double-initialized
    });

    it('does not initialize elements without prefetch config', () => {
      document.body.innerHTML = '<a href="/page" id="link">Page</a>';
      const link = document.getElementById('link');

      initPrefetch(document);

      expect(link._htmlstarPrefetch).toBeUndefined();
    });
  });
});
