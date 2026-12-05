import {
  ICONS as x,
  ICON_VIEWBOX as w
} from "./icons.js";
import {
  trailShardBody as $
} from "./trail-shard-icons.js";
import {
  pickupCoinBody as A
} from "./pickup-coin-icons.js";
import {
  HEROES as N
} from "../icon-hero/heroes.js";
import {
  COLORS as E
} from "../../tokens/colors.js";
const r = "http://www.w3.org/2000/svg";
let y = 0;

function B({
  type: o,
  size: m = 24,
  color: k,
  gradient: n,
  opacity: c,
  title: h
} = {}) {
  const t = document.createElementNS(r, "svg");
  t.setAttribute("viewBox", w), t.setAttribute("width", String(m)), t.setAttribute("height", String(m)), t.style.display = "block", t.style.flex = "0 0 auto";
  const l = typeof o == "string" && o.startsWith("HeroCoin:") ? N.find(e => e.engineRef === o.slice(9)) : null,
    p = l ? x.Coin : x[o] || $(o) || A(o);
  if (!p) return t.innerHTML = '<rect x="1" y="1" width="22" height="22" rx="3" fill="none" stroke="#f5821d" stroke-width="2" stroke-dasharray="3 2"/>', console.warn(`IconBasic: no icon "${o}"`), t;
  if (t.innerHTML = p, l) {
    const e = t.querySelector("path"),
      i = e.getAttribute("fill") || E.yellow500;
    e.remove();
    const s = `vi-hero-coin-${++y}`,
      S = document.createElementNS(r, "defs"),
      d = document.createElementNS(r, "mask");
    d.setAttribute("id", s);
    const g = document.createElementNS(r, "image");
    for (const [a, u] of Object.entries({
        href: l.fileRec.href,
        x: 4,
        y: 4,
        width: 16,
        height: 16
      })) g.setAttribute(a, String(u));
    d.append(g), S.append(d);
    const b = document.createElementNS(r, "rect");
    for (const [a, u] of Object.entries({
        width: 24,
        height: 24,
        fill: i,
        mask: `url(#${s})`
      })) b.setAttribute(a, String(u));
    t.append(S, b), t.dataset.currencyHero = l.engineRef
  }
  if (h) {
    t.setAttribute("role", "img");
    const e = document.createElementNS(r, "title");
    e.textContent = h, t.prepend(e)
  } else t.setAttribute("aria-hidden", "true");
  let f = k || null;
  if (n && n.from && n.to) {
    const e = `vi-grad-${++y}`,
      i = (n.angle ?? 180) * Math.PI / 180,
      s = document.createElementNS(r, "defs");
    s.innerHTML = `<linearGradient id="${e}" x1="${(.5-Math.sin(i)/2).toFixed(4)}" y1="${(.5+Math.cos(i)/2).toFixed(4)}" x2="${(.5+Math.sin(i)/2).toFixed(4)}" y2="${(.5-Math.cos(i)/2).toFixed(4)}"><stop offset="0" stop-color="${n.from}"/><stop offset="1" stop-color="${n.to}"/></linearGradient>`, t.prepend(s), f = `url(#${e})`
  }
  if (f)
    for (const e of t.querySelectorAll("[fill]")) e.setAttribute("fill", f);
  return c != null && c !== 1 && (t.style.opacity = String(c)), t
}
export {
  B as IconBasic
};
