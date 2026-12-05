import {
  dom as i
} from "../../../dom.js";
const p = 512,
  n = {
    Coins: {
      "01": new URL("../../../assets/art/art-currency-coins-01.webp", import.meta.url),
      "02": new URL("../../../assets/art/art-currency-coins-02.webp", import.meta.url),
      "03": new URL("../../../assets/art/art-currency-coins-03.webp", import.meta.url),
      "04": new URL("../../../assets/art/art-currency-coins-04.webp", import.meta.url)
    }
  },
  R = ["01", "02", "03"],
  u = -55,
  l = (r, e) => !!n[r]?.[e],
  m = () => Object.keys(n),
  C = (r = "Coins") => Object.keys(n[r] || {});

function y({
  type: r = "Coins",
  pack: e = "01",
  size: o = p,
  opacity: s,
  label: c
} = {}) {
  const t = i("div", {
      class: "vi-art-currency",
      style: {
        width: `${o}px`,
        height: `${o}px`
      }
    }),
    a = n[r]?.[e];
  return a ? (t.append(i("img", {
    class: "vi-art-currency__img",
    src: a.href,
    alt: c || "",
    decoding: "async",
    draggable: "false",
    style: {
      left: `${u/p*100}%`
    }
  })), c || t.setAttribute("aria-hidden", "true"), s != null && s !== 1 && (t.style.opacity = String(s)), t) : (t.style.border = "2px dashed #f5821d", console.warn(`ArtCurrency: no art for "${r}" pack "${e}"`), t)
}
export {
  n as ART_CURRENCIES, p as ART_CURRENCY_BOX, R as ART_CURRENCY_PILES, u as ART_CURRENCY_SHIFT_X, y as ArtCurrency, l as hasArtCurrency, m as kindList, C as packList
};
