const y = {
  swap: "inner",
  transitions: "true",
  debounce: 300
}, $ = /* @__PURE__ */ new Set([
  "target",
  "swap",
  "select",
  "push",
  "replace",
  "confirm",
  "transitions",
  "prefetch",
  "cache"
]);
function ee(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function c(e, t) {
  const r = ee(t);
  if (!($.has(t) || $.has(r)))
    return e.dataset && e.dataset[r] !== void 0 ? e.dataset[r] : y[r] ?? y[t] ?? null;
  let s = e;
  for (; s && s !== document; ) {
    if (s.dataset && s.dataset[r] !== void 0)
      return s.dataset[r];
    s = s.parentElement;
  }
  const o = document.documentElement;
  if (o && o.dataset && o.dataset[r] !== void 0)
    return o.dataset[r];
  const a = document.querySelector(`meta[name="htmlstar:${t}"]`);
  return a ? a.getAttribute("content") : y[r] ?? y[t] ?? null;
}
function w(e, t) {
  const r = c(e, t);
  return r === null ? !1 : r === "" ? !0 : r !== "false";
}
function te(e) {
  const t = [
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
    "cache"
  ], r = {};
  for (const n of t) {
    const s = c(e, n);
    s !== null && (r[n] = s);
  }
  return r;
}
let v = null;
function ne() {
  const e = document.querySelector('script[type="htmlstar/config"]');
  if (!e) return null;
  try {
    return JSON.parse(e.textContent);
  } catch (t) {
    return console.error("htmlstar: Invalid JSON config", t), null;
  }
}
function re() {
  const e = {}, t = document.querySelectorAll('meta[name^="htmlstar:"]');
  for (const r of t) {
    const n = r.getAttribute("name").replace("htmlstar:", ""), s = r.getAttribute("content");
    e[n] = s;
  }
  return e;
}
function se(e = !1) {
  if (v && !e)
    return v;
  const t = ne() || {};
  return v = {
    defaults: {
      ...re(),
      ...t.defaults || {}
    },
    selectors: t.selectors || {}
  }, v;
}
function oe() {
  v = null;
}
const K = typeof window < "u" && "navigation" in window;
let M = null;
function B(e, t, r) {
  const n = {
    ...r,
    scrollY: window.scrollY,
    timestamp: Date.now(),
    htmlStar: !0
    // Mark as html-star navigation for traverse detection
  };
  w(e, "push") ? history.pushState(n, "", t) : w(e, "replace") && history.replaceState(n, "", t);
}
async function J(e, t) {
  if (!(t != null && t.htmlStar) || !(t != null && t.target)) {
    location.reload();
    return;
  }
  try {
    const r = await fetch(e, {
      headers: { "X-Requested-With": "htmlstar" }
    });
    if (!r.ok)
      throw new Error(r.statusText);
    const n = await r.text(), s = document.querySelector(t.target);
    s && (await p(s, n, t.swap || "inner"), typeof t.scrollY == "number" && window.scrollTo(0, t.scrollY), M && M(s));
  } catch (r) {
    console.error("htmlstar: navigation error", r), location.reload();
  }
}
function ae() {
  navigation.addEventListener("navigate", (e) => {
    if (e.navigationType !== "traverse" || !e.canIntercept) return;
    const t = e.destination.getState();
    !(t != null && t.htmlStar) || !(t != null && t.target) || e.intercept({
      scroll: "after-transition",
      focusReset: "after-transition",
      async handler() {
        await J(e.destination.url, t);
      }
    });
  });
}
function ce() {
  window.addEventListener("popstate", async (e) => {
    await J(location.href, e.state);
  });
}
function ie(e) {
  M = e, K ? ae() : ce();
}
function k(e) {
  if (!e || e === "false") return 0;
  if (e === "true") return 300 * 1e3;
  const t = e.match(/^(\d+)(s|m|h|d)?$/);
  if (!t) return 0;
  const r = parseInt(t[1], 10);
  switch (t[2] || "s") {
    case "s":
      return r * 1e3;
    case "m":
      return r * 60 * 1e3;
    case "h":
      return r * 60 * 60 * 1e3;
    case "d":
      return r * 24 * 60 * 60 * 1e3;
    default:
      return r * 1e3;
  }
}
const m = /* @__PURE__ */ new Map();
function P(e, t = "GET") {
  return `${t}:${e}`;
}
function x(e, t = "GET") {
  const r = P(e, t), n = m.get(r);
  return n ? Date.now() > n.timestamp + n.ttl ? (m.delete(r), null) : n.html : null;
}
function R(e, t, r, n) {
  if (n <= 0) return;
  const s = P(e, t);
  m.set(s, {
    html: r,
    timestamp: Date.now(),
    ttl: n
  });
}
function ue(e, t = "GET") {
  m.delete(P(e, t));
}
function fe(e) {
  const t = typeof e == "string" ? new RegExp(e) : e;
  for (const r of m.keys()) {
    const n = r.replace(/^[A-Z]+:/, "");
    t.test(n) && m.delete(r);
  }
}
function le() {
  m.clear();
}
function de() {
  return {
    size: m.size,
    keys: Array.from(m.keys())
  };
}
function _(e) {
  return e.dataset.href || e.href || e.action || e.formAction || null;
}
function D(e) {
  return (e.dataset.method || e.method || e.formMethod || "GET").toUpperCase();
}
function O(e, t) {
  if (c(e, "target") === "" || !t) return !0;
  try {
    const r = new URL(t, location.href);
    if (r.origin !== location.origin || r.hash && r.pathname === location.pathname) return !0;
  } catch {
    return !0;
  }
  return !!(e.hasAttribute("download") || e.target === "_blank");
}
function p(e, t, r = "inner") {
  const n = () => {
    switch (r) {
      case "outer":
        e.outerHTML = t;
        break;
      case "prepend":
        e.insertAdjacentHTML("afterbegin", t);
        break;
      case "append":
      case "beforeend":
        e.insertAdjacentHTML("beforeend", t);
        break;
      case "before":
      case "beforebegin":
        e.insertAdjacentHTML("beforebegin", t);
        break;
      case "after":
      case "afterend":
        e.insertAdjacentHTML("afterend", t);
        break;
      case "delete":
        e.remove();
        break;
      case "none":
        break;
      default:
        e.innerHTML = t;
    }
  };
  return c(e, "transitions") !== "false" && typeof document.startViewTransition == "function" ? document.startViewTransition(n).finished : (n(), Promise.resolve());
}
function he(e, t) {
  if (!t) return e;
  const n = new DOMParser().parseFromString(e, "text/html").querySelectorAll(t);
  return n.length > 0 ? Array.from(n).map((s) => s.innerHTML).join("") : e;
}
function me(e) {
  const t = new DOMParser().parseFromString(e, "text/html"), r = t.querySelectorAll("[data-oob]");
  for (const n of r) {
    const s = n.id;
    if (s) {
      const o = document.getElementById(s);
      if (o) {
        const a = n.dataset.swap || "outer";
        p(o, n.outerHTML, a);
      }
    }
    n.remove();
  }
  return t.body.innerHTML;
}
async function g(e, t, r) {
  const n = _(e);
  if (O(e, n)) return;
  t == null || t.preventDefault();
  const s = c(e, "confirm");
  if (s && !confirm(s)) return;
  const o = c(e, "target");
  if (!o) return;
  const a = o === "self" ? e : document.querySelector(o);
  if (!a) {
    console.warn(`htmlstar: target "${o}" not found`);
    return;
  }
  const u = D(e), d = c(e, "swap") || "inner";
  e.dataset.loading = "", w(e, "disable") && (e.disabled = !0);
  try {
    const f = {
      method: u,
      headers: {
        "X-Requested-With": "htmlstar"
      }
    }, T = e.dataset.headers;
    if (T)
      try {
        Object.assign(f.headers, JSON.parse(T));
      } catch (i) {
        console.warn("htmlstar: Invalid headers JSON", i);
      }
    if (u !== "GET") {
      const i = e.closest("form");
      i && (f.body = new FormData(i));
    }
    const C = e.dataset.include;
    if (C) {
      const i = f.body || new FormData(), Z = C === "self" ? [e] : document.querySelectorAll(C);
      for (const b of Z)
        b.name && i.append(b.name, b.value);
      if (u === "GET") {
        const b = new URLSearchParams(i), Q = n.includes("?") ? "&" : "?";
        f.url = n + Q + b.toString();
      } else
        f.body = i;
    }
    const A = f.url || n, H = c(e, "cache"), I = H ? k(H) : 0;
    let h;
    if (u === "GET" && I > 0) {
      const i = x(A, u);
      i && (h = i);
    }
    if (!h) {
      const i = await fetch(A, f);
      if (!i.ok)
        throw new Error(i.statusText);
      h = await i.text(), u === "GET" && I > 0 && R(A, u, h, I);
    }
    w(e, "oob") && (h = me(h));
    const U = c(e, "select");
    U && (h = he(h, U));
    const F = d === "outer" ? a.parentElement : a;
    a.dataset.swapping = "", await p(a, h, d), d !== "outer" && delete a.dataset.swapping, a.tagName === "DIALOG" && !a.open && a.showModal(), B(e, A, {
      target: o,
      swap: d
    }), d !== "outer" && (a.dataset.success = "", setTimeout(() => delete a.dataset.success, 2e3)), r && F && r(F);
  } catch (f) {
    e.dataset.error = "", e.dataset.errorMessage = f.message, a.dataset.error = "", console.error("htmlstar:", f);
  } finally {
    delete e.dataset.loading, w(e, "disable") && (e.disabled = !1);
  }
}
const l = "_htmlstar";
function V(e, t) {
  let r;
  return (...n) => {
    clearTimeout(r), r = setTimeout(() => e(...n), t);
  };
}
function pe(e, t) {
  const r = e.querySelectorAll("a[href], button[formaction], [data-href]:not([data-trigger])");
  for (const n of r)
    n[l] || (n[l] = !0, !c(n, "target")) || n.addEventListener("click", (o) => g(n, o, t));
}
function ge(e, t) {
  const r = e.querySelectorAll("form[action]");
  for (const n of r)
    n[l] || (n[l] = !0, !c(n, "target")) || n.addEventListener("submit", (o) => g(n, o, t));
}
function ye(e, t) {
  const r = e.querySelectorAll('[data-trigger="input"]');
  for (const n of r) {
    if (n[l]) continue;
    n[l] = !0;
    const s = parseInt(c(n, "debounce"), 10) || y.debounce, o = V((a) => g(n, a, t), s);
    n.addEventListener("input", o);
  }
}
function we(e, t) {
  const r = e.querySelectorAll('[data-trigger="change"]');
  for (const n of r)
    n[l] || (n[l] = !0, n.addEventListener("change", (s) => g(n, s, t)));
}
function Se(e, t) {
  const r = e.querySelectorAll('[data-trigger="visible"]');
  if (r.length === 0) return;
  const n = new IntersectionObserver((s) => {
    for (const o of s)
      o.isIntersecting && (g(o.target, null, t), n.unobserve(o.target));
  }, {
    rootMargin: "100px"
    // Trigger slightly before visible
  });
  for (const s of r)
    s[l] || (s[l] = !0, n.observe(s));
}
function be(e, t) {
  const r = e.querySelectorAll('[data-trigger="load"]');
  for (const n of r)
    n[l] || (n[l] = !0, g(n, null, t));
}
function ve(e, t) {
  pe(e, t), ge(e, t), ye(e, t), we(e, t), Se(e, t), be(e, t);
}
const W = "htmlstar:", j = "_htmlstarPersist";
function G(e) {
  return e.dataset.persistScope === "session" ? sessionStorage : localStorage;
}
function N(e) {
  return W + e.dataset.persist;
}
function Ee(e) {
  const t = G(e), r = N(e);
  e.type === "checkbox" ? t.setItem(r, e.checked ? "true" : "false") : e.type === "radio" ? e.checked && t.setItem(r, e.value) : t.setItem(r, e.value);
}
function Te(e) {
  const t = G(e), r = N(e), n = t.getItem(r);
  n !== null && (e.type === "checkbox" ? e.checked = n === "true" : e.type === "radio" ? e.checked = e.value === n : e.value = n);
}
function X(e) {
  const t = G(e), r = N(e);
  t.removeItem(r);
}
function Ae(e, t = "local") {
  const r = t === "session" ? sessionStorage : localStorage, n = W + e, s = [];
  for (let o = 0; o < r.length; o++) {
    const a = r.key(o);
    a.startsWith(n) && s.push(a);
  }
  for (const o of s)
    r.removeItem(o);
}
function ke(e) {
  const t = e.querySelectorAll("[data-persist]");
  for (const n of t) {
    if (n[j]) continue;
    n[j] = !0, Te(n);
    const s = n.type === "checkbox" || n.type === "radio" ? "change" : "input";
    n.addEventListener(s, () => Ee(n));
  }
  const r = e.querySelectorAll("form");
  for (const n of r)
    n._htmlstarPersistReset || (n._htmlstarPersistReset = !0, n.addEventListener("reset", () => {
      const s = n.querySelectorAll("[data-persist]");
      for (const o of s)
        X(o);
    }));
}
const L = "_htmlstarSSE", E = /* @__PURE__ */ new Map();
function Le(e) {
  const t = e.dataset.sse;
  if (!t) return;
  const r = new EventSource(t);
  r.onmessage = (s) => {
    const o = c(e, "swap") || "prepend";
    p(e, s.data, o);
  };
  const n = e.dataset.sseEvents;
  if (n) {
    const s = n.split(",").map((o) => o.trim());
    for (const o of s)
      r.addEventListener(o, (a) => {
        const u = c(e, "swap") || "prepend";
        p(e, a.data, u);
      });
  }
  r.onerror = (s) => {
    console.error("htmlstar SSE error:", s), e.dataset.sseError = "";
  }, r.onopen = () => {
    delete e.dataset.sseError, e.dataset.sseConnected = "";
  }, E.set(e, r), e[L] = r;
}
function Ce(e) {
  const t = E.get(e);
  t && (t.close(), E.delete(e), delete e[L], delete e.dataset.sseConnected);
}
function Ie() {
  for (const [e, t] of E)
    t.close(), delete e[L], delete e.dataset.sseConnected;
  E.clear();
}
function qe(e) {
  const t = e.querySelectorAll("[data-sse]");
  for (const r of t)
    r[L] || Le(r);
}
function Me(e, t) {
  const r = e.querySelectorAll("[data-poll]");
  for (const n of r) {
    if (n._htmlstarPoll) continue;
    const s = Pe(n.dataset.poll);
    if (!s) continue;
    const o = n.dataset.href || n.dataset.poll;
    if ((!o || o === n.dataset.poll) && !n.dataset.href)
      continue;
    const a = async () => {
      try {
        const u = n.dataset.href || o, d = await fetch(u, {
          headers: { "X-Requested-With": "htmlstar" }
        });
        if (!d.ok) throw new Error(d.statusText);
        const f = await d.text(), T = c(n, "swap") || "inner";
        await p(n, f, T), t && t(n);
      } catch (u) {
        console.error("htmlstar polling error:", u), n.dataset.pollError = "";
      }
    };
    n._htmlstarPoll = setInterval(a, s);
  }
}
function Pe(e) {
  if (!e) return null;
  const t = e.match(/^(\d+)(ms|s|m)?$/);
  if (!t) return null;
  const r = parseInt(t[1], 10);
  switch (t[2] || "ms") {
    case "s":
      return r * 1e3;
    case "m":
      return r * 60 * 1e3;
    default:
      return r;
  }
}
function xe(e) {
  e._htmlstarPoll && (clearInterval(e._htmlstarPoll), delete e._htmlstarPoll);
}
const Y = "_htmlstarPrefetch", q = /* @__PURE__ */ new Set();
async function z(e, t) {
  if (!x(e, "GET") && !q.has(e)) {
    q.add(e);
    try {
      const r = await fetch(e, {
        method: "GET",
        headers: {
          "X-Requested-With": "htmlstar",
          Purpose: "prefetch"
        },
        priority: "low"
      });
      if (r.ok) {
        const n = await r.text();
        R(e, "GET", n, t);
      }
    } catch {
    } finally {
      q.delete(e);
    }
  }
}
function Re(e) {
  const t = _(e);
  if (!t || D(e) !== "GET" || O(e, t)) return;
  const r = c(e, "prefetch");
  if (r === "false" || r === "") return;
  const n = c(e, "cache") || "5m", s = k(n);
  s > 0 && z(t, s);
}
function _e(e = document) {
  var n;
  const t = "a[href], [data-href]", r = e === document ? document.querySelectorAll(t) : (n = e.matches) != null && n.call(e, t) ? [e, ...e.querySelectorAll(t)] : e.querySelectorAll(t);
  for (const s of r)
    s[Y] || (s[Y] = !0, s.addEventListener("mouseenter", () => Re(s), { once: !1 }));
}
function De(e, t = "5m") {
  const r = typeof t == "string" ? k(t) : t;
  return z(e, r);
}
/**
 * html★ (htmlstar)
 * A platform-native hypermedia framework for modern browsers
 *
 * @version 0.3.0
 * @license MIT
 */
function S(e = document) {
  ve(e, S), ke(e), qe(e), Me(e, S), _e(e);
}
function Oe() {
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => S()) : S(), ie(S);
}
Oe();
const Ge = {
  // Core
  init: S,
  resolve: c,
  hasAttr: w,
  resolveAll: te,
  swap: p,
  // Config
  getConfig: se,
  clearConfigCache: oe,
  // Request helpers
  getURL: _,
  getMethod: D,
  shouldSkip: O,
  handleRequest: g,
  // Utilities
  debounce: V,
  // State
  clearPersisted: X,
  clearPersistedByPrefix: Ae,
  // SSE
  closeSSE: Ce,
  closeAllSSE: Ie,
  stopPolling: xe,
  // Navigation
  hasNavigationAPI: K,
  updateHistory: B,
  // Prefetch
  prefetch: De,
  // Cache
  getFromCache: x,
  setInCache: R,
  invalidateCache: ue,
  invalidateCacheByPattern: fe,
  clearCache: le,
  getCacheStats: de,
  parseDuration: k,
  // Version
  version: "0.3.0",
  // Defaults (read-only reference)
  DEFAULTS: Object.freeze({ ...y })
};
typeof window < "u" && (window.htmlstar = Ge);
export {
  y as DEFAULTS,
  le as clearCache,
  oe as clearConfigCache,
  X as clearPersisted,
  Ae as clearPersistedByPrefix,
  Ie as closeAllSSE,
  Ce as closeSSE,
  V as debounce,
  Ge as default,
  de as getCacheStats,
  se as getConfig,
  x as getFromCache,
  D as getMethod,
  _ as getURL,
  g as handleRequest,
  w as hasAttr,
  K as hasNavigationAPI,
  S as init,
  ue as invalidateCache,
  fe as invalidateCacheByPattern,
  k as parseDuration,
  De as prefetch,
  c as resolve,
  te as resolveAll,
  R as setInCache,
  O as shouldSkip,
  xe as stopPolling,
  p as swap,
  B as updateHistory
};
//# sourceMappingURL=html-star.js.map
