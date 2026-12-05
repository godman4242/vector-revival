const ke = 1,
  d = {
    REQUEST: "request",
    RESPONSE: "response",
    EVENT: "event"
  },
  t = {
    SHELL_READY: "shell.ready",
    SHELL_HELLO: "shell.hello",
    SHELL_EXIT: "shell.exit",
    AD_STATUS: "ad.status",
    AD_COMMERCIAL: "ad.commercial",
    AD_REWARDED: "ad.rewarded",
    STORE_LOAD: "store.load",
    STORE_SAVE: "store.save",
    STORE_REMOVE: "store.remove",
    GAME_LOADED: "game.loaded",
    GAME_GAMEPLAY: "game.gameplay",
    APP_STATE: "app.state",
    SHELL_BACK: "shell.back",
    SHELL_RENDERER_RESTARTED: "shell.renderer-restarted",
    SHELL_KEYBOARD: "shell.keyboard",
    SHELL_NOTICE: "shell.notice",
    SHELL_ERROR: "shell.error",
    ANALYTICS_EVENT: "analytics.event",
    META_SEND: "meta.send",
    META_SIGN: "meta.sign",
    META_PUBLIC_KEY: "meta.public-key",
    META_LEGACY: "meta.legacy",
    META_LEGACY_FILES: "meta.legacy-files",
    PURCHASE_PRODUCTS: "purchase.products",
    PURCHASE_BUY: "purchase.buy",
    PURCHASE_FINISH: "purchase.finish",
    PURCHASE_PENDING: "purchase.pending",
    PURCHASE_RESTORE: "purchase.restore",
    PURCHASE_UPDATED: "purchase.updated",
    ACHIEVEMENT_UNLOCK: "achievement.unlock",
    ACHIEVEMENT_SHOW: "achievement.show",
    ACHIEVEMENT_SYNC: "achievement.sync",
    PUSH_STATUS: "push.status",
    PUSH_REQUEST: "push.request",
    PUSH_CHANNEL: "push.channel",
    PUSH_SCHEDULE: "push.schedule",
    PUSH_CANCEL: "push.cancel",
    PUSH_TOKEN: "push.token",
    PUSH_TOKEN_CHANGED: "push.token-changed",
    PUSH_OPENED: "push.opened",
    PLAYER_SESSION: "player.session",
    CONSENT_STATUS: "consent.status",
    CONSENT_REQUEST: "consent.request",
    CONSENT_OPTIONS: "consent.options",
    CONSENT_TRACKING: "consent.tracking",
    RATING_REQUEST: "rating.request",
    SUPPORT_OPEN: "support.open",
    ACCOUNT_TOKENS: "account.tokens",
    ACCOUNT_CONNECT: "account.connect",
    NEKKI_TOKEN: "nekki.token",
    NEKKI_CONNECT: "nekki.connect",
    NEKKI_SIGNOUT: "nekki.signout",
    DEBUG_CRASH: "debug.crash",
    DEBUG_ADS_SUITE: "debug.ads-suite",
    BROWSER_OPEN: "browser.open",
    BROWSER_CLOSED: "browser.closed",
    PAYMENT_GRANTED: "payment.granted",
    PARTY_INVITE: "party.invite",
    ADS_PACING: "ads.pacing",
    SHARE_OPEN: "share.open",
    SHELL_CANVAS_ACCEL: "shell.canvas-accel",
    DEBUG_CANVAS_ACCEL_OFF: "debug.canvas-accel-off",
    AD_READY: "ad.ready",
    CRASH_CONTEXT: "crash.context",
    GAME_PHASE: "game.phase",
    MEMORY_PRESSURE: "memory.pressure"
  },
  p = {
    UNKNOWN_TYPE: "unknown-type",
    BAD_SESSION: "bad-session",
    UNSUPPORTED_VERSION: "unsupported-version",
    NETWORK: "network",
    SIGN_FAILED: "sign-failed",
    NO_LEGACY: "no-legacy",
    UNSUPPORTED: "unsupported",
    BUSY: "busy",
    CANCELLED: "cancelled",
    INVALID_DATA: "invalid-data",
    FAILED: "failed"
  },
  ie = "no-session",
  H = new Set(Object.values(t)),
  $ = new Set(Object.values(d)),
  ae = /^[wn][0-9]+$/;
