const c = {
  "Default:1": ["#dcfffc", "#51f4e4", "art/ui/icon_skin_default.webp"],
  "Default:2": ["#e95cff", "#1bc6e0", "art/ui/icon_skin_default.webp"],
  "hunter:1": ["rgba(144, 105, 250, 0.541)", "rgba(10, 0, 255, 0.478)", "art/ui/icon_skin_alarm.webp"],
  "Shadow:1": ["#31f3f1", "#29302f", "art/ui/icon_skin_shadow.webp"],
  "AL:1": ["#88fcff", "rgba(49, 243, 204, 0.722)", "art/ui/icon_skin_android.webp"],
  "Miki:1": ["rgba(255, 129, 141, 0.541)", "rgba(240, 12, 149, 0.722)", "art/ui/icon_skin_splash.webp"],
  "GasMask:1": ["#fe9700", "#e05334", "art/ui/icon_skin_fire.webp"],
  "Sakura:1": ["rgba(255, 194, 243, 0.839)", "#ff476c", "art/ui/icon_skin_sakura.webp"],
  "Sakura:2": ["#ffef85", "#ff7800", "art/ui/icon_skin_sakura.webp"],
  "Spirit:1": ["#ffef85", "#1be077", "art/ui/icon_skin_spirit.webp"],
  "Spirit:2": ["#ffef85", "#e0a751", "art/ui/icon_skin_spirit.webp"],
  "NickPro:1": ["#66d6ff", "#a947ff", "art/ui/icon_skin_nickpro.webp"],
  "NickPro:2": ["#ffef85", "#e0a751", "art/ui/icon_skin_nickpro.webp"],
  "Noir:1": ["#b8b8b8", "#3d3d3d", "art/ui/icon_skin_noir_1.webp"],
  "Noir:2": ["#ff8080", "#b70000", "art/ui/icon_skin_noir_2.webp"],
  "SFMAY:1": ["#5cffd3", "#17c294", "art/ui/icon_skin_sfmay.webp"],
  "SFMAY:2": ["#ffef85", "#ff7800", "art/ui/icon_skin_sfmay.webp"],
  "NP:1": ["#ffffff", "#00baff", "art/ui/icon_skin_np.webp"],
  "NP:2": ["#ff85ce", "#8b3dff", "art/ui/icon_skin_np2.webp"],
  "Nekkifest:1": ["#ffffff", "#00d1e0", "art/ui/icon_skin_nekkifest.webp"],
  "Nekkifest:2": ["#ffef85", "#ff7800", "art/ui/icon_skin_nekkifest.webp"],
  "Pyramids:1": ["#ffef85", "#ff7800", "art/ui/icon_skin_pyramids.webp"],
  "Pyramids:2": ["#ffd21f", "#00a5e0", "art/ui/icon_skin_pyramids.webp"],
  "HeroSantaNY:1": ["#e0efff", "#5194e0", "art/ui/icon_skin_HeroSantaNY.webp"],
  "HeroSantaNY:2": ["#1fff2e", "#e00000", "art/ui/icon_skin_HeroSantaNY.webp"]
};

function _(i, e) {
  return `TrailShard:${i}:${e}`
}
const f = "M4 4H9C8 0 15 0 14 4H20Q21 4 21 5V9C24 8 24 15 21 14V20Q21 21 20 21H15C16 17 9 17 10 21H4Q3 21 3 20V15C7 16 7 9 3 10V5Q3 4 4 4Z";
let p = 0;

function u(i) {
  if (typeof i != "string" || !i.startsWith("TrailShard:")) return null;
  const e = c[i.slice(11)];
  if (!e) return null;
  const [a, n, r] = e, s = r.slice(7, -5), t = `vi-trail-clip-${++p}`, o = new URL(`../../../${r}`, import.meta.url).href;
  return `<path data-trail-puzzle="" fill="${n}" stroke="${a}" stroke-width=".7" stroke-linejoin="round" d="${f}"/><defs><clipPath id="${t}"><path d="${f}"/></clipPath></defs><g clip-path="url(#${t})"><path fill="${a}" opacity=".16" d="${f}"/><path fill="white" opacity=".08" d="M0 0H24V8Q12 13 0 10Z"/><image data-trail-sprite="${s}" href="${o}" x="7" y="6.5" width="11" height="11" preserveAspectRatio="xMidYMid meet"/></g>`
}
export {
  c as TRAIL_SHARDS, u as trailShardBody, _ as trailShardType
};
