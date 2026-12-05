const y = "full",
  w = "vector.purchase",
  A = t => t === !0 ? !0 : t === !1 ? !1 : null;

function E(t) {
  return {
    name: "edition",
    read: () => {
      const r = t();
      return r === null ? null : !!r.premiumBonus
    }
  }
}

function $({
  store: t,
  playerIdOf: r,
  productIds: l
}) {
  const u = Array.isArray(l) ? l : [];
  return {
    name: "purchase",
    read: () => {
      if (!u.length) return null;
      let n = null;
      try {
        n = JSON.parse(t.get(w))
      } catch {
        return !1
      }
      if (!n || typeof n != "object") return !1;
      const s = r();
      return s == null || s === "" ? !1 : n.playerId === String(s) && u.includes(n.productId)
    }
  }
}

function x({
  sources: t = [],
  warn: r = () => {}
} = {}) {
  const l = [];
  for (const e of Array.isArray(t) ? t : [])
    if (!(!e || typeof e.read != "function" || typeof e.name != "string" || !e.name)) {
      if (l.some(o => o.name === e.name)) {
        r(`entitlement source ${e.name} is registered twice; the second one is ignored`);
        continue
      }
      l.push(e)
    } const u = new Map,
    n = new Set,
    s = new Set;
  let a = !1,
    f = !1,
    i = !1;
  const h = e => {
      try {
        return A(e.read())
      } catch (o) {
        return s.has(e.name) || (s.add(e.name), r(`entitlement source ${e.name} failed to answer: ${o}`)), null
      }
    },
    d = () => {
      let e = !1;
      for (const o of l) {
        const c = h(o);
        u.set(o.name, c), c === !0 && (e = !0)
      }
      return e
    };

  function m() {
    return {
      right: y,
      active: a,
      sources: Object.fromEntries(u)
    }
  }

  function g() {
    if (a = d(), f) {
      i = !0;
      return
    }
    f = !0;
    let e = !1;
    try {
      do {
        if (i = !1, a === p) continue;
        p = a;
        const o = m();
        for (const c of [...n]) try {
          c(o)
        } catch (S) {
          e || (e = !0, r(`entitlement listener failed: ${S}`))
        }
      } while (i)
    } finally {
      f = !1, i = !1
    }
  }
  a = d();
  let p = a;
  return {
    has: e => e === y && a,
    refresh: g,
    onChange(e) {
      return n.add(e), () => n.delete(e)
    },
    report: m
  }
}
export {
  x as createEntitlements, E as editionSourceFrom, $ as purchaseSourceFrom
};
