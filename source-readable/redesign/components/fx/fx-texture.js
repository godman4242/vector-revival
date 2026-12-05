import {
  dom as d
} from "../../dom.js";
const m = 512;

function g({
  file: r,
  className: n,
  size: e = m,
  color: i,
  opacity: t,
  label: s
} = {}) {
  const a = i ? d("span", {
    class: ["vi-fx", n],
    style: {
      width: `${e}px`,
      height: `${e}px`,
      background: i,
      "-webkit-mask-image": `url("${r.href}")`,
      "mask-image": `url("${r.href}")`,
      "-webkit-mask-size": "contain",
      "mask-size": "contain",
      "-webkit-mask-repeat": "no-repeat",
      "mask-repeat": "no-repeat"
    }
  }) : d("img", {
    class: ["vi-fx", n],
    src: r.href,
    width: e,
    height: e,
    alt: s || "",
    decoding: "async",
    draggable: "false"
  });
  return s || a.setAttribute("aria-hidden", "true"), t != null && t !== 1 && (a.style.opacity = String(t)), a
}
export {
  m as FX_SIZE, g as FxTexture
};
