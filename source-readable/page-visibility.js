let i = globalThis.VECTOR_NO_PAGE_VISIBILITY === !0,
  o = !1,
  t = !1;
const n = new Set,
  l = () => {
    const e = c();
    for (const s of [...n]) try {
      s(e)
    } catch {}
  },
  a = () => {
    const e = globalThis.document,
      s = !i && n.size > 0 && !!e;
    s && !t ? (e.addEventListener("visibilitychange", l), t = !0) : !s && t && (e.removeEventListener("visibilitychange", l), t = !1)
  },
  c = () => i ? o : !!(globalThis.document?.hidden || globalThis.document?.visibilityState === "hidden");

function d(e) {
  return n.add(e), a(), () => {
    n.delete(e), a()
  }
}

function r(e = !0) {
  i = !!e, a()
}

function f(e) {
  !i || o === !!e || (o = !!e, l())
}

function u() {
  const e = globalThis.document;
  t && e && e.removeEventListener("visibilitychange", l), i = !1, o = !1, t = !1, n.clear()
}
export {
  u as _resetPageVisibility, r as forbidPageVisibility, d as onPageVisibility, c as pageHidden, f as setPlatformPaused
};
