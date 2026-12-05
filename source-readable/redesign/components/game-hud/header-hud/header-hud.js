import {
  dom as l,
  fill as p
} from "../../../dom.js";
import {
  ButtonIcon as v
} from "../../_shared/button-icon/button-icon.js";
import {
  ButtonCtaMiddleSkew as f
} from "../../_shared/button-cta/button-cta-middle-skew.js";
import {
  WalletCounter as g
} from "../../_shared/wallet-counter/wallet-counter.js";
const s = {
    padLeft: 56,
    padRight: 8,
    padBottom: 4,
    gap: 8,
    colGap: 8,
    rowGap: 0,
    menuWidth: 40,
    menuGap: 8,
    action: 136,
    actionHeight: 40,
    actionIcon: 24
  },
  b = {
    Shocker: new URL("../../../../art/ui/boost-SHOCKER-incline.webp", import.meta.url)
  },
  _ = {
    bonuses: {
      icon: "Cube",
      color: "var(--vi-hud-progress)",
      colorFull: "var(--vi-hud-progress-full)",
      label: "Bonuses"
    },
    tricks: {
      icon: "Trick",
      color: "var(--vi-hud-progress)",
      colorFull: "var(--vi-hud-progress-full)",
      label: "Tricks"
    },
    coins: {
      icon: "Coin",
      color: "var(--vi-hud-coin)",
      label: "Coins"
    },
    shocker: {
      art: b.Shocker,
      color: "var(--vi-hud-shocker)",
      label: "Shockers"
    }
  },
  w = (n, r) => r != null && r !== "" && Number(n) >= Number(r);

function x({
  results: n = [],
  buttons: r = []
} = {}) {
  const u = l("div", {
      class: "vi-header-hud__results"
    }),
    c = l("div", {
      class: "vi-header-hud__menu"
    }),
    e = l("header", {
      class: "vi-header-hud"
    }, [u, c]),
    i = {
      results: n,
      buttons: r
    };
  let d = null;
  return e.update = (m = {}) => (Object.assign(i, m), p(u, (i.results || []).flatMap(o => {
    const t = _[o.kind] || {},
      a = g({
        icon: o.icon || t.icon,
        art: o.art || t.art,
        count: o.count,
        max: o.max,
        label: o.label || t.label,
        spokenLabel: o.spokenLabel
      }),
      h = o.color || w(o.count, o.max) && t.colorFull || t.color;
    return h && a.style.setProperty("--vi-wallet-color", h), o.kind !== "coins" ? [a] : [l("span", {
      class: "vi-header-hud__break",
      "aria-hidden": "true"
    }), a]
  })), i.buttons === d || (d = i.buttons, c.classList.toggle("vi-header-hud__menu--actions", (i.buttons || []).some(o => o.title)), p(c, (i.buttons || []).map(o => {
    if (o.title) {
      const t = f({
        title: o.title,
        icon: o.ad ? "Play Ad" : void 0,
        width: s.action,
        grow: !0,
        height: s.actionHeight,
        iconSize: s.actionIcon,
        onPress: o.onPress
      });
      t.classList.add("vi-header-hud__action"), o.label && t.setAttribute("aria-label", o.label);
      const a = b[o.icon];
      return a && t.querySelector(".vi-cta-skew-mid__row").prepend(l("img", {
        class: "vi-header-hud__action-art",
        src: String(a),
        alt: "",
        width: s.actionIcon,
        height: s.actionIcon
      })), t
    }
    return v({
      icon: o.icon,
      label: o.label,
      color: o.color,
      badge: o.badge,
      onPress: o.onPress
    })
  }))), e), e.update()
}
export {
  b as BOOSTER_ART, s as HEADER_HUD, _ as HUD_RESULTS, x as HeaderHud, w as filled
};
