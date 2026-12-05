import {
  LOBBY_SHADOWS as n
} from "./lobby-shadows-data.js";

function u(e, {
  x: o,
  y: r,
  scale: t
}) {
  return {
    left: o + e.x * t,
    top: r + e.y * t,
    width: e.width * t,
    height: e.height * t
  }
}

function p(e) {
  return n[e]?.flipX === !0
}

function s(e, o) {
  const r = n[o];
  if (!r) return null;
  const t = document.createElement("img");
  return t.className = "vi-art-character-shadow", t.src = r.src, t.alt = "", t.draggable = !1, t.setAttribute("aria-hidden", "true"), r.flipX && (t.style.transform = "scaleX(-1)"), e.prepend(t), {
    place(i) {
      const a = u(r, i);
      for (const [c, l] of Object.entries(a)) t.style[c] = `${l}px`
    }
  }
}
export {
  p as lobbyHeroMirrored, s as mountLobbyShadow, u as placeLobbyShadow
};
