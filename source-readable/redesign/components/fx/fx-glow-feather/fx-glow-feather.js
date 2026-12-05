import {
  FxTexture as t,
  FX_SIZE as o
} from "../fx-texture.js";
const x = {
    size: o
  },
  r = new URL("../../../assets/fx/fx-glow-feather.webp", import.meta.url);

function f(e = {}) {
  return t({
    ...e,
    file: r,
    className: "vi-fx--glow"
  })
}
export {
  x as FX_GLOW_FEATHER, f as FxGlowFeather
};
