import {
  dom as s
} from "../../../dom.js";
const i = {
    width: 1560,
    height: 720
  },
  p = i.width / i.height,
  n = {
    SF2: new URL("../../../assets/art/art-extras-sf2.webp", import.meta.url),
    Shades: new URL("../../../assets/art/art-extras-shades.webp", import.meta.url),
    SF3: new URL("../../../assets/art/art-extras-sf3.webp?v=2", import.meta.url),
    SF4: new URL("../../../assets/art/art-extras-sf4.webp", import.meta.url),
    Spine: new URL("../../../assets/art/art-extras-spine.webp?v=2", import.meta.url),
    "Spine Trailer": new URL("../../../assets/art/art-extras-spine-trailer.webp", import.meta.url)
  },
  d = Object.keys(n);

function l({
  type: e = "SF2",
  label: r
} = {}) {
  const a = n[e],
    t = s("div", {
      class: "vi-art-extras",
      "aria-hidden": r ? null : "true"
    });
  return a ? (t.append(s("img", {
    class: "vi-art-extras__img",
    src: a.href,
    alt: r || "",
    decoding: "async",
    loading: "lazy",
    draggable: "false"
  })), t) : (t.style.border = "2px dashed #f5821d", console.warn(`ArtExtras: no type "${e}"`), t)
}
export {
  n as ART_EXTRAS, i as ART_EXTRAS_BOX, p as ART_EXTRAS_RATIO, d as ART_EXTRAS_TYPES, l as ArtExtras
};
