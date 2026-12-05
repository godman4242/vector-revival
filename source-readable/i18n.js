import {
  cheatsAllowed as I
} from "./cheat-gate.js";
const L = "vector.locale";
let d = null,
  v = null,
  w = null,
  b = null,
  S = !1,
  k = new Set,
  u = "English";

function Z(t) {
  d = t, g = null, c = null, s = null, h = null
}

function tt(t) {
  w = t
}

function nt(t) {
  b = t
}

function et(t) {
  v = t
}

function lt(t = {}) {
  Object.hasOwn(t, "byDevice") && (S = !!t.byDevice), t.fallback && (u = t.fallback), Array.isArray(t.exclude) && (k = new Set(t.exclude))
}
const P = {
    get(t) {
      try {
        return globalThis.localStorage?.getItem(t) ?? null
      } catch {
        return null
      }
    },
    set(t, n) {
      try {
        globalThis.localStorage?.setItem(t, n)
      } catch {}
    }
  },
  y = () => v || P,
  O = "vector.aliases";
let m = null;

function R() {
  return m === null && (m = I() && y().get(O) === "1"), m
}

function rt(t) {
  y().set(O, t ? "1" : "0"), globalThis.location?.reload()
}
const q = t => Object.fromEntries(Object.entries(t).map(([n, l]) => [n, typeof l == "string" ? n : l]));
let c = null,
  g = null;

function A() {
  if (!g) {
    if (!d) throw new Error("i18n was not told where the language list is: call useCatalogue()");
    g = Promise.resolve().then(d).then(t => c = F(t)).catch(() => c = {
      langs: [],
      default: u,
      fallback: {}
    })
  }
  return g
}

function F(t) {
  return {
    langs: (t && t.langs || []).filter(n => !k.has(n.lang)),
    default: t && t.default || u,
    fallback: t && (t.fallback?.Fallbacks || t.fallback) || {}
  }
}
async function at() {
  return await A(), c.langs
}
let s = null,
  h = null,
  E = 0;
const x = new Set;

function C(t) {
  const n = new Set(c.langs.map(e => e.lang)),
    l = c.fallback[t];
  return l && n.has(l) ? l : n.has(t) ? t : n.has(u) ? u : (c.langs[0] || {}).lang || null
}

function W(t, n) {
  const l = new Map(n.map(a => [a.toLowerCase(), a])),
    e = String(t || "").trim().toLowerCase();
  if (l.has(e)) return l.get(e);
  const [r, ...i] = e.split("-");
  if (r === "zh") {
    const a = i.find(p => p === "hans" || p === "hant"),
      o = a ? a === "hant" : i.some(p => ["tw", "hk", "mo"].includes(p));
    return l.get(o ? "zh-hant" : "zh-hans") || null
  }
  return l.get(r) || null
}

function _() {
  if (!c) return null;
  const t = new Map(c.langs.map(l => [l.code, l.lang])),
    n = globalThis.navigator;
  for (const l of n?.languages?.length ? n.languages : [n?.language || ""]) {
    const e = W(l, [...t.keys()]);
    if (e) return t.get(e)
  }
  return null
}
const H = {
  zh: "zh-hans",
  "zh-cn": "zh-hans",
  "zh-sg": "zh-hans",
  "zh-my": "zh-hans",
  "zh-tw": "zh-hant",
  "zh-hk": "zh-hant",
  "zh-mo": "zh-hant"
};

function j(t) {
  if (!c || typeof t != "string" || !t) return null;
  const n = t.toLowerCase(),
    l = H[n] || n,
    e = c.langs.find(r => r.code.toLowerCase() === l || r.lang.toLowerCase() === l);
  return e ? e.lang : null
}

function K() {
  try {
    return j(new URLSearchParams(globalThis.location?.search || "").get("lang"))
  } catch {
    return null
  }
}
async function $() {
  return await A(), s || (h || (h = U().finally(() => {
    h = null
  })), h)
}
async function U() {
  let t = K() || (b ? b() : null) || y().get(L);
  if (!t && w) try {
    t = await w()
  } catch {
    t = null
  }
  return !t && S && (t = _()), s || (s = C(j(t) || t || c.default || u), s)
}

function T() {
  const t = c && s ? c.langs.find(n => n.lang === s) : null;
  return t ? t.code : "en"
}
async function ot() {
  const t = await $();
  return c.langs.find(n => n.lang === t) || null
}
async function ct(t) {
  await A();
  const n = ++E,
    l = C(t);
  if (!l || (y().set(L, l), s = l, await B(), n !== E)) return s;
  for (const e of [...x]) try {
    e(s)
  } catch {}
  return s
}

