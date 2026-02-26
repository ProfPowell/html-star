import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { resolve, hasAttr, resolveAll, DEFAULTS } from '../src/cascade.js';
import { clearConfigCache } from '../src/config.js';

describe('cascade.js', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
    // Clean up any meta tags
    document.querySelectorAll('meta[name^="htmlstar:"]').forEach(m => m.remove());
    // Clean up config scripts and cache
    document.querySelectorAll('script[type="htmlstar/config"]').forEach(s => s.remove());
    clearConfigCache();
    // Clean up html/body dataset
    delete document.documentElement.dataset.target;
    delete document.documentElement.dataset.swap;
    delete document.body.dataset.target;
    delete document.body.dataset.swap;
  });

  describe('resolve()', () => {
    it('should return element\'s own attribute', () => {
      container.innerHTML = '<a href="/test" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(resolve(el, 'target')).toBe('#main');
    });

    it('should inherit from parent element', () => {
      container.innerHTML = `
        <nav data-target="#main">
          <a href="/test">Link</a>
        </nav>
      `;
      const el = container.querySelector('a');
      expect(resolve(el, 'target')).toBe('#main');
    });

    it('should inherit from grandparent element', () => {
      container.innerHTML = `
        <div data-target="#content">
          <nav>
            <a href="/test">Link</a>
          </nav>
        </div>
      `;
      const el = container.querySelector('a');
      expect(resolve(el, 'target')).toBe('#content');
    });

    it('should override parent attribute with own attribute', () => {
      container.innerHTML = `
        <nav data-target="#main">
          <a href="/test" data-target="#modal">Link</a>
        </nav>
      `;
      const el = container.querySelector('a');
      expect(resolve(el, 'target')).toBe('#modal');
    });

    it('should respect nearest ancestor (nearest wins)', () => {
      container.innerHTML = `
        <div data-target="#outer">
          <nav data-target="#inner">
            <a href="/test">Link</a>
          </nav>
        </div>
      `;
      const el = container.querySelector('a');
      expect(resolve(el, 'target')).toBe('#inner');
    });

    it('should inherit from <html> element', () => {
      document.documentElement.dataset.swap = 'outer';
      container.innerHTML = '<a href="/test" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(resolve(el, 'swap')).toBe('outer');
    });

    it('should inherit from meta tags', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'htmlstar:target');
      meta.setAttribute('content', '#app');
      document.head.appendChild(meta);

      container.innerHTML = '<a href="/test">Link</a>';
      const el = container.querySelector('a');
      expect(resolve(el, 'target')).toBe('#app');

      meta.remove();
    });

    it('should resolve defaults from JSON config', () => {
      const script = document.createElement('script');
      script.type = 'htmlstar/config';
      script.textContent = JSON.stringify({
        defaults: { target: '#app' }
      });
      document.head.appendChild(script);

      container.innerHTML = '<a href="/test">Link</a>';
      const el = container.querySelector('a');
      expect(resolve(el, 'target')).toBe('#app');
    });

    it('should resolve selector rules from JSON config', () => {
      const script = document.createElement('script');
      script.type = 'htmlstar/config';
      script.textContent = JSON.stringify({
        selectors: { 'nav a': { push: true } }
      });
      document.head.appendChild(script);

      container.innerHTML = '<nav><a href="/test">Link</a></nav>';
      const el = container.querySelector('a');
      expect(resolve(el, 'push')).toBe('true');
    });

    it('should let data-* override JSON config', () => {
      const script = document.createElement('script');
      script.type = 'htmlstar/config';
      script.textContent = JSON.stringify({
        selectors: { 'nav a': { push: true } }
      });
      document.head.appendChild(script);

      container.innerHTML = '<nav><a href="/test" data-push="false">Link</a></nav>';
      const el = container.querySelector('a');
      expect(resolve(el, 'push')).toBe('false');
    });

    it('should return default value for swap', () => {
      container.innerHTML = '<a href="/test" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(resolve(el, 'swap')).toBe('inner');
    });

    it('should return null for non-existent non-default attribute', () => {
      container.innerHTML = '<a href="/test">Link</a>';
      const el = container.querySelector('a');
      expect(resolve(el, 'confirm')).toBe(null);
    });

    it('should handle opt-out with empty string', () => {
      container.innerHTML = `
        <nav data-target="#main">
          <a href="/test" data-target="">Link</a>
        </nav>
      `;
      const el = container.querySelector('a');
      expect(resolve(el, 'target')).toBe('');
    });

    it('should not inherit non-inheritable attributes', () => {
      container.innerHTML = `
        <nav data-trigger="input">
          <input type="text" data-target="#results">
        </nav>
      `;
      const el = container.querySelector('input');
      expect(resolve(el, 'trigger')).toBe(null);
    });
  });

  describe('hasAttr()', () => {
    it('should return true for boolean attribute without value', () => {
      container.innerHTML = '<nav data-push><a href="/test" data-target="#main">Link</a></nav>';
      const el = container.querySelector('a');
      expect(hasAttr(el, 'push')).toBe(true);
    });

    it('should return true for attribute with "true" value', () => {
      container.innerHTML = '<a href="/test" data-target="#main" data-push="true">Link</a>';
      const el = container.querySelector('a');
      expect(hasAttr(el, 'push')).toBe(true);
    });

    it('should return false for attribute with "false" value', () => {
      container.innerHTML = '<a href="/test" data-target="#main" data-push="false">Link</a>';
      const el = container.querySelector('a');
      expect(hasAttr(el, 'push')).toBe(false);
    });

    it('should return false for non-existent attribute', () => {
      container.innerHTML = '<a href="/test" data-target="#main">Link</a>';
      const el = container.querySelector('a');
      expect(hasAttr(el, 'push')).toBe(false);
    });

    it('should return false for data-instant="false"', () => {
      container.innerHTML = '<a href="/test" data-target="#main" data-instant="false">Link</a>';
      const el = container.querySelector('a');
      expect(hasAttr(el, 'instant')).toBe(false);
    });

    it('should return true for data-instant without value', () => {
      container.innerHTML = '<a href="/test" data-target="#main" data-instant>Link</a>';
      const el = container.querySelector('a');
      expect(hasAttr(el, 'instant')).toBe(true);
    });

    it('should return true for data-instant="true"', () => {
      container.innerHTML = '<a href="/test" data-target="#main" data-instant="true">Link</a>';
      const el = container.querySelector('a');
      expect(hasAttr(el, 'instant')).toBe(true);
    });
  });

  describe('resolveAll()', () => {
    it('should return object with all resolved attributes', () => {
      container.innerHTML = `
        <nav data-target="#main" data-push>
          <a href="/test" data-swap="outer">Link</a>
        </nav>
      `;
      const el = container.querySelector('a');
      const resolved = resolveAll(el);

      expect(resolved.target).toBe('#main');
      expect(resolved.swap).toBe('outer');
      expect(resolved.push).toBe('');
      expect(resolved.transitions).toBe('true'); // default
    });
  });

  describe('DEFAULTS', () => {
    it('should have correct default values', () => {
      expect(DEFAULTS.swap).toBe('inner');
      expect(DEFAULTS.transitions).toBe('true');
      expect(DEFAULTS.debounce).toBe(300);
    });
  });
});
