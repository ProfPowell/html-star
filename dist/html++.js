var HPP = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    DEFAULTS: () => DEFAULTS,
    clearConfigCache: () => clearConfigCache,
    clearPersisted: () => clearPersisted,
    clearPersistedByPrefix: () => clearPersistedByPrefix,
    closeAllSSE: () => closeAllSSE,
    closeSSE: () => closeSSE,
    debounce: () => debounce,
    default: () => index_default,
    getConfig: () => getConfig,
    getMethod: () => getMethod,
    getURL: () => getURL,
    handleRequest: () => handleRequest,
    hasAttr: () => hasAttr,
    init: () => init,
    resolve: () => resolve,
    resolveAll: () => resolveAll,
    shouldSkip: () => shouldSkip,
    stopPolling: () => stopPolling,
    swap: () => swap
  });

  // src/cascade.js
  var DEFAULTS = {
    swap: "inner",
    transitions: "true",
    debounce: 300
  };
  var INHERITABLE = /* @__PURE__ */ new Set([
    "target",
    "swap",
    "push",
    "replace",
    "confirm",
    "transitions"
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
    const meta = document.querySelector(`meta[name="html++:${attr}"]`);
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
      "disable"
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

  // src/config.js
  var cachedConfig = null;
  function loadJSONConfig() {
    const script = document.querySelector('script[type="html++/config"]');
    if (!script) return null;
    try {
      return JSON.parse(script.textContent);
    } catch (e) {
      console.error("html++: Invalid JSON config", e);
      return null;
    }
  }
  function loadMetaConfig() {
    const config = {};
    const metas = document.querySelectorAll('meta[name^="html++:"]');
    for (const meta of metas) {
      const name = meta.getAttribute("name").replace("html++:", "");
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

  // src/request.js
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
    const useTransitions = resolve(target, "transitions") !== "false" && typeof document.startViewTransition === "function";
    if (useTransitions) {
      return document.startViewTransition(doSwap).finished;
    }
    doSwap();
    return Promise.resolve();
  }
  function extractFragment(html, selector) {
    if (!selector) return html;
    const doc = new DOMParser().parseFromString(html, "text/html");
    const fragment = doc.querySelector(selector);
    if (fragment) {
      return fragment.innerHTML;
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
    e?.preventDefault();
    const confirmMsg = resolve(el, "confirm");
    if (confirmMsg && !confirm(confirmMsg)) return;
    const targetSelector = resolve(el, "target");
    if (!targetSelector) return;
    const target = targetSelector === "self" ? el : document.querySelector(targetSelector);
    if (!target) {
      console.warn(`html++: target "${targetSelector}" not found`);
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
          "X-Requested-With": "html++"
        }
      };
      const customHeaders = el.dataset.headers;
      if (customHeaders) {
        try {
          Object.assign(opts.headers, JSON.parse(customHeaders));
        } catch (e2) {
          console.warn("html++: Invalid headers JSON", e2);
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
      const res = await fetch(finalURL, opts);
      if (!res.ok) {
        throw new Error(res.statusText);
      }
      let html = await res.text();
      if (hasAttr(el, "oob")) {
        html = processOOB(html);
      }
      const selectSelector = el.dataset.select;
      if (selectSelector) {
        html = extractFragment(html, selectSelector);
      }
      target.dataset.swapping = "";
      await swap(target, html, swapStrategy);
      delete target.dataset.swapping;
      if (target.tagName === "DIALOG" && !target.open) {
        target.showModal();
      }
      if (hasAttr(el, "push")) {
        history.pushState({}, "", finalURL);
      } else if (hasAttr(el, "replace")) {
        history.replaceState({}, "", finalURL);
      }
      target.dataset.success = "";
      setTimeout(() => delete target.dataset.success, 2e3);
      if (onInit) {
        onInit(target);
      }
    } catch (err) {
      el.dataset.error = "";
      el.dataset.errorMessage = err.message;
      target.dataset.error = "";
      console.error("html++:", err);
    } finally {
      delete el.dataset.loading;
      if (hasAttr(el, "disable")) {
        el.disabled = false;
      }
    }
  }

  // src/triggers.js
  var INIT_KEY = "_hpp";
  function debounce(fn, ms) {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), ms);
    };
  }
  function initClickTriggers(root, onInit) {
    const elements = root.querySelectorAll("a[href], button[formaction]");
    for (const el of elements) {
      if (el[INIT_KEY]) continue;
      el[INIT_KEY] = true;
      const target = resolve(el, "target");
      if (!target) continue;
      el.addEventListener("click", (e) => handleRequest(el, e, onInit));
    }
  }
  function initSubmitTriggers(root, onInit) {
    const forms = root.querySelectorAll("form[action]");
    for (const form of forms) {
      if (form[INIT_KEY]) continue;
      form[INIT_KEY] = true;
      const target = resolve(form, "target");
      if (!target) continue;
      form.addEventListener("submit", (e) => handleRequest(form, e, onInit));
    }
  }
  function initInputTriggers(root, onInit) {
    const elements = root.querySelectorAll('[data-trigger="input"]');
    for (const el of elements) {
      if (el[INIT_KEY]) continue;
      el[INIT_KEY] = true;
      const debounceMs = parseInt(resolve(el, "debounce"), 10) || DEFAULTS.debounce;
      const handler = debounce((e) => handleRequest(el, e, onInit), debounceMs);
      el.addEventListener("input", handler);
    }
  }
  function initChangeTriggers(root, onInit) {
    const elements = root.querySelectorAll('[data-trigger="change"]');
    for (const el of elements) {
      if (el[INIT_KEY]) continue;
      el[INIT_KEY] = true;
      el.addEventListener("change", (e) => handleRequest(el, e, onInit));
    }
  }
  function initVisibleTriggers(root, onInit) {
    const elements = root.querySelectorAll('[data-trigger="visible"]');
    if (elements.length === 0) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          handleRequest(entry.target, null, onInit);
          observer.unobserve(entry.target);
        }
      }
    }, {
      rootMargin: "100px"
      // Trigger slightly before visible
    });
    for (const el of elements) {
      if (el[INIT_KEY]) continue;
      el[INIT_KEY] = true;
      observer.observe(el);
    }
  }
  function initLoadTriggers(root, onInit) {
    const elements = root.querySelectorAll('[data-trigger="load"]');
    for (const el of elements) {
      if (el[INIT_KEY]) continue;
      el[INIT_KEY] = true;
      handleRequest(el, null, onInit);
    }
  }
  function initTriggers(root, onInit) {
    initClickTriggers(root, onInit);
    initSubmitTriggers(root, onInit);
    initInputTriggers(root, onInit);
    initChangeTriggers(root, onInit);
    initVisibleTriggers(root, onInit);
    initLoadTriggers(root, onInit);
  }

  // src/state.js
  var PREFIX = "hpp:";
  var INIT_KEY2 = "_hppPersist";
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
      if (el[INIT_KEY2]) continue;
      el[INIT_KEY2] = true;
      restoreValue(el);
      const event = el.type === "checkbox" || el.type === "radio" ? "change" : "input";
      el.addEventListener(event, () => saveValue(el));
    }
    const forms = root.querySelectorAll("form");
    for (const form of forms) {
      if (form._hppPersistReset) continue;
      form._hppPersistReset = true;
      form.addEventListener("reset", () => {
        const persistedInputs = form.querySelectorAll("[data-persist]");
        for (const input of persistedInputs) {
          clearPersisted(input);
        }
      });
    }
  }

  // src/sse.js
  var INIT_KEY3 = "_hppSSE";
  var connections = /* @__PURE__ */ new Map();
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
      console.error("html++ SSE error:", err);
      el.dataset.sseError = "";
    };
    source.onopen = () => {
      delete el.dataset.sseError;
      el.dataset.sseConnected = "";
    };
    connections.set(el, source);
    el[INIT_KEY3] = source;
  }
  function closeSSE(el) {
    const source = connections.get(el);
    if (source) {
      source.close();
      connections.delete(el);
      delete el[INIT_KEY3];
      delete el.dataset.sseConnected;
    }
  }
  function closeAllSSE() {
    for (const [el, source] of connections) {
      source.close();
      delete el[INIT_KEY3];
      delete el.dataset.sseConnected;
    }
    connections.clear();
  }
  function initSSE(root) {
    const elements = root.querySelectorAll("[data-sse]");
    for (const el of elements) {
      if (el[INIT_KEY3]) continue;
      initSSEConnection(el);
    }
  }
  function initPolling(root, onInit) {
    const elements = root.querySelectorAll("[data-poll]");
    for (const el of elements) {
      if (el._hppPoll) continue;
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
            headers: { "X-Requested-With": "html++" }
          });
          if (!res.ok) throw new Error(res.statusText);
          const html = await res.text();
          const swapStrategy = resolve(el, "swap") || "inner";
          await swap(el, html, swapStrategy);
          if (onInit) onInit(el);
        } catch (err) {
          console.error("html++ polling error:", err);
          el.dataset.pollError = "";
        }
      };
      el._hppPoll = setInterval(poll, interval);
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
    if (el._hppPoll) {
      clearInterval(el._hppPoll);
      delete el._hppPoll;
    }
  }

  // src/index.js
  function init(root = document) {
    initTriggers(root, init);
    initPersistence(root);
    initSSE(root);
    initPolling(root, init);
  }
  function handlePopState() {
    location.reload();
  }
  function autoInit() {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => init());
    } else {
      init();
    }
    window.addEventListener("popstate", handlePopState);
  }
  autoInit();
  var HPP = {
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
    // Version
    version: "0.2.0",
    // Defaults (read-only reference)
    DEFAULTS: Object.freeze({ ...DEFAULTS })
  };
  if (typeof window !== "undefined") {
    window.HPP = HPP;
  }
  var index_default = HPP;
  return __toCommonJS(index_exports);
})();
/**
 * html++ v2
 * A platform-native hypermedia framework for modern browsers
 *
 * @version 0.2.0
 * @license MIT
 */
//# sourceMappingURL=html++.js.map
