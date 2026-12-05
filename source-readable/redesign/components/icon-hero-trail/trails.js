import {
  hero as r
} from "../icon-hero/heroes.js";
const i = [{
    figma: "Clerk 01",
    hero: "Clerk",
    sprite: "icon_skin_default",
    fileRec: new URL("../../assets/hero-trails/clerk-01.webp", import.meta.url)
  }, {
    figma: "Hunter 01",
    hero: "Hunter",
    sprite: "icon_skin_alarm",
    fileRec: new URL("../../assets/hero-trails/hunter-01.webp", import.meta.url)
  }, {
    figma: "Pyro 01",
    hero: "Pyro",
    sprite: "icon_skin_fire",
    fileRec: new URL("../../assets/hero-trails/pyro-01.webp", import.meta.url)
  }, {
    figma: "Shadow 01",
    hero: "Shadow",
    sprite: "icon_skin_shadow",
    fileRec: new URL("../../assets/hero-trails/shadow-01.webp", import.meta.url)
  }, {
    figma: "Mickey 01",
    hero: "Mickey",
    sprite: "icon_skin_splash",
    fileRec: new URL("../../assets/hero-trails/mickey-01.webp", import.meta.url)
  }, {
    figma: "Android 01",
    hero: "Android",
    sprite: "icon_skin_android",
    fileRec: new URL("../../assets/hero-trails/android-01.webp", import.meta.url)
  }, {
    figma: "Sakura 01",
    hero: "Sakura",
    sprite: "icon_skin_sakura",
    fileRec: new URL("../../assets/hero-trails/sakura-01.webp", import.meta.url)
  }, {
    figma: "Nick Pro 01",
    hero: "Nick Pro",
    sprite: "icon_skin_nickpro",
    fileRec: new URL("../../assets/hero-trails/nick-pro-01.webp", import.meta.url)
  }, {
    figma: "Spirit 01",
    hero: "Spirit",
    sprite: "icon_skin_spirit",
    fileRec: new URL("../../assets/hero-trails/spirit-01.webp", import.meta.url)
  }, {
    figma: "Noir 01",
    hero: "Noir",
    sprite: "icon_skin_noir_1",
    fileRec: new URL("../../assets/hero-trails/noir-01.webp", import.meta.url)
  }, {
    figma: "Noir 02",
    hero: "Noir",
    sprite: "icon_skin_noir_2",
    fileRec: new URL("../../assets/hero-trails/noir-02.webp", import.meta.url)
  }, {
    figma: "May 01",
    hero: "May",
    sprite: "icon_skin_sfmay",
    fileRec: new URL("../../assets/hero-trails/may-01.webp", import.meta.url)
  }, {
    figma: "Ninja Party 01",
    hero: "Ninja Party",
    sprite: "icon_skin_np",
    fileRec: new URL("../../assets/hero-trails/ninja-party-01.webp", import.meta.url)
  }, {
    figma: "Ninja Party 02",
    hero: "Ninja Party",
    sprite: "icon_skin_np2",
    fileRec: new URL("../../assets/hero-trails/ninja-party-02.webp", import.meta.url)
  }, {
    figma: "Pyramids 01",
    hero: "Pyramids",
    sprite: "icon_skin_pyramids",
    fileRec: new URL("../../assets/hero-trails/pyramids-01.webp", import.meta.url)
  }, {
    figma: "Snowman 01",
    hero: "Snowman",
    sprite: "icon_skin_HeroSantaNY",
    fileRec: new URL("../../assets/hero-trails/snowman-01.webp", import.meta.url)
  }, {
    figma: "Beach Hunter 01",
    hero: "Beach Hunter",
    sprite: "icon_skin_nekkifest",
    fileRec: new URL("../../assets/hero-trails/beach-hunter-01.webp", import.meta.url)
  }].map(e => ({
    ...e,
    caption: r(e.hero).caption
  })),
  t = 128,
  o = i.map(e => e.figma),
  a = new Map(i.map(e => [e.figma, e])),
  n = e => a.get(e);
export {
  i as TRAILS, o as TRAIL_NAMES, t as TRAIL_SIZE, n as heroTrail
};
