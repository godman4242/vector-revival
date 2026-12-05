import {
  mountWebLoading as Y
} from "./web-loading.js";
import * as z from "./store.js";
import {
  returnLang as Z
} from "./web-payment.js";
var U = {
  deadTouchMs: 300,
  deadKeysMs: 100,
  fillMs: 1e3,
  idleMs: 2e3
};

function C({
  now: s,
  timing: a = U
}) {
  let n = !1,
    o = null,
    t = "touch",
    p = 0,
    d = !1,
    u = r => {
      if (o === null) return 0;
      let c = t === "keys" ? a.deadKeysMs : a.deadTouchMs;
      return Math.min(1, Math.max(0, (r - o - c) / a.fillMs))
    };
  return {
    press(r) {
      return d || o !== null ? !1 : (t = r === "keys" ? "keys" : "touch", n = !0, o = s(), !0)
    },
    release() {
      if (o === null) return;
      let r = s();
      u(r) >= 1 && (d = !0), o = null, p = r
    },
    state() {
      let r = s();
      return !d && u(r) >= 1 && (d = !0), n && !d && o === null && r - p >= a.idleMs && (n = !1), {
        shown: n,
        progress: d ? 1 : u(r),
        inputKind: t,
        skipped: d
      }
    }
  }
}
import {
  createIntroPlayback as W,
  introWanted as j
} from "./intro-gate.js";
import {
  isShell as $
} from "./bridge-client.js";
import {
  phrase as P,
  onWordsChange as G
} from "./web-words.js";
import {
  onPageVisibility as q,
  pageHidden as X
} from "./page-visibility.js";
var J = "art/ui/",
  _ = "http://www.w3.org/2000/svg",
  D = 19,
  S = 2 * Math.PI * D,
  N = "translateX(calc(100% + 48px))",
  V = ["pointermove", "pointerup", "pointercancel", "touchmove", "touchend", "touchcancel", "click", "contextmenu"],
  x = (s, a) => Object.assign(s.style, a);

function Q() {
  let s = document.createElementNS(_, "svg");
  s.setAttribute("viewBox", "0 0 44 44"), s.setAttribute("width", "44"), s.setAttribute("height", "44"), s.style.transform = "rotate(-90deg)";
  let a = o => {
    let t = document.createElementNS(_, "circle");
    for (let [p, d] of Object.entries({
        cx: 22,
        cy: 22,
        r: D,
        fill: "none",
        stroke: o,
        "stroke-width": 4
      })) t.setAttribute(p, String(d));
    return s.append(t), t
  };
  a("rgba(255,255,255,0.25)");
  let n = a("#fff");
  return n.setAttribute("stroke-dasharray", String(S)), n.setAttribute("stroke-dashoffset", String(S)), {
    svg: s,
    set: o => n.setAttribute("stroke-dashoffset", String(S * (1 - o)))
  }
}

