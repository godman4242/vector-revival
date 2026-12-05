import {
  hero as c,
  HERO_SIZE as o
} from "./heroes.js";

function m({
  type: n,
  size: i = o,
  opacity: t,
  color: s,
  decor: r = !1,
  label: l
} = {}) {
  return f(c(n), {
    size: i,
    opacity: t,
    color: s,
    decor: r,
    label: l
  }, `IconHero: no hero "${n}"`)
}

function f(n, {
  size: i = o,
  opacity: t,
  color: s,
  decor: r = !1,
  label: l
} = {}, u = "rasterIcon: no entry") {
  const e = document.createElement("img");
  if (e.width = i, e.height = i, e.style.display = "block", e.style.flex = "0 0 auto", !n) {
    e.remove();
    const a = document.createElement("div");
    return Object.assign(a.style, {
      width: `${i}px`,
      height: `${i}px`,
      flex: "0 0 auto"
    }), console.warn(u), a
  }
  if (s) {
    const a = document.createElement("span");
    return Object.assign(a.style, {
      display: "block",
      flex: "0 0 auto",
      width: `${i}px`,
      height: `${i}px`,
      background: s,
      webkitMaskImage: `url("${n.fileRec.href}")`,
      maskImage: `url("${n.fileRec.href}")`,
      webkitMaskSize: "contain",
      maskSize: "contain",
      webkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      webkitMaskPosition: "center",
      maskPosition: "center"
    }), r ? a.setAttribute("aria-hidden", "true") : a.setAttribute("aria-label", l || n.caption), t != null && t !== 1 && (a.style.opacity = String(t)), a
  }
  return e.src = n.fileRec.href, e.alt = r ? "" : l || n.caption, r && e.setAttribute("aria-hidden", "true"), e.style.imageRendering = "auto", t != null && t !== 1 && (e.style.opacity = String(t)), e
}
export {
  m as IconHero, f as rasterIcon
};
