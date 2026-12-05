import {
  dom as o
} from "../../../dom.js";
const r = {
    mail: new URL("../../../assets/art/icon-login-mail.webp", import.meta.url),
    google: new URL("../../../assets/art/icon-login-google.webp", import.meta.url),
    apple: new URL("../../../assets/art/icon-login-apple.webp", import.meta.url),
    "nekki-id": new URL("../../../assets/art/icon-login-nekki-id.webp", import.meta.url),
    steam: new URL("../../../assets/art/icon-login-steam.webp", import.meta.url)
  },
  l = 28;

function c({
  type: e,
  size: n = l,
  color: t,
  opacity: a
} = {}) {
  const i = r[e];
  return i ? t ? o("span", {
    class: ["vi-icon-login", "vi-icon-login--flat"],
    style: {
      width: `${n}px`,
      height: `${n}px`,
      "background-color": t,
      "--vi-icon-login-mark": `url("${i.href}")`,
      ...a === void 0 ? {} : {
        opacity: a
      }
    },
    "aria-hidden": "true"
  }) : o("img", {
    class: "vi-icon-login",
    src: i.href,
    width: n,
    height: n,
    alt: "",
    "aria-hidden": "true",
    decoding: "async",
    draggable: "false"
  }) : (console.warn(`IconLogin: no icon "${e}"`), o("span", {
    class: "vi-icon-login",
    style: {
      width: `${n}px`,
      height: `${n}px`
    }
  }))
}
export {
  l as ICON_LOGIN_SIZE, c as IconLogin, r as LOGIN_ICONS
};
