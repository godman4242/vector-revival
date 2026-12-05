const w = 121,
  M = (t = globalThis) => {
    const o = /Chrome\/(\d+)/.exec(t.navigator?.userAgent || "");
    return o && Number(o[1]) < 121 ? !1 : !t.CSS?.supports || t.CSS.supports("width", "calc(1px * tan(atan2(1px, 1px)))")
  },
  u = {
    portrait: {
      w: 360,
      h: 716
    },
    album: {
      w: 960,
      h: 540
    },
    desk: {
      w: 1280,
      h: 720
    }
  },
  h = !1,
  d = new Set(["loading", "hud", "rateus", "full", "extras", "levels", "party-room", "party-board", "party-home", "party-loading", "party-countdown", "party-hud", "party-message", "progress", "achievements", "case", "reward", "skins", "pause", "results", "start", "ugc-editor"]);

function b(t) {
  return h || d.has(t)
}
const l = {
    top: 24,
    bottom: 0,
    side: 0
  },
  S = {
    top: 8,
    bottom: 0,
    side: 8
  };

function f({
  box: t,
  viewportH: o,
  safe: e
}, r) {
  return t.width >= t.height ? r : {
    top: Math.max(0, e.top - t.top),
    bottom: Math.max(0, e.bottom - (o - t.bottom))
  }
}
const E = 72,
  A = 2,
  x = 4 / 3,
  _ = 2;

function I({
  w: t,
  h: o
}, {
  album: e = h,
  desk: r = !1
} = {}) {
  const s = Math.max(1, t),
    n = Math.max(1, o),
    a = s / n,
    p = e && a >= x ? "album" : "portrait",
    c = r && p === "album" ? u.desk : u[p],
    m = a,
    i = a >= x ? S : l;
  return {
    orientation: p,
    floorY: c,
    ratio: m,
    k: Math.min(_, s / c.w, n / c.h),
    inset: {
      top: i.top,
      bottom: i.bottom
    },
    sideInset: s > n && m > A ? E : i.side
  }
}
export {
  h as ALBUM_READY, d as ALBUM_SCREENS, x as ALBUM_THRESHOLD, l as FAKE_INSET, S as FAKE_INSET_ALBUM, u as FLOORS, _ as MAX_SCALE, E as SIDE_INSET, A as SIDE_THRESHOLD, b as albumAllowed, M as cssTrig, f as deviceInset, I as frameBox
};
