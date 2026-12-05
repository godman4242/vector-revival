import {
  dom as o
} from "../../../dom.js";
const f = {
    height: 24,
    radius: 6,
    skew: 3
  },
  p = i => {
    const e = Number(i);
    return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0
  };

function m({
  value: i = 0,
  label: e,
  modifier: u,
  ariaLabel: d
} = {}) {
  const a = o("div", {
      class: "vi-progress__fill"
    }),
    r = o("span", {
      class: "vi-progress__label"
    }),
    t = o("div", {
      class: ["vi-progress", u],
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": "100",
      "aria-label": d || void 0
    }, [a, r]);
  return t.update = ({
    value: l,
    label: s
  } = {}) => {
    if (l !== void 0) {
      const n = p(l);
      a.style.setProperty("--vi-progress-value", String(n)), a.classList.toggle("is-empty", n <= 0), t.setAttribute("aria-valuenow", String(Math.round(n * 100)))
    }
    return s !== void 0 && (s instanceof Node ? r.replaceChildren(s) : r.textContent = s ?? "", r.setAttribute("aria-hidden", "true")), t
  }, t.update({
    value: i,
    label: e
  })
}
export {
  f as PROGRESS_BAR, m as ProgressBar
};
