import {
  dom as X
} from "../../../dom.js";
import {
  ArtCharacter as _,
  ART_CHARACTER_LOBBY_SIZE as z
} from "../art-character/art-character.js";
import {
  HEROES as P
} from "../../icon-hero/heroes.js";
import {
  mountSpine as q
} from "../../../../spine-view.js";
import {
  build as D,
  loadSkeleton as U
} from "../../../../spine.js";
import {
  mountLobbyShadow as W,
  lobbyHeroMirrored as Y
} from "../../../../lobby-shadow.js";
const w = {
  topShare: .045,
  figureShare: .937,
  feetShare: .5,
  anim: "idle",
  probeStep: 4,
  feetBand: .06,
  inkAlpha: 128,
  faintAlpha: 8,
  stillHold: 220
};

function G(o, c) {
  o.pose(c, 0);
  const e = D(o);
  let s = 1 / 0,
    d = -1 / 0;
  for (const t of e)
    for (let r = 1; r < t.verts.length; r += 2) t.verts[r] < s && (s = t.verts[r]), t.verts[r] > d && (d = t.verts[r]);
  if (!Number.isFinite(s)) return null;
  const h = (d - s) * w.feetBand;
  let x = 1 / 0,
    p = -1 / 0;
  for (const t of e)
    for (let r = 0; r < t.verts.length; r += 2) t.verts[r + 1] > s + h || (t.verts[r] < x && (x = t.verts[r]), t.verts[r] > p && (p = t.verts[r]));
  return Number.isFinite(x) ? (x + p) / 2 : null
}
const B = new Map;
async function Z(o) {
  if (B.has(o.src)) return B.get(o.src);
  const c = (async () => {
    await (o.decode ? o.decode() : Promise.resolve());
    const e = o.naturalWidth,
      s = o.naturalHeight;
    if (!e || !s) throw new Error("image without size");
    const d = document.createElement("canvas");
    d.width = e, d.height = s;
    const h = d.getContext("2d", {
      willReadFrequently: !0
    });
    h.drawImage(o, 0, 0);
    const x = h.getImageData(0, 0, e, s).data,
      p = w.probeStep,
      t = A => {
        let S = e,
          f = s,
          u = -1,
          y = -1;
        for (let l = 0; l < s; l += p) {
          const n = l * e * 4;
          for (let m = 0; m < e; m += p) x[n + m * 4 + 3] > A && (m < S && (S = m), m > u && (u = m), l < f && (f = l), l > y && (y = l))
        }
        return {
          x0: S,
          y0: f,
          x1: u,
          y1: y
        }
      };
    let r = t(w.inkAlpha),
      E = w.inkAlpha;
    r.x1 < 0 && (E = w.faintAlpha, r = t(E));
    const {
      x0: k,
      y0: i,
      x1: C,
      y1: b
    } = r;
    if (C < 0) throw new Error("silhouette not found");
    const $ = Math.max(1, Math.round((b - i) * w.feetBand));
    let g = e,
      a = -1;
    for (let A = b; A > b - $; A -= p) {
      const S = A * e * 4;
      for (let f = 0; f < e; f += p) x[S + f * 4 + 3] > E && (f < g && (g = f), f > a && (a = f))
    }
    const I = a < 0 ? (k + C) / 2 : (g + a) / 2;
    return {
      topShare: i / s,
      figureShare: (b - i) / s,
      feetShare: I / e
    }
  })().catch(e => (console.warn(`ArtCharacterAnimated: the image cannot be measured (${e.message}) \u2014 falling back to default ratios`), w));
  return B.set(o.src, c), c
}
const j = import.meta.url.slice(0, import.meta.url.lastIndexOf("/") + 1),
  F = o => new URL(`../../../../art/ui/spine/${o}`, j).href;

function ot(o) {
  const c = P.find(e => e.figma === o)?.engineRef;
  return c ? U(F(c)).catch(e => {
    console.warn(`preloadCharacter: skeleton "${c}" did not arrive \u2014 ${e.message}`)
  }) : Promise.resolve()
}
const M = new Map;

function J(o, c) {
  return M.has(c) ? Promise.resolve(M.get(c)) : new Promise(e => {
    let s = !1;
    const d = (h, x) => {
      s || (s = !0, x && M.set(c, h), e(h))
    };
    setTimeout(() => d(null, !1), 600), requestAnimationFrame(() => {
      const h = !!o.canvas.getContext("webgl")?.isContextLost();
      d(h ? null : K(o), !h)
    })
  })
}

