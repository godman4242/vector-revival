import {
  dom as t
} from "../../../dom.js";
import {
  ButtonIcon as b
} from "../button-icon/button-icon.js";
const _ = {
  padY: 8,
  padX: 56,
  gap: 4,
  titleSize: 37,
  titleLeading: 32,
  buttonTop: 4,
  buttonRight: 8
};

function x({
  title: h = "",
  below: u,
  action: n,
  modifier: f,
  titleAside: a
} = {}) {
  const e = t("h1", {
      class: "vi-header-screen__title"
    }, a ? t("span", {
      class: "vi-header-screen__title-text"
    }, [h, t("span", {
      class: "vi-header-screen__title-aside"
    }, a)]) : h),
    s = (m = !0) => {
      if (!e.isConnected) return;
      const o = getComputedStyle(e),
        i = document.createElement("canvas").getContext("2d");
      if (!i) return;
      const c = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,
        l = e.textContent.toLocaleUpperCase();
      i.font = c;
      const p = i.measureText(l).width / parseFloat(o.fontSize);
      e.style.setProperty("--vi-header-title-em", String(Math.max(1, p + .3)));
      const d = globalThis.document?.fonts;
      m && d && !d.check(c, l) && d.load(c, l).then(() => s(!1), () => {})
    };
  globalThis.requestAnimationFrame?.(s), globalThis.setTimeout?.(s, 0), globalThis.document?.fonts?.ready?.then(s), globalThis.MutationObserver && new MutationObserver(s).observe(e, {
    childList: !0,
    characterData: !0,
    subtree: !0
  });
  const r = t("header", {
    class: ["vi-header-screen", f, a && "vi-header-screen--aside"]
  }, [e]);
  return u && r.append(t("div", {
    class: "vi-header-screen__below"
  }, u)), n && r.append(t("div", {
    class: "vi-header-screen__action"
  }, b({
    icon: n.icon || "Close",
    label: n.label,
    badge: n.badge,
    onPress: n.onPress
  }))), r
}
export {
  _ as HEADER_SCREEN, x as HeaderScreen
};
