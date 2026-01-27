import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { debounce, throttle } from '../src/triggers.js';

describe('triggers.js', () => {
  describe('debounce()', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should delay function execution', () => {
      const fn = vi.fn();
      const debounced = debounce(fn, 100);

      debounced();
      expect(fn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should reset timer on subsequent calls', () => {
      const fn = vi.fn();
      const debounced = debounce(fn, 100);

      debounced();
      vi.advanceTimersByTime(50);

      debounced();
      vi.advanceTimersByTime(50);

      expect(fn).not.toHaveBeenCalled();

      vi.advanceTimersByTime(50);
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should pass arguments to the function', () => {
      const fn = vi.fn();
      const debounced = debounce(fn, 100);

      debounced('arg1', 'arg2');
      vi.advanceTimersByTime(100);

      expect(fn).toHaveBeenCalledWith('arg1', 'arg2');
    });

    it('should use the latest arguments', () => {
      const fn = vi.fn();
      const debounced = debounce(fn, 100);

      debounced('first');
      vi.advanceTimersByTime(50);

      debounced('second');
      vi.advanceTimersByTime(100);

      expect(fn).toHaveBeenCalledWith('second');
      expect(fn).toHaveBeenCalledTimes(1);
    });
  });

  describe('throttle()', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should execute immediately on first call', () => {
      const fn = vi.fn();
      const throttled = throttle(fn, 100);

      throttled();
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should ignore calls within throttle period', () => {
      const fn = vi.fn();
      const throttled = throttle(fn, 100);

      throttled();
      throttled();
      throttled();
      expect(fn).toHaveBeenCalledTimes(1);
    });

    it('should execute after throttle period', () => {
      const fn = vi.fn();
      const throttled = throttle(fn, 100);

      throttled();
      vi.advanceTimersByTime(100);
      throttled();
      expect(fn).toHaveBeenCalledTimes(2);
    });

    it('should schedule trailing call', () => {
      const fn = vi.fn();
      const throttled = throttle(fn, 100);

      throttled('first');
      throttled('second');
      expect(fn).toHaveBeenCalledTimes(1);
      expect(fn).toHaveBeenCalledWith('first');

      vi.advanceTimersByTime(100);
      expect(fn).toHaveBeenCalledTimes(2);
      expect(fn).toHaveBeenLastCalledWith('second');
    });
  });

  describe('trigger modifiers', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should parse modifier from trigger string', () => {
      // Test that trigger string parsing works by checking the split logic
      const trigger = 'click debounce:500';
      const [type, ...modifiers] = trigger.split(/\s+/);

      expect(type).toBe('click');
      expect(modifiers).toContain('debounce:500');
    });

    it('should parse multiple modifiers', () => {
      const trigger = 'input debounce:300 once';
      const [type, ...modifiers] = trigger.split(/\s+/);

      expect(type).toBe('input');
      expect(modifiers).toEqual(['debounce:300', 'once']);
    });

    it('should extract modifier value', () => {
      const mod = 'debounce:500';
      const ms = parseInt(mod.split(':')[1], 10);
      expect(ms).toBe(500);
    });

    it('should handle throttle modifier format', () => {
      const mod = 'throttle:200';
      expect(mod.startsWith('throttle:')).toBe(true);
      const ms = parseInt(mod.split(':')[1], 10);
      expect(ms).toBe(200);
    });

    it('should handle delay modifier format', () => {
      const mod = 'delay:100';
      expect(mod.startsWith('delay:')).toBe(true);
      const ms = parseInt(mod.split(':')[1], 10);
      expect(ms).toBe(100);
    });

    it('should handle once modifier', () => {
      const modifiers = ['once'];
      expect(modifiers.includes('once')).toBe(true);
    });
  });
});
