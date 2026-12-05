import {
  purchaseSourceFrom as dt
} from "./entitlements.js";
const O = "vector.payment.attempt",
  $e = "vector.payment.granted",
  pt = "vector.payment.provider",
  le = "vector.payment.buyAfterLogin",
  yt = 20,
  M = 600 * 1e3,
  Y = 3600 * 1e3,
  gt = [0, 3e3, 5e3, 8e3, 13e3, 21e3],
  ht = 2,
  mt = new Set(["XSOLLA", "TOFFEE", "UMONEY"]),
  Te = "PURCHASE_HAS_ALREADY_VERIFIED",
  Ue = /^[A-Z]{2}$/,
  De = ["pay", "status", "invoice_id", "user_id", "foreignInvoice", "session_id"],
  wt = (a, n) => ({
    ...a !== void 0 ? {
      priceUsd: a
    } : {},
    ...n ? {
      purchaseSource: n
    } : {}
  });

function vt(a, n) {
  if (!a) return "nosession";
  const u = (Array.isArray(a.secondaryAuthInfo) ? a.secondaryAuthInfo : []).filter(c => c?.authType === "NEKKI");
  return u.length ? u.some(c => String(c.playerId) === String(n)) ? "linked" : "foreign" : "none"
}
const bt = (a, n) => {
  const u = Array.isArray(a) ? n === "countries" ? a : [] : a?.[n];
  return Array.isArray(u) ? u : []
};

function At({
  country: a,
  currency: n
} = {}, u = null) {
  const c = Object.entries(u ?? {}).filter(([i]) => i !== "default"),
    p = (i, f) => c.find(([, d]) => bt(d, i).includes(f))?.[0];
  return (typeof n == "string" && n ? p("currencies", n.toUpperCase()) : p("countries", typeof a == "string" ? a.toUpperCase() : "")) ?? u?.default ?? null
}
const fe = a => {
  try {
    const n = JSON.parse(a.get(O));
    return n && typeof n == "object" ? n : null
  } catch {
    return null
  }
};

function _t({
  location: a,
  history: n,
  store: u
}) {
  const c = new URL(a.href);
  if (c.searchParams.get("pay") !== "return" || c.searchParams.has("lang")) return;
  const p = fe(u)?.lang;
  typeof p != "string" || !p || (c.searchParams.set("lang", p), n.replaceState(n.state, "", c.href))
}

