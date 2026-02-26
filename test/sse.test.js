import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { closeSSE, closeAllSSE, initSSE, stopPolling, initPolling } from '../src/sse.js';

// Mock EventSource since jsdom does not provide it
class MockEventSource {
  constructor(url) {
    this.url = url;
    this.readyState = 0; // CONNECTING
    this.close = vi.fn(() => {
      this.readyState = 2; // CLOSED
    });
    this.addEventListener = vi.fn();
    // Simulate open after construction
    setTimeout(() => {
      this.readyState = 1; // OPEN
      if (this.onopen) this.onopen();
    }, 0);
  }
}

describe('sse.js', () => {
  let container;
  let originalEventSource;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);

    // Install mock EventSource
    originalEventSource = globalThis.EventSource;
    globalThis.EventSource = MockEventSource;
  });

  afterEach(() => {
    container.remove();
    globalThis.EventSource = originalEventSource;
    closeAllSSE();
    vi.restoreAllMocks();
  });

  describe('SSE cleanup on element removal', () => {
    it('should close EventSource when element with data-sse is removed from DOM', async () => {
      container.innerHTML = '<div id="sse-target" data-sse="/api/stream" data-swap="prepend"></div>';
      const el = container.querySelector('#sse-target');

      // Initialize SSE connection
      initSSE(container);

      // Allow the MutationObserver to be set up and EventSource to connect
      await new Promise(r => setTimeout(r, 10));

      // The element should have an SSE connection
      expect(el._htmlstarSSE).toBeDefined();
      const source = el._htmlstarSSE;

      // Remove the element from DOM (triggers MutationObserver cleanup)
      el.remove();

      // Allow MutationObserver to fire
      await new Promise(r => setTimeout(r, 10));

      // The EventSource should have been closed
      expect(source.close).toHaveBeenCalled();
    });

    it('should close EventSource via closeSSE()', () => {
      container.innerHTML = '<div id="sse-target" data-sse="/api/stream"></div>';
      const el = container.querySelector('#sse-target');

      initSSE(container);

      expect(el._htmlstarSSE).toBeDefined();
      const source = el._htmlstarSSE;

      closeSSE(el);

      expect(source.close).toHaveBeenCalled();
      expect(el._htmlstarSSE).toBeUndefined();
    });

    it('should close all SSE connections via closeAllSSE()', () => {
      container.innerHTML = `
        <div id="sse1" data-sse="/api/stream1"></div>
        <div id="sse2" data-sse="/api/stream2"></div>
      `;

      initSSE(container);

      const el1 = container.querySelector('#sse1');
      const el2 = container.querySelector('#sse2');
      const source1 = el1._htmlstarSSE;
      const source2 = el2._htmlstarSSE;

      closeAllSSE();

      expect(source1.close).toHaveBeenCalled();
      expect(source2.close).toHaveBeenCalled();
    });
  });

  describe('polling cleanup on element removal', () => {
    it('should clear polling interval when element is removed from DOM', async () => {
      const clearIntervalSpy = vi.spyOn(globalThis, 'clearInterval');

      container.innerHTML = '<div id="poll-target" data-poll="5s" data-href="/api/data" data-target="self"></div>';
      const el = container.querySelector('#poll-target');

      // Mock fetch for polling
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: true,
        text: () => Promise.resolve('<p>data</p>')
      });

      initPolling(container, () => {});

      // Allow MutationObserver to be set up
      await new Promise(r => setTimeout(r, 10));

      expect(el._htmlstarPoll).toBeDefined();
      const intervalId = el._htmlstarPoll;

      // Remove element from DOM
      el.remove();

      // Allow MutationObserver to fire
      await new Promise(r => setTimeout(r, 10));

      expect(clearIntervalSpy).toHaveBeenCalledWith(intervalId);
    });

    it('should clear polling interval via stopPolling()', () => {
      const clearIntervalSpy = vi.spyOn(globalThis, 'clearInterval');

      container.innerHTML = '<div id="poll-target" data-poll="5s" data-href="/api/data" data-target="self"></div>';
      const el = container.querySelector('#poll-target');

      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: true,
        text: () => Promise.resolve('<p>data</p>')
      });

      initPolling(container, () => {});

      expect(el._htmlstarPoll).toBeDefined();
      const intervalId = el._htmlstarPoll;

      stopPolling(el);

      expect(clearIntervalSpy).toHaveBeenCalledWith(intervalId);
      expect(el._htmlstarPoll).toBeUndefined();
    });
  });
});
