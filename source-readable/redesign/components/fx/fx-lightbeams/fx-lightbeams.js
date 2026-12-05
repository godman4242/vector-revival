import {
  FxTexture as t,
  FX_SIZE as s
} from "../fx-texture.js";
const m = {
    size: s
  },
  r = new URL("../../../assets/fx/fx-lightbeams.webp", import.meta.url);

function o(e = {}) {
  return t({
    ...e,
    file: r,
    className: "vi-fx--beams"
  })
}
export {
  m as FX_LIGHTBEAMS, o as FxLightbeams
};