function It({
  meta: a,
  store: n,
  playerIdOf: u,
  productId: c,
  productIds: p = [],
  grant: S,
  adoptLogin: i,
  navigate: f,
  now: d = () => Date.now(),
  sleep: K = x => new Promise(g => {
    setTimeout(g, x)
  }),
  location: de,
  history: pe,
  fetchGeo: Ye = async () => "",
  currency: Ke = async () => "",
  rule: ye = async () => null,
  switchedOff: ge = () => !1,
  priceUsd: Je = () => {},
  track: J = () => {},
  lang: He = () => "",
  providers: L = {},
  nekki: qe = !0,
  dev: H = () => !1,
  sale: Ge = !1,
  onGranted: je = () => {},
  onOutcome: Be = () => {},
  onWaiting: Ve = () => {},
  warn: l = () => {},
  signIn: he = null,
  tab: We = null
}) {
  const x = Array.isArray(p) ? p : [],
    g = () => dt({
      store: n,
      playerIdOf: u,
      productIds: x
    }).read() === !0,
    y = () => {
      const e = u();
      return e == null ? null : String(e)
    },
    W = () => new URL(de.href).searchParams,
    C = new URL(de.href),
    Z = {
      pay: C.searchParams.get("pay"),
      status: C.searchParams.get("status")
    };
  if (De.some(e => C.searchParams.has(e))) {
    for (const e of De) C.searchParams.delete(e);
    pe.replaceState(pe.state, "", C.href)
  }
  let h = null,
    me = !1,
    m = null,
    k = !1,
    q = null,
    $ = null,
    G = !1,
    T = !1,
    Q = 0,
    we, X = !1,
    z = null,
    ee = null,
    te = null,
    ve;
  const Ze = new Promise(e => {
    ve = e
  });
  let be = !1,
    Ae = !1;
  const w = e => {
      const t = fe(n);
      return t && t.playerId === y() && d() - t.at < e ? t : null
    },
    Se = e => {
      const t = fe(n);
      return e && t?.playerId === e.playerId && t.at === e.at ? t : null
    },
    re = e => {
      Se(e) && n.remove(O)
    },
    ke = e => {
      const t = Se(e);
      t && n.set(O, JSON.stringify({
        ...t,
        reported: !0
      }))
    },
    j = (e, t = a()) => y() !== e || String(t?.playerId) !== e,
    _e = () => {
      const e = w(Y);
      if (!e?.reported || e.productId !== c) return;
      const {
        reported: t,
        ...r
      } = e;
      n.set(O, JSON.stringify(r))
    },
    Qe = (e, t) => {
      const r = t.transactionId;
      let o = [];
      try {
        o = JSON.parse(n.get($e)) ?? []
      } catch {
        o = []
      }
      if (Array.isArray(o) || (o = []), !o.includes(r)) {
        n.set($e, JSON.stringify([...o, r].slice(-yt)));
        try {
          je({
            productId: t.id,
            transactionId: r,
            source: e.delta.source.toLowerCase()
          })
        } catch (s) {
          l(`web payment: the grant of order ${e.id} was not announced (${s})`)
        }
      }
    },
    Xe = e => mt.has(e?.delta?.source) && (e.delta.records ?? []).some(t => x.includes(t?.id));
  async function ze() {
    const e = a();
    if (!e) return;
    const t = y();
    if (j(t, e)) {
      l("web payment: the meta session belongs to another player, the order queue is left alone");
      return
    }
    for (const r of await e.getPendingOrders()) {
      if (!Xe(r)) continue;
      if (j(t, e)) {
        l("web payment: the player changed during the sweep, the rest of the queue is left alone");
        return
      }
      const o = r.delta.records.find(s => x.includes(s?.id));
      S(o.id);
      try {
        await e.acceptPendingOrder(r.id)
      } catch (s) {
        l(`web payment: order ${r.id} was not confirmed (${s})`);
        continue
      }
      if (j(t, e)) {
        l("web payment: the player changed during the confirmation, the grant is not announced");
        return
      }
      Qe(r, o)
    }
  }
  const U = () => ze().catch(e => {
      l(`web payment: the order queue was not read (${e})`)
    }),
    Ie = (e, t, r = !1) => {
      (t || r) && J("pay_return", {
        provider: t?.provider || "",
        outcome: e === "returnCancelled" ? "cancelled" : e
      })
    },
    Pe = (e, t) => {
      z = e, ee = t, te = y(), Be()
    },
    B = (e, t, r = !1) => {
      Ie(e, t, r), e !== "granted" && Pe(e, t)
    },
    P = e => {
      X !== e && (X = e, Ve(e))
    },
    ne = () => T || $ !== null && !G,
    R = () => {
      ne() || P(!1)
    };
  async function et(e) {
    const t = {
      ...Z
    };
    Z.pay = null, Z.status = null;
    const r = y(),
      o = () => y() !== r,
      s = w(Y);
    if (t.pay !== "return" && (!s || s.reported)) return !1;
    if (g()) return re(s), R(), B("granted", s), await U(), !0;
    s && P(!0);
    const F = t.pay === "return" || e === "returned",
      v = s ? L[s.provider] : null;
    let b = !1;
    try {
      b = !!(v && await v.cancelledOnReturn?.(t, s))
    } catch (N) {
      l(`web payment: the provider status was not read (${N})`)
    }
    if (o()) return R(), !0;
    if (b) return ke(s), R(), B("returnCancelled", s), !0;
    let E = !1;
    for (const [N, A] of gt.entries()) {
      if (await K(A), await U(), o()) return R(), !0;
      if (g()) return re(s), R(), B("granted", s, !0), !0;
      !F && !E && !ne() && N === ht - 1 && (E = !0, P(!1), Pe("pending", s))
    }
    return E || ne() ? Ie("pending", s) : (P(!1), B("pending", s)), !0
  }

  function se(e) {
    return m || (m = et(e).finally(() => {
      m = null, R()
    })), m
  }
  async function tt(e) {
    h = e ?? null;
    try {
      if (!me && (me = !0, await se())) return;
      g() && await U()
    } finally {
      ve()
    }
  }
  async function ae() {
    const e = H() ? (W().get("country") || "").toUpperCase() : "";
    if (Ue.test(e)) return {
      country: e,
      source: "?country"
    };
    let t = "";
    try {
      t = await Ye()
    } catch {
      t = ""
    }
    if (Ue.test(t)) return {
      country: t,
      source: "geo"
    };
    const r = typeof h?.countryCode == "string" ? h.countryCode : "";
    return {
      country: r,
      source: r ? "session" : ""
    }
  }
  const Re = (e, t) => {
      try {
        const r = new URL(e);
        return r.protocol === "https:" && Array.isArray(t) && t.includes(r.hostname)
      } catch {
        return !1
      }
    },
    Ee = async e => {
      const t = Q;
      try {
        await f(e)
      } catch (r) {
        return l(`web payment: the page of the provider was not opened (${r})`), {
          state: "refused",
          refusal: "page_not_opened"
        }
      }
      return Q === t && (k = !0), {
        state: "leaving"
      }
    }, rt = () => H() && (W().get("provider") || n.get(pt)) || "", Ne = async () => {
      try {
        return await Ke()
      } catch {
        return ""
      }
    };
  async function oe(e, t = Ne) {
    const r = w(M);
    if (r && r.productId === c && typeof r.provider == "string" && r.provider) return {
      provider: r.provider,
      reason: "mark",
      markMinutesLeft: Math.ceil((M - (d() - r.at)) / 6e4)
    };
    const o = rt();
    if (Object.hasOwn(L, o)) return {
      provider: o,
      reason: "forced"
    };
    const s = await ye();
    return o === "store" && s?.default === "store" ? {
      provider: o,
      reason: "forced"
    } : s ? {
      provider: At({
        country: e,
        currency: await t()
      }, s),
      reason: "rule"
    } : ge() ? {
      provider: null,
      reason: "off"
    } : (l("web payment: there is no payment table, nothing is sold outside the store"), {
      provider: null,
      reason: "rule"
    })
  }
  async function nt() {
    return h ? (await oe((await ae()).country)).provider : null
  }
  async function st() {
    const {
      country: e,
      source: t
    } = await ae(), r = Ne(), o = h ? await oe(e, () => r) : {
      provider: null,
      reason: "no session"
    }, s = await r;
    return {
      ...o,
      country: e,
      countrySource: t,
      currency: typeof s == "string" ? s : "",
      overrideActive: H()
    }
  }
  async function at(e, t, r) {
    const o = y();
    if (!h) return {
      state: "nosession"
    };
    if (qe && !(H() && W().get("nekki") === "off")) {
      const I = vt(h, y());
      if (I === "none") return {
        state: "unlinked"
      };
      if (I === "foreign") return {
        state: "foreign"
      }
    }
    if (g()) return {
      state: "granted"
    };
    const s = w(M),
      F = s?.productId === c ? s : null;
    if (F && L[F.provider]?.reopens !== !1) {
      if (Re(s.url, L[s.provider]?.allowedHosts)) {
        if (s.reported) {
          const {
            reported: St,
            ...ft
          } = s;
          n.set(O, JSON.stringify(ft))
        }
        r.provider = s.provider;
        const I = await Ee(s.url);
        return I.state === "leaving" && J("pay_start", {
          provider: s.provider,
          country: "",
          repeat: !0
        }), I
      }
      l("web payment: the attempt mark points off the hosts of its provider and is dropped"), re(s)
    }
    const v = () => j(o) ? (l("web payment: the meta session or the profile is not the one the press began with, no payment is created"), !0) : !1,
      b = {
        state: "refused",
        refusal: "player_changed"
      };
    if (v()) return b;
    const {
      country: E
    } = await ae();
    if (v()) return b;
    const N = e == null ? await oe(E) : {
        provider: e
      },
      A = N.provider;
    if (r.provider = A ?? "", v()) return b;
    const V = L[A];
    if (!V) return {
      state: "refused",
      refusal: N.reason === "off" ? "provider_off" : "no_provider"
    };
    if (V.reopens === !1 && !await ye()) return l(`web payment: the purchase rule is off, no new ${A} payment is created`), {
      state: "refused",
      refusal: ge() ? "provider_off" : "no_provider"
    };
    if (v()) return b;
    let _;
    try {
      _ = await V.create({
        productId: c,
        ...wt(Je(), t)
      })
    } catch (I) {
      return ot(I)
    }
    if (v()) return b;
    if (!Re(_?.url, V.allowedHosts)) return l(`web payment: ${A} answered with a page off its own hosts`), {
      state: "refused",
      refusal: "foreign_url"
    };
    n.set(O, JSON.stringify({
      provider: A,
      productId: c,
      playerId: o,
      url: _.url,
      ..._.sessionId ? {
        sessionId: _.sessionId
      } : {},
      lang: He(),
      at: d()
    }));
    const Ce = await Ee(_.url);
    return Ce.state === "leaving" && J("pay_start", {
      provider: A,
      country: E,
      repeat: _.url === F?.url
    }), Ce
  }
  async function ot(e) {
    const t = String(e?.message ?? "");
    return e?.code === Te && t.includes("payment in progress") ? {
      state: "busy"
    } : e?.code === Te && t.includes("already owned") ? (await ie()).state === "granted" ? {
      state: "granted"
    } : {
      state: "refused",
      refusal: "owned_not_granted"
    } : {
      state: "refused",
      refusal: "order_failed"
    }
  }

  function Oe({
    road: e,
    source: t
  } = {}) {
    if (k && !w(M) && (k = !1), k) return Promise.resolve({
      state: "leaving"
    });
    if (!q) {
      const r = {
        provider: ""
      };
      q = at(e, t, r).then(({
        refusal: o,
        ...s
      }) => (s.state !== "leaving" && J("pay_failed", {
        reason: s.state,
        provider: r.provider,
        ...o ? {
          refusal: o
        } : {}
      }), s)).finally(() => {
        q = null
      })
    }
    return q
  }
  async function ie() {
    const e = a();
    if (e && await U(), e && h) try {
      const t = await e.login(),
        r = y();
      if (t && r !== null && String(t.playerId) === r) {
        const o = {
          playerId: r,
          purchases: t.purchases ?? null,
          secondaryAuthInfo: t.secondaryAuthInfo ?? [],
          countryCode: t.countryCode ?? ""
        };
        await i(o), h = o, g() && await U()
      }
    } catch (t) {
      l(`web payment: the check could not log in (${t})`)
    }
    return g() ? {
      state: "granted"
    } : {
      state: w(M) ? "pending" : "nothing"
    }
  }

  function Le() {
    const [e, t, r] = [z, ee, te];
    return z = null, ee = null, te = null, !e || y() !== r || g() ? null : (e === "pending" && ke(t), e)
  }
  async function it(e) {
    if (!e?.persisted) return;
    const t = k;
    k = !1;
    const r = w(Y);
    if (t && m && r && !r.reported) return xe();
    await se()
  }
  async function ct() {
    try {
      do {
        T = !1, await (m ?? Promise.resolve()).catch(() => {}), _e(), G = !0;
        try {
          await se(we)
        } finally {
          G = !1
        }
      } while (T)
    } finally {
      T = !1, m || P(!1)
    }
  }

  function xe(e) {
    k = !1, Q += 1, we = e, _e(), G && (T = !0), $ || ($ = ct().finally(() => {
      $ = null
    }));
    const t = w(Y);
    return m && t && !t.reported && P(!0), $
  }
  const ce = () => We || globalThis.sessionStorage,
    D = e => {
      try {
        e ? ce().setItem(le, String(d())) : ce().removeItem(le)
      } catch {}
    },
    ue = () => {
      if (be) return !1;
      let e = null;
      try {
        e = ce().getItem(le)
      } catch {
        return !1
      }
      if (e === null) return !1;
      const t = Number(e);
      return Number.isFinite(t) && d() - t < Y ? !0 : (D(!1), !1)
    };
  async function ut(e) {
    be = !0, D(!0);
    let t = !1;
    try {
      t = await he(e) === !0
    } catch (r) {
      l(`web payment: the Nekki ID login did not start (${r})`)
    }
    return t || D(!1), t
  }
  async function lt() {
    return !ue() || (await Ze, !ue()) ? !1 : (D(!1), !0)
  }
  return {
    adoptSession: tt,
    start: Oe,
    route: nt,
    describe: st,
    check: ie,
    takeOutcome: Le,
    pageShown: it,
    resumed: xe,
    purchases: {
      available: () => !!(Ge && a()),
      buy: e => Oe(e),
      restore: () => ie(),
      products: () => Promise.resolve([]),
      pending: () => Promise.resolve([]),
      finish: () => Promise.resolve(!1),
      onUpdated: () => () => {},
      waiting: () => X,
      takeOutcome: Le,
      ...typeof he == "function" ? {
        signIn: ut
      } : {},
      loginPending: () => Ae || !ue() ? !1 : (Ae = !0, !0),
      afterLogin: lt,
      forgetLogin: () => D(!1)
    }
  }
}