function F({
  store: s,
  features: a = globalThis.VECTOR_FEATURES,
  scope: n = globalThis
} = {}) {
  if (!j({
      features: a,
      store: s
    })) return null;
  let o = document.createElement("div");
  o.id = "webintro", x(o, {
    position: "fixed",
    inset: "0",
    zIndex: "100",
    background: "#000",
    overflow: "hidden",
    touchAction: "none",
    userSelect: "none",
    webkitUserSelect: "none",
    webkitTouchCallout: "none"
  });
  let t = document.createElement("video");
  t.playsInline = !0, t.preload = "auto", t.disablePictureInPicture = !0, t.src = `${J}intro/intro.mp4`, x(t, {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    pointerEvents: "none"
  });
  let p = document.createElement("div");
  x(p, {
    position: "absolute",
    right: "max(24px, env(safe-area-inset-right))",
    bottom: "max(24px, env(safe-area-inset-bottom))",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "8px 12px",
    borderRadius: "32px",
    background: "rgba(0,0,0,0.55)",
    color: "#fff",
    font: "700 16px/1.2 sans-serif",
    letterSpacing: "0.04em",
    transform: N,
    transition: "transform 0.25s ease-out"
  });
  let d = Q(),
    u = document.createElement("span"),
    r = document.createElement("button");
  r.type = "button", x(r, {
    width: "40px",
    height: "40px",
    padding: "8px",
    border: "0",
    borderRadius: "50%",
    cursor: "pointer",
    background: "rgba(255,255,255,0.15)",
    color: "#fff"
  }), p.append(d.svg, u, r), o.append(t, p);
  let c = C({
      now: () => performance.now()
    }),
    E = null,
    y = !1,
    L = !1,
    h = 0,
    l = new Set,
    g = new Set,
    w = null,
    v = () => {
      r.setAttribute("aria-pressed", String(t.muted)), r.setAttribute("aria-label", P(t.muted ? "pause.soundOff" : "pause.soundOn")), w && (r.innerHTML = `<svg viewBox="${w.ICON_VIEWBOX}" width="24" height="24" aria-hidden="true">${w.ICONS[t.muted?"Sound Off":"Sound On"]}</svg>`)
    };
  import("./redesign/components/icon-basic/icons.js").then(e => {
    w = e, v()
  }).catch(() => {});
  let O = e => {
      E = e, u.textContent = P(e === "keys" ? "intro.holdKey" : "intro.hold")
    },
    K = G(() => {
      E && O(E), v()
    }),
    A = e => {
      (e.type === "pointermove" || e.type === "touchmove") && !g.size || ((e.type === "pointerup" || e.type === "pointercancel") && g.delete(e.pointerId), e.preventDefault(), e.stopImmediatePropagation(), e.type === "click" && T())
    },
    T = () => {
      for (let e of V) n.removeEventListener(e, A, !0);
      n.removeEventListener("pointerdown", T, !0)
    },
    i = W({
      video: t,
      store: s,
      inShell: $(n),
      onMuted: v,
      onRefused: () => {
        L = !0, m()
      },
      onFinish: () => {
        if (cancelAnimationFrame(h), K(), B(), l.size || I(), g.size) {
          for (let e of V) n.addEventListener(e, A, {
            capture: !0,
            passive: !1
          });
          n.addEventListener("pointerdown", T, !0)
        }
        o.remove(), t.removeAttribute("src"), t.load()
      }
    }),
    M = () => {
      h = 0;
      let e = c.state();
      if (e.skipped) {
        i.finish();
        return
      }
      let f = e.shown || L;
      f && (!y || E !== e.inputKind) && O(e.inputKind), f !== y && (y = f, p.style.transform = y ? "none" : N), d.set(e.progress), e.shown && (h = requestAnimationFrame(M))
    },
    m = () => {
      !h && i.playing && (h = requestAnimationFrame(M))
    },
    b = e => e.stopPropagation();
  o.addEventListener("pointerdown", e => {
    b(e), g.add(e.pointerId), i.retry(), c.press("touch"), m()
  });
  for (let e of ["pointerup", "pointercancel"]) o.addEventListener(e, f => {
    b(f), g.delete(f.pointerId) && c.release(), m()
  });
  o.addEventListener("click", b), o.addEventListener("contextmenu", e => {
    e.preventDefault(), b(e)
  }), r.addEventListener("pointerdown", e => e.stopPropagation()), r.addEventListener("click", e => {
    b(e), i.retry(), t.muted = !t.muted, v(), c.press("touch") && c.release(), m()
  }), t.addEventListener("playing", () => {
    L = !1, m()
  });
  let k = e => {
      (e.code === "Space" || e.code === "Enter" || e.code === "NumpadEnter") && e.preventDefault(), e.stopImmediatePropagation(), e.type === "keydown" ? (l.add(e.code), e.repeat || (i.retry(), c.press("keys"))) : (l.delete(e.code), l.size || c.release()), m(), !l.size && !i.playing && I()
    },
    I = () => {
      n.removeEventListener("keydown", k, !0), n.removeEventListener("keyup", k, !0), n.removeEventListener("blur", R)
    },
    R = () => {
      l.clear(), c.release(), i.playing || I()
    };
  n.addEventListener("keydown", k, !0), n.addEventListener("keyup", k, !0), n.addEventListener("blur", R);
  let B = q(e => {
    e ? i.pause("hidden") : i.resume("hidden")
  });
  return X() && i.pause("hidden"), t.addEventListener("ended", () => i.finish()), t.addEventListener("error", () => i.finish({
    seen: !1
  })), v(), document.body.append(o), i.start(), {
    done: i.done,
    get playing() {
      return i.playing
    },
    pause: e => i.pause(e),
    resume: e => i.resume(e)
  }
}
import {
  expectPlatformLanguage as ee
} from "./words.js";
if (ee(), globalThis.VECTOR_PLATFORM === "site" && Z({
    location,
    history,
    store: z
  }), !globalThis.VECTOR_SHUTTER) {
  let s = document.getElementById("boot");
  s && (s.hidden = !1);
  let a = Y({
    onReady: () => {
      let n = document.getElementById("boot");
      n && (n.hidden = !0), globalThis.VECTOR_LOADING_DRESSED_AT = Math.round(performance.now())
    }
  });
  a.open(0), globalThis.VECTOR_SHUTTER = a
}
var H = F({
  store: z
});
H && (globalThis.VECTOR_INTRO = H);
