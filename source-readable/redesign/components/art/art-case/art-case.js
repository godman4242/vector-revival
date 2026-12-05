import {
  dom as o
} from "../../../dom.js";
const d = 1024,
  m = 304,
  c = {
    Basic: new URL("../../../assets/art/art-case-basic.webp", import.meta.url),
    Premium: new URL("../../../assets/art/art-case-premium.webp", import.meta.url),
    "Premium Plus": new URL("../../../assets/art/art-case-premium-plus.webp", import.meta.url)
  },
  l = () => Object.keys(c);

function u({
  tier: r = "Basic",
  size: s = m,
  fill: a = !1,
  opacity: t,
  label: i
} = {}) {
  const e = o("div", {
      class: ["vi-art-case", a && "vi-art-case--fill"],
      style: a ? {} : {
        width: `${s}px`,
        height: `${s}px`
      }
    }),
    n = c[r];
  return n ? (e.append(o("img", {
    class: "vi-art-case__img",
    src: n.href,
    alt: i || "",
    decoding: "async",
    draggable: "false"
  })), i || e.setAttribute("aria-hidden", "true"), t != null && t !== 1 && (e.style.opacity = String(t)), e) : (e.style.border = "2px dashed #f5821d", console.warn(`ArtCase: no tier "${r}"`), e)
}
export {
  c as ART_CASES, d as ART_CASE_BOX, m as ART_CASE_LOBBY_SIZE, u as ArtCase, l as tiers
};
