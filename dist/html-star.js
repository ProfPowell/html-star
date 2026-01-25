const p = {
  swap: "inner",
  transitions: "true",
  debounce: 300
}, x = /* @__PURE__ */ new Set([
  "target",
  "swap",
  "select",
  "push",
  "replace",
  "confirm",
  "transitions"
]);
function $(t) {
  return t.replace(/-([a-z])/g, (e, r) => r.toUpperCase());
}
function i(t, e) {
  const r = $(e);
  if (!(x.has(e) || x.has(r)))
    return t.dataset && t.dataset[r] !== void 0 ? t.dataset[r] : p[r] ?? p[e] ?? null;
  let o = t;
  for (; o && o !== document; ) {
    if (o.dataset && o.dataset[r] !== void 0)
      return o.dataset[r];
    o = o.parentElement;
  }
  const s = document.documentElement;
  if (s && s.dataset && s.dataset[r] !== void 0)
    return s.dataset[r];
  const a = document.querySelector(`meta[name="htmlstar:${e}"]`);
  return a ? a.getAttribute("content") : p[r] ?? p[e] ?? null;
}
function h(t, e) {
  const r = i(t, e);
  return r === null ? !1 : r === "" ? !0 : r !== "false";
}
function B(t) {
  const e = [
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
  ], r = {};
  for (const n of e) {
    const o = i(t, n);
    o !== null && (r[n] = o);
  }
  return r;
}
let b = null;
function G() {
  const t = document.querySelector('script[type="htmlstar/config"]');
  if (!t) return null;
  try {
    return JSON.parse(t.textContent);
  } catch (e) {
    return console.error("htmlstar: Invalid JSON config", e), null;
  }
}
function K() {
  const t = {}, e = document.querySelectorAll('meta[name^="htmlstar:"]');
  for (const r of e) {
    const n = r.getAttribute("name").replace("htmlstar:", ""), o = r.getAttribute("content");
    t[n] = o;
  }
  return t;
}
function W(t = !1) {
  if (b && !t)
    return b;
  const e = G() || {};
  return b = {
    defaults: {
      ...K(),
      ...e.defaults || {}
    },
    selectors: e.selectors || {}
  }, b;
}
function X() {
  b = null;
}
const O = typeof window < "u" && "navigation" in window;
let k = null;
function R(t, e, r) {
  const n = {
    ...r,
    scrollY: window.scrollY,
    timestamp: Date.now(),
    htmlStar: !0
    // Mark as html-star navigation for traverse detection
  };
  h(t, "push") ? history.pushState(n, "", e) : h(t, "replace") && history.replaceState(n, "", e);
}
async function H(t, e) {
  if (!(e != null && e.htmlStar) || !(e != null && e.target)) {
    location.reload();
    return;
  }
  try {
    const r = await fetch(t, {
      headers: { "X-Requested-With": "htmlstar" }
    });
    if (!r.ok)
      throw new Error(r.statusText);
    const n = await r.text(), o = document.querySelector(e.target);
    o && (await m(o, n, e.swap || "inner"), typeof e.scrollY == "number" && window.scrollTo(0, e.scrollY), k && k(o));
  } catch (r) {
    console.error("htmlstar: navigation error", r), location.reload();
  }
}
function z() {
  navigation.addEventListener("navigate", (t) => {
    if (t.navigationType !== "traverse" || !t.canIntercept) return;
    const e = t.destination.getState();
    !(e != null && e.htmlStar) || !(e != null && e.target) || t.intercept({
      scroll: "after-transition",
      focusReset: "after-transition",
      async handler() {
        await H(t.destination.url, e);
      }
    });
  });
}
function Q() {
  window.addEventListener("popstate", async (t) => {
    await H(location.href, t.state);
  });
}
function Z(t) {
  k = t, O ? z() : Q();
}
function N(t) {
  return t.dataset.href || t.href || t.action || t.formAction || null;
}
function D(t) {
  return (t.dataset.method || t.method || t.formMethod || "GET").toUpperCase();
}
function U(t, e) {
  if (i(t, "target") === "" || !e) return !0;
  try {
    const r = new URL(e, location.href);
    if (r.origin !== location.origin || r.hash && r.pathname === location.pathname) return !0;
  } catch {
    return !0;
  }
  return !!(t.hasAttribute("download") || t.target === "_blank");
}
function m(t, e, r = "inner") {
  const n = () => {
    switch (r) {
      case "outer":
        t.outerHTML = e;
        break;
      case "prepend":
        t.insertAdjacentHTML("afterbegin", e);
        break;
      case "append":
      case "beforeend":
        t.insertAdjacentHTML("beforeend", e);
        break;
      case "before":
      case "beforebegin":
        t.insertAdjacentHTML("beforebegin", e);
        break;
      case "after":
      case "afterend":
        t.insertAdjacentHTML("afterend", e);
        break;
      case "delete":
        t.remove();
        break;
      case "none":
        break;
      default:
        t.innerHTML = e;
    }
  };
  return i(t, "transitions") !== "false" && typeof document.startViewTransition == "function" ? document.startViewTransition(n).finished : (n(), Promise.resolve());
}
function tt(t, e) {
  if (!e) return t;
  const n = new DOMParser().parseFromString(t, "text/html").querySelectorAll(e);
  return n.length > 0 ? Array.from(n).map((o) => o.innerHTML).join("") : t;
}
function et(t) {
  const e = new DOMParser().parseFromString(t, "text/html"), r = e.querySelectorAll("[data-oob]");
  for (const n of r) {
    const o = n.id;
    if (o) {
      const s = document.getElementById(o);
      if (s) {
        const a = n.dataset.swap || "outer";
        m(s, n.outerHTML, a);
      }
    }
    n.remove();
  }
  return e.body.innerHTML;
}
async function g(t, e, r) {
  const n = N(t);
  if (U(t, n)) return;
  e == null || e.preventDefault();
  const o = i(t, "confirm");
  if (o && !confirm(o)) return;
  const s = i(t, "target");
  if (!s) return;
  const a = s === "self" ? t : document.querySelector(s);
  if (!a) {
    console.warn(`htmlstar: target "${s}" not found`);
    return;
  }
  const l = D(t), f = i(t, "swap") || "inner";
  t.dataset.loading = "", h(t, "disable") && (t.disabled = !0);
  try {
    const c = {
      method: l,
      headers: {
        "X-Requested-With": "htmlstar"
      }
    }, T = t.dataset.headers;
    if (T)
      try {
        Object.assign(c.headers, JSON.parse(T));
      } catch (d) {
        console.warn("htmlstar: Invalid headers JSON", d);
      }
    if (l !== "GET") {
      const d = t.closest("form");
      d && (c.body = new FormData(d));
    }
    const A = t.dataset.include;
    if (A) {
      const d = c.body || new FormData(), J = A === "self" ? [t] : document.querySelectorAll(A);
      for (const S of J)
        S.name && d.append(S.name, S.value);
      if (l === "GET") {
        const S = new URLSearchParams(d), V = n.includes("?") ? "&" : "?";
        c.url = n + V + S.toString();
      } else
        c.body = d;
    }
    const C = c.url || n, L = await fetch(C, c);
    if (!L.ok)
      throw new Error(L.statusText);
    let w = await L.text();
    h(t, "oob") && (w = et(w));
    const M = i(t, "select");
    M && (w = tt(w, M));
    const P = f === "outer" ? a.parentElement : a;
    a.dataset.swapping = "", await m(a, w, f), f !== "outer" && delete a.dataset.swapping, a.tagName === "DIALOG" && !a.open && a.showModal(), R(t, C, {
      target: s,
      swap: f
    }), f !== "outer" && (a.dataset.success = "", setTimeout(() => delete a.dataset.success, 2e3)), r && P && r(P);
  } catch (c) {
    t.dataset.error = "", t.dataset.errorMessage = c.message, a.dataset.error = "", console.error("htmlstar:", c);
  } finally {
    delete t.dataset.loading, h(t, "disable") && (t.disabled = !1);
  }
}
const u = "_htmlstar";
function j(t, e) {
  let r;
  return (...n) => {
    clearTimeout(r), r = setTimeout(() => t(...n), e);
  };
}
function nt(t, e) {
  const r = t.querySelectorAll("a[href], button[formaction], [data-href]:not([data-trigger])");
  for (const n of r)
    n[u] || (n[u] = !0, !i(n, "target")) || n.addEventListener("click", (s) => g(n, s, e));
}
function rt(t, e) {
  const r = t.querySelectorAll("form[action]");
  for (const n of r)
    n[u] || (n[u] = !0, !i(n, "target")) || n.addEventListener("submit", (s) => g(n, s, e));
}
function ot(t, e) {
  const r = t.querySelectorAll('[data-trigger="input"]');
  for (const n of r) {
    if (n[u]) continue;
    n[u] = !0;
    const o = parseInt(i(n, "debounce"), 10) || p.debounce, s = j((a) => g(n, a, e), o);
    n.addEventListener("input", s);
  }
}
function st(t, e) {
  const r = t.querySelectorAll('[data-trigger="change"]');
  for (const n of r)
    n[u] || (n[u] = !0, n.addEventListener("change", (o) => g(n, o, e)));
}
function at(t, e) {
  const r = t.querySelectorAll('[data-trigger="visible"]');
  if (r.length === 0) return;
  const n = new IntersectionObserver((o) => {
    for (const s of o)
      s.isIntersecting && (g(s.target, null, e), n.unobserve(s.target));
  }, {
    rootMargin: "100px"
    // Trigger slightly before visible
  });
  for (const o of r)
    o[u] || (o[u] = !0, n.observe(o));
}
function it(t, e) {
  const r = t.querySelectorAll('[data-trigger="load"]');
  for (const n of r)
    n[u] || (n[u] = !0, g(n, null, e));
}
function ct(t, e) {
  nt(t, e), rt(t, e), ot(t, e), st(t, e), at(t, e), it(t, e);
}
const F = "htmlstar:", _ = "_htmlstarPersist";
function I(t) {
  return t.dataset.persistScope === "session" ? sessionStorage : localStorage;
}
function q(t) {
  return F + t.dataset.persist;
}
function ut(t) {
  const e = I(t), r = q(t);
  t.type === "checkbox" ? e.setItem(r, t.checked ? "true" : "false") : t.type === "radio" ? t.checked && e.setItem(r, t.value) : e.setItem(r, t.value);
}
function lt(t) {
  const e = I(t), r = q(t), n = e.getItem(r);
  n !== null && (t.type === "checkbox" ? t.checked = n === "true" : t.type === "radio" ? t.checked = t.value === n : t.value = n);
}
function Y(t) {
  const e = I(t), r = q(t);
  e.removeItem(r);
}
function ft(t, e = "local") {
  const r = e === "session" ? sessionStorage : localStorage, n = F + t, o = [];
  for (let s = 0; s < r.length; s++) {
    const a = r.key(s);
    a.startsWith(n) && o.push(a);
  }
  for (const s of o)
    r.removeItem(s);
}
function dt(t) {
  const e = t.querySelectorAll("[data-persist]");
  for (const n of e) {
    if (n[_]) continue;
    n[_] = !0, lt(n);
    const o = n.type === "checkbox" || n.type === "radio" ? "change" : "input";
    n.addEventListener(o, () => ut(n));
  }
  const r = t.querySelectorAll("form");
  for (const n of r)
    n._htmlstarPersistReset || (n._htmlstarPersistReset = !0, n.addEventListener("reset", () => {
      const o = n.querySelectorAll("[data-persist]");
      for (const s of o)
        Y(s);
    }));
}
const E = "_htmlstarSSE", v = /* @__PURE__ */ new Map();
function mt(t) {
  const e = t.dataset.sse;
  if (!e) return;
  const r = new EventSource(e);
  r.onmessage = (o) => {
    const s = i(t, "swap") || "prepend";
    m(t, o.data, s);
  };
  const n = t.dataset.sseEvents;
  if (n) {
    const o = n.split(",").map((s) => s.trim());
    for (const s of o)
      r.addEventListener(s, (a) => {
        const l = i(t, "swap") || "prepend";
        m(t, a.data, l);
      });
  }
  r.onerror = (o) => {
    console.error("htmlstar SSE error:", o), t.dataset.sseError = "";
  }, r.onopen = () => {
    delete t.dataset.sseError, t.dataset.sseConnected = "";
  }, v.set(t, r), t[E] = r;
}
function gt(t) {
  const e = v.get(t);
  e && (e.close(), v.delete(t), delete t[E], delete t.dataset.sseConnected);
}
function pt() {
  for (const [t, e] of v)
    e.close(), delete t[E], delete t.dataset.sseConnected;
  v.clear();
}
function ht(t) {
  const e = t.querySelectorAll("[data-sse]");
  for (const r of e)
    r[E] || mt(r);
}
function yt(t, e) {
  const r = t.querySelectorAll("[data-poll]");
  for (const n of r) {
    if (n._htmlstarPoll) continue;
    const o = wt(n.dataset.poll);
    if (!o) continue;
    const s = n.dataset.href || n.dataset.poll;
    if ((!s || s === n.dataset.poll) && !n.dataset.href)
      continue;
    const a = async () => {
      try {
        const l = n.dataset.href || s, f = await fetch(l, {
          headers: { "X-Requested-With": "htmlstar" }
        });
        if (!f.ok) throw new Error(f.statusText);
        const c = await f.text(), T = i(n, "swap") || "inner";
        await m(n, c, T), e && e(n);
      } catch (l) {
        console.error("htmlstar polling error:", l), n.dataset.pollError = "";
      }
    };
    n._htmlstarPoll = setInterval(a, o);
  }
}
function wt(t) {
  if (!t) return null;
  const e = t.match(/^(\d+)(ms|s|m)?$/);
  if (!e) return null;
  const r = parseInt(e[1], 10);
  switch (e[2] || "ms") {
    case "s":
      return r * 1e3;
    case "m":
      return r * 60 * 1e3;
    default:
      return r;
  }
}
function St(t) {
  t._htmlstarPoll && (clearInterval(t._htmlstarPoll), delete t._htmlstarPoll);
}
/**
 * html★ (htmlstar)
 * A platform-native hypermedia framework for modern browsers
 *
 * @version 0.2.0
 * @license MIT
 */
