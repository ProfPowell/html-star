let U = null;
function Ye() {
  const e = document.querySelector('script[type="htmlstar/config"]');
  if (!e) return null;
  try {
    return JSON.parse(e.textContent);
  } catch (t) {
    return console.error("htmlstar: Invalid JSON config", t), null;
  }
}
function Ve() {
  const e = {}, t = document.querySelectorAll('meta[name^="htmlstar:"]');
  for (const r of t) {
    const n = r.getAttribute("name").replace("htmlstar:", ""), s = r.getAttribute("content");
    e[n] = s;
  }
  return e;
}
function Ke(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function Je(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
function Le(e, t) {
  for (const r of t)
    if (e[r] !== void 0)
      return String(e[r]);
}
function Pe(e = !1) {
  if (U && !e)
    return U;
  const t = Ye() || {};
  return U = {
    defaults: {
      ...Ve(),
      ...t.defaults || {}
    },
    selectors: t.selectors || {}
  }, U;
}
function Ae(e, t) {
  const r = Pe(), n = String(t), s = Array.from(/* @__PURE__ */ new Set([
    n,
    Ke(n),
    Je(n)
  ]));
  for (const [a, o] of Object.entries(r.selectors))
    if (e.matches(a)) {
      const i = Le(o, s);
      if (i !== void 0) return i;
    }
  return Le(r.defaults, s);
}
function ze() {
  U = null;
}
const D = {
  swap: "inner",
  transitions: "true",
  debounce: 300
}, ke = /* @__PURE__ */ new Set([
  "target",
  "swap",
  "select",
  "push",
  "replace",
  "confirm",
  "transitions",
  "prefetch",
  "cache",
  "cacheStorage",
  "sendHeaders",
  "instant",
  "errorTarget",
  "loadingTarget",
  "loadingClass",
  "queue"
]);
function Be(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function l(e, t) {
  const r = Be(t);
  if (!(ke.has(t) || ke.has(r))) {
    if (e.dataset && e.dataset[r] !== void 0)
      return e.dataset[r];
    const o = Ae(e, t);
    return o !== void 0 ? o : D[r] ?? D[t] ?? null;
  }
  let s = e;
  for (; s && s !== document; ) {
    if (s.dataset && s.dataset[r] !== void 0)
      return s.dataset[r];
    s = s.parentElement;
  }
  const a = Ae(e, t);
  return a !== void 0 ? a : D[r] ?? D[t] ?? null;
}
function w(e, t) {
  const r = l(e, t);
  return r === null ? !1 : r === "" ? !0 : r !== "false";
}
function Ze(e) {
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
    "cache",
    "cacheStorage",
    "sendHeaders",
    "instant",
    "errorTarget",
    "loadingTarget",
    "loadingClass",
    "queue"
  ], r = {};
  for (const n of t) {
    const s = l(e, n);
    s !== null && (r[n] = s);
  }
  return r;
}
const W = typeof window < "u" && "navigation" in window;
let ne = null;
function Re(e, t, r) {
  var s;
  const n = {
    ...r,
    scrollY: window.scrollY,
    timestamp: Date.now(),
    htmlStar: !0
    // Mark as html-star navigation for traverse detection
  };
  if (w(e, "push")) {
    const a = {
      target: r.target,
      swap: r.swap,
      select: r.select,
      scrollY: window.scrollY,
      timestamp: Date.now(),
      htmlStar: !0
    };
    (s = history.state) != null && s.htmlStar || history.replaceState(a, ""), W && navigation.updateCurrentEntry({ state: a }), history.pushState(n, "", t), W && navigation.updateCurrentEntry({ state: n });
  } else w(e, "replace") && (history.replaceState(n, "", t), W && navigation.updateCurrentEntry({ state: n }));
}
async function De(e, t) {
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
    let n = await r.text();
    const s = document.querySelector(t.target);
    t.select && (n = se(n, t.select)), s && (await L(s, n, t.swap || "inner"), typeof t.scrollY == "number" && requestAnimationFrame(() => {
      window.scrollTo(0, t.scrollY);
    }), ne && ne(s), window.dispatchEvent(new CustomEvent("htmlstar:navigated", {
      detail: {
        url: e,
        target: t.target,
        swap: t.swap,
        isTraverse: !0
      }
    })));
  } catch (r) {
    console.error("htmlstar: navigation error", r), location.reload();
  }
}
function Qe() {
  navigation.addEventListener("navigate", (e) => {
    if (e.navigationType !== "traverse" || !e.canIntercept) return;
    const t = e.destination.getState();
    if (!(t != null && t.htmlStar) || !(t != null && t.target)) {
      location.reload();
      return;
    }
    e.intercept({
      scroll: "after-transition",
      focusReset: "after-transition",
      async handler() {
        await De(e.destination.url, t);
      }
    });
  });
}
function et() {
  window.addEventListener("popstate", async (e) => {
    await De(location.href, e.state);
  });
}
function tt(e) {
  ne = e, W ? Qe() : et();
}
const re = 300 * 1e3, x = "htmlstar:cache:";
function F(e) {
  if (e == null || e === !1 || e === "false") return 0;
  if (e === !0) return re;
  if (typeof e == "number" && Number.isFinite(e)) return e;
  const t = String(e).trim();
  if (t === "" || t === "true") return re;
  const r = t.match(/^(\d+)(s|m|h|d)?$/);
  if (!r) return 0;
  const n = parseInt(r[1], 10);
  switch (r[2] || "s") {
    case "s":
      return n * 1e3;
    case "m":
      return n * 60 * 1e3;
    case "h":
      return n * 60 * 60 * 1e3;
    case "d":
      return n * 24 * 60 * 60 * 1e3;
    default:
      return n * 1e3;
  }
}
function Oe(e) {
  if (e == null) return { ttl: 0, swr: !1 };
  const t = String(e).trim();
  if (t.startsWith("swr:")) {
    const r = t.slice(4);
    return { ttl: F(r || "true"), swr: !0 };
  }
  return t === "swr" ? { ttl: re, swr: !0 } : { ttl: F(e), swr: !1 };
}
const S = /* @__PURE__ */ new Map();
function ie(e, t = "GET") {
  return `${t}:${e}`;
}
function ce(e, t = "GET", r = {}) {
  const { allowStale: n = !1, storage: s = "memory" } = r, a = ie(e, t);
  let o = S.get(a);
  if (!o && s === "session" && (o = at(a), o && S.set(a, o)), !o) return null;
  const i = Date.now() > o.timestamp + o.ttl;
  return i && !n ? (S.delete(a), fe(a), null) : { html: o.html, isStale: i };
}
function le(e, t, r, n, s = "memory") {
  if (n <= 0) return;
  const a = ie(e, t), o = { html: r, timestamp: Date.now(), ttl: n };
  S.set(a, o), s === "session" && ot(a, o);
}
function nt(e, t = "GET") {
  const r = ie(e, t);
  S.delete(r), fe(r);
}
function xe(e) {
  const t = typeof e == "string" ? new RegExp(e) : e;
  for (const r of S.keys()) {
    const n = r.replace(/^[A-Z]+:/, "");
    t.test(n) && (S.delete(r), fe(r));
  }
  if (typeof sessionStorage < "u")
    for (let r = sessionStorage.length - 1; r >= 0; r--) {
      const n = sessionStorage.key(r);
      if (n != null && n.startsWith(x)) {
        const a = n.slice(x.length).replace(/^[A-Z]+:/, "");
        t.test(a) && sessionStorage.removeItem(n);
      }
    }
}
function rt() {
  if (S.clear(), typeof sessionStorage < "u")
    for (let e = sessionStorage.length - 1; e >= 0; e--) {
      const t = sessionStorage.key(e);
      t != null && t.startsWith(x) && sessionStorage.removeItem(t);
    }
}
function st() {
  return {
    size: S.size,
    keys: Array.from(S.keys())
  };
}
function ot(e, t) {
  if (!(typeof sessionStorage > "u"))
    try {
      sessionStorage.setItem(x + e, JSON.stringify(t));
    } catch {
    }
}
function at(e) {
  if (typeof sessionStorage > "u") return null;
  try {
    const t = sessionStorage.getItem(x + e);
    return t ? JSON.parse(t) : null;
  } catch {
    return null;
  }
}
function fe(e) {
  typeof sessionStorage > "u" || sessionStorage.removeItem(x + e);
}
const Y = 150;
function Fe() {
  return typeof document < "u" && typeof document.startViewTransition == "function";
}
function Ie(e, t = Y) {
  return new Promise((r) => {
    let n = !1;
    const s = () => {
      n || (n = !0, e.removeEventListener("transitionend", s), r());
    };
    e.addEventListener("transitionend", s, { once: !0 }), setTimeout(s, t + 50);
  });
}
async function Ne(e, t, r = {}) {
  const {
    duration: n = Y,
    skipFallback: s = !1
  } = r;
  if (Fe())
    return document.startViewTransition(t).finished;
  if (s)
    return t(), Promise.resolve();
  try {
    e.classList.add("htmlstar-swapping"), await Ie(e, n), t(), e.classList.remove("htmlstar-swapping"), e.classList.add("htmlstar-settling"), await Ie(e, n), e.classList.remove("htmlstar-settling");
  } catch (a) {
    throw e.classList.remove("htmlstar-swapping", "htmlstar-settling"), a;
  }
}
function it(e, t) {
  e.style.viewTransitionName = t;
}
function ct(e) {
  e.style.viewTransitionName = "";
}
function lt() {
  if (typeof document > "u" || document.getElementById("htmlstar-transitions-css")) return;
  const e = document.createElement("style");
  e.id = "htmlstar-transitions-css", e.textContent = `
    .htmlstar-swapping {
      opacity: 0;
      transition: opacity ${Y}ms ease-out;
    }
    .htmlstar-settling {
      opacity: 1;
      transition: opacity ${Y}ms ease-in;
    }
  `, document.head.appendChild(e);
}
const ue = /* @__PURE__ */ new Map();
let ft = 0;
function He(e, t) {
  !e || typeof t != "function" || ue.set(e, t);
}
function ut(e) {
  ue.delete(e);
}
function dt(e, t) {
  const r = typeof window < "u" ? window.Idiomorph || window.idiomorph : null;
  if (r) {
    if (typeof r.morph == "function") {
      r.morph(e, t);
      return;
    }
    if (typeof r == "function") {
      r(e, t);
      return;
    }
  }
  console.warn("htmlstar: morph strategy requested but no morphing library found. Falling back to inner swap."), e.innerHTML = t;
}
He("morph", dt);
const Q = /* @__PURE__ */ new WeakMap();
function R(e, t, r) {
  if (!e || !t) return;
  let n = Q.get(e);
  if (n || (n = {}, Q.set(e, n)), r)
    t in n || (n[t] = e.getAttribute(t)), e.setAttribute(t, "true");
  else if (t in n) {
    const s = n[t];
    s === null ? e.removeAttribute(t) : e.setAttribute(t, s), delete n[t];
  }
  Object.keys(n).length === 0 && Q.delete(e);
}
function G(e, t, r) {
  if (!e) return;
  const n = new CustomEvent(t, {
    detail: r,
    bubbles: !0,
    composed: !0
  });
  e.dispatchEvent(n);
}
function V(e) {
  return e.dataset.href || e.href || e.action || e.formAction || null;
}
function K(e) {
  return (e.dataset.method || e.method || e.formMethod || "GET").toUpperCase();
}
function J(e, t) {
  if (l(e, "target") === "" || !t) return !0;
  try {
    const n = new URL(t, location.href);
    if (n.origin !== location.origin || n.hash && n.pathname === location.pathname && n.search === location.search) return !0;
  } catch {
    return !0;
  }
  if (K(e) !== "GET") {
    const n = !!e.closest("form"), s = !!e.dataset.include;
    if (!n && !s) return !0;
  }
  return !!(e.hasAttribute("download") || e.target === "_blank");
}
function L(e, t, r = "inner") {
  const n = ue.get(r), s = () => {
    if (n) {
      n(e, t, { strategy: r });
      return;
    }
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
  return l(e, "transitions") === "false" ? (s(), Promise.resolve()) : Ne(e, s, {
    skipFallback: r === "outer" || r === "delete"
    // Skip fallback for element replacement
  });
}
function se(e, t) {
  if (!t) return e;
  const n = new DOMParser().parseFromString(e, "text/html").querySelectorAll(t);
  return n.length > 0 ? Array.from(n).map((s) => s.innerHTML).join("") : e;
}
function qe(e) {
  const t = new DOMParser().parseFromString(e, "text/html"), r = t.querySelectorAll("[data-oob]");
  for (const n of r) {
    const s = n.id;
    if (s) {
      const a = document.getElementById(s);
      if (a) {
        const o = n.dataset.swap || "outer";
        L(a, n.outerHTML, o);
      }
    }
    n.remove();
  }
  return t.body.innerHTML;
}
async function q(e, t, r) {
  var ge, ye;
  const n = V(e);
  if (J(e, n)) return;
  t == null || t.preventDefault(), delete e.dataset.error, delete e.dataset.errorMessage;
  const s = l(e, "confirm");
  if (s && !confirm(s)) return;
  let a = l(e, "target");
  if (!a) return;
  let o = a === "self" ? e : document.querySelector(a);
  if (!o) {
    console.warn(`htmlstar: target "${a}" not found`);
    return;
  }
  delete o.dataset.error;
  const i = l(e, "errorTarget"), f = i ? document.querySelector(i) : null, u = l(e, "loadingTarget"), p = u ? document.querySelector(u) : null, g = l(e, "loadingClass"), he = l(e, "queue") || "last";
  if (he === "first" && e._htmlstarInFlight)
    return;
  const b = K(e), v = l(e, "swap") || "inner", T = l(e, "select"), pe = o, H = {
    id: ++ft,
    url: n,
    method: b,
    target: a,
    swap: v,
    select: T,
    element: e
  };
  e.dataset.loading = "", e._htmlstarInFlight = !0, w(e, "disable") && (e.disabled = !0), R(e, "aria-busy", !0), w(e, "disable") && R(e, "aria-disabled", !0), R(o, "aria-busy", !0), p && (p.hidden = !1), g && (e.classList.add(g), pe.classList.add(g)), f && (f.hidden = !0);
  try {
    G(e, "htmlstar:request-start", H);
    const h = {
      method: b,
      headers: {
        "X-Requested-With": "htmlstar"
      }
    }, $ = e.dataset.headers;
    if ($)
      try {
        Object.assign(h.headers, JSON.parse($));
      } catch (d) {
        console.warn("htmlstar: Invalid headers JSON", d);
      }
    if (w(e, "sendHeaders") && (h.headers["X-HTMLStar-Target"] = a, T && (h.headers["X-HTMLStar-Select"] = T)), b !== "GET") {
      const d = e.closest("form");
      d && (h.body = new FormData(d));
    }
    const B = e.dataset.include;
    if (B) {
      const d = h.body || new FormData(), m = B === "self" ? [e] : document.querySelectorAll(B);
      for (const c of m)
        c.name && d.append(c.name, c.value);
      if (b === "GET") {
        const c = new URLSearchParams(d), k = n.includes("?") ? "&" : "?";
        h.url = n + k + c.toString();
      } else
        h.body = d;
    }
    const A = h.url || n;
    he !== "all" && o._htmlstarAbort && o._htmlstarAbort.abort();
    const we = new AbortController();
    o._htmlstarAbort = we, h.signal = we.signal;
    const Se = l(e, "cache"), be = l(e, "prefetch"), { ttl: ve, swr: _ } = Se !== null ? Oe(Se) : { ttl: 0, swr: !1 }, Xe = be !== null && be !== "false", Z = ve > 0 ? ve : Xe ? F("true") : 0, Te = l(e, "cacheStorage") || "memory";
    let y, P = !1;
    if (b === "GET" && Z > 0) {
      const d = ce(A, b, {
        allowStale: _,
        storage: Te
      });
      d && (y = d.html, P = !0, _ && d.isStale || d.isStale);
    }
    let E;
    const Ot = !y || _ && P;
    if ((!P || _ && P) && !(P && !_)) {
      const d = async () => {
        const m = await fetch(A, h);
        if (!m.ok)
          throw new Error(m.statusText);
        const c = m.headers.get("X-HTMLStar-Redirect");
        if (c)
          return window.location.href = c, { redirect: !0 };
        const k = m.headers.get("X-HTMLStar-Refresh");
        if (k === "true" || k === "")
          return window.location.reload(), { redirect: !0 };
        const I = m.headers.get("X-HTMLStar-Retarget");
        if (I) {
          const Ce = document.querySelector(I);
          Ce ? (o = Ce, a = I) : console.warn(`htmlstar: retarget "${I}" not found, using original target`);
        }
        const C = await m.text();
        return b === "GET" && Z > 0 && le(A, b, C, Z, Te), { html: C, res: m };
      };
      if (_ && P) {
        const m = d().then((c) => {
          var k, I;
          if (!(c != null && c.redirect) && c != null && c.html && c.html !== y) {
            let C = c.html;
            w(e, "oob") && (C = qe(C)), T && (C = se(C, T)), L(o, C, v).then(() => {
              r && o.isConnected && r(o);
            }), G(e, "htmlstar:request-end", {
              ...H,
              url: A,
              status: (k = c.res) == null ? void 0 : k.status,
              ok: (I = c.res) == null ? void 0 : I.ok,
              fromCache: !1
            });
          }
        }).catch(() => {
        });
        e._htmlstarSWR = m;
      } else {
        const m = await d();
        if (m != null && m.redirect) return;
        y = m.html, E = m.res;
      }
    }
    if (b !== "GET") {
      const d = l(e, "cacheInvalidate");
      if (d) {
        const m = d.split(",").map((c) => c.trim());
        for (const c of m)
          c && xe(c);
      }
    }
    w(e, "oob") && (y = qe(y)), T && (y = se(y, T));
    const Ee = v === "outer" ? o.parentElement : o;
    o.dataset.swapping = "", await L(o, y, v), v !== "outer" && delete o.dataset.swapping, o.tagName === "DIALOG" && !o.open && o.showModal(), Re(e, A, {
      target: a,
      swap: v,
      select: T
    }), v !== "outer" && (o.dataset.success = "", setTimeout(() => delete o.dataset.success, 2e3)), r && Ee && r(Ee), window.dispatchEvent(new CustomEvent("htmlstar:navigated", {
      detail: {
        url: A,
        target: a,
        swap: v
      }
    })), G(e, "htmlstar:request-end", {
      ...H,
      url: A,
      status: E == null ? void 0 : E.status,
      ok: E == null ? void 0 : E.ok,
      fromCache: !!y && !E
    });
  } catch (h) {
    if ((h == null ? void 0 : h.name) === "AbortError") {
      G(e, "htmlstar:request-abort", H);
      return;
    }
    e.dataset.error = "", e.dataset.errorMessage = h.message, o.dataset.error = "", console.error("htmlstar:", h), f && (f.hidden = !1, f._htmlstarRetry = () => q(e, null, r), f._htmlstarRetryDelegate || (f.addEventListener("click", ($) => {
      $.target.closest("[data-retry]") && f._htmlstarRetry && (f.hidden = !0, f._htmlstarRetry());
    }), f._htmlstarRetryDelegate = !0)), G(e, "htmlstar:request-error", {
      ...H,
      error: h
    });
  } finally {
    delete e.dataset.loading, e._htmlstarInFlight = !1, w(e, "disable") && (e.disabled = !1), R(e, "aria-busy", !1), R(e, "aria-disabled", !1), R(o, "aria-busy", !1), p && (p.hidden = !0), g && (e.classList.remove(g), pe.classList.remove(g)), ((ye = (ge = o._htmlstarAbort) == null ? void 0 : ge.signal) != null && ye.aborted || !o.isConnected) && delete o._htmlstarAbort;
  }
}
const N = "_htmlstar";
function Ge(e, t) {
  let r;
  return (...n) => {
    clearTimeout(r), r = setTimeout(() => e(...n), t);
  };
}
function mt(e, t) {
  let r = 0, n;
  return (...s) => {
    const a = Date.now();
    a - r >= t ? (e(...s), r = a) : (clearTimeout(n), n = setTimeout(() => {
      e(...s), r = Date.now();
    }, t - (a - r)));
  };
}
function ht(e, t) {
  const r = e.querySelectorAll("a[href]:not([data-trigger]), button[formaction]:not([data-trigger]), [data-href]:not([data-trigger])");
  for (const n of r)
    if (!(n[N] || (n[N] = !0, !l(n, "target"))))
      if (w(n, "instant")) {
        let a = !1;
        n.addEventListener("mousedown", (o) => {
          if (o.button !== 0) return;
          const i = V(n);
          J(n, i) || (a = !0, q(n, o, t));
        }), n.addEventListener("click", (o) => {
          if (a) {
            a = !1, o.preventDefault();
            return;
          }
          q(n, o, t);
        });
      } else
        n.addEventListener("click", (a) => q(n, a, t));
}
function pt(e, t) {
  const r = e.querySelectorAll("form[action]:not([data-trigger])");
  for (const n of r)
    n[N] || (n[N] = !0, !l(n, "target")) || n.addEventListener("submit", (a) => q(n, a, t));
}
function gt(e, t) {
  const r = e.querySelectorAll("[data-trigger]");
  for (const n of r) {
    if (n[N]) continue;
    n[N] = !0;
    const [s, ...a] = n.dataset.trigger.split(/\s+/);
    let o = (u) => q(n, u, t), i = 0;
    for (const u of a)
      if (u.startsWith("debounce:")) {
        const p = parseInt(u.split(":")[1], 10) || D.debounce;
        o = Ge(o, p);
      } else if (u.startsWith("throttle:")) {
        const p = parseInt(u.split(":")[1], 10) || 300;
        o = mt(o, p);
      } else if (u.startsWith("delay:"))
        i = parseInt(u.split(":")[1], 10) || 0;
      else if (u === "once") {
        const p = o;
        o = (...g) => {
          p(...g);
        };
      }
    if (i > 0) {
      const u = o;
      o = (...p) => setTimeout(() => u(...p), i);
    }
    if (s === "visible") {
      const u = new IntersectionObserver((p) => {
        p.forEach((g) => {
          g.isIntersecting && (o(null), u.unobserve(g.target));
        });
      }, { rootMargin: "100px" });
      u.observe(n);
      continue;
    }
    if (s === "load") {
      setTimeout(() => o(null), 0);
      continue;
    }
    const f = { once: a.includes("once") };
    n.addEventListener(s, o, f);
  }
}
function yt(e, t) {
  gt(e, t), ht(e, t), pt(e, t);
}
const Ue = "htmlstar:", Me = "_htmlstarPersist";
function de(e) {
  return e.dataset.persistScope === "session" ? sessionStorage : localStorage;
}
function me(e) {
  return Ue + e.dataset.persist;
}
function wt(e) {
  const t = de(e), r = me(e);
  e.type === "checkbox" ? t.setItem(r, e.checked ? "true" : "false") : e.type === "radio" ? e.checked && t.setItem(r, e.value) : t.setItem(r, e.value);
}
function St(e) {
  const t = de(e), r = me(e), n = t.getItem(r);
  n !== null && (e.type === "checkbox" ? e.checked = n === "true" : e.type === "radio" ? e.checked = e.value === n : e.value = n);
}
function We(e) {
  const t = de(e), r = me(e);
  t.removeItem(r);
}
function bt(e, t = "local") {
  const r = t === "session" ? sessionStorage : localStorage, n = Ue + e, s = [];
  for (let a = 0; a < r.length; a++) {
    const o = r.key(a);
    o.startsWith(n) && s.push(o);
  }
  for (const a of s)
    r.removeItem(a);
}
function vt(e) {
  const t = e.querySelectorAll("[data-persist]");
  for (const n of t) {
    if (n[Me]) continue;
    n[Me] = !0, St(n);
    const s = n.type === "checkbox" || n.type === "radio" ? "change" : "input";
    n.addEventListener(s, () => wt(n));
  }
  const r = e.querySelectorAll("form");
  for (const n of r)
    n._htmlstarPersistReset || (n._htmlstarPersistReset = !0, n.addEventListener("reset", () => {
      const s = n.querySelectorAll("[data-persist]");
      for (const a of s)
        We(a);
    }));
}
const z = "_htmlstarSSE", M = /* @__PURE__ */ new Map();
let ee;
function $e() {
  ee || typeof document > "u" || typeof MutationObserver > "u" || (ee = new MutationObserver((e) => {
    for (const t of e)
      for (const r of t.removedNodes)
        Tt(r);
  }), ee.observe(document.documentElement || document.body, {
    childList: !0,
    subtree: !0
  }));
}
function Tt(e) {
  if (!e || e.nodeType !== 1) return;
  const t = e;
  M.has(t) && oe(t), t._htmlstarPoll && ae(t), t.querySelectorAll && t.querySelectorAll("[data-sse], [data-poll]").forEach((r) => {
    M.has(r) && oe(r), r._htmlstarPoll && ae(r);
  });
}
function Et(e) {
  const t = e.dataset.sse;
  if (!t) return;
  const r = new EventSource(t);
  r.onmessage = (s) => {
    const a = l(e, "swap") || "prepend";
    L(e, s.data, a);
  };
  const n = e.dataset.sseEvents;
  if (n) {
    const s = n.split(",").map((a) => a.trim());
    for (const a of s)
      r.addEventListener(a, (o) => {
        const i = l(e, "swap") || "prepend";
        L(e, o.data, i);
      });
  }
  r.onerror = (s) => {
    console.error("htmlstar SSE error:", s), e.dataset.sseError = "";
  }, r.onopen = () => {
    delete e.dataset.sseError, e.dataset.sseConnected = "";
  }, M.set(e, r), e[z] = r;
}
function oe(e) {
  const t = M.get(e);
  t && (t.close(), M.delete(e), delete e[z], delete e.dataset.sseConnected);
}
function Ct() {
  for (const [e, t] of M)
    t.close(), delete e[z], delete e.dataset.sseConnected;
  M.clear();
}
function Lt(e) {
  $e();
  const t = e.querySelectorAll("[data-sse]");
  for (const r of t)
    r[z] || Et(r);
}
function At(e, t) {
  $e();
  const r = e.querySelectorAll("[data-poll]");
  for (const n of r) {
    if (n._htmlstarPoll) continue;
    const s = kt(n.dataset.poll);
    if (!s) continue;
    const a = n.dataset.href || n.dataset.poll;
    if ((!a || a === n.dataset.poll) && !n.dataset.href)
      continue;
    const o = async () => {
      try {
        const i = n.dataset.href || a, f = await fetch(i, {
          headers: { "X-Requested-With": "htmlstar" }
        });
        if (!f.ok) throw new Error(f.statusText);
        const u = await f.text(), p = l(n, "swap") || "inner";
        await L(n, u, p), t && t(n);
      } catch (i) {
        console.error("htmlstar polling error:", i), n.dataset.pollError = "";
      }
    };
    n._htmlstarPoll = setInterval(o, s);
  }
}
function kt(e) {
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
function ae(e) {
  e._htmlstarPoll && (clearInterval(e._htmlstarPoll), delete e._htmlstarPoll);
}
const _e = "_htmlstarPrefetch", te = /* @__PURE__ */ new Set();
let j;
function It() {
  return j || (j = new IntersectionObserver((e) => {
    e.forEach((t) => {
      t.isIntersecting && (X(t.target), j.unobserve(t.target));
    });
  }, { rootMargin: "100px" })), j;
}
function qt(e) {
  if (e == null) return { mode: "none", delay: 0 };
  if (e === "" || e === "true") return { mode: "hover", delay: 0 };
  if (e === "false") return { mode: "none", delay: 0 };
  const [t, r] = e.split(":"), n = r ? parseInt(r, 10) : 0;
  return { mode: t, delay: n };
}
function X(e) {
  const t = V(e);
  if (!t || K(e) !== "GET" || J(e, t)) return;
  const r = l(e, "cache") || "5m", n = F(r);
  n > 0 && je(t, n);
}
async function je(e, t) {
  if (!ce(e, "GET") && !te.has(e)) {
    te.add(e);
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
        le(e, "GET", n, t);
      }
    } catch {
    } finally {
      te.delete(e);
    }
  }
}
function Mt(e = document) {
  var n;
  const t = "a[href], [data-href]", r = e === document ? document.querySelectorAll(t) : (n = e.matches) != null && n.call(e, t) ? [e, ...e.querySelectorAll(t)] : e.querySelectorAll(t);
  for (const s of r) {
    if (s[_e]) continue;
    const a = l(s, "prefetch"), { mode: o, delay: i } = qt(a);
    if (o !== "none") {
      if (s[_e] = !0, o === "visible")
        It().observe(s);
      else if (o === "eager")
        setTimeout(() => X(s), 0);
      else if (o === "hover")
        if (i > 0) {
          let f;
          s.addEventListener("mouseenter", () => {
            f = setTimeout(() => X(s), i);
          }), s.addEventListener("mouseleave", () => {
            clearTimeout(f);
          });
        } else
          s.addEventListener("mouseenter", () => X(s));
    }
  }
}
function _t(e, t = "5m") {
  const r = typeof t == "string" ? F(t) : t;
  return je(e, r);
}
/**
 * html★ (htmlstar)
 * A platform-native hypermedia framework for modern browsers
 *
 * @version 0.5.0
 * @license MIT
 */
function O(e = document) {
  yt(e, O), vt(e), Lt(e), At(e, O), Mt(e);
}
function Pt() {
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => O()) : O(), tt(O);
}
Pt();
const Rt = {
  // Core
  init: O,
  resolve: l,
  hasAttr: w,
  resolveAll: Ze,
  swap: L,
  // Config
  getConfig: Pe,
  clearConfigCache: ze,
  // Request helpers
  getURL: V,
  getMethod: K,
  shouldSkip: J,
  handleRequest: q,
  registerSwapStrategy: He,
  unregisterSwapStrategy: ut,
  // Utilities
  debounce: Ge,
  // State
  clearPersisted: We,
  clearPersistedByPrefix: bt,
  // SSE
  closeSSE: oe,
  closeAllSSE: Ct,
  stopPolling: ae,
  // Navigation
  hasNavigationAPI: W,
  updateHistory: Re,
  // Prefetch
  prefetch: _t,
  // Cache
  getFromCache: ce,
  setInCache: le,
  invalidateCache: nt,
  invalidateCacheByPattern: xe,
  clearCache: rt,
  getCacheStats: st,
  parseDuration: F,
  parseCacheConfig: Oe,
  // Transitions
  hasViewTransitions: Fe,
  swapWithTransition: Ne,
  setTransitionName: it,
  clearTransitionName: ct,
  injectDefaultStyles: lt,
  // Version
  version: "0.5.0",
  // Defaults (read-only reference)
  DEFAULTS: Object.freeze({ ...D })
};
typeof window < "u" && (window.htmlstar = Rt);
export {
  D as DEFAULTS,
  rt as clearCache,
  ze as clearConfigCache,
  We as clearPersisted,
  bt as clearPersistedByPrefix,
  ct as clearTransitionName,
  Ct as closeAllSSE,
  oe as closeSSE,
  Ge as debounce,
  Rt as default,
  st as getCacheStats,
  Pe as getConfig,
  ce as getFromCache,
  K as getMethod,
  V as getURL,
  q as handleRequest,
  w as hasAttr,
  W as hasNavigationAPI,
  Fe as hasViewTransitions,
  O as init,
  lt as injectDefaultStyles,
  nt as invalidateCache,
  xe as invalidateCacheByPattern,
  Oe as parseCacheConfig,
  F as parseDuration,
  _t as prefetch,
  He as registerSwapStrategy,
  l as resolve,
  Ze as resolveAll,
  le as setInCache,
  it as setTransitionName,
  J as shouldSkip,
  ae as stopPolling,
  L as swap,
  Ne as swapWithTransition,
  ut as unregisterSwapStrategy,
  Re as updateHistory
};
//# sourceMappingURL=html-star.js.map
