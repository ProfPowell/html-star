import { describe, it, expect, beforeEach } from 'vitest';
import {
  parseDuration,
  parseCacheConfig,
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
    it('returns 0 for null/undefined/false', () => {
      expect(parseDuration(null)).toBe(0);
      expect(parseDuration(undefined)).toBe(0);
      expect(parseDuration('false')).toBe(0);
      expect(parseDuration(false)).toBe(0);
    });

    it('returns default 5 minutes for true/empty', () => {
      expect(parseDuration('')).toBe(5 * 60 * 1000);
      expect(parseDuration('true')).toBe(5 * 60 * 1000);
      expect(parseDuration(true)).toBe(5 * 60 * 1000);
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

  describe('parseCacheConfig', () => {
    it('returns zero TTL for null/undefined', () => {
      expect(parseCacheConfig(null)).toEqual({ ttl: 0, swr: false });
      expect(parseCacheConfig(undefined)).toEqual({ ttl: 0, swr: false });
    });

    it('parses plain duration strings', () => {
      expect(parseCacheConfig('5m')).toEqual({ ttl: 5 * 60 * 1000, swr: false });
      expect(parseCacheConfig('30s')).toEqual({ ttl: 30 * 1000, swr: false });
    });

    it('parses swr: prefix with duration', () => {
      expect(parseCacheConfig('swr:5m')).toEqual({ ttl: 5 * 60 * 1000, swr: true });
      expect(parseCacheConfig('swr:30s')).toEqual({ ttl: 30 * 1000, swr: true });
    });

    it('parses bare "swr" as default TTL', () => {
      expect(parseCacheConfig('swr')).toEqual({ ttl: 5 * 60 * 1000, swr: true });
    });

    it('parses "swr:" with no duration as default TTL', () => {
      expect(parseCacheConfig('swr:')).toEqual({ ttl: 5 * 60 * 1000, swr: true });
    });

    it('passes through boolean/true values', () => {
      expect(parseCacheConfig('true')).toEqual({ ttl: 5 * 60 * 1000, swr: false });
    });
  });

  describe('cache operations', () => {
    it('stores and retrieves values', () => {
      setInCache('/test', 'GET', '<div>content</div>', 60000);
      const result = getFromCache('/test', 'GET');
      expect(result).not.toBeNull();
      expect(result.html).toBe('<div>content</div>');
      expect(result.isStale).toBe(false);
    });

    it('returns null for missing keys', () => {
      expect(getFromCache('/nonexistent', 'GET')).toBeNull();
    });

    it('separates by method', () => {
      setInCache('/test', 'GET', 'get-content', 60000);
      setInCache('/test', 'POST', 'post-content', 60000);
      expect(getFromCache('/test', 'GET').html).toBe('get-content');
      expect(getFromCache('/test', 'POST').html).toBe('post-content');
    });

    it('does not store with TTL <= 0', () => {
      setInCache('/test', 'GET', 'content', 0);
      expect(getFromCache('/test', 'GET')).toBeNull();
    });

    it('expires entries after TTL', async () => {
      setInCache('/test', 'GET', 'content', 50); // 50ms TTL
      expect(getFromCache('/test', 'GET').html).toBe('content');

      await new Promise(resolve => setTimeout(resolve, 100));
      expect(getFromCache('/test', 'GET')).toBeNull();
    });

    it('returns stale entries when allowStale is true', async () => {
      setInCache('/test', 'GET', 'content', 50); // 50ms TTL

      await new Promise(resolve => setTimeout(resolve, 100));

      // Without allowStale, returns null
      expect(getFromCache('/test', 'GET')).toBeNull();

      // Re-store and expire again
      setInCache('/test', 'GET', 'stale-content', 50);
      await new Promise(resolve => setTimeout(resolve, 100));

      // With allowStale, returns stale entry
      const result = getFromCache('/test', 'GET', { allowStale: true });
      expect(result).not.toBeNull();
      expect(result.html).toBe('stale-content');
      expect(result.isStale).toBe(true);
    });
  });

  describe('invalidateCache', () => {
    it('removes specific entry', () => {
      setInCache('/test', 'GET', 'content', 60000);
      setInCache('/other', 'GET', 'other', 60000);

      invalidateCache('/test', 'GET');

      expect(getFromCache('/test', 'GET')).toBeNull();
      expect(getFromCache('/other', 'GET').html).toBe('other');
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
      expect(getFromCache('/other', 'GET').html).toBe('other');
    });

    it('removes entries matching regex', () => {
      setInCache('/users/1', 'GET', 'user1', 60000);
      setInCache('/users/2', 'GET', 'user2', 60000);
      setInCache('/posts/1', 'GET', 'post1', 60000);

      invalidateCacheByPattern(/\/users\/\d+/);

      expect(getFromCache('/users/1', 'GET')).toBeNull();
      expect(getFromCache('/users/2', 'GET')).toBeNull();
      expect(getFromCache('/posts/1', 'GET').html).toBe('post1');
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
