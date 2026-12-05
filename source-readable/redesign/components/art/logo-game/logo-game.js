import {
  dom as n
} from "../../../dom.js";
const r = {
    w: 1024,
    h: 256
  },
  i = 224,
  c = {
    top: "6.64%",
    height: "86.87%"
  },
  l = new URL("../../../assets/art/logo-game.webp", import.meta.url);

function d({
  width: t = i,
  opacity: e,
  decor: s = !1,
  label: a = "VECTOR"
} = {}) {
  const g = n("img", {
      class: "vi-logo-game__img",
      src: l.href,
      alt: s ? "" : a,
      decoding: "async",
      draggable: "false"
    }),
    o = n("div", {
      class: "vi-logo-game",
      style: t === null ? {} : {
        width: `${t}px`,
        height: `${t*r.h/r.w}px`
      }
    }, g);
  return s && o.setAttribute("aria-hidden", "true"), e != null && e !== 1 && (o.style.opacity = String(e)), o
}
export {
  r as LOGO_GAME_BOX, c as LOGO_GAME_FIT, i as LOGO_GAME_HEADER_WIDTH, d as LogoGame
};
