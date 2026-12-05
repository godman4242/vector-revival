import {
  PICKUP_COINS as r
} from "./pickup-coin-data.js";
import {
  FLAT_PICKUP_COINS as s
} from "./pickup-coin-flat.js";

function a(n) {
  return Object.hasOwn(r, n) ? `PickupCoin:${n}` : "Coin"
}

function f(n) {
  if (typeof n != "string" || !n.startsWith("PickupCoin:")) return null;
  const o = n.slice(11),
    e = s[o];
  if (e) return `<svg data-pickup-coin="${o}" data-pickup-style="flat" x="0" y="0" width="24" height="24" viewBox="0 0 64 64" overflow="hidden"><circle cx="32" cy="32" r="30" fill="${e.base}"/><g transform="translate(8 8) scale(2)" fill="${e.ink}" stroke-linecap="round" stroke-linejoin="round">${e.symbol}</g></svg>`;
  const t = r[o];
  if (!t) return null;
  const c = t.parts.map(i => `<image href="${i.file.href}" x="${i.x}" y="${i.y}" width="${i.width}" height="${i.height}" preserveAspectRatio="none" transform="translate(${i.cx} ${i.cy}) rotate(${i.rotation})"/>`).join("");
  return `<svg data-pickup-coin="${o}" x="2" y="2" width="20" height="20" viewBox="${t.bounds.join(" ")}" overflow="hidden">${c}</svg>`
}
export {
  f as pickupCoinBody, a as pickupCoinType
};
