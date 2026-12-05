import {
  dom as l
} from "../../../dom.js";
const p = 28,
  n = {
    "EN-US": {
      file: new URL("../../../assets/flags/en-us.webp", import.meta.url),
      caption: "ENGLISH"
    },
    RU: {
      file: new URL("../../../assets/flags/ru.webp", import.meta.url),
      caption: "\u0420\u0423\u0421\u0421\u041A\u0418\u0419"
    },
    FR: {
      file: new URL("../../../assets/flags/fr.webp", import.meta.url),
      caption: "FRAN\xC7AIS"
    },
    DE: {
      file: new URL("../../../assets/flags/de.webp", import.meta.url),
      caption: "DEUTSCH"
    },
    ES: {
      file: new URL("../../../assets/flags/es.webp", import.meta.url),
      caption: "ESPA\xD1OL"
    },
    "PR-BR": {
      file: new URL("../../../assets/flags/pr-br.webp", import.meta.url),
      caption: "PORTUGU\xCAS"
    },
    IT: {
      file: new URL("../../../assets/flags/it.webp", import.meta.url),
      caption: "ITALIANO"
    },
    TR: {
      file: new URL("../../../assets/flags/tr.webp", import.meta.url),
      caption: "T\xDCRK\xC7E"
    },
    VI: {
      file: new URL("../../../assets/flags/vi.webp", import.meta.url),
      caption: "TI\u1EBENG VI\u1EC6T"
    },
    ID: {
      file: new URL("../../../assets/flags/id.webp", import.meta.url),
      caption: "BAHASA INDONESIA"
    },
    KO: {
      file: new URL("../../../assets/flags/ko.webp", import.meta.url),
      caption: "\uD55C\uAD6D\uC5B4"
    },
    JA: {
      file: new URL("../../../assets/flags/ja.webp", import.meta.url),
      caption: "\u65E5\u672C\u8A9E"
    },
    TH: {
      file: new URL("../../../assets/flags/th.webp", import.meta.url),
      caption: "\u0E44\u0E17\u0E22"
    },
    HI: {
      file: new URL("../../../assets/flags/hi.webp", import.meta.url),
      caption: "\u0939\u093F\u0928\u094D\u0926\u0940"
    },
    "ZH-HANS": {
      file: new URL("../../../assets/flags/zh.webp", import.meta.url),
      caption: "\u7B80\u4F53\u4E2D\u6587"
    },
    "ZH-HANT": {
      file: new URL("../../../assets/flags/zh.webp", import.meta.url),
      caption: "\u7E41\u9AD4\u4E2D\u6587"
    }
  },
  r = Object.keys(n);

function f({
  type: a = "EN-US",
  size: e = p,
  decor: s = !0
} = {}) {
  const t = n[a];
  if (!t) return console.warn(`IconLanguage: no language "${a}"`), l("span", {
    class: "vi-icon-language",
    style: {
      width: `${e}px`,
      height: `${e}px`
    }
  });
  const i = l("img", {
    class: "vi-icon-language",
    src: t.file.href,
    width: e,
    height: e,
    alt: s ? "" : t.caption,
    decoding: "async",
    draggable: "false"
  });
  return s && i.setAttribute("aria-hidden", "true"), i
}
export {
  p as ICON_LANGUAGE_SIZE, f as IconLanguage, n as LANGUAGES, r as LANGUAGE_KEYS
};
