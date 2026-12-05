import {
  TYPES as m,
  KINDS as u,
  ERROR_CODES as p,
  BridgeError as b,
  validateData as d,
  validateEnvelope as R
} from "./bridge-protocol.js";
const A = "__vectorBridgeReady",
  f = "vector-bridge-ready",
  O = "vector-bridge-screen",
  L = 2e3,
  x = 32,
  I = /iPad|iPhone|iPod/,
  g = e => {
    const t = e?.__vectorBridge;
    return typeof t?.request == "function" ? t : null
  },
  T = e => typeof e?.ReactNativeWebView?.postMessage == "function";

function P(e = globalThis) {
  const t = g(e);
  return t ? (n, o) => t.request(n, o) : null
}

function N(e) {
  return new Promise(t => {
    const n = () => {
      e.removeEventListener?.(f, n), t()
    };
    e.addEventListener?.(f, n), e[A] && n()
  })
}
async function E(e) {
  const t = g(e);
  return t || !T(e) ? t : (await N(e), g(e))
}
async function y(e = globalThis) {
  const t = await E(e);
  return t ? (n, o) => t.request(n, o) : null
}
const B = /^[a-z0-9]+(-[a-z0-9]+)*$/,
  h = e => {
    const t = e?.__vectorBridge?.app;
    if (!(typeof t?.version == "string" && t.version !== "" && Number.isInteger(t.code) && t.code >= 1)) return null;
    const o = typeof t.target == "string" && B.test(t.target) ? {
      target: t.target
    } : {};
    return {
      version: t.version,
      code: t.code,
      ...o
    }
  };

function G(e, t = globalThis) {
  const n = h(t);
  if (n) {
    e(n);
    return
  }
  if (!T(t)) return;
  const o = () => {
    t.removeEventListener?.(f, o);
    const r = h(t);
    r && e(r)
  };
  t.addEventListener?.(f, o)
}
async function M(e = globalThis) {
  return await E(e), h(e)?.target ?? null
}

function D(e) {
  const t = new Map,
    n = new Map,
    o = (r, i) => {
      try {
        r(i)
      } catch (s) {
        console.warn(`a bridge subscriber threw: ${s}`)
      }
    };
  return e.listen(r => {
    const i = R(r);
    if (!i.ok) {
      console.warn(`the bridge delivered a broken envelope: ${i.reason}`);
      return
    }
    const {
      kind: s,
      type: a,
      data: c
    } = i.envelope;
    if (s !== u.EVENT) {
      console.warn(`the bridge delivered a ${s} where only an event is listened for`);
      return
    }
    const w = d(a, c, u.EVENT);
    if (!w.ok) {
      console.warn(`the native side broke the contract: ${w.reason}`);
      return
    }
    const v = t.get(a);
    if (v?.size) {
      for (const S of [...v]) o(S, c);
      return
    }
    const l = n.get(a) ?? [];
    l.length >= x && l.shift(), l.push(c), n.set(a, l)
  }), {
    async request(r, i = {}) {
      const s = d(r, i, u.REQUEST);
      if (!s.ok) throw new b(p.INVALID_DATA, s.reason);
      const a = await e.request(r, i),
        c = d(r, a, u.RESPONSE);
      if (!c.ok) throw new b(p.FAILED, `the native side broke the contract: ${c.reason}`);
      return a
    },
    emit(r, i = {}) {
      if (typeof e.emit != "function") return;
      const s = d(r, i, u.EVENT);
      if (!s.ok) {
        console.warn(`the page tried to emit data the rule refuses: ${s.reason}`);
        return
      }
      e.emit(r, i)
    },
    on(r, i) {
      const s = t.get(r) ?? new Set;
      s.add(i), t.set(r, s);
      const a = n.get(r);
      if (a) {
        n.delete(r);
        for (const c of a) o(i, c)
      }
      return () => {
        s.delete(i)
      }
    }
  }
}
const k = new WeakMap;

function V({
  scope: e = globalThis
} = {}) {
  const t = k.get(e);
  if (t) return t;
  const n = E(e).then(o => o ? D(o) : null);
  return k.set(e, n), n
}
const _ = new WeakMap;

function $(e, {
  timeoutMs: t = L
} = {}) {
  const n = _.get(e);
  if (n) return n;
  let o = null;
  const r = new Promise(a => {
      o = setTimeout(a, t, null)
    }),
    i = e.request(m.SHELL_HELLO, {}).catch(() => null),
    s = Promise.race([i, r]).then(a => (clearTimeout(o), a ?? null));
  return _.set(e, s), s
}

function W(e, t) {
  return e?.os === "android" ? "Android" : e?.os === "ios" || I.test(String(t ?? "")) ? "iOS" : "Android"
}
export {
  f as BRIDGE_READY_EVENT, A as BRIDGE_READY_FLAG, O as BRIDGE_SCREEN_EVENT, L as HELLO_MS, P as bridgeRequest, $ as hello, T as isShell, G as onShellApp, V as openBridge, y as openBridgeRequest, W as serverPlatform, M as shellTarget
};
