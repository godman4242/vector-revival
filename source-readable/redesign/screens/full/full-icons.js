import {
  dom as e
} from "../../dom.js";
import {
  IconBasic as a
} from "../../components/icon-basic/icon-basic.js";
const i = {
  coins: new URL("../../../art/ui/pack-coin_gold_2.webp", import.meta.url).href,
  skip: new URL("../../../art/ui/icon_skip.webp", import.meta.url).href
};

function c(t) {
  if (t === "trails" && (t = "more"), t === "ads") {
    const r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    return r.setAttribute("viewBox", "0 0 72 64"), r.setAttribute("class", "vs-full-icon vs-full-icon--ads"), r.setAttribute("aria-hidden", "true"), r.innerHTML = '<rect x="10" y="12" width="52" height="34" rx="5"/><text x="36" y="36" text-anchor="middle" class="vs-full-icon__letters">ADS</text><path d="M13 51 60 5" class="vs-full-icon__cutout"/><path d="M13 51 60 5" class="vs-full-icon__accent"/>', r
  }
  const s = e("span", {
    class: ["vs-full-game-art", `vs-full-game-art--${t}`],
    "aria-hidden": "true"
  });
  return t === "coins" && s.append(e("img", {
    src: i.coins,
    alt: "",
    draggable: "false"
  }), e("b", {}, "\xD72")), t === "shocker" && s.append(a({
    type: "Shocker",
    size: 48
  }), e("b", {}, "\u221E")), t === "skip" && s.append(e("img", {
    src: i.skip,
    alt: "",
    draggable: "false"
  })), t === "more" && s.append(a({
    type: "Run",
    size: 46
  }), e("span", {
    class: "vs-full-game-art__hero-star"
  }, a({
    type: "Star",
    size: 20
  }))), s
}
export {
  c as FullBenefitIcon
};