class D extends Error {
  constructor(s, r, {
    retryable: i = !1,
    expected: _ = !1
  } = {}) {
    super(r), this.name = "BridgeError", this.code = s, this.retryable = i, this.expected = _
  }
  toWire() {
    return {
      code: this.code,
      message: this.message,
      retryable: this.retryable,
      expected: this.expected
    }
  }
}
const R = e => {
    if (e === null || typeof e != "object") return !1;
    const s = Object.getPrototypeOf(e);
    return s === Object.prototype || s === null
  },
  U = e => typeof e == "string" && e.length > 0,
  k = e => typeof e == "string" && ae.test(e),
  h = e => e === null ? "null" : Object.prototype.toString.call(e),
  M = e => typeof e == "string" ? e : h(e),
  x = {
    code: "string",
    message: "string",
    retryable: "boolean",
    expected: "boolean"
  };

function B(e) {
  if (!R(e)) return !1;
  const s = Object.keys(e);
  return s.length !== Object.keys(x).length ? !1 : s.every(r => typeof e[r] === x[r]) && e.code.length > 0
}

function l(e, s, r) {
  if (!e) throw new D(s, r)
}

function W(e) {
  l(H.has(e), p.UNKNOWN_TYPE, `type outside the registry: ${String(e)}`)
}

function K(e) {
  l(R(e), p.UNKNOWN_TYPE, `data must be a plain object, got ${h(e)}`)
}

function Me({
  session: e,
  id: s,
  type: r,
  data: i = {}
}) {
  return l(U(e), p.BAD_SESSION, "session is required"), l(k(s), p.UNKNOWN_TYPE, `id must look like w1 or n1, got ${M(s)}`), W(r), K(i), {
    v: 1,
    kind: d.REQUEST,
    session: e,
    id: s,
    type: r,
    data: i
  }
}

function Ke({
  session: e,
  id: s,
  ok: r,
  data: i,
  error: _
}) {
  if (l(U(e), p.BAD_SESSION, "session is required"), l(k(s), p.UNKNOWN_TYPE, `id must look like w1 or n1, got ${M(s)}`), l(typeof r == "boolean", p.UNKNOWN_TYPE, `ok must be a boolean, got ${String(r)}`), r) {
    const f = i === void 0 ? {} : i;
    return K(f), {
      v: 1,
      kind: d.RESPONSE,
      session: e,
      id: s,
      ok: !0,
      data: f
    }
  }
  const T = _ instanceof D ? _.toWire() : _;
  return l(B(T), p.UNKNOWN_TYPE, "a refusal must carry code, message, retryable and expected"), {
    v: 1,
    kind: d.RESPONSE,
    session: e,
    id: s,
    ok: !1,
    error: T
  }
}

function Ge({
  session: e,
  seq: s,
  type: r,
  data: i = {}
}) {
  return l(U(e), p.BAD_SESSION, "session is required"), l(Number.isInteger(s) && s >= 0, p.UNKNOWN_TYPE, `seq must be a non-negative integer, got ${String(s)}`), W(r), K(i), {
    v: 1,
    kind: d.EVENT,
    session: e,
    seq: s,
    type: r,
    data: i
  }
}

