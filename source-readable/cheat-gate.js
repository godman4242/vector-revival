const a = "vector.cheats",
  u = new Set(["localhost", "127.0.0.1", "[::1]", "0.0.0.0"]),
  i = [/^10\.\d+\.\d+\.\d+$/, /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/, /^192\.168\.\d+\.\d+$/],
  s = () => {
    try {
      return globalThis.localStorage || null
    } catch {
      return null
    }
  };

function h(e, {
  built: n = !1
} = {}) {
  if (n) return !1;
  let t;
  try {
    t = new URL(String(e))
  } catch {
    return !1
  }
  if (t.protocol !== "http:" && t.protocol !== "https:") return !1;
  const r = t.hostname;
  return u.has(r) || i.some(o => o.test(r))
}

function c() {
  try {
    const e = s()?.getItem(a);
    return e ? JSON.parse(e) : null
  } catch {
    return null
  }
}

function d() {
  return c()?.on === !0
}

function f() {
  return globalThis.VECTOR_BUILD_TYPE === "dev" || h(globalThis.location?.href ?? "", {
    built: !!globalThis.VECTOR_BUILD
  })
}

function l() {
  return f() || d()
}

function g() {
  return l() ? new URLSearchParams(globalThis.location?.search ?? "") : new URLSearchParams
}

function p(e, n) {
  const t = l(),
    r = {
      playerId: e == null ? null : String(e),
      on: n === !0
    };
  try {
    s()?.setItem(a, JSON.stringify(r))
  } catch {
    return {
      changed: !1
    }
  }
  const o = c();
  return o?.playerId !== r.playerId || o?.on !== r.on ? {
    changed: !1
  } : {
    changed: t !== l()
  }
}
const b = ({
  changed: e,
  runStarted: n
}) => e === !0 && !n;

function T(e, n, t) {
  if (l()) {
    const r = n();
    return globalThis[e] = r, r
  }
  return t === void 0 ? delete globalThis[e] : globalThis[e] = Object.freeze(t), null
}
export {
  l as cheatsAllowed, f as devBuild, g as devQuery, T as exposeDebug, h as isLocalPage, p as rememberServerCheats, d as serverCheats, b as shouldReload
};