function K(o) {
  const c = o.canvas,
    e = c.width,
    s = c.height;
  if (!e || !s) return null;
  const d = c.getContext("webgl");
  if (!d) return null;
  const h = new Uint8Array(e * s * 4);
  d.readPixels(0, 0, e, s, d.RGBA, d.UNSIGNED_BYTE, h);
  const x = 1,
    p = u => {
      let y = e,
        l = s,
        n = -1,
        m = -1;
      for (let v = 0; v < s; v += x) {
        const H = v * e * 4;
        for (let R = 0; R < e; R += x) h[H + R * 4 + 3] > u && (R < y && (y = R), R > n && (n = R), v < l && (l = v), v > m && (m = v))
      }
      return {
        x0: y,
        y0: l,
        x1: n,
        y1: m
      }
    };
  let t = p(w.inkAlpha),
    r = w.inkAlpha;
  t.x1 < 0 && (r = w.faintAlpha, t = p(r));
  const {
    x0: E,
    y0: k,
    x1: i,
    y1: C
  } = t;
  if (i < 0) return null;
  const b = Math.max(1, Math.round((C - k) * w.feetBand));
  let $ = e,
    g = -1;
  for (let u = k; u < k + b; u += x) {
    const y = u * e * 4;
    for (let l = 0; l < e; l += x) h[y + l * 4 + 3] > r && (l < $ && ($ = l), l > g && (g = l))
  }
  const a = o.box,
    I = a.x1 - a.x0,
    A = a.y1 - a.y0,
    S = u => a.x0 + u / e * I,
    f = u => a.y0 + u / s * A;
  return {
    x0: S(E),
    x1: S(i + 1),
    y0: f(k),
    y1: f(C + 1),
    feetX: g < 0 ? null : S(($ + g) / 2)
  }
}

function st({
  type: o = "Clerk",
  size: c = z,
  fill: e = !1,
  decor: s = !0,
  anim: d = w.anim,
  groundShadow: h = !1,
  onLive: x
} = {}) {
  const p = _({
      type: o,
      decor: s,
      fill: !0
    }),
    t = X("div", {
      class: ["vi-art-character-animated", e && "vi-art-character-animated--fill"],
      style: e ? {} : {
        width: `${c}px`,
        height: `${c}px`
      }
    }, p),
    r = P.find(n => n.figma === o)?.engineRef,
    E = h ? W(t, r) : null,
    k = Y(r);
  let i = null,
    C = null,
    b = w;
  const $ = () => {
    k && (t.style.transform = "scaleX(-1)", t.style.transformOrigin = "50% 50%")
  };
  $();
  let g = null,
    a = null,
    I = !1,
    A = null;
  const S = new Promise(n => {
    A = n
  });

  function f() {
    if (!i) return !1;
    const n = t.offsetWidth,
      m = t.offsetHeight,
      v = i.box.y1 - i.box.y0;
    if (!n || !m || !v) return !1;
    const H = i.box.x1 - i.box.x0,
      R = a ? a.y1 - a.y0 : v,
      T = m * b.figureShare / R,
      L = i.canvas.style;
    L.top = `${m*b.topShare-(a?(i.box.y1-a.y1)*T:0)}px`, L.height = `${v*T}px`, L.width = `${H*T}px`;
    const N = a && a.feetX !== null ? a.feetX : g,
      O = ((N === null ? 0 : N) - i.box.x0) * T;
    return L.left = `${n*b.feetShare-O}px`, E?.place({
      x: n * b.feetShare - O - i.box.x0 * T,
      y: m * b.topShare + (a ? a.y1 : i.box.y1) * T,
      scale: T
    }), I || (I = !0, A()), !0
  }
  t.stop = () => {
    y(), C?.disconnect(), C = null, i?.stop(), i = null, A()
  };
  let u = setTimeout(() => {
    u = 0, t.classList.add("is-still")
  }, w.stillHold);
  const y = () => {
    u && (clearTimeout(u), u = 0)
  };
  if (!r) return console.warn(`ArtCharacterAnimated: "${o}" has no engine name \u2014 the image stays`), y(), t.classList.add("is-still"), t;
  const l = Z(p.querySelector("img")).then(n => {
    b = n, $()
  });
  return Promise.all([q(t, F(r), {
    anim: d
  }), l]).then(async ([n]) => {
    if (!t.isConnected) {
      n.stop();
      return
    }
    if (i = n, n.canvas.addEventListener("webglcontextlost", () => {
        i && (t.classList.remove("is-live"), t.classList.add("is-still"))
      }), g = n.skeleton ? G(n.skeleton, n.animation) : null, typeof ResizeObserver == "function" && (C = new ResizeObserver(() => f()), C.observe(t)), f(), await S, !i) {
      n.stop();
      return
    }
    if (!t.isConnected) {
      n.stop(), i = null;
      return
    }
    if (a = await J(n, `${r}|${n.animation}`), !t.isConnected) {
      n.stop(), i = null;
      return
    }
    f(), t.offsetWidth, y(), t.classList.add("is-live"), x?.(n)
  }).catch(n => {
    y(), t.classList.add("is-still"), console.warn(`ArtCharacterAnimated: skeleton "${r}" did not start \u2014 ${n.message}`)
  }), t
}
export {
  w as ART_CHARACTER_ANIMATED, st as ArtCharacterAnimated, ot as preloadCharacter
};
