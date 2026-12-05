import {
  dom as d
} from "../../../dom.js";
const c = {
    w: 2048,
    h: 1024
  },
  g = 1536,
  i = {
    Default: new URL("../../../assets/art/art-background-01.webp?v=2", import.meta.url),
    Downtown_Hard: new URL("../../../assets/art/art-background-downtown-hard.webp?v=1", import.meta.url),
    Construction: new URL("../../../assets/art/art-background-construction.webp?v=1", import.meta.url),
    Downtown: new URL("../../../../art/v_bg.webp", import.meta.url)
  },
  w = Object.keys(i);

function p({
  type: e = "Default",
  width: n = g,
  fill: o = !1,
  opacity: r,
  label: a
} = {}) {
  const u = n * c.h / c.w,
    t = d("div", {
      class: ["vi-art-background", o && "vi-art-background--fill"],
      style: o ? {} : {
        width: `${n}px`,
        height: `${u}px`
      }
    }),
    s = i[e];
  return s ? (t.append(d("img", {
    class: "vi-art-background__img",
    src: s.href,
    alt: a || "",
    decoding: "async",
    draggable: "false"
  })), a || t.setAttribute("aria-hidden", "true"), r != null && r !== 1 && (t.style.opacity = String(r)), t) : (t.style.border = "2px dashed #f5821d", console.warn(`ArtBackground: no background "${e}"`), t)
}
export {
  i as ART_BACKGROUNDS, c as ART_BACKGROUND_BOX, g as ART_BACKGROUND_LOBBY_WIDTH, w as ART_BACKGROUND_TYPES, p as ArtBackground
};
