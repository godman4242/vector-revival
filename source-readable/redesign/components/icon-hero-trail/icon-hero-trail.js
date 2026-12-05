import {
  rasterIcon as t
} from "../icon-hero/icon-hero.js";
import {
  heroTrail as l,
  TRAIL_SIZE as I
} from "./trails.js";

function m({
  type: r,
  size: o = I,
  opacity: i,
  color: n,
  decor: a = !1,
  label: e
} = {}) {
  return t(l(r), {
    size: o,
    opacity: i,
    color: n,
    decor: a,
    label: e
  }, `IconHeroTrail: no trail "${r}"`)
}
export {
  m as IconHeroTrail
};
