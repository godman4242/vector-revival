import {
  dom as t
} from "../../../dom.js";
const T = {
    height: 40,
    padX: 12,
    radius: 6,
    pressOpacity: .8
  },
  n = "vi-cta-text--press";

function r({
  title: e = "CTA Text",
  label: s,
  onPress: a
} = {}) {
  return t("button", {
    class: ["vi-press", "vi-cta-text"],
    type: "button",
    "aria-label": s || void 0,
    onclick: i => a?.(i)
  }, t("span", {
    class: "vi-cta-text__title"
  }, e))
}
export {
  T as BUTTON_CTA_TEXT, n as BUTTON_CTA_TEXT_PRESS_CLASS, r as ButtonCtaText
};
