import {
  dom as o
} from "../../../dom.js";
import {
  hero as i,
  HERO_NAMES as m
} from "../../icon-hero/heroes.js";
const d = 1344,
  p = 456,
  w = "Random",
  l = {
    Clerk: new URL("../../../assets/art/art-character-clerk.webp?v=1", import.meta.url),
    Hunter: new URL("../../../assets/art/art-character-hunter.webp?v=1", import.meta.url),
    Shadow: new URL("../../../assets/art/art-character-shadow.webp?v=1", import.meta.url),
    Android: new URL("../../../assets/art/art-character-android.webp?v=1", import.meta.url),
    Mickey: new URL("../../../assets/art/art-character-mickey.webp?v=2", import.meta.url),
    Pyro: new URL("../../../assets/art/art-character-pyro.webp?v=1", import.meta.url),
    Sakura: new URL("../../../assets/art/art-character-sakura.webp?v=1", import.meta.url),
    Spirit: new URL("../../../assets/art/art-character-spirit.webp?v=1", import.meta.url),
    "Nick Pro": new URL("../../../assets/art/art-character-nick-pro.webp?v=1", import.meta.url),
    Noir: new URL("../../../assets/art/art-character-noir.webp?v=1", import.meta.url),
    May: new URL("../../../assets/art/art-character-may.webp?v=1", import.meta.url),
    "Ninja Party": new URL("../../../assets/art/art-character-ninja-party.webp?v=1", import.meta.url),
    Pyramids: new URL("../../../assets/art/art-character-pyramids.webp?v=1", import.meta.url),
    Snowman: new URL("../../../assets/art/art-character-snowman.webp?v=1", import.meta.url),
    "Beach Hunter": new URL("../../../assets/art/art-character-beach-hunter.webp?v=1", import.meta.url),
    Random: new URL("../../../assets/art/art-character-random.webp?v=1", import.meta.url)
  },
  b = [...m, w];

function R(r) {
  return i(r)?.caption || null
}

function v({
  type: r = "Clerk",
  size: e = p,
  fill: s = !1,
  opacity: t,
  decor: n = !1
} = {}) {
  const a = o("div", {
      class: ["vi-art-character", s && "vi-art-character--fill"],
      style: s ? {} : {
        width: `${e}px`,
        height: `${e}px`
      }
    }),
    c = l[r];
  return c ? (a.append(o("img", {
    class: "vi-art-character__img",
    src: c.href,
    alt: n ? "" : R(r) || r,
    decoding: "async",
    draggable: "false"
  })), n && a.setAttribute("aria-hidden", "true"), t != null && t !== 1 && (a.style.opacity = String(t)), a) : (a.style.border = "2px dashed #f5821d", console.warn(`ArtCharacter: no variant "${r}"`), a)
}
export {
  l as ART_CHARACTERS, d as ART_CHARACTER_BOX, p as ART_CHARACTER_LOBBY_SIZE, w as ART_CHARACTER_RANDOM, b as ART_CHARACTER_TYPES, v as ArtCharacter, R as heroLabel
};