function ce(e) {
  const s = _ => ({
    ok: !1,
    reason: _
  });
  if (!R(e)) return s("envelope is not an object");
  if (typeof e.v != "number" || !Number.isInteger(e.v)) return s("v is not an integer");
  if (!$.has(e.kind)) return s(`unknown kind: ${String(e.kind)}`);
  if (!U(e.session)) return s("session is missing");
  const r = s("data is missing or is not a plain object"),
    i = R(e.data);
  if (e.kind === d.EVENT) return !Number.isInteger(e.seq) || e.seq < 0 ? s("seq is not a non-negative integer") : typeof e.type != "string" || !e.type ? s("type is missing") : i ? {
    ok: !0,
    envelope: e
  } : r;
  if (!k(e.id)) return s(`id must look like w1 or n1, got ${M(e.id)}`);
  if (e.kind === d.REQUEST) return typeof e.type != "string" || !e.type ? s("type is missing") : i ? {
    ok: !0,
    envelope: e
  } : r;
  if (typeof e.ok != "boolean") return s("ok is not a boolean");
  if (e.ok) {
    if (e.error !== void 0) return s("a successful response carries no error");
    if (!i) return r
  } else {
    if (!R(e.error)) return s("a refusal carries no error");
    if (e.data !== void 0) return s("a refusal carries no data");
    if (!B(e.error)) return s("error is not exactly {code, message, retryable, expected}")
  }
  return {
    ok: !0,
    envelope: e
  }
}
const j = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/,
  y = ["base64 of the standard alphabet", e => typeof e == "string" && e.length > 0 && j.test(e)],
  F = ["base64 of the standard alphabet or empty", e => typeof e == "string" && j.test(e)],
  c = ["a boolean", e => typeof e == "boolean"],
  g = ["a non-negative integer", e => Number.isInteger(e) && e >= 0],
  X = ["an integer of at least 1", e => Number.isInteger(e) && e >= 1],
  o = ["a non-empty string", e => typeof e == "string" && e.length > 0],
  O = ["a string", e => typeof e == "string"],
  z = ["absolute milliseconds of the Date.now() scale", e => Number.isSafeInteger(e) && e >= 1e12],
  S = (...e) => [`one of ${e.join(", ")}`, s => e.includes(s)],
  _e = ["a language code like en or zh-Hans", e => typeof e == "string" && /^[a-z]{2}(-[A-Za-z]{2,4})?$/.test(e)],
  L = ([e, s]) => [`an array of ${e}`, r => Array.isArray(r) && r.every(s)],
  Q = ([e, s]) => [`a non-empty array of ${e}`, r => Array.isArray(r) && r.length > 0 && r.every(s)],
  Se = ["an int64 as a decimal string", e => typeof e == "string" && /^-?[0-9]{1,19}$/.test(e)],
  m = 500,
  Z = [`a non-empty string of at most ${m} characters`, e => typeof e == "string" && e.length > 0 && e.length <= m],
  G = [`a string of at most ${m} characters`, e => typeof e == "string" && e.length <= m],
  v = 65536,
  Ne = [`a non-empty string of at most ${v} characters`, e => typeof e == "string" && e.length > 0 && e.length <= v],
  J = 64,
  Ae = [`"?" and a query of at most ${J} characters`, e => typeof e == "string" && e.length <= J + 1 && /^\?[^\s#]+$/.test(e)],
  pe = ["lobby, result, other, or level-loading:/run: and a level name of [A-Za-z0-9_.-]{1,64}", e => typeof e == "string" && /^(?:lobby|result|other|(?:level-loading|run):[A-Za-z0-9_.-]{1,64})$/.test(e)],
  a = e => ({
    optional: !0,
    rule: e
  }),
  Te = Object.freeze({
    firstMs: [0, 36e5],
    gapMs: [0, 36e5],
    perSession: [0, 50],
    sessionGapMs: [6e4, 864e5]
  }),
  de = ([e, s]) => [`an integer from ${e} to ${s}`, r => Number.isInteger(r) && r >= e && r <= s],
  Oe = Object.fromEntries(Object.entries(Te).map(([e, s]) => [e, a(de(s))])),
  ue = ["af_enter_shop", "af_level_failed", "af_level_complete_0_star", "af_level_complete_1_star", "af_level_complete_2_star", "af_level_complete_3_star", "af_tutorial_start", "af_tutorial_completion", "af_spend_credits"],
  ee = ["section", "story", "stars", "step", "amount", "reason"],
  te = 100,
  le = e => typeof e == "string" && e.length <= te || typeof e == "number" && Number.isFinite(e),
  Re = [`a flat object of ${ee.join(", ")} to strings of at most ${te} characters or finite numbers`, e => R(e) && Object.entries(e).every(([s, r]) => ee.includes(s) && le(r))];

function n(e, s) {
  if (!R(e)) return `expected a plain object, got ${h(e)}`;
  for (const [i, _] of Object.entries(s)) {
    const T = !Array.isArray(_),
      [f, A] = T ? _.rule : _;
    if (e[i] === void 0) {
      if (T) continue;
      return `${i} is missing`
    }
    if (!A(e[i])) return `${i} is not ${f}`
  }
  const r = Object.keys(e).filter(i => !Object.hasOwn(s, i));
  return r.length > 0 ? `unexpected fields: ${r.join(", ")}` : null
}
const I = (e, s) => [e, r => n(r, s) === null],
  Ce = I("the progress file of the old client", {
    dataVersion: g,
    schemaVersion: g,
    saveTime: Se,
    body: F
  }),
  se = ["a file of the old client: absent, unreadable, or found with its text", e => n(e, {
    state: S("absent", "found", "unreadable"),
    text: a(o)
  }) === null && e.state === "found" == (e.text !== void 0)],
  fe = ["an array of known types without repeats", e => Array.isArray(e) && new Set(e).size === e.length && e.every(s => H.has(s))],
  ge = ["a flat object of non-empty keys to strings", e => R(e) && Object.entries(e).every(([s, r]) => s.length > 0 && typeof r == "string")],
  b = I("a purchase", {
    purchaseId: o,
    productId: o,
    receipt: o,
    state: a(S("purchased", "pending"))
  }),
  Ie = I("a store product", {
    id: o,
    title: o,
    price: o,
    description: a(O),
    currency: a(o),
    priceMicros: a(g)
  }),
  ne = S("granted", "denied", "undetermined", "blocked"),
  Pe = S("unknown", "required", "obtained", "not-required"),
  re = S("unknown", "authorized", "denied", "restricted", "not-applicable"),
  V = e => n(e, {
    ads: Pe,
    tracking: re
  }),
  E = e => n(e, {}),
  Ue = ["a finite number of at least 0", e => Number.isFinite(e) && e >= 0],
  he = ["three upper-case Latin letters", e => typeof e == "string" && /^[A-Z]{3}$/.test(e)],
  ye = I("a secondary auth token", {
    type: S("GOOGLE_PLAY_V2", "GAME_CENTER", "GAME_CENTER_V2"),
    data: o
  }),
  oe = 100,
  Le = I("an achievement state", {
    achievementId: o,
    unlocked: c,
    progress: ["a finite number of at least 0", e => Number.isFinite(e) && e >= 0],
    target: ["a finite number above 0", e => Number.isFinite(e) && e > 0]
  }),
  me = [`an array of 1 to ${oe} achievement states`, e => Array.isArray(e) && e.length > 0 && e.length <= oe && e.every(Le[1])],
  be = {
    [t.SHELL_READY]: {
      event: e => n(e, {
        buildId: O,
        probe: O
      })
    },
    [t.SHELL_HELLO]: {
      request: E,
      response: e => n(e, {
        os: S("android", "ios"),
        appVersion: o,
        versionCode: X,
        debug: c,
        locale: O,
        capabilities: fe
      })
    },
    [t.SHELL_EXIT]: {
      request: E,
      response: E
    },
    [t.SHELL_NOTICE]: {
      event: e => n(e, {
        reason: Z
      })
    },
    [t.SHELL_ERROR]: {
      event: e => n(e, {
        message: Z,
        source: G,
        story: G
      })
    },
    [t.ANALYTICS_EVENT]: {
      event: e => n(e, {
        name: S(...ue),
        values: Re
      })
    },
    [t.SHELL_BACK]: {
      event: E
    },
    [t.SHELL_RENDERER_RESTARTED]: {
      event: e => n(e, {
        count: X
      })
    },
    [t.SHELL_KEYBOARD]: {
      event: e => n(e, {
        visible: c,
        height: g
      })
    },
    [t.APP_STATE]: {
      event: e => n(e, {
        state: S("active", "inactive", "background")
      })
    },
    [t.GAME_LOADED]: {
      event: E
    },
    [t.GAME_GAMEPLAY]: {
      event: e => n(e, {
        active: c,
        reason: a(o)
      })
    },
    [t.AD_READY]: {
      event: e => n(e, {
        initialized: c
      })
    },
    [t.CRASH_CONTEXT]: {
      event: e => n(e, {
        gameplay: c,
        quality: S("high", "medium", "low"),
        webgl: g,
        gpu: G
      })
    },
    [t.GAME_PHASE]: {
      event: e => n(e, {
        phase: pe
      })
    },
    [t.MEMORY_PRESSURE]: {
      event: E
    },
    [t.AD_STATUS]: {
      request: E,
      response: e => n(e, {
        commercialReady: c,
        rewardedReady: c
      })
    },
    [t.AD_COMMERCIAL]: {
      request: e => n(e, {
        placement: o
      }),
      response: e => n(e, {
        shown: c,
        notShown: a(g)
      })
    },
    [t.AD_REWARDED]: {
      request: e => n(e, {
        placement: o,
        size: S("small", "medium", "large")
      }),
      response: e => n(e, {
        rewarded: c,
        displayed: a(c)
      })
    },
    [t.STORE_LOAD]: {
      request: e => n(e, {
        keys: Q(o)
      }),
      response: e => n(e, {
        values: ge
      })
    },
    [t.STORE_SAVE]: {
      request: e => n(e, {
        key: o,
        value: O
      }),
      response: E
    },
    [t.STORE_REMOVE]: {
      request: e => n(e, {
        key: o
      }),
      response: E
    },
    [t.META_SEND]: {
      request: e => n(e, {
        body: y
      }),
      response: e => n(e, {
        body: F
      })
    },
    [t.META_SIGN]: {
      request: e => n(e, {
        nonce: y
      }),
      response: e => n(e, {
        signature: y
      })
    },
    [t.META_PUBLIC_KEY]: {
      request: e => n(e, {}),
      response: e => n(e, {
        publicKey: y
      })
    },
    [t.META_LEGACY]: {
      request: e => n(e, {}),
      response: e => {
        const s = n(e, {
          found: c,
          progress: a(Ce)
        });
        return s || (e.found === (e.progress !== void 0) ? null : "found and progress disagree")
      }
    },
    [t.META_LEGACY_FILES]: {
      request: E,
      response: e => n(e, {
        userData: se,
        records: se
      })
    },
    [t.PURCHASE_PRODUCTS]: {
      request: e => n(e, {
        productIds: Q(o)
      }),
      response: e => n(e, {
        products: L(Ie)
      })
    },
    [t.PURCHASE_BUY]: {
      request: e => n(e, {
        productId: o
      }),
      response: e => {
        const s = n(e, {
          cancelled: c,
          purchase: a(b)
        });
        return s || (e.cancelled === (e.purchase === void 0) ? null : "cancelled and purchase disagree")
      }
    },
    [t.PURCHASE_FINISH]: {
      request: e => n(e, {
        purchaseId: o,
        validated: c
      }),
      response: E
    },
    [t.PURCHASE_PENDING]: {
      request: E,
      response: e => n(e, {
        purchases: L(b)
      })
    },
    [t.PURCHASE_RESTORE]: {
      request: E,
      response: e => n(e, {
        purchases: L(b)
      })
    },
    [t.PURCHASE_UPDATED]: {
      event: e => n(e, {
        purchase: b
      })
    },
    [t.ACHIEVEMENT_UNLOCK]: {
      request: e => n(e, {
        achievementId: o,
        deadline: z
      }),
      response: e => n(e, {
        notification: S("native", "none")
      })
    },
    [t.ACHIEVEMENT_SHOW]: {
      request: E,
      response: E
    },
    [t.ACHIEVEMENT_SYNC]: {
      request: e => n(e, {
        items: me
      }),
      response: E
    },
    [t.PUSH_STATUS]: {
      request: E,
      response: e => n(e, {
        status: ne
      })
    },
    [t.PUSH_REQUEST]: {
      request: E,
      response: e => n(e, {
        status: ne
      })
    },
    [t.PUSH_CHANNEL]: {
      request: e => n(e, {
        id: o,
        name: o,
        description: a(O)
      }),
      response: E
    },
    [t.PUSH_SCHEDULE]: {
      request: e => n(e, {
        id: o,
        title: o,
        body: o,
        at: z,
        channelId: a(o)
      }),
      response: E
    },
    [t.PUSH_CANCEL]: {
      request: e => n(e, {
        id: a(o)
      }),
      response: E
    },
    [t.PUSH_TOKEN]: {
      request: E,
      response: e => n(e, {
        token: O
      })
    },
    [t.PUSH_TOKEN_CHANGED]: {
      event: e => n(e, {
        token: o
      })
    },
    [t.PUSH_OPENED]: {
      event: e => n(e, {
        id: O,
        link: O,
        campaignId: a(o),
        campaignName: a(o)
      })
    },
    [t.PLAYER_SESSION]: {
      event: e => n(e, {
        playerId: o
      })
    },
    [t.CONSENT_STATUS]: {
      request: E,
      response: V
    },
    [t.CONSENT_REQUEST]: {
      request: E,
      response: V
    },
    [t.CONSENT_OPTIONS]: {
      request: E,
      response: V
    },
    [t.CONSENT_TRACKING]: {
      request: E,
      response: e => n(e, {
        tracking: re
      })
    },
    [t.RATING_REQUEST]: {
      request: E,
      response: e => n(e, {
        shown: c
      })
    },
    [t.SUPPORT_OPEN]: {
      request: e => n(e, {
        locale: a(o),
        playerId: a(o),
        report: a(Ne)
      }),
      response: E
    },
    [t.ACCOUNT_TOKENS]: {
      request: E,
      response: e => {
        const s = n(e, {
          signedIn: c,
          displayName: a(O),
          tokens: L(ye)
        });
        if (s) return s;
        if (!e.signedIn && e.tokens.length > 0) return "tokens without a signed-in player";
        const r = e.tokens.map(i => i.type);
        return new Set(r).size === r.length ? null : "a token type repeats"
      }
    },
    [t.ACCOUNT_CONNECT]: {
      request: E,
      response: e => n(e, {
        signedIn: c,
        displayName: a(O)
      })
    },
    [t.NEKKI_TOKEN]: {
      request: E,
      response: e => {
        const s = n(e, {
          state: S("ok", "none", "lost", "unavailable"),
          token: a(o)
        });
        return s || (e.state === "ok" == (e.token !== void 0) ? null : "state and token disagree")
      }
    },
    [t.NEKKI_CONNECT]: {
      request: e => n(e, {
        method: S("email", "google", "apple"),
        lang: _e
      }),
      response: e => n(e, {
        signedIn: c
      })
    },
    [t.NEKKI_SIGNOUT]: {
      request: E,
      response: E
    },
    [t.DEBUG_CRASH]: {
      request: E,
      response: E
    },
    [t.DEBUG_ADS_SUITE]: {
      request: E,
      response: E
    },
    [t.DEBUG_CANVAS_ACCEL_OFF]: {
      request: E,
      response: E
    },
    [t.SHELL_CANVAS_ACCEL]: {
      request: e => n(e, {
        reason: S("resize", "slow")
      }),
      response: e => n(e, {
        resent: c,
        attached: c
      })
    },
    [t.BROWSER_OPEN]: {
      request: e => n(e, {
        url: o
      }),
      response: e => n(e, {
        opened: c
      })
    },
    [t.BROWSER_CLOSED]: {
      event: e => n(e, {
        reason: a(S("returned", "user"))
      })
    },
    [t.PAYMENT_GRANTED]: {
      event: e => n(e, {
        provider: S("umoney", "xsolla", "toffee"),
        productId: o,
        receiptId: o,
        price: Ue,
        currency: he
      })
    },
    [t.PARTY_INVITE]: {
      event: e => n(e, {
        search: Ae
      })
    },
    [t.ADS_PACING]: {
      event: e => n(e, Oe)
    },
    [t.SHARE_OPEN]: {
      request: e => n(e, {
        text: o,
        title: a(o)
      }),
      response: e => n(e, {
        result: S("shared", "cancelled")
      })
    }
  },
  He = 1e3,
  De = 2e3,
  N = 5e3,
  C = 15e3,
  P = 3e4,
  u = 3e5,
  q = null,
  Y = {
    [t.SHELL_HELLO]: De,
    [t.SHELL_EXIT]: N,
    [t.AD_STATUS]: N,
    [t.STORE_LOAD]: N,
    [t.STORE_SAVE]: N,
    [t.STORE_REMOVE]: N,
    [t.ACHIEVEMENT_UNLOCK]: N,
    [t.ACHIEVEMENT_SHOW]: N,
    [t.PUSH_STATUS]: N,
    [t.PUSH_CHANNEL]: N,
    [t.PUSH_SCHEDULE]: N,
    [t.PUSH_CANCEL]: N,
    [t.CONSENT_STATUS]: N,
    [t.DEBUG_CRASH]: N,
    [t.DEBUG_ADS_SUITE]: N,
    [t.DEBUG_CANVAS_ACCEL_OFF]: N,
    [t.SHELL_CANVAS_ACCEL]: N,
    [t.BROWSER_OPEN]: N,
    [t.PURCHASE_PRODUCTS]: C,
    [t.PURCHASE_FINISH]: C,
    [t.PURCHASE_PENDING]: C,
    [t.PUSH_TOKEN]: C,
    [t.SUPPORT_OPEN]: C,
    [t.NEKKI_TOKEN]: C,
    [t.NEKKI_SIGNOUT]: C,
    [t.ACHIEVEMENT_SYNC]: C,
    [t.META_SEND]: P,
    [t.META_SIGN]: P,
    [t.META_PUBLIC_KEY]: P,
    [t.META_LEGACY]: P,
    [t.META_LEGACY_FILES]: P,
    [t.AD_COMMERCIAL]: q,
    [t.AD_REWARDED]: q,
    [t.PURCHASE_BUY]: u,
    [t.PURCHASE_RESTORE]: u,
    [t.PUSH_REQUEST]: u,
    [t.CONSENT_REQUEST]: u,
    [t.CONSENT_OPTIONS]: u,
    [t.CONSENT_TRACKING]: u,
    [t.RATING_REQUEST]: u,
    [t.ACCOUNT_TOKENS]: u,
    [t.ACCOUNT_CONNECT]: u,
    [t.NEKKI_CONNECT]: u,
    [t.SHARE_OPEN]: u
  },
  Ve = e => Y[e],
  qe = e => typeof Y[e] == "number" ? Y[e] - He : q;

function Ye(e, s, r = d.REQUEST) {
  if (!$.has(r)) throw new TypeError(`validateData: unknown kind ${JSON.stringify(r)}`);
  if (!R(s)) return {
    ok: !1,
    reason: `data must be a plain object, got ${h(s)}`
  };
  const i = be[e];
  if (!i) return {
    ok: !1,
    reason: `no data rule for ${String(e)}`
  };
  const _ = i[r];
  if (!_) return {
    ok: !1,
    reason: `${e} does not travel as ${r}`
  };
  const T = _(s);
  return T ? {
    ok: !1,
    reason: `${e} ${r}: ${T}`
  } : {
    ok: !0
  }
}

function we(e, {
  session: s
}) {
  const r = A => ({
      action: "drop",
      reason: A
    }),
    i = ce(e);
  if (!i.ok) return r(`broken envelope: ${i.reason}`);
  const _ = e.kind === d.REQUEST,
    T = (A, Ee) => {
      const w = new D(A, Ee);
      return {
        action: "reject",
        error: w,
        response: {
          v: 1,
          kind: d.RESPONSE,
          session: e.session,
          id: e.id,
          ok: !1,
          error: w.toWire()
        }
      }
    };
  if (e.v !== 1) {
    const A = `protocol version ${e.v} is not supported, this side speaks 1`;
    return _ ? T(p.UNSUPPORTED_VERSION, A) : r(A)
  }
  const f = e.kind === d.EVENT && e.type === t.SHELL_NOTICE && e.session === ie;
  if (e.session !== s && !f) {
    const A = `foreign session ${e.session}`;
    return _ ? T(p.BAD_SESSION, A) : r(A)
  }
  if (e.kind !== d.RESPONSE && !H.has(e.type)) {
    const A = `type outside the registry: ${e.type}`;
    return _ ? T(p.UNKNOWN_TYPE, A) : r(A)
  }
  return {
    action: "dispatch",
    envelope: e
  }
}
export {
  Te as AD_PACING_LIMITS, ue as ATTRIBUTION_EVENT_NAMES, ee as ATTRIBUTION_VALUE_KEYS, D as BridgeError, Y as DEADLINES, p as ERROR_CODES, d as KINDS, te as MAX_ATTRIBUTION_TEXT, J as MAX_INVITE_QUERY, m as MAX_NOTICE, v as MAX_SUPPORT_REPORT, He as NATIVE_MARGIN_MS, q as NO_DEADLINE, ie as NO_SESSION, ke as PROTOCOL_V, t as TYPES, Ge as buildEvent, Me as buildRequest, Ke as buildResponse, Ve as deadlineFor, we as decide, qe as nativeDeadlineFor, Ye as validateData, ce as validateEnvelope
};
