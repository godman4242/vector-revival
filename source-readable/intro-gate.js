const d = "vector.introSeen",
  y = ({
    features: e,
    store: t
  }) => e?.introVideo === !0 && t.get(d) === null;

function h({
  video: e,
  store: t,
  inShell: r = !1,
  onMuted: i = () => {},
  onRefused: o = () => {},
  onFinish: a = () => {}
}) {
  const u = new Set(r ? ["app"] : []);
  let s = !1,
    l = !1,
    p;
  const m = new Promise(n => {
    p = n
  });

  function f() {
    if (s) return;
    if (u.size) {
      e.pause();
      return
    }
    let n;
    try {
      n = e.play()
    } catch (c) {
      n = Promise.reject(c)
    }
    Promise.resolve(n).catch(c => {
      if (!(s || u.size || c?.name !== "NotAllowedError")) {
        if (e.muted) {
          l = !0, o();
          return
        }
        e.muted = !0, i(!0), f()
      }
    })
  }
  return {
    done: m,
    get playing() {
      return !s
    },
    start: f,
    pause(n) {
      s || (u.add(n), e.pause())
    },
    resume(n) {
      s || !u.delete(n) || f()
    },
    retry() {
      l && (l = !1, f())
    },
    finish({
      seen: n = !0
    } = {}) {
      s || (s = !0, n && t.set(d, "1"), a(), p())
    }
  }
}
const w = Object.freeze({
    done: Promise.resolve(),
    playing: !1,
    pause() {},
    resume() {}
  }),
  x = (e = globalThis) => e.VECTOR_INTRO ?? w,
  g = ({
    intro: e,
    reloadPending: t
  }) => e.done.then(() => t() ? new Promise(() => {}) : void 0);

function P({
  intro: e,
  reload: t,
  syncPending: r
}) {
  let i = !1;
  return e.done.then(() => {
    (i || r()) && t()
  }), () => {
    e.playing ? i = !0 : t()
  }
}

function O({
  pending: e,
  intro: t,
  reload: r
}) {
  return e ? (t.playing || r(), new Promise(() => {})) : null
}
const R = (e = globalThis) => !!e.VECTOR_INTRO;

function T({
  intro: e,
  auth: t,
  asks: r = () => !0,
  now: i = () => performance.now()
}) {
  let o = 0,
    a = 0,
    u = 0;
  const s = [];
  return {
    async ask() {
      e.playing && r() && await e.done, o += 1;
      try {
        return await t()
      } finally {
        if (o -= 1, a += 1, u = i(), !o)
          for (const l of s.splice(0)) l()
      }
    },
    pending: () => o > 0,
    answered: () => a,
    answeredAt: () => u,
    idle: () => o || r() && !a ? new Promise(l => {
      s.push(l)
    }) : Promise.resolve()
  }
}

function I({
  answeredAt: e,
  now: t,
  ms: r,
  sleep: i
}) {
  let o = e > 0;
  return a => o ? (o = !1, i(Math.min(r, Math.max(0, e + r - t())))) : i(a)
}
export {
  d as INTRO_SEEN, g as afterIntro, I as boundFromAnswer, h as createIntroPlayback, T as createPlatformAuth, P as createReloadAfterIntro, x as introOf, R as introShown, y as introWanted, O as takeSyncReload
};
