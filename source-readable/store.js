const c = new Map,
  u = new Set;

function p(t) {
  return typeof t != "function" ? () => {} : (u.add(t), () => u.delete(t))
}
let s = !1;

function f(t) {
  if (!s) {
    s = !0;
    try {
      for (const e of [...u]) try {
        const r = e(t);
        r && typeof r.then == "function" && r.catch(() => {})
      } catch {}
    } finally {
      s = !1
    }
  }
}
let o = null;

function h() {
  if (o !== null) return o;
  try {
    const t = "__vector_\u043F\u0440\u043E\u0431\u0430__";
    localStorage.setItem(t, "1"), localStorage.removeItem(t), o = !0
  } catch {
    o = !1
  }
  return o
}
let n = null;

function S(t) {
  n = t || null
}
const i = {
  get(t) {
    if (c.has(t)) return c.get(t);
    try {
      return localStorage.getItem(t)
    } catch {}
    return null
  },
  set(t, e) {
    const r = String(e);
    c.set(t, r);
    try {
      localStorage.setItem(t, r)
    } catch {}
  },
  remove(t) {
    c.delete(t);
    try {
      localStorage.removeItem(t)
    } catch {}
  }
};

function v() {
  const t = new Map;
  return {
    get: e => t.has(e) ? t.get(e) : null,
    set: (e, r) => {
      t.set(e, String(r))
    },
    remove: e => {
      t.delete(e)
    }
  }
}

function a(t) {
  return n && n.has(t) ? n.get(t) : i.get(t)
}

function g(t, e) {
  n && n.has(t) ? n.set(t, String(e)) : i.set(t, e), f(t)
}

function x(t) {
  n && n.has(t) ? n.remove(t) : i.remove(t), f(t)
}

function d(t, e = null) {
  const r = a(t);
  if (r === null) return e;
  try {
    const l = JSON.parse(r);
    return l ?? e
  } catch {
    return e
  }
}

function m(t, e) {
  try {
    g(t, JSON.stringify(e))
  } catch {}
}
export {
  a as get, d as json, v as makeMemoryLocal, p as onWrite, i as rawLocal, x as remove, g as set, m as setJson, h as storageAlive, S as usePlatformStore
};
