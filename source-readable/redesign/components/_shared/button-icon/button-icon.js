import {
  dom as s
} from "../../../dom.js";
import {
  IconBasic as f
} from "../../icon-basic/icon-basic.js";
const a = 40,
  b = 32;

function m({
  icon: o = "Settings",
  label: p,
  size: e = a,
  iconSize: c = b,
  color: l,
  locked: i = !1,
  badge: r,
  onPress: d
} = {}) {
  const u = s("span", {
      class: "vi-button-icon__icon"
    }, f({
      type: o,
      size: c,
      color: l
    })),
    n = s("button", {
      class: "vi-button-icon",
      type: "button",
      disabled: i,
      "aria-label": p || o,
      "data-icon": o,
      style: {
        width: `${e}px`,
        height: `${e}px`
      },
      onclick: t => {
        i || d?.(t)
      }
    }, u);
  if (p || console.warn(`ButtonIcon: no label, a screen reader will read "${o}"`), r) {
    const t = s("span", {
      style: {
        position: "absolute",
        top: `${2*(e/a)}px`,
        left: `${22*(e/a)}px`,
        "line-height": "0",
        "pointer-events": "none"
      }
    }, r);
    n.append(t)
  }
  return n.update = ({
    locked: t
  } = {}) => (t !== void 0 && (i = !!t, n.disabled = i), n), n
}
export {
  b as BUTTON_ICON_GLYPH, a as BUTTON_ICON_SIZE, m as ButtonIcon
};
