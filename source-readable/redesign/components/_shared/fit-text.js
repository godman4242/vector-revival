function h(t, {
  min: n = 14,
  within: o = null,
  group: s = null,
  lines: i = 1
} = {}) {
  return !t || !globalThis.getComputedStyle ? 0 : T(t, C(t, n, o, i), s)
}
const y = () => new Map;

function T(t, n, o) {
  if (!o || !n) return n;
  o.set(t, n);
  const s = [...o].filter(([e]) => e.isConnected),
    i = Math.min(...s.map(([, e]) => e));
  for (const [e] of s) e.style.fontSize = `${i}px`;
  return i
}

function C(t, n, o, s) {
  const i = typeof s == "function" ? s(t) : s;
  t.style.fontSize = "";
  const e = parseFloat(getComputedStyle(t).fontSize) || 0;
  if (!e) return 0;
  if (!t.isConnected) return e;
  let r = e;
  const a = o || t,
    l = a.clientWidth;
  if (!l) return e;
  const u = i > 1 ? x(t, i) : b(t, a, l);
  for (; r > n && u();) r -= 1, t.style.fontSize = `${r}px`;
  return r
}

function x(t, n) {
  const o = globalThis.document?.createRange?.(),
    s = () => {
      if (o) return o.selectNodeContents(t), new Set([...o.getClientRects()].map(e => Math.round(e.top))).size;
      const i = parseFloat(getComputedStyle(t).lineHeight);
      return Number.isFinite(i) && i ? Math.round(t.scrollHeight / i) : 1
    };
  return () => s() > n || t.scrollWidth > t.clientWidth + 1
}
const z = t => b(t, t, t.clientWidth, 0)();

function b(t, n, o, s = 1) {
  const i = globalThis.document?.createRange?.(),
    e = i && getComputedStyle(n),
    r = e ? parseFloat(e.width) : NaN;
  if (!Number.isFinite(r)) return () => t.scrollWidth > o + s;
  const a = w => parseFloat(w) || 0,
    l = a(e.paddingLeft) + a(e.paddingRight),
    u = a(e.borderLeftWidth) + a(e.borderRightWidth),
    g = r + (e.boxSizing === "border-box" ? 0 : l + u),
    m = g ? n.getBoundingClientRect().width / g : 1,
    v = (g - u - (n === t ? l : 0)) * m;
  return i.selectNodeContents(t), () => i.getBoundingClientRect().width > v + m / 64
}
const c = new Map;
let d, f;
const p = () => {
  for (const [t, n] of c) t.isConnected && h(t, n.opts)
};

function S(t, n) {
  if (!t.isConnected || c.has(t) || !globalThis.ResizeObserver) return;
  const o = n?.within || t.parentElement || t;
  d || (globalThis.document?.fonts?.addEventListener?.("loadingdone", p), d = new ResizeObserver(s => {
    const i = new Set(s.map(e => e.target));
    for (const [e, r] of c) e.isConnected && i.has(r.target) && h(e, r.opts)
  }), globalThis.MutationObserver && document.documentElement && (f = new MutationObserver(() => {
    for (const [s, i] of c) s.isConnected || (c.delete(s), [...c.values()].some(e => e.target === i.target) || d.unobserve(i.target));
    c.size || (globalThis.document?.fonts?.removeEventListener?.("loadingdone", p), d.disconnect(), f.disconnect(), d = f = null)
  }), f.observe(document.documentElement, {
    childList: !0,
    subtree: !0
  }))), c.set(t, {
    target: o,
    opts: n
  }), d.observe(o)
}

function R(t, n) {
  if (!t) return;
  const o = () => {
    h(t, n), S(t, n)
  };
  globalThis.requestAnimationFrame?.(o), globalThis.setTimeout?.(o, 0), globalThis.document?.fonts?.ready?.then?.(o)
}
export {
  y as fitGroup, h as fitText, R as fitTextSoon, z as textOverflows
};
