import * as s from "./store.js";
import {
  localizeHelp as x
} from "./help-overlay.js";
import {
  localizeMenu as L
} from "./menu-overlay.js";
import {
  useCatalogue as d,
  useStorage as w,
  useHint as E,
  configure as y,
  register as u,
  load as c,
  langs as I,
  lang as b,
  setLang as C,
  onChange as i,
  langInfo as g,
  rich as P,
  setWord as j
} from "./i18n.js";
const H = "art/ui/",
  f = n => fetch(H + n, {
    signal: AbortSignal.timeout(4e3)
  }).then(t => {
    if (!t.ok) throw new Error(`no words file: ${n} \u2192 ${t.status}`);
    return t.json()
  }),
  l = "English",
  S = !1;
y({
  byDevice: S,
  fallback: l
}), w({
  get: n => s.get(n),
  set: (n, t) => s.set(n, t)
}), d(() => f("langs.json").then(n => ({
  ...n,
  default: l
})));

function T(n = globalThis) {
  const t = n && n.VECTOR_LANG_HINT;
  return typeof t == "string" && t ? t : null
}
let o = null,
  r = null,
  a = null;

function _(n) {
  o = n, a && (a(), a = null)
}

function k() {
  o || r || (r = new Promise(n => {
    a = n
  }))
}
E(async () => {
  const n = T();
  return n || (!o && r && await r, o ? await o() : null)
});

function z({
  saved: n = null,
  hint: t = null,
  byDevice: e = !1,
  deviceLang: h = () => null
} = {}) {
  return n || t || (e ? h() : null) || l
}
const p = n => t => f(`${n}.${t}.json`).then(e => n === "help" ? x(e, t) : L(e, t));
u("menu", p("menu")), u("help", p("help"));
async function m() {
  try {
    const n = await g(),
      t = globalThis.document?.documentElement;
    t && n?.code && (t.lang = n.code)
  } catch {}
}
m(), i(() => {
  m()
});
const A = I,
  D = b,
  O = g,
  U = i,
  V = n => C(n),
  B = () => c("menu"),
  G = () => c("help");
export {
  z as defaultOrder, k as expectPlatformLanguage, G as helpWords, D as lang, O as langInfo, A as langs, U as onLangChange, T as platformHint, P as rich, V as setLang, j as setWord, _ as usePlatformLanguage, B as words
};