function Pt({
  table: a,
  webPaymentOff: n = () => !1
}) {
  return {
    table: a,
    off: () => n(),
    purchase: async () => {
      const u = await a();
      return n() ? null : u
    }
  }
}
const Fe = a => a !== null && a !== "store",
  Me = a => Number.isFinite(a?.price) && typeof a?.currency == "string" && a.currency !== "";

function Rt({
  shop: a,
  payment: n,
  rule: u,
  productId: c,
  lang: p = () => ""
}) {
  const S = async i => {
    const f = (await u())?.[i];
    if (!Me(f)) return [];
    try {
      return [{
        id: c,
        price: new Intl.NumberFormat(p() || void 0, {
          style: "currency",
          currency: f.currency,
          trailingZeroDisplay: "stripIfInteger"
        }).format(f.price)
      }]
    } catch {
      return []
    }
  };
  return {
    available: () => a.available() || n.purchases.available(),
    waiting: () => n.purchases.waiting(),
    takeOutcome: () => n.takeOutcome(),
    async buy(i = {}) {
      const f = await n.route();
      return Fe(f) ? n.start({
        road: f,
        source: i.source
      }) : a.buy(i)
    },
    async restore() {
      let i;
      try {
        i = await a.restore()
      } catch {
        i = {
          state: "nothing"
        }
      }
      const f = await n.check(),
        d = ["granted", "pending"].find(K => i.state === K || f.state === K);
      return d ? {
        state: d
      } : i
    },
    async products() {
      const i = await n.route();
      return Fe(i) ? S(i) : a.products()
    }
  }
}

function Et({
  rule: a,
  send: n,
  playerIdOf: u = () => null,
  warn: c = () => {}
}) {
  return async ({
    productId: p,
    transactionId: S,
    source: i
  }) => {
    const f = u(),
      d = (await a())?.[i];
    if (u() !== f) {
      c(`web payment: the player changed before ${S} was reported, payment.granted is not sent`);
      return
    }
    if (!Me(d)) {
      c(`web payment: the payment table names no price of ${i}, payment.granted is not sent`);
      return
    }
    n({
      provider: i,
      productId: p,
      receiptId: S,
      price: d.price,
      currency: d.currency
    })
  }
}
export {
  O as MARK_KEY, mt as PAID_SOURCES, pt as PROVIDER_KEY, Rt as createAppPurchases, It as createWebPayment, vt as nekkiLinked, Et as paymentGrantedReporter, Pt as paymentRules, At as providerFor, wt as purchaseLogFields, _t as returnLang
};
