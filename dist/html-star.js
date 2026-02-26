let N = null;
function Ge() {
  const e = document.querySelector('script[type="htmlstar/config"]');
  if (!e) return null;
  try {
    return JSON.parse(e.textContent);
  } catch (t) {
    return console.error("htmlstar: Invalid JSON config", t), null;
  }
}
function Ue() {
  const e = {}, t = document.querySelectorAll('meta[name^="htmlstar:"]');
  for (const r of t) {
    const n = r.getAttribute("name").replace("htmlstar:", ""), s = r.getAttribute("content");
    e[n] = s;
  }
  return e;
}
function We(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function $e(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
function Se(e, t) {
  for (const r of t)
    if (e[r] !== void 0)
      return String(e[r]);
}
function Le(e = !1) {
  if (N && !e)
    return N;
  const t = Ge() || {};
  return N = {
    defaults: {
      ...Ue(),
      ...t.defaults || {}
    },
    selectors: t.selectors || {}
  }, N;
}
function be(e, t) {
  const r = Le(), n = String(t), s = Array.from(/* @__PURE__ */ new Set([
    n,
    We(n),
    $e(n)
  ]));
  for (const [i, o] of Object.entries(r.selectors))
    if (e.matches(i)) {
      const a = Se(o, s);
      if (a !== void 0) return a;
    }
  return Se(r.defaults, s);
}
function je() {
  N = null;
}
const M = {
  swap: "inner",
  transitions: "true",
  debounce: 300
}, ve = /* @__PURE__ */ new Set([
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
  "instant"
]);
function Xe(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function u(e, t) {
  const r = Xe(t);
  if (!(ve.has(t) || ve.has(r))) {
    if (e.dataset && e.dataset[r] !== void 0)
      return e.dataset[r];
    const o = be(e, t);
    return o !== void 0 ? o : M[r] ?? M[t] ?? null;
  }
  let s = e;
  for (; s && s !== document; ) {
    if (s.dataset && s.dataset[r] !== void 0)
      return s.dataset[r];
    s = s.parentElement;
  }
  const i = be(e, t);
  return i !== void 0 ? i : M[r] ?? M[t] ?? null;
}
function w(e, t) {
  const r = u(e, t);
  return r === null ? !1 : r === "" ? !0 : r !== "false";
}
function Ye(e) {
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
    "sendHeaders",
    "instant"
  ], r = {};
  for (const n of t) {
    const s = u(e, n);
    s !== null && (r[n] = s);
  }
  return r;
}
const F = typeof window < "u" && "navigation" in window;
let B = null;
function ke(e, t, r) {
  var s;
  const n = {
    ...r,
    scrollY: window.scrollY,
    timestamp: Date.now(),
    htmlStar: !0
    // Mark as html-star navigation for traverse detection
  };
  if (w(e, "push")) {
    const i = {
      target: r.target,
      swap: r.swap,
      select: r.select,
      scrollY: window.scrollY,
      timestamp: Date.now(),
      htmlStar: !0
    };
    (s = history.state) != null && s.htmlStar || history.replaceState(i, ""), F && navigation.updateCurrentEntry({ state: i }), history.pushState(n, "", t), F && navigation.updateCurrentEntry({ state: n });
  } else w(e, "replace") && (history.replaceState(n, "", t), F && navigation.updateCurrentEntry({ state: n }));
}
async function Ie(e, t) {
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
    t.select && (n = Q(n, t.select)), s && (await E(s, n, t.swap || "inner"), typeof t.scrollY == "number" && requestAnimationFrame(() => {
      window.scrollTo(0, t.scrollY);
    }), B && B(s), window.dispatchEvent(new CustomEvent("htmlstar:navigated", {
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
function Ve() {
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
        await Ie(e.destination.url, t);
      }
    });
  });
}
function Ke() {
  window.addEventListener("popstate", async (e) => {
    await Ie(location.href, e.state);
  });
}
function Je(e) {
  B = e, F ? Ve() : Ke();
}
const Z = 300 * 1e3, O = "htmlstar:cache:";
function R(e) {
  if (e == null || e === !1 || e === "false") return 0;
  if (e === !0) return Z;
  if (typeof e == "number" && Number.isFinite(e)) return e;
  const t = String(e).trim();
  if (t === "" || t === "true") return Z;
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
function qe(e) {
  if (e == null) return { ttl: 0, swr: !1 };
  const t = String(e).trim();
  if (t.startsWith("swr:")) {
    const r = t.slice(4);
    return { ttl: R(r || "true"), swr: !0 };
  }
  return t === "swr" ? { ttl: Z, swr: !0 } : { ttl: R(e), swr: !1 };
}
const S = /* @__PURE__ */ new Map();
function ne(e, t = "GET") {
  return `${t}:${e}`;
}
function re(e, t = "GET", r = {}) {
  const { allowStale: n = !1, storage: s = "memory" } = r, i = ne(e, t);
  let o = S.get(i);
  if (!o && s === "session" && (o = et(i), o && S.set(i, o)), !o) return null;
  const a = Date.now() > o.timestamp + o.ttl;
  return a && !n ? (S.delete(i), oe(i), null) : { html: o.html, isStale: a };
}
function se(e, t, r, n, s = "memory") {
  if (n <= 0) return;
  const i = ne(e, t), o = { html: r, timestamp: Date.now(), ttl: n };
  S.set(i, o), s === "session" && Qe(i, o);
}
function ze(e, t = "GET") {
  const r = ne(e, t);
  S.delete(r), oe(r);
}
function Me(e) {
  const t = typeof e == "string" ? new RegExp(e) : e;
  for (const r of S.keys()) {
    const n = r.replace(/^[A-Z]+:/, "");
    t.test(n) && (S.delete(r), oe(r));
  }
  if (typeof sessionStorage < "u")
    for (let r = sessionStorage.length - 1; r >= 0; r--) {
      const n = sessionStorage.key(r);
      if (n != null && n.startsWith(O)) {
        const i = n.slice(O.length).replace(/^[A-Z]+:/, "");
        t.test(i) && sessionStorage.removeItem(n);
      }
    }
}
function Be() {
  if (S.clear(), typeof sessionStorage < "u")
    for (let e = sessionStorage.length - 1; e >= 0; e--) {
      const t = sessionStorage.key(e);
      t != null && t.startsWith(O) && sessionStorage.removeItem(t);
    }
}
function Ze() {
  return {
    size: S.size,
    keys: Array.from(S.keys())
  };
}
function Qe(e, t) {
  if (!(typeof sessionStorage > "u"))
    try {
      sessionStorage.setItem(O + e, JSON.stringify(t));
    } catch {
    }
}
function et(e) {
  if (typeof sessionStorage > "u") return null;
  try {
    const t = sessionStorage.getItem(O + e);
    return t ? JSON.parse(t) : null;
  } catch {
    return null;
  }
}
function oe(e) {
  typeof sessionStorage > "u" || sessionStorage.removeItem(O + e);
}
const U = 150;
function Pe() {
  return typeof document < "u" && typeof document.startViewTransition == "function";
}
function Ee(e, t = U) {
  return new Promise((r) => {
    let n = !1;
    const s = () => {
      n || (n = !0, e.removeEventListener("transitionend", s), r());
    };
    e.addEventListener("transitionend", s, { once: !0 }), setTimeout(s, t + 50);
  });
}
async function _e(e, t, r = {}) {
  const {
    duration: n = U,
    skipFallback: s = !1
  } = r;
  if (Pe())
    return document.startViewTransition(t).finished;
  if (s)
    return t(), Promise.resolve();
  try {
    e.classList.add("htmlstar-swapping"), await Ee(e, n), t(), e.classList.remove("htmlstar-swapping"), e.classList.add("htmlstar-settling"), await Ee(e, n), e.classList.remove("htmlstar-settling");
  } catch (i) {
    throw e.classList.remove("htmlstar-swapping", "htmlstar-settling"), i;
  }
}
function tt(e, t) {
  e.style.viewTransitionName = t;
}
function nt(e) {
  e.style.viewTransitionName = "";
}
function rt() {
  if (typeof document > "u" || document.getElementById("htmlstar-transitions-css")) return;
  const e = document.createElement("style");
  e.id = "htmlstar-transitions-css", e.textContent = `
    .htmlstar-swapping {
      opacity: 0;
      transition: opacity ${U}ms ease-out;
    }
    .htmlstar-settling {
      opacity: 1;
      transition: opacity ${U}ms ease-in;
    }
  `, document.head.appendChild(e);
}
const ie = /* @__PURE__ */ new Map();
let st = 0;
function Oe(e, t) {
  !e || typeof t != "function" || ie.set(e, t);
}
function ot(e) {
  ie.delete(e);
}
function it(e, t) {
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
Oe("morph", it);
const K = /* @__PURE__ */ new WeakMap();
function q(e, t, r) {
  if (!e || !t) return;
  let n = K.get(e);
  if (n || (n = {}, K.set(e, n)), r)
    t in n || (n[t] = e.getAttribute(t)), e.setAttribute(t, "true");
  else if (t in n) {
    const s = n[t];
    s === null ? e.removeAttribute(t) : e.setAttribute(t, s), delete n[t];
  }
  Object.keys(n).length === 0 && K.delete(e);
}
function D(e, t, r) {
  if (!e) return;
  const n = new CustomEvent(t, {
    detail: r,
    bubbles: !0,
    composed: !0
  });
  e.dispatchEvent(n);
}
function W(e) {
  return e.dataset.href || e.href || e.action || e.formAction || null;
}
function $(e) {
  return (e.dataset.method || e.method || e.formMethod || "GET").toUpperCase();
}
function j(e, t) {
  if (u(e, "target") === "" || !t) return !0;
  try {
    const n = new URL(t, location.href);
    if (n.origin !== location.origin || n.hash && n.pathname === location.pathname && n.search === location.search) return !0;
  } catch {
    return !0;
  }
  if ($(e) !== "GET") {
    const n = !!e.closest("form"), s = !!e.dataset.include;
    if (!n && !s) return !0;
  }
  return !!(e.hasAttribute("download") || e.target === "_blank");
}
function E(e, t, r = "inner") {
  const n = ie.get(r), s = () => {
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
  return u(e, "transitions") === "false" ? (s(), Promise.resolve()) : _e(e, s, {
    skipFallback: r === "outer" || r === "delete"
    // Skip fallback for element replacement
  });
}
function Q(e, t) {
  if (!t) return e;
  const n = new DOMParser().parseFromString(e, "text/html").querySelectorAll(t);
  return n.length > 0 ? Array.from(n).map((s) => s.innerHTML).join("") : e;
}
function Te(e) {
  const t = new DOMParser().parseFromString(e, "text/html"), r = t.querySelectorAll("[data-oob]");
  for (const n of r) {
    const s = n.id;
    if (s) {
      const i = document.getElementById(s);
      if (i) {
        const o = n.dataset.swap || "outer";
        E(i, n.outerHTML, o);
      }
    }
    n.remove();
  }
  return t.body.innerHTML;
}
async function P(e, t, r) {
  var fe, ue;
  const n = W(e);
  if (j(e, n)) return;
  t == null || t.preventDefault(), delete e.dataset.error, delete e.dataset.errorMessage;
  const s = u(e, "confirm");
  if (s && !confirm(s)) return;
  let i = u(e, "target");
  if (!i) return;
  let o = i === "self" ? e : document.querySelector(i);
  if (!o) {
    console.warn(`htmlstar: target "${i}" not found`);
    return;
  }
  delete o.dataset.error;
  const a = $(e), m = u(e, "swap") || "inner", c = u(e, "select"), g = {
    id: ++st,
    url: n,
    method: a,
    target: i,
    swap: m,
    select: c,
    element: e
  };
  e.dataset.loading = "", w(e, "disable") && (e.disabled = !0), q(e, "aria-busy", !0), w(e, "disable") && q(e, "aria-disabled", !0), q(o, "aria-busy", !0);
  try {
    D(e, "htmlstar:request-start", g);
    const h = {
      method: a,
      headers: {
        "X-Requested-With": "htmlstar"
      }
    }, le = e.dataset.headers;
    if (le)
      try {
        Object.assign(h.headers, JSON.parse(le));
      } catch (l) {
        console.warn("htmlstar: Invalid headers JSON", l);
      }
    if (w(e, "sendHeaders") && (h.headers["X-HTMLStar-Target"] = i, c && (h.headers["X-HTMLStar-Select"] = c)), a !== "GET") {
      const l = e.closest("form");
      l && (h.body = new FormData(l));
    }
    const Y = e.dataset.include;
    if (Y) {
      const l = h.body || new FormData(), d = Y === "self" ? [e] : document.querySelectorAll(Y);
      for (const f of d)
        f.name && l.append(f.name, f.value);
      if (a === "GET") {
        const f = new URLSearchParams(l), A = n.includes("?") ? "&" : "?";
        h.url = n + A + f.toString();
      } else
        h.body = l;
    }
    const T = h.url || n;
    o._htmlstarAbort && o._htmlstarAbort.abort();
    const de = new AbortController();
    o._htmlstarAbort = de, h.signal = de.signal;
    const me = u(e, "cache"), he = u(e, "prefetch"), { ttl: pe, swr: k } = me !== null ? qe(me) : { ttl: 0, swr: !1 }, He = he !== null && he !== "false", V = pe > 0 ? pe : He ? R("true") : 0, ge = u(e, "cacheStorage") || "memory";
    let y, I = !1;
    if (a === "GET" && V > 0) {
      const l = re(T, a, {
        allowStale: k,
        storage: ge
      });
      l && (y = l.html, I = !0, k && l.isStale || l.isStale);
    }
    let b;
    const It = !y || k && I;
    if ((!I || k && I) && !(I && !k)) {
      const l = async () => {
        const d = await fetch(T, h);
        if (!d.ok)
          throw new Error(d.statusText);
        const f = d.headers.get("X-HTMLStar-Redirect");
        if (f)
          return window.location.href = f, { redirect: !0 };
        const A = d.headers.get("X-HTMLStar-Refresh");
        if (A === "true" || A === "")
          return window.location.reload(), { redirect: !0 };
        const C = d.headers.get("X-HTMLStar-Retarget");
        if (C) {
          const we = document.querySelector(C);
          we ? (o = we, i = C) : console.warn(`htmlstar: retarget "${C}" not found, using original target`);
        }
        const v = await d.text();
        return a === "GET" && V > 0 && se(T, a, v, V, ge), { html: v, res: d };
      };
      if (k && I) {
        const d = l().then((f) => {
          var A, C;
          if (!(f != null && f.redirect) && f != null && f.html && f.html !== y) {
            let v = f.html;
            w(e, "oob") && (v = Te(v)), c && (v = Q(v, c)), E(o, v, m).then(() => {
              r && o.isConnected && r(o);
            }), D(e, "htmlstar:request-end", {
              ...g,
              url: T,
              status: (A = f.res) == null ? void 0 : A.status,
              ok: (C = f.res) == null ? void 0 : C.ok,
              fromCache: !1
            });
          }
        }).catch(() => {
        });
        e._htmlstarSWR = d;
      } else {
        const d = await l();
        if (d != null && d.redirect) return;
        y = d.html, b = d.res;
      }
    }
    if (a !== "GET") {
      const l = u(e, "cacheInvalidate");
      if (l) {
        const d = l.split(",").map((f) => f.trim());
        for (const f of d)
          f && Me(f);
      }
    }
    w(e, "oob") && (y = Te(y)), c && (y = Q(y, c));
    const ye = m === "outer" ? o.parentElement : o;
    o.dataset.swapping = "", await E(o, y, m), m !== "outer" && delete o.dataset.swapping, o.tagName === "DIALOG" && !o.open && o.showModal(), ke(e, T, {
      target: i,
      swap: m,
      select: c
    }), m !== "outer" && (o.dataset.success = "", setTimeout(() => delete o.dataset.success, 2e3)), r && ye && r(ye), window.dispatchEvent(new CustomEvent("htmlstar:navigated", {
      detail: {
        url: T,
        target: i,
        swap: m
      }
    })), D(e, "htmlstar:request-end", {
      ...g,
      url: T,
      status: b == null ? void 0 : b.status,
      ok: b == null ? void 0 : b.ok,
      fromCache: !!y && !b
    });
  } catch (h) {
    if ((h == null ? void 0 : h.name) === "AbortError") {
      D(e, "htmlstar:request-abort", g);
      return;
    }
    e.dataset.error = "", e.dataset.errorMessage = h.message, o.dataset.error = "", console.error("htmlstar:", h), D(e, "htmlstar:request-error", {
      ...g,
      error: h
    });
  } finally {
    delete e.dataset.loading, w(e, "disable") && (e.disabled = !1), q(e, "aria-busy", !1), q(e, "aria-disabled", !1), q(o, "aria-busy", !1), ((ue = (fe = o._htmlstarAbort) == null ? void 0 : fe.signal) != null && ue.aborted || !o.isConnected) && delete o._htmlstarAbort;
  }
}
const x = "_htmlstar";
function Re(e, t) {
  let r;
  return (...n) => {
    clearTimeout(r), r = setTimeout(() => e(...n), t);
  };
}
function at(e, t) {
  let r = 0, n;
  return (...s) => {
    const i = Date.now();
    i - r >= t ? (e(...s), r = i) : (clearTimeout(n), n = setTimeout(() => {
      e(...s), r = Date.now();
    }, t - (i - r)));
  };
}
function ct(e, t) {
  const r = e.querySelectorAll("a[href]:not([data-trigger]), button[formaction]:not([data-trigger]), [data-href]:not([data-trigger])");
  for (const n of r)
    if (!(n[x] || (n[x] = !0, !u(n, "target"))))
      if (w(n, "instant")) {
        let i = !1;
        n.addEventListener("mousedown", (o) => {
          if (o.button !== 0) return;
          const a = W(n);
          j(n, a) || (i = !0, P(n, o, t));
        }), n.addEventListener("click", (o) => {
          if (i) {
            i = !1, o.preventDefault();
            return;
          }
          P(n, o, t);
        });
      } else
        n.addEventListener("click", (i) => P(n, i, t));
}
function ft(e, t) {
  const r = e.querySelectorAll("form[action]:not([data-trigger])");
  for (const n of r)
    n[x] || (n[x] = !0, !u(n, "target")) || n.addEventListener("submit", (i) => P(n, i, t));
}
function ut(e, t) {
  const r = e.querySelectorAll("[data-trigger]");
  for (const n of r) {
    if (n[x]) continue;
    n[x] = !0;
    const [s, ...i] = n.dataset.trigger.split(/\s+/);
    let o = (c) => P(n, c, t), a = 0;
    for (const c of i)
      if (c.startsWith("debounce:")) {
        const p = parseInt(c.split(":")[1], 10) || M.debounce;
        o = Re(o, p);
      } else if (c.startsWith("throttle:")) {
        const p = parseInt(c.split(":")[1], 10) || 300;
        o = at(o, p);
      } else if (c.startsWith("delay:"))
        a = parseInt(c.split(":")[1], 10) || 0;
      else if (c === "once") {
        const p = o;
        o = (...g) => {
          p(...g);
        };
      }
    if (a > 0) {
      const c = o;
      o = (...p) => setTimeout(() => c(...p), a);
    }
    if (s === "visible") {
      const c = new IntersectionObserver((p) => {
        p.forEach((g) => {
          g.isIntersecting && (o(null), c.unobserve(g.target));
        });
      }, { rootMargin: "100px" });
      c.observe(n);
      continue;
    }
    if (s === "load") {
      setTimeout(() => o(null), 0);
      continue;
    }
    const m = { once: i.includes("once") };
    n.addEventListener(s, o, m);
  }
}
function lt(e, t) {
  ut(e, t), ct(e, t), ft(e, t);
}
const xe = "htmlstar:", Ae = "_htmlstarPersist";
function ae(e) {
  return e.dataset.persistScope === "session" ? sessionStorage : localStorage;
}
function ce(e) {
  return xe + e.dataset.persist;
}
function dt(e) {
  const t = ae(e), r = ce(e);
  e.type === "checkbox" ? t.setItem(r, e.checked ? "true" : "false") : e.type === "radio" ? e.checked && t.setItem(r, e.value) : t.setItem(r, e.value);
}
function mt(e) {
  const t = ae(e), r = ce(e), n = t.getItem(r);
  n !== null && (e.type === "checkbox" ? e.checked = n === "true" : e.type === "radio" ? e.checked = e.value === n : e.value = n);
}
function De(e) {
  const t = ae(e), r = ce(e);
  t.removeItem(r);
}
function ht(e, t = "local") {
  const r = t === "session" ? sessionStorage : localStorage, n = xe + e, s = [];
  for (let i = 0; i < r.length; i++) {
    const o = r.key(i);
    o.startsWith(n) && s.push(o);
  }
  for (const i of s)
    r.removeItem(i);
}
function pt(e) {
  const t = e.querySelectorAll("[data-persist]");
  for (const n of t) {
    if (n[Ae]) continue;
    n[Ae] = !0, mt(n);
    const s = n.type === "checkbox" || n.type === "radio" ? "change" : "input";
    n.addEventListener(s, () => dt(n));
  }
  const r = e.querySelectorAll("form");
  for (const n of r)
    n._htmlstarPersistReset || (n._htmlstarPersistReset = !0, n.addEventListener("reset", () => {
      const s = n.querySelectorAll("[data-persist]");
      for (const i of s)
        De(i);
    }));
}
const X = "_htmlstarSSE", L = /* @__PURE__ */ new Map();
let J;
function Ne() {
  J || typeof document > "u" || typeof MutationObserver > "u" || (J = new MutationObserver((e) => {
    for (const t of e)
      for (const r of t.removedNodes)
        gt(r);
  }), J.observe(document.documentElement || document.body, {
    childList: !0,
    subtree: !0
  }));
}
function gt(e) {
  if (!e || e.nodeType !== 1) return;
  const t = e;
  L.has(t) && ee(t), t._htmlstarPoll && te(t), t.querySelectorAll && t.querySelectorAll("[data-sse], [data-poll]").forEach((r) => {
    L.has(r) && ee(r), r._htmlstarPoll && te(r);
  });
}
function yt(e) {
  const t = e.dataset.sse;
  if (!t) return;
  const r = new EventSource(t);
  r.onmessage = (s) => {
    const i = u(e, "swap") || "prepend";
    E(e, s.data, i);
  };
  const n = e.dataset.sseEvents;
  if (n) {
    const s = n.split(",").map((i) => i.trim());
    for (const i of s)
      r.addEventListener(i, (o) => {
        const a = u(e, "swap") || "prepend";
        E(e, o.data, a);
      });
  }
  r.onerror = (s) => {
    console.error("htmlstar SSE error:", s), e.dataset.sseError = "";
  }, r.onopen = () => {
    delete e.dataset.sseError, e.dataset.sseConnected = "";
  }, L.set(e, r), e[X] = r;
}
function ee(e) {
  const t = L.get(e);
  t && (t.close(), L.delete(e), delete e[X], delete e.dataset.sseConnected);
}
function wt() {
  for (const [e, t] of L)
    t.close(), delete e[X], delete e.dataset.sseConnected;
  L.clear();
}
function St(e) {
  Ne();
  const t = e.querySelectorAll("[data-sse]");
  for (const r of t)
    r[X] || yt(r);
}
function bt(e, t) {
  Ne();
  const r = e.querySelectorAll("[data-poll]");
  for (const n of r) {
    if (n._htmlstarPoll) continue;
    const s = vt(n.dataset.poll);
    if (!s) continue;
    const i = n.dataset.href || n.dataset.poll;
    if ((!i || i === n.dataset.poll) && !n.dataset.href)
      continue;
    const o = async () => {
      try {
        const a = n.dataset.href || i, m = await fetch(a, {
          headers: { "X-Requested-With": "htmlstar" }
        });
        if (!m.ok) throw new Error(m.statusText);
        const c = await m.text(), p = u(n, "swap") || "inner";
        await E(n, c, p), t && t(n);
      } catch (a) {
        console.error("htmlstar polling error:", a), n.dataset.pollError = "";
      }
    };
    n._htmlstarPoll = setInterval(o, s);
  }
}
function vt(e) {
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
function te(e) {
  e._htmlstarPoll && (clearInterval(e._htmlstarPoll), delete e._htmlstarPoll);
}
const Ce = "_htmlstarPrefetch", z = /* @__PURE__ */ new Set();
let H;
function Et() {
  return H || (H = new IntersectionObserver((e) => {
    e.forEach((t) => {
      t.isIntersecting && (G(t.target), H.unobserve(t.target));
    });
  }, { rootMargin: "100px" })), H;
}
function Tt(e) {
  if (e == null) return { mode: "none", delay: 0 };
  if (e === "" || e === "true") return { mode: "hover", delay: 0 };
  if (e === "false") return { mode: "none", delay: 0 };
  const [t, r] = e.split(":"), n = r ? parseInt(r, 10) : 0;
  return { mode: t, delay: n };
}
function G(e) {
  const t = W(e);
  if (!t || $(e) !== "GET" || j(e, t)) return;
  const r = u(e, "cache") || "5m", n = R(r);
  n > 0 && Fe(t, n);
}
async function Fe(e, t) {
  if (!re(e, "GET") && !z.has(e)) {
    z.add(e);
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
        se(e, "GET", n, t);
      }
    } catch {
    } finally {
      z.delete(e);
    }
  }
}
function At(e = document) {
  var n;
  const t = "a[href], [data-href]", r = e === document ? document.querySelectorAll(t) : (n = e.matches) != null && n.call(e, t) ? [e, ...e.querySelectorAll(t)] : e.querySelectorAll(t);
  for (const s of r) {
    if (s[Ce]) continue;
    const i = u(s, "prefetch"), { mode: o, delay: a } = Tt(i);
    if (o !== "none") {
      if (s[Ce] = !0, o === "visible")
        Et().observe(s);
      else if (o === "eager")
        setTimeout(() => G(s), 0);
      else if (o === "hover")
        if (a > 0) {
          let m;
          s.addEventListener("mouseenter", () => {
            m = setTimeout(() => G(s), a);
          }), s.addEventListener("mouseleave", () => {
            clearTimeout(m);
          });
        } else
          s.addEventListener("mouseenter", () => G(s));
    }
  }
}
function Ct(e, t = "5m") {
  const r = typeof t == "string" ? R(t) : t;
  return Fe(e, r);
}
/**
 * html★ (htmlstar)
 * A platform-native hypermedia framework for modern browsers
 *
 * @version 0.4.0
 * @license MIT
 */
function _(e = document) {
  lt(e, _), pt(e), St(e), bt(e, _), At(e);
}
function Lt() {
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => _()) : _(), Je(_);
}
Lt();
const kt = {
  // Core
  init: _,
  resolve: u,
  hasAttr: w,
  resolveAll: Ye,
  swap: E,
  // Config
  getConfig: Le,
  clearConfigCache: je,
  // Request helpers
  getURL: W,
  getMethod: $,
  shouldSkip: j,
  handleRequest: P,
  registerSwapStrategy: Oe,
  unregisterSwapStrategy: ot,
  // Utilities
  debounce: Re,
  // State
  clearPersisted: De,
  clearPersistedByPrefix: ht,
  // SSE
  closeSSE: ee,
  closeAllSSE: wt,
  stopPolling: te,
  // Navigation
  hasNavigationAPI: F,
  updateHistory: ke,
  // Prefetch
  prefetch: Ct,
  // Cache
  getFromCache: re,
  setInCache: se,
  invalidateCache: ze,
  invalidateCacheByPattern: Me,
  clearCache: Be,
  getCacheStats: Ze,
  parseDuration: R,
  parseCacheConfig: qe,
  // Transitions
  hasViewTransitions: Pe,
  swapWithTransition: _e,
  setTransitionName: tt,
  clearTransitionName: nt,
  injectDefaultStyles: rt,
  // Version
  version: "0.4.0",
  // Defaults (read-only reference)
  DEFAULTS: Object.freeze({ ...M })
};
typeof window < "u" && (window.htmlstar = kt);
export {
  M as DEFAULTS,
  Be as clearCache,
  je as clearConfigCache,
  De as clearPersisted,
  ht as clearPersistedByPrefix,
  nt as clearTransitionName,
  wt as closeAllSSE,
  ee as closeSSE,
  Re as debounce,
  kt as default,
  Ze as getCacheStats,
  Le as getConfig,
  re as getFromCache,
  $ as getMethod,
  W as getURL,
  P as handleRequest,
  w as hasAttr,
  F as hasNavigationAPI,
  Pe as hasViewTransitions,
  _ as init,
  rt as injectDefaultStyles,
  ze as invalidateCache,
  Me as invalidateCacheByPattern,
  qe as parseCacheConfig,
  R as parseDuration,
  Ct as prefetch,
  Oe as registerSwapStrategy,
  u as resolve,
  Ye as resolveAll,
  se as setInCache,
  tt as setTransitionName,
  j as shouldSkip,
  te as stopPolling,
  E as swap,
  _e as swapWithTransition,
  ot as unregisterSwapStrategy,
  ke as updateHistory
};
//# sourceMappingURL=html-star.js.map