function st(t) {
  return x.add(t), () => x.delete(t)
}
const f = new Map;

function D(t, n) {
  if (!t.cache.has(n)) {
    const l = Promise.resolve().then(() => t.load(n)).catch(() => t.load(n)).catch(e => {
      throw t.cache.delete(n), e
    });
    t.cache.set(n, l)
  }
  return t.cache.get(n)
}

function it(t, n) {
  return f.has(t) || f.set(t, {
    live: {},
    load: n,
    cache: new Map,
    revision: 0
  }), f.get(t).live
}

function z(t) {
  return f.get(t)?.live || null
}
async function Y(t) {
  const n = f.get(t);
  if (!n) throw new Error(`no such word section: ${t}`);
  await $();
  const l = ++n.revision,
    e = T(),
    r = c.langs.find(o => o.lang === u)?.code,
    i = await D(n, e).catch(() => r && r !== e ? D(n, r).catch(() => ({})) : {}),
    a = n.live;
  if (e !== T() || l !== n.revision) return a;
  for (const o of Object.keys(a)) delete a[o];
  return Object.assign(a, R() ? q(i) : i), a
}
async function B() {
  await Promise.all([...f.keys()].map(t => Y(t)))
}

function ut(t, n, ...l) {
  const e = z(t),
    r = e && Object.hasOwn(e, n) ? e[n] : null;
  return G(r ?? n, l)
}

function G(t, n = []) {
  let l = String(t ?? "");
  for (const [e, r] of n.entries()) l = l.replaceAll(`{${e}}`, String(r));
  return l
}
const J = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  },
  M = t => String(t).replace(/[&<>"]/g, n => J[n]),
  N = /^https?:\/\/[^\s"'<>]+$/i;

function Q(t, n = null) {
  const l = String(t ?? "");
  if (!l.includes("<")) return null;
  let e = M(l);
  e = e.replace(/&lt;color=(#[0-9a-fA-F]{3,8})&gt;/g, '<span style="color: $1">'), e = e.replace(/&lt;\/color&gt;/g, "</span>");
  const r = (Array.isArray(n) ? n : []).map(o => String(o)).map(o => N.test(o) ? o : "");
  let i = 0;
  e = e.replace(/&lt;link&gt;/g, () => {
    const o = r[i++];
    return o ? `<a href="${M(o)}" target="_blank" rel="noopener noreferrer">` : ""
  });
  let a = 0;
  return e = e.replace(/&lt;\/link&gt;/g, () => r[a++] ? "</a>" : ""), e = e.replace(/&lt;(\/?)(b|br)\s*\/?&gt;/g, "<$1$2>"), e
}

function V(t, n, l = null) {
  if (!t) return;
  const e = Q(n, l);
  if (e === null) {
    t.textContent = n ?? "";
    return
  }
  t.innerHTML = `<span data-rich>${e}</span>`
}

function ft(t = globalThis.document) {
  if (!t) return 0;
  let n = 0;
  for (const l of t.querySelectorAll("[data-i18n]")) {
    const [e, r] = String(l.getAttribute("data-i18n")).split(":");
    if (!e || !r) continue;
    const i = z(e);
    !i || !Object.hasOwn(i, r) || (V(l, i[r]), n++)
  }
  for (const l of t.querySelectorAll("[data-i18n-attr]"))
    for (const e of String(l.getAttribute("data-i18n-attr")).split(";")) {
      const [r, i, a] = e.trim().split(":");
      if (!r || !i || !a) continue;
      const o = z(i);
      !o || !Object.hasOwn(o, a) || (l.setAttribute(r, o[a]), n++)
    }
  return n
}

function gt() {
  c = null, g = null, d = null, v = null, w = null, b = null, S = !1, k = new Set, u = "English", s = null, m = null, f.clear(), x.clear()
}
export {
  R as aliases, ft as applyDom, A as catalogue, T as code, lt as configure, _ as deviceLang, z as dictOf, gt as forgetEverything, G as format, $ as lang, ot as langInfo, at as langs, Y as load, j as matchLang, W as matchLanguageCode, st as onChange, it as register, Q as rich, rt as setAliases, ct as setLang, V as setWord, ut as t, Z as useCatalogue, tt as useHint, nt as usePage, et as useStorage
};
