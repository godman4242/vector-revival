const i = [{
    id: 1,
    figma: "Clerk",
    fileRec: new URL("../../assets/heroes/clerk.webp", import.meta.url),
    engineRef: "Default",
    wordKey: "Runner",
    caption: "RUNNER"
  }, {
    id: 2,
    figma: "Hunter",
    fileRec: new URL("../../assets/heroes/hunter.webp", import.meta.url),
    engineRef: "hunter",
    wordKey: "Hunter",
    caption: "HUNTER"
  }, {
    id: 3,
    figma: "Shadow",
    fileRec: new URL("../../assets/heroes/shadow.webp", import.meta.url),
    engineRef: "Shadow",
    wordKey: "Shadow",
    caption: "SHADOW"
  }, {
    id: 4,
    figma: "Android",
    fileRec: new URL("../../assets/heroes/android.webp", import.meta.url),
    engineRef: "AL",
    wordKey: "Android_Lady",
    caption: "A.L."
  }, {
    id: 5,
    figma: "Mickey",
    fileRec: new URL("../../assets/heroes/mickey.webp", import.meta.url),
    engineRef: "Miki",
    wordKey: "Micki",
    caption: "MICKI"
  }, {
    id: 6,
    figma: "Pyro",
    fileRec: new URL("../../assets/heroes/pyro.webp", import.meta.url),
    engineRef: "GasMask",
    wordKey: "Mask",
    caption: "MASK"
  }, {
    id: 7,
    figma: "Sakura",
    fileRec: new URL("../../assets/heroes/sakura.webp", import.meta.url),
    engineRef: "Sakura",
    wordKey: "Dancer",
    caption: "DANCER"
  }, {
    id: 8,
    figma: "Spirit",
    fileRec: new URL("../../assets/heroes/spirit.webp", import.meta.url),
    engineRef: "Spirit",
    wordKey: "Spirit",
    caption: "SPIRIT"
  }, {
    id: 9,
    figma: "Nick Pro",
    fileRec: new URL("../../assets/heroes/nick-pro.webp", import.meta.url),
    engineRef: "NickPro",
    wordKey: "NickPro",
    caption: "NICK PRO"
  }, {
    id: 10,
    figma: "Noir",
    fileRec: new URL("../../assets/heroes/noir.webp", import.meta.url),
    engineRef: "Noir",
    wordKey: "noir",
    caption: "O'HARA"
  }, {
    id: 11,
    figma: "May",
    fileRec: new URL("../../assets/heroes/may.webp", import.meta.url),
    engineRef: "SFMAY",
    wordKey: "may",
    caption: "MAY"
  }, {
    id: 12,
    figma: "Ninja Party",
    fileRec: new URL("../../assets/heroes/ninja-party.webp", import.meta.url),
    engineRef: "NP",
    wordKey: "NP",
    caption: "KID"
  }, {
    id: 13,
    figma: "Pyramids",
    fileRec: new URL("../../assets/heroes/pyramids.webp", import.meta.url),
    engineRef: "Pyramids",
    wordKey: "Pyramidhero",
    caption: "B45-T3T"
  }, {
    id: 14,
    figma: "Snowman",
    fileRec: new URL("../../assets/heroes/snowman.webp", import.meta.url),
    engineRef: "HeroSantaNY",
    wordKey: "HeroSantaNY",
    caption: "AGENT SNOW"
  }, {
    id: 15,
    figma: "Beach Hunter",
    fileRec: new URL("../../assets/heroes/beach-hunter.webp", import.meta.url),
    engineRef: "Nekkifest",
    wordKey: "Nekkifest",
    caption: "BILLY"
  }],
  n = 128,
  o = i.map(e => e.figma),
  r = new Map(i.map(e => [e.figma, e])),
  a = new Map(i.map(e => [e.engineRef, e])),
  t = e => r.get(e),
  s = e => a.get(e);
export {
  i as HEROES, o as HERO_NAMES, n as HERO_SIZE, t as hero, s as heroByEngine
};
