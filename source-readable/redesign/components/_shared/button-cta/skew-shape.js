import {
  dom as a
} from "../../../dom.js";
const c = {
  cap: 16,
  height: 72,
  right: "M0 0H9.29641C12.8725 0 15.6546 3.10839 15.2597 6.66259L8.59305 66.6626C8.25542 69.7012 5.68704 72 2.62974 72H0V0Z"
};

function g(i, t) {
  return a("span", {
    class: ["vi-skew-shape", `vi-skew-shape--${i}`, i === "press" && "vi-press-layer", t.left && "vi-skew-shape--cap-left", t.right && "vi-skew-shape--cap-right"]
  }, [t.left ? p(t.left, "left", t) : null, a("span", {
    class: "vi-skew-middle"
  }), t.right ? p(t.right, "right", t) : null])
}

function p(i, t, e) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  return s.setAttribute("viewBox", `0 0 ${e.cap} ${e.height}`), s.setAttribute("width", String(e.cap)), s.setAttribute("height", String(e.height)), s.setAttribute("aria-hidden", "true"), s.setAttribute("class", `vi-skew-cap vi-skew-cap--${t}`), s.innerHTML = `<path d="${i}"/>`, s
}
export {
  c as SKEW_84, g as skew
};