function y(t = document) {
  ct(t, y), dt(t), ht(t), yt(t, y);
}
function bt() {
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => y()) : y(), Z(y);
}
bt();
const vt = {
  // Core
  init: y,
  resolve: i,
  hasAttr: h,
  resolveAll: B,
  swap: m,
  // Config
  getConfig: W,
  clearConfigCache: X,
  // Request helpers
  getURL: N,
  getMethod: D,
  shouldSkip: U,
  handleRequest: g,
  // Utilities
  debounce: j,
  // State
  clearPersisted: Y,
  clearPersistedByPrefix: ft,
  // SSE
  closeSSE: gt,
  closeAllSSE: pt,
  stopPolling: St,
  // Navigation
  hasNavigationAPI: O,
  updateHistory: R,
  // Version
  version: "0.2.0",
  // Defaults (read-only reference)
  DEFAULTS: Object.freeze({ ...p })
};
typeof window < "u" && (window.htmlstar = vt);
export {
  p as DEFAULTS,
  X as clearConfigCache,
  Y as clearPersisted,
  ft as clearPersistedByPrefix,
  pt as closeAllSSE,
  gt as closeSSE,
  j as debounce,
  vt as default,
  W as getConfig,
  D as getMethod,
  N as getURL,
  g as handleRequest,
  h as hasAttr,
  O as hasNavigationAPI,
  y as init,
  i as resolve,
  B as resolveAll,
  U as shouldSkip,
  St as stopPolling,
  m as swap,
  R as updateHistory
};
//# sourceMappingURL=html-star.js.map
