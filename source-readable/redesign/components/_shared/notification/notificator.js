import {
  dom as a
} from "../../../dom.js";
import {
  COLORS as c
} from "../../../tokens/colors.js";
const h = c.red500,
  l = {
    small: 12,
    big: 16
  },
  d = '<path d="M6.00001 10.75C6.61744 10.75 7.11798 10.2495 7.11798 9.63203C7.11798 9.01459 6.61744 8.51406 6.00001 8.51406C5.38257 8.51406 4.88203 9.01459 4.88203 9.63203C4.88203 10.2495 5.38257 10.75 6.00001 10.75Z" fill="white"/><path d="M6 1.25C5.38125 1.25 4.875 1.75625 4.875 2.375V6.39191C4.875 7.01066 5.38125 7.51691 6 7.51691C6.61875 7.51691 7.125 7.01066 7.125 6.39191L7.12501 2.375C7.12501 1.75625 6.61875 1.25 6 1.25Z" fill="white"/>';

function u({
  type: e = "small",
  count: o = 1,
  max: s = 9,
  label: r
} = {}) {
  const n = e === "small" ? l.small : l.big,
    i = a("span", {
      class: ["vi-notificator", `vi-notificator--${e}`],
      style: {
        width: `${n}px`,
        height: `${n}px`
      }
    });
  if (r ? (i.setAttribute("role", "status"), i.setAttribute("aria-label", r)) : i.setAttribute("aria-hidden", "true"), e === "sign") {
    const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    t.setAttribute("viewBox", "0 0 12 12"), t.setAttribute("width", "12"), t.setAttribute("height", "12"), t.innerHTML = d, i.append(t)
  } else if (e === "number") {
    const t = s > 0 && o > s ? `${s}+` : String(o);
    i.append(a("span", {
      class: "vi-notificator__count"
    }, t))
  }
  return i
}
export {
  h as NOTIFICATOR_COLOR, l as NOTIFICATOR_SIZE, u as Notificator
};
