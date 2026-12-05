import {
  dom as g
} from "../../../dom.js";
import {
  LogoGame as p
} from "../../art/logo-game/logo-game.js";
import {
  ProgressBar as u
} from "../../_shared/progress-bar/progress-bar.js";
const m = {
    width: 360,
    padding: 24,
    logoWidth: 320,
    barWidth: 312,
    barHeight: 24,
    radius: 6,
    skew: 3
  },
  l = {
    percent: "{0}%"
  },
  h = e => {
    const r = Number(e);
    return Number.isFinite(r) ? Math.min(1, Math.max(0, r)) : 0
  };

function N({
  progress: e = 0,
  label: r,
  logoWidth: s = m.logoWidth,
  ariaLabel: n = "Loading",
  percent: d = l.percent
} = {}) {
  const o = u({
      modifier: "vi-loading__bar",
      ariaLabel: n
    }),
    i = g("section", {
      class: "vi-loading"
    }, [p({
      width: s,
      decor: !0
    }), o]),
    t = {
      progress: e,
      label: r,
      ariaLabel: n,
      percent: d
    };
  return i.update = (c = {}) => {
    Object.assign(t, c);
    const a = h(t.progress);
    return o.setAttribute("aria-label", t.ariaLabel), o.update({
      value: a,
      label: t.label ?? String(t.percent).replace("{0}", () => String(Math.round(a * 100)))
    }), i
  }, i.update()
}
export {
  m as LOADING, l as LOADING_WORDS, N as SectionLoading
};
