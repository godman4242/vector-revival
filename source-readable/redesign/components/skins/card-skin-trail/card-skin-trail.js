import {
  dom as e
} from "../../../dom.js";
import {
  skew as g
} from "../../_shared/button-cta/skew-shape.js";
import {
  IconHeroTrail as I
} from "../../icon-hero-trail/icon-hero-trail.js";
import {
  IconBasic as x
} from "../../icon-basic/icon-basic.js";
import {
  Notificator as S
} from "../../_shared/notification/notificator.js";
import {
  COLORS as a
} from "../../../tokens/colors.js";
import {
  TRAIL_FX as T,
  TRAIL_NONE as y
} from "./trail-fx.js";
const c = {
    width: 56,
    height: 48,
    icon: 32,
    iconEmpty: 24,
    mark: 16,
    lockedOpacity: .48,
    lockedFxOpacity: .48,
    lockedIconOpacity: .64,
    glowOpacity: .8,
    lockedGlowOpacity: .64,
    pressOpacity: .16
  },
  B = {
    bg: a.blue700,
    press: a.blue200,
    icon: a.white,
    iconEmpty: a.blue100,
    iconPremium: a.yellow100,
    markPremium: a.yellow300,
    equipped: a.green500
  },
  L = {
    cap: 16,
    height: 48,
    left: "M4.54713 5.25579C4.92245 2.25322 7.47486 0 10.5008 0H15.2041V48H6.0008C2.39181 48 -0.400512 44.8369 0.0471276 41.2558L4.54713 5.25579Z",
    right: "M0 0H9.20331C12.8123 0 15.6046 3.16309 15.157 6.74421L10.657 42.7442C10.2817 45.7468 7.72925 48 4.70331 48H0V0Z"
  },
  N = "M1.2041 0L16 16H6.0008C2.39181 16 -0.400512 12.8369 0.0471276 9.2558L1.2041 0Z",
  $ = new URL("../../../assets/trail-fx/plume-alpha.webp", import.meta.url),
  H = new URL("../../../assets/trail-fx/smoke-trail2.webp", import.meta.url),
  M = new URL("../../../assets/trail-fx/gradient-mask-03.webp", import.meta.url);

function F({
  type: d = "default",
  label: h,
  locked: o = !1,
  full: C = !1,
  equipped: r = !1,
  notify: E = !1,
  fxLeft: O = !1,
  fxRight: R = !0,
  onPress: k
} = {}) {
  const t = T[d],
    l = d === y || !t;
  !t && d !== y && console.warn(`CardSkinTrail: no trail "${d}"`);
  const p = o && C,
    v = typeof k == "function",
    u = i => e("span", {
      class: `vi-card-skin-trail__fx-${i}`
    }),
    _ = i => e("span", {
      class: ["vi-card-skin-trail__fx", `vi-card-skin-trail__fx--${i}`],
      "aria-hidden": "true"
    }, [u("base-1"), u("base"), u("stream")]),
    A = l ? [] : [O && _("left"), R && _("right")],
    f = l ? x({
      type: "Close X",
      size: c.iconEmpty,
      color: "currentColor"
    }) : I({
      type: t.icon,
      size: c.icon,
      color: "currentColor",
      decor: !0
    });
  f.classList.add("vi-card-skin-trail__icon");
  const w = () => {
      const i = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      return i.setAttribute("class", "vi-card-skin-trail__equipped"), i.setAttribute("viewBox", `0 0 ${c.mark} ${c.mark}`), i.setAttribute("aria-hidden", "true"), i.innerHTML = `<path d="${N}" fill="currentColor"/>`, i
    },
    b = e("span", {
      class: "vi-card-skin-trail__box"
    }, [A, g("bg", L), l ? null : e("span", {
      class: "vi-card-skin-trail__glow",
      "aria-hidden": "true"
    }), g("press", L), f, r ? w() : null, o ? e("span", {
      class: "vi-card-skin-trail__lock"
    }, x({
      type: p ? "Premium" : "Lock",
      size: c.mark,
      color: "currentColor"
    })) : null]),
    n = {
      "--vi-card-skin-trail-plume": `url("${$.href}")`,
      "--vi-card-skin-trail-smoke": `url("${H.href}")`,
      "--vi-card-skin-trail-gradient": `url("${M.href}")`
    };
  l || (n["--vi-card-skin-trail-fx-1"] = t.fx1, n["--vi-card-skin-trail-fx-2"] = t.fx2, n["--vi-card-skin-trail-fx-3"] = t.fx3, n["--vi-card-skin-trail-glow"] = t.glow);
  const s = e("button", {
    class: ["vi-press", "vi-card-skin-trail", l && "vi-card-skin-trail--empty", o && !p && "vi-card-skin-trail--locked", p && "vi-card-skin-trail--full", r && "vi-card-skin-trail--equipped"],
    type: "button",
    style: n,
    disabled: o && !v,
    "aria-disabled": o && v ? "true" : void 0,
    "aria-pressed": r ? "true" : void 0,
    "aria-label": h || void 0,
    onclick: i => k?.(i)
  }, [b, E ? e("span", {
    class: "vi-card-skin-trail__notify"
  }, S({
    type: "sign"
  })) : null]);
  return s.update = (i = {}) => {
    if ("equipped" in i && !!i.equipped !== r) {
      r = !!i.equipped, s.classList.toggle("vi-card-skin-trail--equipped", r), r ? s.setAttribute("aria-pressed", "true") : s.removeAttribute("aria-pressed");
      const m = b.querySelector(".vi-card-skin-trail__equipped");
      r && !m ? f.after(w()) : !r && m && m.remove()
    }
    return s
  }, s
}
export {
  c as CARD_SKIN_TRAIL, B as CARD_SKIN_TRAIL_COLORS, F as CardSkinTrail
};
