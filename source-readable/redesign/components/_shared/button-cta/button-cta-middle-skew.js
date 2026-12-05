import {
  dom as o
} from "../../../dom.js";
import {
  skew as w
} from "./skew-shape.js";
import {
  IconBasic as k
} from "../../icon-basic/icon-basic.js";
import {
  COLORS as t
} from "../../../tokens/colors.js";
import {
  fitTextSoon as v
} from "../fit-text.js";
const x = 14,
  n = {
    width: 228,
    height: 56,
    cap: 16,
    overlap: 2,
    icon: 28,
    gap: 6
  },
  b = {
    bg: t.orange500,
    bgLocked: t.grey400,
    press: t.yellow150,
    pressLocked: t.white,
    title: t.white,
    icon: t.yellow100,
    iconLocked: t.white
  },
  m = {
    cap: 16,
    height: 56,
    left: "M5.54713 5.25579C5.92245 2.25322 8.47486 0 11.5008 0H15.2041V56H6.0008C2.39181 56 -0.400512 52.8369 0.0471276 49.2558L5.54713 5.25579Z",
    right: "M0 0H9.20331C12.8123 0 15.6046 3.16309 15.157 6.74421L9.65697 50.7442C9.28165 53.7468 6.72925 56 3.70331 56H0V0Z"
  },
  L = ["right", "left"];

function y({
  title: _ = "CTA Text",
  icon: a,
  lead: p,
  iconSide: s = "right",
  locked: i = !1,
  width: l = n.width,
  grow: g = !1,
  height: d = n.height,
  iconSize: C = n.icon,
  modifier: T,
  onPress: f
} = {}) {
  const u = d !== n.height,
    c = o("span", {
      class: "vi-cta-skew-mid__title"
    }, _);
  v(c, {
    min: x
  });
  const r = p ? [p, c] : [c];
  if (a) {
    const e = o("span", {
      class: "vi-cta-skew-mid__icon"
    }, k({
      type: a,
      size: C
    }));
    L.includes(s) || console.warn(`ButtonCtaMiddleSkew: unknown icon side "${s}", placing it on the right`), s === "left" ? r.unshift(e) : r.push(e)
  }
  const h = i && typeof f == "function";
  return o("button", {
    class: ["vi-press", "vi-cta", "vi-cta-skew-mid", u && "vi-cta-skew-mid--fit", i && "vi-cta--locked", i && "vi-cta-skew-mid--locked", T],
    type: "button",
    disabled: i && !h,
    "aria-disabled": i ? "true" : void 0,
    style: {
      ...g ? {
        width: "fit-content",
        "min-width": `${l}px`
      } : {
        width: `${l}px`
      },
      height: `${d}px`
    },
    onclick: e => {
      (!i || h) && f?.(e)
    }
  }, [w("bg", m), w("press", m), o("span", {
    class: "vi-cta-skew-mid__row"
  }, r)])
}
export {
  n as BUTTON_CTA_MIDDLE_SKEW, b as BUTTON_CTA_MIDDLE_SKEW_COLORS, y as ButtonCtaMiddleSkew, L as CTA_ICON_SIDES, x as CTA_MID_TITLE_MIN
};
