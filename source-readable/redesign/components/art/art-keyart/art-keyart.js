import {
  dom as d
} from "../../../dom.js";
const r = {
    w: 2560,
    h: 1024
  },
  c = {
    "01": new URL("../../../assets/art/art-keyart-01.webp?v=2", import.meta.url)
  },
  h = Object.keys(c);

function p({
  type: a = "01",
  width: s = r.w,
  fill: n = !1,
  opacity: e,
  label: o
} = {}) {
  const l = s * r.h / r.w,
    t = d("div", {
      class: ["vi-art-keyart", n && "vi-art-keyart--fill"],
      style: n ? {} : {
        width: `${s}px`,
        height: `${l}px`
      }
    }),
    i = c[a];
  return i ? (t.append(d("img", {
    class: "vi-art-keyart__img",
    src: i.href,
    alt: o || "",
    decoding: "async",
    draggable: "false"
  })), o || t.setAttribute("aria-hidden", "true"), e != null && e !== 1 && (t.style.opacity = String(e)), t) : (t.style.border = "2px dashed #f5821d", console.warn(`ArtKeyart: no art "${a}"`), t)
}
export {
  c as ART_KEYARTS, r as ART_KEYART_BOX, h as ART_KEYART_TYPES, p as ArtKeyart
};
