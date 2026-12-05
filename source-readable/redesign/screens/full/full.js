import {
  dom as e
} from "../../dom.js";
import {
  HeaderScreen as C
} from "../../components/_shared/header-screen/header-screen.js";
import {
  ButtonCtaMiddleSkew as A
} from "../../components/_shared/button-cta/button-cta-middle-skew.js";
import {
  IconBasic as g
} from "../../components/icon-basic/icon-basic.js";
import {
  FullBenefitIcon as M
} from "./full-icons.js";
import {
  ButtonCtaText as k
} from "../../components/_shared/button-cta/button-cta-text.js";
import {
  ButtonIcon as O
} from "../../components/_shared/button-icon/button-icon.js";
const i = {
    shadow: new URL("../../../art/ui/banner_lobby_shadow.webp", import.meta.url).href,
    city: new URL("../../assets/art/art-background-01.webp", import.meta.url).href,
    character: new URL("../../assets/art/art-character-shadow.webp", import.meta.url).href,
    mickey: new URL("../../assets/art/art-character-mickey.webp?v=1", import.meta.url).href
  },
  P = {
    title: "UNLOCK EVERYTHING",
    active: "FULL ACTIVE",
    subtitle: "THE COMPLETE VECTOR EXPERIENCE",
    close: "Close",
    included: "2 HEROES AS A GIFT",
    includedIn: "INCLUDED IN FULL",
    mickey: "MICKI",
    shadow: "SHADOW",
    shadowNote: "Run as the legendary ninja.",
    ads: "NO ADS",
    adsNote: "Nothing interrupts your run.",
    coins: "ALL COINS \xD72",
    coinsNote: "Earn twice as much.",
    shocker: "FREE SHOCKER",
    shockerNote: "Your booster. Always ready.",
    skip: "FREE LEVEL SKIPS",
    skipNote: "Keep moving forward.",
    trails: "2 RUNNER TRAILS AS A GIFT",
    trailsNote: "",
    more: "MORE HERO LEVELS & TRAILS",
    moreNote: "More challenges. More parkour.",
    buy: "BUY \xB7 $4.99",
    restore: "Restore purchases",
    checking: "Checking the payment\u2026"
  },
  d = (o, a = "") => e("img", {
    src: o,
    alt: "",
    class: a,
    draggable: "false"
  });

function T(o) {
  const a = e("div", {
    class: ["vs-full__illustration", `vs-full__illustration--${o}`],
    "aria-hidden": "true"
  });
  return a.append(M(o)), a
}

function K({
  locale: o = "en",
  words: a = {},
  variant: f = "spotlight",
  backdrop: p = "aurora",
  previewLabel: v = "PREVIEW HERO",
  active: c = !1,
  checking: h = !1,
  heroes: m = ["Shadow", "Miki"],
  benefits: R = ["ads", "coins", "shocker", "skip", "trails"],
  debugLabel: S = "",
  on: t = {}
} = {}) {
  const u = ["spotlight", "editorial", "poster", "signature", "cards"].includes(f) ? f : "spotlight",
    w = u === "spotlight" || u === "editorial",
    b = ["city", "aurora", "gold", "plain"].includes(p) ? p : "aurora",
    s = {
      ...P,
      ...a
    },
    E = (l, N) => {
      if (!t.previewHero) return null;
      const _ = O({
        icon: "Play Big",
        size: 36,
        iconSize: 20,
        label: `${v}: ${N}`,
        onPress: () => t.previewHero(l)
      });
      return _.dataset.heroPreview = l, _.classList.add("vs-full__hero-preview"), _
    },
    r = l => m.includes(l),
    n = r("Shadow") && r("Miki"),
    L = [r("Shadow") && e("h2", {
      class: "vs-full__hero-name"
    }, s.shadow), n && e("span", {
      class: "vs-full__hero-plus",
      "aria-hidden": "true"
    }, "+"), r("Miki") && e("h2", {
      class: "vs-full__hero-name"
    }, s.mickey)].filter(Boolean),
    y = m.length === 0 ? null : e("section", {
      class: ["vs-full__hero vs-full__hero--duo", !n && "vs-full__hero--solo"],
      "aria-label": n ? s.included : s.includedIn
    }, [d(u === "cards" ? i.shadow : i.city, "vs-full__shadow-art"), r("Shadow") && e("div", {
      class: "vs-full__guest vs-full__guest--shadow"
    }, d(i.character, "vs-full__character")), r("Miki") && e("div", {
      class: "vs-full__guest vs-full__guest--mickey"
    }, d(i.mickey, "vs-full__character")), r("Shadow") && E("Shadow", s.shadow), r("Miki") && E("Miki", s.mickey), e("div", {
      class: "vs-full__hero-copy"
    }, [e("div", {
      class: "vs-full__hero-names"
    }, L), e("span", {
      class: "vs-full__eyebrow"
    }, [g({
      type: "Gift",
      size: 14,
      color: "currentColor"
    }), e("span", {}, n ? s.included : s.includedIn)])].filter(Boolean)), e("div", {
      class: "vs-full__included",
      "aria-hidden": "true"
    }, g({
      type: "Done",
      size: 20
    }))].filter(Boolean)),
    I = e("ul", {
      class: "vs-full__benefits"
    }, ["ads", "coins", "shocker", "skip", "trails"].filter(l => R.includes(l)).map(l => e("li", {
      class: ["vs-full__benefit", `vs-full__benefit--${l}`]
    }, [T(l), e("div", {
      class: "vs-full__benefit-copy"
    }, [e("h3", {}, s[l]), e("p", {}, s[`${l}Note`])])])));
  return e("section", {
    class: ["vs-full", t.preview && "vs-full--preview", w && "vs-full--signature", w && "vs-full--portrait", `vs-full--${u}`],
    lang: o,
    dataset: {
      backdrop: b
    }
  }, [e("div", {
    class: "vs-full__atmosphere",
    "aria-hidden": "true"
  }, b === "city" ? d(i.city) : null), C({
    title: c ? s.active : s.title,
    action: {
      icon: "Close",
      label: s.close,
      onPress: t.close
    }
  }), e("div", {
    class: "vs-full__content"
  }, [...y ? [y] : [], e("div", {
    class: "vs-full__bundle"
  }, I)]), e("footer", {
    class: "vs-full__purchase"
  }, [...t.preview ? [k({
    title: v,
    onPress: t.preview
  })] : [], e("div", {
    class: "vs-full__purchase-action"
  }, [...t.debug ? [k({
    title: S,
    onPress: t.debug
  })] : [], ...!c && !h ? [A({
    title: s.buy,
    width: 248,
    onPress: t.buy
  })] : [], ...!c && h ? [e("span", {
    class: "vs-full__purchase-note vs-full__checking",
    role: "status"
  }, s.checking)] : [], ...c ? [e("span", {
    class: "vs-full__purchase-note",
    role: "status"
  }, s.active)] : [e("button", {
    class: "vs-full__purchase-note vs-full__restore",
    type: "button",
    disabled: h,
    onclick: () => t.restore?.()
  }, s.restore)]])])])
}
export {
  P as FULL_WORDS, K as FullScreen
};
