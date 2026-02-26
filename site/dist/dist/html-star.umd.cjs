(function(global, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(exports) : typeof define === "function" && define.amd ? define(["exports"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.htmlstar = {}));
})(this, (function(exports2) {
  "use strict";
  const DEFAULTS = {
    swap: "inner",
    transitions: "true",
    debounce: 300
  };
  const INHERITABLE = /* @__PURE__ */ new Set([
    "target",
    "swap",
    "select",
    "push",
    "replace",
    "confirm",
    "transitions",
    "prefetch",
    "cache",
    "sendHeaders",
    "instant"
  ]);
  function toCamelCase(str) {
    return str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }
  function resolve(el, attr) {
    const camelAttr = toCamelCase(attr);
    const isInheritable = INHERITABLE.has(attr) || INHERITABLE.has(camelAttr);
    if (!isInheritable) {
      if (el.dataset && el.dataset[camelAttr] !== void 0) {
        return el.dataset[camelAttr];
      }
      return DEFAULTS[camelAttr] ?? DEFAULTS[attr] ?? null;
    }
    let node = el;
    while (node && node !== document) {
      if (node.dataset && node.dataset[camelAttr] !== void 0) {
        return node.dataset[camelAttr];
      }
      node = node.parentElement;
    }
    const html = document.documentElement;
    if (html && html.dataset && html.dataset[camelAttr] !== void 0) {
      return html.dataset[camelAttr];
    }
    const meta = document.querySelector(`meta[name="htmlstar:${attr}"]`);
    if (meta) {
      return meta.getAttribute("content");
    }
    return DEFAULTS[camelAttr] ?? DEFAULTS[attr] ?? null;
  }
  function hasAttr(el, attr) {
    const value = resolve(el, attr);
    if (value === null) return false;
    if (value === "") return true;
    if (value === "false") return false;
    return true;
  }
  function resolveAll(el) {
    const attrs = [
      "target",
      "swap",
      "push",
      "replace",
      "confirm",
      "transitions",
      "trigger",
      "select",
      "persist",
      "persistScope",
      "href",
      "method",
      "headers",
      "include",
      "sse",
      "poll",
      "oob",
      "disable",
      "prefetch",
      "cache",
      "sendHeaders",
      "instant"
    ];
    const result = {};
    for (const attr of attrs) {
      const value = resolve(el, attr);
      if (value !== null) {
        result[attr] = value;
      }
    }
    return result;
  }
  let cachedConfig = null;
  function loadJSONConfig() {
    const script = document.querySelector('script[type="htmlstar/config"]');
    if (!script) return null;
    try {
      return JSON.parse(script.textContent);
    } catch (e) {
      console.error("htmlstar: Invalid JSON config", e);
      return null;
    }
  }
  function loadMetaConfig() {
    const config = {};
    const metas = document.querySelectorAll('meta[name^="htmlstar:"]');
    for (const meta of metas) {
      const name = meta.getAttribute("name").replace("htmlstar:", "");
      const content = meta.getAttribute("content");
      config[name] = content;
    }
    return config;
  }
  function getConfig(refresh = false) {
    if (cachedConfig && !refresh) {
      return cachedConfig;
    }
    const jsonConfig = loadJSONConfig() || {};
    const metaConfig = loadMetaConfig();
    cachedConfig = {
      defaults: {
        ...metaConfig,
        ...jsonConfig.defaults || {}
      },
      selectors: jsonConfig.selectors || {}
    };
    return cachedConfig;
  }
  function clearConfigCache() {
    cachedConfig = null;
  }
  const hasNavigationAPI = typeof window !== "undefined" && "navigation" in window;
  let initCallback = null;
  function updateHistory(el, url, state) {
    var _a;
    const historyState = {
      ...state,
      scrollY: window.scrollY,
      timestamp: Date.now(),
      htmlStar: true
      // Mark as html-star navigation for traverse detection
    };
    if (hasAttr(el, "push")) {
      const currentState = {
        target: state.target,
        swap: state.swap,
        select: state.select,
        scrollY: window.scrollY,
        timestamp: Date.now(),
        htmlStar: true
      };
      if (!((_a = history.state) == null ? void 0 : _a.htmlStar)) {
        history.replaceState(currentState, "");
      }
      if (hasNavigationAPI) {
        navigation.updateCurrentEntry({ state: currentState });
      }
      history.pushState(historyState, "", url);
      if (hasNavigationAPI) {
        navigation.updateCurrentEntry({ state: historyState });
      }
    } else if (hasAttr(el, "replace")) {
      history.replaceState(historyState, "", url);
      if (hasNavigationAPI) {
        navigation.updateCurrentEntry({ state: historyState });
      }
    }
  }
  async function handleTraverse(url, state) {
    if (!(state == null ? void 0 : state.htmlStar) || !(state == null ? void 0 : state.target)) {
      location.reload();
      return;
    }
    try {
      const response = await fetch(url, {
        headers: { "X-Requested-With": "htmlstar" }
      });
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      let html = await response.text();
      const target = document.querySelector(state.target);
      if (state.select) {
        html = extractFragment(html, state.select);
      }
      if (target) {
        await swap(target, html, state.swap || "inner");
        if (typeof state.scrollY === "number") {
          requestAnimationFrame(() => {
            window.scrollTo(0, state.scrollY);
          });
        }
        if (initCallback) {
          initCallback(target);
        }
        window.dispatchEvent(new CustomEvent("htmlstar:navigated", {
          detail: {
            url,
            target: state.target,
            swap: state.swap,
            isTraverse: true
          }
        }));
      }
    } catch (err) {
      console.error("htmlstar: navigation error", err);
      location.reload();
    }
  }
  function initModern() {
    navigation.addEventListener("navigate", (event) => {
      if (event.navigationType !== "traverse") return;
      if (!event.canIntercept) return;
      const state = event.destination.getState();
      if (!(state == null ? void 0 : state.htmlStar) || !(state == null ? void 0 : state.target)) {
        location.reload();
        return;
      }
      event.intercept({
        scroll: "after-transition",
        focusReset: "after-transition",
        async handler() {
          await handleTraverse(event.destination.url, state);
        }
      });
    });
  }
  function initLegacy() {
    window.addEventListener("popstate", async (event) => {
      await handleTraverse(location.href, event.state);
    });
  }
  function initNavigation(onInit) {
    initCallback = onInit;
    if (hasNavigationAPI) {
      initModern();
    } else {
      initLegacy();
    }
  }
  function parseDuration(duration) {
    if (!duration || duration === "false") return 0;
    if (duration === "true") return 5 * 60 * 1e3;
    const match = duration.match(/^(\d+)(s|m|h|d)?$/);
    if (!match) return 0;
    const value = parseInt(match[1], 10);
    const unit = match[2] || "s";
    switch (unit) {
      case "s":
        return value * 1e3;
      case "m":
        return value * 60 * 1e3;
      case "h":
        return value * 60 * 60 * 1e3;
      case "d":
        return value * 24 * 60 * 60 * 1e3;
      default:
        return value * 1e3;
    }
  }
  const cache = /* @__PURE__ */ new Map();
  function getCacheKey(url, method = "GET") {
    return `${method}:${url}`;
  }
  function getFromCache(url, method = "GET") {
    const key = getCacheKey(url, method);
    const entry = cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.timestamp + entry.ttl) {
      cache.delete(key);
      return null;
    }
    return entry.html;
  }
  function setInCache(url, method, html, ttl) {
    if (ttl <= 0) return;
    const key = getCacheKey(url, method);
    cache.set(key, {
      html,
      timestamp: Date.now(),
      ttl
    });
  }
  function invalidateCache(url, method = "GET") {
    cache.delete(getCacheKey(url, method));
  }
  function invalidateCacheByPattern(pattern) {
    const regex = typeof pattern === "string" ? new RegExp(pattern) : pattern;
    for (const key of cache.keys()) {
      const url = key.replace(/^[A-Z]+:/, "");
      if (regex.test(url)) {
        cache.delete(key);
      }
    }
  }
  function clearCache() {
    cache.clear();
  }
  function getCacheStats() {
    return {
      size: cache.size,
      keys: Array.from(cache.keys())
    };
  }
  const DEFAULT_DURATION = 150;
  function hasViewTransitions() {
    return typeof document !== "undefined" && typeof document.startViewTransition === "function";
  }
  function waitForTransition(el, timeout = DEFAULT_DURATION) {
    return new Promise((resolve2) => {
      let resolved = false;
      const done = () => {
        if (!resolved) {
          resolved = true;
          el.removeEventListener("transitionend", done);
          resolve2();
        }
      };
      el.addEventListener("transitionend", done, { once: true });
      setTimeout(done, timeout + 50);
    });
  }
  async function swapWithTransition(target, doSwap, options = {}) {
    const {
      duration = DEFAULT_DURATION,
      skipFallback = false
    } = options;
    if (hasViewTransitions()) {
      return document.startViewTransition(doSwap).finished;
    }
    if (skipFallback) {
      doSwap();
      return Promise.resolve();
    }
    try {
      target.classList.add("htmlstar-swapping");
      await waitForTransition(target, duration);
      doSwap();
      target.classList.remove("htmlstar-swapping");
      target.classList.add("htmlstar-settling");
      await waitForTransition(target, duration);
      target.classList.remove("htmlstar-settling");
    } catch (err) {
      target.classList.remove("htmlstar-swapping", "htmlstar-settling");
      throw err;
    }
  }
  function setTransitionName(el, name) {
    el.style.viewTransitionName = name;
  }
  function clearTransitionName(el) {
    el.style.viewTransitionName = "";
  }
  function injectDefaultStyles() {
    if (typeof document === "undefined") return;
    if (document.getElementById("htmlstar-transitions-css")) return;
    const style = document.createElement("style");
    style.id = "htmlstar-transitions-css";
    style.textContent = `
    .htmlstar-swapping {
      opacity: 0;
      transition: opacity ${DEFAULT_DURATION}ms ease-out;
    }
    .htmlstar-settling {
      opacity: 1;
      transition: opacity ${DEFAULT_DURATION}ms ease-in;
    }
  `;
    document.head.appendChild(style);
  }
  function getURL(el) {
    return el.dataset.href || el.href || el.action || el.formAction || null;
  }
  function getMethod(el) {
    return (el.dataset.method || el.method || el.formMethod || "GET").toUpperCase();
  }
  function shouldSkip(el, url) {
    if (resolve(el, "target") === "") return true;
    if (!url) return true;
    try {
      const u = new URL(url, location.href);
      if (u.origin !== location.origin) return true;
      if (u.hash && u.pathname === location.pathname) return true;
    } catch {
      return true;
    }
    if (el.hasAttribute("download")) return true;
    if (el.target === "_blank") return true;
    return false;
  }
  function swap(target, html, strategy = "inner") {
    const doSwap = () => {
      switch (strategy) {
        case "outer":
          target.outerHTML = html;
          break;
        case "prepend":
          target.insertAdjacentHTML("afterbegin", html);
          break;
        case "append":
        case "beforeend":
          target.insertAdjacentHTML("beforeend", html);
          break;
        case "before":
        case "beforebegin":
          target.insertAdjacentHTML("beforebegin", html);
          break;
        case "after":
        case "afterend":
          target.insertAdjacentHTML("afterend", html);
          break;
        case "delete":
          target.remove();
          break;
        case "none":
          break;
        default:
          target.innerHTML = html;
      }
    };
    const transitionsDisabled = resolve(target, "transitions") === "false";
    if (transitionsDisabled) {
      doSwap();
      return Promise.resolve();
    }
    return swapWithTransition(target, doSwap, {
      skipFallback: strategy === "outer" || strategy === "delete"
      // Skip fallback for element replacement
    });
  }
  function extractFragment(html, selector) {
    if (!selector) return html;
    const doc = new DOMParser().parseFromString(html, "text/html");
    const fragments = doc.querySelectorAll(selector);
    if (fragments.length > 0) {
      return Array.from(fragments).map((f) => f.innerHTML).join("");
    }
    return html;
  }
  function processOOB(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const oobElements = doc.querySelectorAll("[data-oob]");
    for (const el of oobElements) {
      const id = el.id;
      if (id) {
        const target = document.getElementById(id);
        if (target) {
          const strategy = el.dataset.swap || "outer";
          swap(target, el.outerHTML, strategy);
        }
      }
      el.remove();
    }
    return doc.body.innerHTML;
  }
  async function handleRequest(el, e, onInit) {
    const url = getURL(el);
    if (shouldSkip(el, url)) return;
    e == null ? void 0 : e.preventDefault();
    const confirmMsg = resolve(el, "confirm");
    if (confirmMsg && !confirm(confirmMsg)) return;
    let targetSelector = resolve(el, "target");
    if (!targetSelector) return;
    let target = targetSelector === "self" ? el : document.querySelector(targetSelector);
    if (!target) {
      console.warn(`htmlstar: target "${targetSelector}" not found`);
      return;
    }
    const method = getMethod(el);
    const swapStrategy = resolve(el, "swap") || "inner";
    el.dataset.loading = "";
    if (hasAttr(el, "disable")) {
      el.disabled = true;
    }
    try {
      const opts = {
        method,
        headers: {
          "X-Requested-With": "htmlstar"
        }
      };
      const customHeaders = el.dataset.headers;
      if (customHeaders) {
        try {
          Object.assign(opts.headers, JSON.parse(customHeaders));
        } catch (e2) {
          console.warn("htmlstar: Invalid headers JSON", e2);
        }
      }
      if (hasAttr(el, "sendHeaders")) {
        opts.headers["X-HTMLStar-Target"] = targetSelector;
        const selectSelector2 = resolve(el, "select");
        if (selectSelector2) {
          opts.headers["X-HTMLStar-Select"] = selectSelector2;
        }
      }
      if (method !== "GET") {
        const form = el.closest("form");
        if (form) {
          opts.body = new FormData(form);
        }
      }
      const includeSelector = el.dataset.include;
      if (includeSelector) {
        const formData = opts.body || new FormData();
        const inputs = includeSelector === "self" ? [el] : document.querySelectorAll(includeSelector);
        for (const input of inputs) {
          if (input.name) {
            formData.append(input.name, input.value);
          }
        }
        if (method === "GET") {
          const params = new URLSearchParams(formData);
          const separator = url.includes("?") ? "&" : "?";
          opts.url = url + separator + params.toString();
        } else {
          opts.body = formData;
        }
      }
      const finalURL = opts.url || url;
      const cacheConfig = resolve(el, "cache");
      const cacheTTL = cacheConfig ? parseDuration(cacheConfig) : 0;
      let html;
      if (method === "GET" && cacheTTL > 0) {
        const cached = getFromCache(finalURL, method);
        if (cached) {
          html = cached;
        }
      }
      let res;
      if (!html) {
        res = await fetch(finalURL, opts);
        if (!res.ok) {
          throw new Error(res.statusText);
        }
        const redirectURL = res.headers.get("X-HTMLStar-Redirect");
        if (redirectURL) {
          window.location.href = redirectURL;
          return;
        }
        const refresh = res.headers.get("X-HTMLStar-Refresh");
        if (refresh === "true" || refresh === "") {
          window.location.reload();
          return;
        }
        const retargetSelector = res.headers.get("X-HTMLStar-Retarget");
        if (retargetSelector) {
          const newTarget = document.querySelector(retargetSelector);
          if (newTarget) {
            target = newTarget;
            targetSelector = retargetSelector;
          } else {
            console.warn(`htmlstar: retarget "${retargetSelector}" not found, using original target`);
          }
        }
        html = await res.text();
        if (method === "GET" && cacheTTL > 0) {
          setInCache(finalURL, method, html, cacheTTL);
        }
      }
      if (hasAttr(el, "oob")) {
        html = processOOB(html);
      }
      const selectSelector = resolve(el, "select");
      if (selectSelector) {
        html = extractFragment(html, selectSelector);
      }
      const initTarget = swapStrategy === "outer" ? target.parentElement : target;
      target.dataset.swapping = "";
      await swap(target, html, swapStrategy);
      if (swapStrategy !== "outer") {
        delete target.dataset.swapping;
      }
      if (target.tagName === "DIALOG" && !target.open) {
        target.showModal();
      }
      updateHistory(el, finalURL, {
        target: targetSelector,
        swap: swapStrategy,
        select: selectSelector
      });
      if (swapStrategy !== "outer") {
        target.dataset.success = "";
        setTimeout(() => delete target.dataset.success, 2e3);
      }
      if (onInit && initTarget) {
        onInit(initTarget);
      }
      window.dispatchEvent(new CustomEvent("htmlstar:navigated", {
        detail: {
          url: finalURL,
          target: targetSelector,
          swap: swapStrategy
        }
      }));
    } catch (err) {
      el.dataset.error = "";
      el.dataset.errorMessage = err.message;
      target.dataset.error = "";
      console.error("htmlstar:", err);
    } finally {
      delete el.dataset.loading;
      if (hasAttr(el, "disable")) {
        el.disabled = false;
      }
    }
  }
  const INIT_KEY$3 = "_htmlstar";
  function debounce(fn, ms) {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), ms);
    };
  }
  function throttle(fn, ms) {
    let lastRun = 0;
    let timeout;
    return (...args) => {
      const now = Date.now();
      if (now - lastRun >= ms) {
        fn(...args);
        lastRun = now;
      } else {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          fn(...args);
          lastRun = Date.now();
        }, ms - (now - lastRun));
      }
    };
  }
  function initClickTriggers(root, onInit) {
    const elements = root.querySelectorAll("a[href]:not([data-trigger]), button[formaction]:not([data-trigger]), [data-href]:not([data-trigger])");
    for (const el of elements) {
      if (el[INIT_KEY$3]) continue;
      el[INIT_KEY$3] = true;
      const target = resolve(el, "target");
      if (!target) continue;
      if (resolve(el, "instant") !== null) {
        el.addEventListener("mousedown", (e) => {
          if (e.button === 0) {
            handleRequest(el, e, onInit);
          }
        });
        el.addEventListener("click", (e) => e.preventDefault());
      } else {
        el.addEventListener("click", (e) => handleRequest(el, e, onInit));
      }
    }
  }
  function initSubmitTriggers(root, onInit) {
    const forms = root.querySelectorAll("form[action]:not([data-trigger])");
    for (const form of forms) {
      if (form[INIT_KEY$3]) continue;
      form[INIT_KEY$3] = true;
      const target = resolve(form, "target");
      if (!target) continue;
      form.addEventListener("submit", (e) => handleRequest(form, e, onInit));
    }
  }
  function initExplicitTriggers(root, onInit) {
    const elements = root.querySelectorAll("[data-trigger]");
    for (const el of elements) {
      if (el[INIT_KEY$3]) continue;
      el[INIT_KEY$3] = true;
      const [type, ...modifiers] = el.dataset.trigger.split(/\s+/);
      let handler = (e) => handleRequest(el, e, onInit);
      let delayMs = 0;
      for (const mod of modifiers) {
        if (mod.startsWith("debounce:")) {
          const ms = parseInt(mod.split(":")[1], 10) || DEFAULTS.debounce;
          handler = debounce(handler, ms);
        } else if (mod.startsWith("throttle:")) {
          const ms = parseInt(mod.split(":")[1], 10) || 300;
          handler = throttle(handler, ms);
        } else if (mod.startsWith("delay:")) {
          delayMs = parseInt(mod.split(":")[1], 10) || 0;
        } else if (mod === "once") {
          const original = handler;
          handler = (...args) => {
            original(...args);
          };
        }
      }
      if (delayMs > 0) {
        const original = handler;
        handler = (...args) => setTimeout(() => original(...args), delayMs);
      }
      if (type === "visible") {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              handler(null);
              observer.unobserve(entry.target);
            }
          });
        }, { rootMargin: "100px" });
        observer.observe(el);
        continue;
      }
      if (type === "load") {
        setTimeout(() => handler(null), 0);
        continue;
      }
      const opts = { once: modifiers.includes("once") };
      el.addEventListener(type, handler, opts);
    }
  }
  function initTriggers(root, onInit) {
    initExplicitTriggers(root, onInit);
    initClickTriggers(root, onInit);
    initSubmitTriggers(root, onInit);
  }
  const PREFIX = "htmlstar:";
  const INIT_KEY$2 = "_htmlstarPersist";
  function getStorage(el) {
    const scope = el.dataset.persistScope;
    return scope === "session" ? sessionStorage : localStorage;
  }
  function getKey(el) {
    return PREFIX + el.dataset.persist;
  }
  function saveValue(el) {
    const storage = getStorage(el);
    const key = getKey(el);
    if (el.type === "checkbox") {
      storage.setItem(key, el.checked ? "true" : "false");
    } else if (el.type === "radio") {
      if (el.checked) {
        storage.setItem(key, el.value);
      }
    } else {
      storage.setItem(key, el.value);
    }
  }
  function restoreValue(el) {
    const storage = getStorage(el);
    const key = getKey(el);
    const saved = storage.getItem(key);
    if (saved === null) return;
    if (el.type === "checkbox") {
      el.checked = saved === "true";
    } else if (el.type === "radio") {
      el.checked = el.value === saved;
    } else {
      el.value = saved;
    }
  }
  function clearPersisted(el) {
    const storage = getStorage(el);
    const key = getKey(el);
    storage.removeItem(key);
  }
  function clearPersistedByPrefix(prefix, scope = "local") {
    const storage = scope === "session" ? sessionStorage : localStorage;
    const fullPrefix = PREFIX + prefix;
    const keysToRemove = [];
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (key.startsWith(fullPrefix)) {
        keysToRemove.push(key);
      }
    }
    for (const key of keysToRemove) {
      storage.removeItem(key);
    }
  }
  function initPersistence(root) {
    const elements = root.querySelectorAll("[data-persist]");
    for (const el of elements) {
      if (el[INIT_KEY$2]) continue;
      el[INIT_KEY$2] = true;
      restoreValue(el);
      const event = el.type === "checkbox" || el.type === "radio" ? "change" : "input";
      el.addEventListener(event, () => saveValue(el));
    }
    const forms = root.querySelectorAll("form");
    for (const form of forms) {
      if (form._htmlstarPersistReset) continue;
      form._htmlstarPersistReset = true;
      form.addEventListener("reset", () => {
        const persistedInputs = form.querySelectorAll("[data-persist]");
        for (const input of persistedInputs) {
          clearPersisted(input);
        }
      });
    }
  }
  const INIT_KEY$1 = "_htmlstarSSE";
  const connections = /* @__PURE__ */ new Map();
  function initSSEConnection(el) {
    const url = el.dataset.sse;
    if (!url) return;
    const source = new EventSource(url);
    source.onmessage = (event) => {
      const swapStrategy = resolve(el, "swap") || "prepend";
      swap(el, event.data, swapStrategy);
    };
    const eventTypes = el.dataset.sseEvents;
    if (eventTypes) {
      const types = eventTypes.split(",").map((t) => t.trim());
      for (const type of types) {
        source.addEventListener(type, (event) => {
          const swapStrategy = resolve(el, "swap") || "prepend";
          swap(el, event.data, swapStrategy);
        });
      }
    }
    source.onerror = (err) => {
      console.error("htmlstar SSE error:", err);
      el.dataset.sseError = "";
    };
    source.onopen = () => {
      delete el.dataset.sseError;
      el.dataset.sseConnected = "";
    };
    connections.set(el, source);
    el[INIT_KEY$1] = source;
  }
  function closeSSE(el) {
    const source = connections.get(el);
    if (source) {
      source.close();
      connections.delete(el);
      delete el[INIT_KEY$1];
      delete el.dataset.sseConnected;
    }
  }
  function closeAllSSE() {
    for (const [el, source] of connections) {
      source.close();
      delete el[INIT_KEY$1];
      delete el.dataset.sseConnected;
    }
    connections.clear();
  }
  function initSSE(root) {
    const elements = root.querySelectorAll("[data-sse]");
    for (const el of elements) {
      if (el[INIT_KEY$1]) continue;
      initSSEConnection(el);
    }
  }
  function initPolling(root, onInit) {
    const elements = root.querySelectorAll("[data-poll]");
    for (const el of elements) {
      if (el._htmlstarPoll) continue;
      const interval = parseInterval(el.dataset.poll);
      if (!interval) continue;
      const url = el.dataset.href || el.dataset.poll;
      if (!url || url === el.dataset.poll) {
        const href = el.dataset.href;
        if (!href) continue;
      }
      const poll = async () => {
        try {
          const targetUrl = el.dataset.href || url;
          const res = await fetch(targetUrl, {
            headers: { "X-Requested-With": "htmlstar" }
          });
          if (!res.ok) throw new Error(res.statusText);
          const html = await res.text();
          const swapStrategy = resolve(el, "swap") || "inner";
          await swap(el, html, swapStrategy);
          if (onInit) onInit(el);
        } catch (err) {
          console.error("htmlstar polling error:", err);
          el.dataset.pollError = "";
        }
      };
      el._htmlstarPoll = setInterval(poll, interval);
    }
  }
  function parseInterval(str) {
    if (!str) return null;
    const match = str.match(/^(\d+)(ms|s|m)?$/);
    if (!match) return null;
    const value = parseInt(match[1], 10);
    const unit = match[2] || "ms";
    switch (unit) {
      case "s":
        return value * 1e3;
      case "m":
        return value * 60 * 1e3;
      default:
        return value;
    }
  }
  function stopPolling(el) {
    if (el._htmlstarPoll) {
      clearInterval(el._htmlstarPoll);
      delete el._htmlstarPoll;
    }
  }
  const INIT_KEY = "_htmlstarPrefetch";
  const prefetching = /* @__PURE__ */ new Set();
  let visibleObserver;
  function getVisibleObserver() {
    if (!visibleObserver) {
      visibleObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            prefetchElement(entry.target);
            visibleObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "100px" });
    }
    return visibleObserver;
  }
  function parsePrefetchMode(value) {
    if (!value || value === "true") return { mode: "hover", delay: 0 };
    if (value === "false" || value === "") return { mode: "none", delay: 0 };
    const [mode, delayStr] = value.split(":");
    const delay = delayStr ? parseInt(delayStr, 10) : 0;
    return { mode, delay };
  }
  function prefetchElement(el) {
    const url = getURL(el);
    if (!url) return;
    if (getMethod(el) !== "GET") return;
    if (shouldSkip(el, url)) return;
    const cacheConfig = resolve(el, "cache") || "5m";
    const ttl = parseDuration(cacheConfig);
    if (ttl > 0) {
      prefetchURL(url, ttl);
    }
  }
  async function prefetchURL(url, ttl) {
    if (getFromCache(url, "GET")) return;
    if (prefetching.has(url)) return;
    prefetching.add(url);
    try {
      const res = await fetch(url, {
        method: "GET",
        headers: {
          "X-Requested-With": "htmlstar",
          "Purpose": "prefetch"
        },
        priority: "low"
      });
      if (res.ok) {
        const html = await res.text();
        setInCache(url, "GET", html, ttl);
      }
    } catch {
    } finally {
      prefetching.delete(url);
    }
  }
  function initPrefetch(root = document) {
    var _a;
    const selector = "a[href], [data-href]";
    const elements = root === document ? document.querySelectorAll(selector) : ((_a = root.matches) == null ? void 0 : _a.call(root, selector)) ? [root, ...root.querySelectorAll(selector)] : root.querySelectorAll(selector);
    for (const el of elements) {
      if (el[INIT_KEY]) continue;
      el[INIT_KEY] = true;
      const prefetchConfig = resolve(el, "prefetch");
      const { mode, delay } = parsePrefetchMode(prefetchConfig);
      if (mode === "none") continue;
      if (mode === "visible") {
        getVisibleObserver().observe(el);
      } else if (mode === "eager") {
        setTimeout(() => prefetchElement(el), 0);
      } else if (mode === "hover") {
        if (delay > 0) {
          let timeout;
          el.addEventListener("mouseenter", () => {
            timeout = setTimeout(() => prefetchElement(el), delay);
          });
          el.addEventListener("mouseleave", () => {
            clearTimeout(timeout);
          });
        } else {
          el.addEventListener("mouseenter", () => prefetchElement(el));
        }
      }
    }
  }
  function prefetch(url, ttl = "5m") {
    const ttlMs = typeof ttl === "string" ? parseDuration(ttl) : ttl;
    return prefetchURL(url, ttlMs);
  }
  /**
   * html★ (htmlstar)
   * A platform-native hypermedia framework for modern browsers
   *
   * @version 0.3.0
   * @license MIT
   */
  function init(root = document) {
    initTriggers(root, init);
    initPersistence(root);
    initSSE(root);
    initPolling(root, init);
    initPrefetch(root);
  }
  function autoInit() {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => init());
    } else {
      init();
    }
    initNavigation(init);
  }
  autoInit();
  const htmlstar = {
    // Core
    init,
    resolve,
    hasAttr,
    resolveAll,
    swap,
    // Config
    getConfig,
    clearConfigCache,
    // Request helpers
    getURL,
    getMethod,
    shouldSkip,
    handleRequest,
    // Utilities
    debounce,
    // State
    clearPersisted,
    clearPersistedByPrefix,
    // SSE
    closeSSE,
    closeAllSSE,
    stopPolling,
    // Navigation
    hasNavigationAPI,
    updateHistory,
    // Prefetch
    prefetch,
    // Cache
    getFromCache,
    setInCache,
    invalidateCache,
    invalidateCacheByPattern,
    clearCache,
    getCacheStats,
    parseDuration,
    // Transitions
    hasViewTransitions,
    swapWithTransition,
    setTransitionName,
    clearTransitionName,
    injectDefaultStyles,
    // Version
    version: "0.3.0",
    // Defaults (read-only reference)
    DEFAULTS: Object.freeze({ ...DEFAULTS })
  };
  if (typeof window !== "undefined") {
    window.htmlstar = htmlstar;
  }
  exports2.DEFAULTS = DEFAULTS;
  exports2.clearCache = clearCache;
  exports2.clearConfigCache = clearConfigCache;
  exports2.clearPersisted = clearPersisted;
  exports2.clearPersistedByPrefix = clearPersistedByPrefix;
  exports2.clearTransitionName = clearTransitionName;
  exports2.closeAllSSE = closeAllSSE;
  exports2.closeSSE = closeSSE;
  exports2.debounce = debounce;
  exports2.default = htmlstar;
  exports2.getCacheStats = getCacheStats;
  exports2.getConfig = getConfig;
  exports2.getFromCache = getFromCache;
  exports2.getMethod = getMethod;
  exports2.getURL = getURL;
  exports2.handleRequest = handleRequest;
  exports2.hasAttr = hasAttr;
  exports2.hasNavigationAPI = hasNavigationAPI;
  exports2.hasViewTransitions = hasViewTransitions;
  exports2.init = init;
  exports2.injectDefaultStyles = injectDefaultStyles;
  exports2.invalidateCache = invalidateCache;
  exports2.invalidateCacheByPattern = invalidateCacheByPattern;
  exports2.parseDuration = parseDuration;
  exports2.prefetch = prefetch;
  exports2.resolve = resolve;
  exports2.resolveAll = resolveAll;
  exports2.setInCache = setInCache;
  exports2.setTransitionName = setTransitionName;
  exports2.shouldSkip = shouldSkip;
  exports2.stopPolling = stopPolling;
  exports2.swap = swap;
  exports2.swapWithTransition = swapWithTransition;
  exports2.updateHistory = updateHistory;
  Object.defineProperties(exports2, { __esModule: { value: true }, [Symbol.toStringTag]: { value: "Module" } });
}));
//# sourceMappingURL=html-star.umd.cjs.map
