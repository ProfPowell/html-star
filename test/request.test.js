import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { getURL, getMethod, shouldSkip, swap, extractFragment } from '../src/request.js';

describe('request.js', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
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
});
