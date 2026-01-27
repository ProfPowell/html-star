import { describe, it, expect, beforeEach } from 'vitest';
import {
  parseDuration,
  getFromCache,
  setInCache,
  invalidateCache,
  invalidateCacheByPattern,
  clearCache,
  getCacheStats
} from '../src/cache.js';

describe('cache', () => {
  beforeEach(() => {
    clearCache();
  });

  describe('parseDuration', () => {
    it('returns 0 for falsy values', () => {
      expect(parseDuration(null)).toBe(0);
      expect(parseDuration(undefined)).toBe(0);
      expect(parseDuration('')).toBe(0);
      expect(parseDuration('false')).toBe(0);
    });

    it('returns default 5 minutes for true', () => {
      expect(parseDuration('true')).toBe(5 * 60 * 1000);
    });

    it('parses seconds', () => {
      expect(parseDuration('30s')).toBe(30 * 1000);
      expect(parseDuration('30')).toBe(30 * 1000);
    });

    it('parses minutes', () => {
      expect(parseDuration('5m')).toBe(5 * 60 * 1000);
    });

    it('parses hours', () => {
      expect(parseDuration('1h')).toBe(60 * 60 * 1000);
    });

    it('parses days', () => {
      expect(parseDuration('1d')).toBe(24 * 60 * 60 * 1000);
    });

    it('returns 0 for invalid format', () => {
      expect(parseDuration('invalid')).toBe(0);
      expect(parseDuration('abc123')).toBe(0);
    });
  });

  describe('cache operations', () => {
    it('stores and retrieves values', () => {
      setInCache('/test', 'GET', '<div>content</div>', 60000);
      expect(getFromCache('/test', 'GET')).toBe('<div>content</div>');
    });

    it('returns null for missing keys', () => {
      expect(getFromCache('/nonexistent', 'GET')).toBeNull();
    });

    it('separates by method', () => {
      setInCache('/test', 'GET', 'get-content', 60000);
      setInCache('/test', 'POST', 'post-content', 60000);
      expect(getFromCache('/test', 'GET')).toBe('get-content');
      expect(getFromCache('/test', 'POST')).toBe('post-content');
    });

    it('does not store with TTL <= 0', () => {
      setInCache('/test', 'GET', 'content', 0);
      expect(getFromCache('/test', 'GET')).toBeNull();
    });

    it('expires entries after TTL', async () => {
      setInCache('/test', 'GET', 'content', 50); // 50ms TTL
      expect(getFromCache('/test', 'GET')).toBe('content');

      await new Promise(resolve => setTimeout(resolve, 100));
      expect(getFromCache('/test', 'GET')).toBeNull();
    });
  });

  describe('invalidateCache', () => {
    it('removes specific entry', () => {
      setInCache('/test', 'GET', 'content', 60000);
      setInCache('/other', 'GET', 'other', 60000);

      invalidateCache('/test', 'GET');

      expect(getFromCache('/test', 'GET')).toBeNull();
      expect(getFromCache('/other', 'GET')).toBe('other');
    });
  });

  describe('invalidateCacheByPattern', () => {
    it('removes entries matching pattern string', () => {
      setInCache('/api/users', 'GET', 'users', 60000);
      setInCache('/api/posts', 'GET', 'posts', 60000);
      setInCache('/other', 'GET', 'other', 60000);

      invalidateCacheByPattern('/api/');

      expect(getFromCache('/api/users', 'GET')).toBeNull();
      expect(getFromCache('/api/posts', 'GET')).toBeNull();
      expect(getFromCache('/other', 'GET')).toBe('other');
    });

    it('removes entries matching regex', () => {
      setInCache('/users/1', 'GET', 'user1', 60000);
      setInCache('/users/2', 'GET', 'user2', 60000);
      setInCache('/posts/1', 'GET', 'post1', 60000);

      invalidateCacheByPattern(/\/users\/\d+/);

      expect(getFromCache('/users/1', 'GET')).toBeNull();
      expect(getFromCache('/users/2', 'GET')).toBeNull();
      expect(getFromCache('/posts/1', 'GET')).toBe('post1');
    });
  });

  describe('clearCache', () => {
    it('removes all entries', () => {
      setInCache('/a', 'GET', 'a', 60000);
      setInCache('/b', 'GET', 'b', 60000);

      clearCache();

      expect(getFromCache('/a', 'GET')).toBeNull();
      expect(getFromCache('/b', 'GET')).toBeNull();
    });
  });

  describe('getCacheStats', () => {
    it('returns cache size and keys', () => {
      setInCache('/a', 'GET', 'a', 60000);
      setInCache('/b', 'POST', 'b', 60000);

      const stats = getCacheStats();

      expect(stats.size).toBe(2);
      expect(stats.keys).toContain('GET:/a');
      expect(stats.keys).toContain('POST:/b');
    });
  });
});
