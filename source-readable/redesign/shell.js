import {
  albumAllowed as k,
  cssTrig as b,
  deviceInset as C,
  frameBox as L
} from "./frame-box.js";
import {
  isShell as _
} from "../bridge-client.js";
export * from "./frame-box.js";
let d = null;

function P() {
  d || (d = document.createElement("div"), d.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)", document.body.append(d));
  const e = getComputedStyle(d);
  return {
    top: parseFloat(e.paddingTop) || 0,
    bottom: parseFloat(e.paddingBottom) || 0
  }
}
const A = () => _(globalThis) || !!(document.fullscreenElement || document.webkitFullscreenElement) && window.self === window.top,
  N = "redesign-shell--landscape",
  z = "redesign-shell--freeSpace",
  T = "redesign-shell--desk",
  M = (e = globalThis) => !!(e.matchMedia?.("(pointer: coarse)").matches || (e.navigator?.maxTouchPoints || 0) > 1 && /Android|iPhone|iPad|Mobile|Mac/i.test(e.navigator?.userAgent || ""));
let a = null;
const u = new Set;

function O(e) {
  a = typeof e == "function" ? e : null, B()
}

function B() {
  for (const e of u) e()
}

function j(e) {
  const n = () => e(a ? a() : null);
  return u.add(n), n(), () => u.delete(n)
}
const F = ".redesign-shell { --k: var(--vi-k-js, 1) !important; } .redesign-shell.redesign-shell--freeSpace { --k: 1 !important; } .vi-hud-control__glow { --vi-hud-glow-scale: var(--vi-hud-glow-js, 1) !important; }";
let E = !1;

function R() {
  if (E || !document.head) return;
  E = !0;
  const e = document.createElement("style");
  e.textContent = F, document.head.append(e);
  const n = () => document.documentElement.style.setProperty("--vi-k-js", String(L({
    w: window.innerWidth,
    h: window.innerHeight
  }, {
    album: !1
  }).k));
  n(), window.addEventListener("resize", n)
}

function K(e, {
  inset: n = null,
  screen: l = null,
  sidePad: p = null,
  phoneInset: m = !0,
  corner: r = !0,
  desk: v = !1
} = {}) {
  b() || R();
  const t = document.createElement("div");
  t.className = "redesign-shell", t.classList.toggle(T, !!v), e.append(t);
  const f = document.createElement("div");
  f.className = "redesign-shell__content";
  const c = document.createElement("div");
  c.className = "redesign-shell__corner", t.append(f, c);
  const g = () => {
    const o = r && a ? a() : null;
    c.replaceChildren(), o && c.append(o), c.hidden = !o
  };
  g(), u.add(g);
  let w = null;

  function h() {
    const o = e.getBoundingClientRect(),
      i = L({
        w: o.width,
        h: o.height
      }, {
        album: k(l),
        desk: v
      });
    w = i, t.style.setProperty("--vw", `${o.width}px`), t.style.setProperty("--vh", `${o.height}px`);
    const x = n || (m && A() ? C({
      box: o,
      viewportH: window.innerHeight,
      safe: P()
    }, i.inset) : i.inset);
    t.style.setProperty("--inset-top", `${x.top}px`), t.style.setProperty("--inset-bottom", `${x.bottom}px`);
    const S = Math.max(i.sideInset, p ? p(o.width, o.height) : 0);
    return t.style.setProperty("--inset-left", `${S}px`), t.style.setProperty("--inset-right", `${S}px`), t.classList.toggle(N, i.orientation === "album"), b() || t.style.setProperty("--vi-k-js", String(i.k)), i
  }
  h();
  const y = typeof ResizeObserver == "function" ? new ResizeObserver(() => h()) : null;
  y?.observe(e);
  const s = () => h();
  return window.visualViewport?.addEventListener("resize", s), window.addEventListener("orientationchange", s), document.addEventListener("fullscreenchange", s), document.addEventListener("webkitfullscreenchange", s), {
    domNode: f,
    shellNode: t,
    update: h,
    frameBox: () => w,
    detach() {
      u.delete(g), y?.disconnect(), window.visualViewport?.removeEventListener("resize", s), window.removeEventListener("orientationchange", s), document.removeEventListener("fullscreenchange", s), document.removeEventListener("webkitfullscreenchange", s), t.remove()
    }
  }
}

function D(e = import.meta.url) {
  const n = [];
  for (const l of ["tokens/tokens.css", "components.css", "screens.css"]) {
    const p = new URL(l, e).href,
      m = document.querySelector(`link[data-redesign="${l}"]`);
    if (m) {
      n.push(m);
      continue
    }
    const r = document.createElement("link");
    r.rel = "stylesheet", r.href = p, r.dataset.redesign = l, document.head.append(r), n.push(r)
  }
  return n
}
export {
  T as SHELL_DESK_CLASS, z as SHELL_FREE_CLASS, N as SHELL_LANDSCAPE_CLASS, D as attachStyles, j as followShellCorner, M as isTouchDevice, K as mountShell, B as refreshShellCorners, O as setShellCorner
};
