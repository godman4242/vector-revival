import {
  dom as t
} from "../../../dom.js";
import {
  IconBasic as _
} from "../../icon-basic/icon-basic.js";
const d = {
  height: 32,
  icon: 24,
  gap: 6,
  padX: 8,
  padY: 4
};

function g({
  icon: c = "Star",
  art: l,
  count: i = 0,
  max: s,
  spokenLabel: u,
  label: e,
  iconSize: a = d.icon
} = {}) {
  const n = String(i),
    r = s != null && s !== "",
    p = t("span", {
      class: "vi-wallet-counter__count"
    }, r ? [t("span", {
      class: "vi-wallet-counter__value"
    }, n), t("span", {
      class: "vi-wallet-counter__max"
    }, ` / ${s}`)] : n),
    o = t("span", {
      class: "vi-wallet-counter"
    }, [t("span", {
      class: "vi-wallet-counter__icon"
    }, l ? t("img", {
      class: "vi-wallet-counter__art",
      src: String(l),
      alt: "",
      width: a,
      height: a
    }) : _({
      type: c,
      size: a
    })), p]);
  return e && (o.setAttribute("role", "status"), o.setAttribute("aria-label", u || (r ? `${e}: ${n}/${s}` : `${e}: ${n}`))), o
}
export {
  d as WALLET_COUNTER, g as WalletCounter
};
