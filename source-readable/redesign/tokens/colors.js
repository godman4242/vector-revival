const b = {
    white: "#FFFFFF",
    grey400: "#A3A3A3",
    yellow50: "#FFFBC2",
    yellow100: "#FFF899",
    yellow150: "#FFF785",
    yellow300: "#FFF347",
    yellow400: "#FFD633",
    yellow450: "#E0A52D",
    yellow460: "#E09F1B",
    yellow500: "#B89716",
    orange500: "#FF8D0A",
    brown500: "#B85733",
    brown700: "#7B4622",
    green100: "#ADFFB8",
    green200: "#99FFA7",
    green250: "#99FFCF",
    green500: "#33B845",
    green600: "#288F6D",
    teal100: "#ADFFFA",
    teal500: "#3BA39C",
    brown500: "#B85733",
    brown700: "#7B4622",
    red100: "#FFADAD",
    red500: "#FF4E33",
    red600: "#B84242",
    blue100: "#C2F3FF",
    blue175: "#81C2E2",
    blue200: "#87CEE0",
    blue225: "#75AEE0",
    blue250: "#8BB6CC",
    blue300: "#5F9AB8",
    blue350: "#6F92A3",
    blue400: "#4885A3",
    blue500: "#3B80A3",
    blue525: "#33708F",
    blue550: "#286D8F",
    blue600: "#225D7A",
    blue800: "#144B66",
    blue825: "#103C52",
    blue850: "#0C2D3D",
    blue700: "#185A7A",
    blue900: "#0F2334",
    purple100: "#F1D6FF",
    gameModeClassic: "#185A7A",
    gameModeClassicLight: "#87CEE0",
    gameModeClassicPale: "#C2F3FF",
    gameModeHard: "#B84242",
    gameModeHardLight: "#FFA799",
    gameModeHardPale: "#FFCAC2",
    gameModeClassicScene: "#5F9AB8",
    gameModeHardScene: "#F57E6C",
    gameModeClassicTint: "#8BB6CC",
    gameModeHardTint: "#FF8370",
    gameModePvp: "#A042B8",
    gameModeUgc: "#288F6D",
    locationDefault: "#3B80A3",
    locationDowntownHard: "#253F66",
    locationConstruction: "#A3653B",
    brandDiscord: "#5863F5",
    brandYoutube: "#FF0000",
    brandTiktok: "#000000",
    brandInstagram: "#E02D81",
    brandVk: "#5882F5",
    brandTelegram: "#2FABEB",
    brandX: "#000000",
    brandFacebook: "#4266B8"
  },
  d = [{
    entryName: "Neutrals",
    matches: e => e === "white" || e === "black" || e.startsWith("grey")
  }, {
    entryName: "Yellow",
    matches: e => e.startsWith("yellow")
  }, {
    entryName: "Orange",
    matches: e => e.startsWith("orange")
  }, {
    entryName: "Brown",
    matches: e => e.startsWith("brown")
  }, {
    entryName: "Green",
    matches: e => e.startsWith("green")
  }, {
    entryName: "Teal",
    matches: e => e.startsWith("teal")
  }, {
    entryName: "Brown",
    matches: e => e.startsWith("brown")
  }, {
    entryName: "Red",
    matches: e => e.startsWith("red")
  }, {
    entryName: "Blue",
    matches: e => e.startsWith("blue")
  }, {
    entryName: "Purple",
    matches: e => e.startsWith("purple")
  }, {
    entryName: "Game Mode",
    matches: e => e.startsWith("gameMode")
  }, {
    entryName: "Location",
    matches: e => e.startsWith("location")
  }, {
    entryName: "Brand",
    matches: e => e.startsWith("brand")
  }],
  g = e => `--color-${e.replace(/([a-z])([0-9])/,"$1-$2").replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}`;

function B() {
  const e = new Set(Object.keys(b)),
    o = [];
  for (const s of d) {
    const t = [...e].filter(s.matches);
    t.length && (t.forEach(n => e.delete(n)), o.push({
      entryName: s.entryName,
      keys: t
    }))
  }
  return e.size && o.push({
    entryName: "\u041F\u0440\u043E\u0447\u0435\u0435",
    keys: [...e]
  }), o
}

function A(e) {
  const o = /^#?([0-9a-f]{6})$/i.exec(String(e).trim());
  if (!o) return null;
  const s = parseInt(o[1], 16),
    t = (s >> 16 & 255) / 255,
    n = (s >> 8 & 255) / 255,
    c = (s & 255) / 255,
    a = Math.max(t, n, c),
    l = Math.min(t, n, c),
    F = a - l;
  let r = 0;
  return F && (a === t ? r = (n - c) / F % 6 : a === n ? r = (c - t) / F + 2 : r = (t - n) / F + 4, r = Math.round(r * 60), r < 0 && (r += 360)), {
    h: r,
    s: Math.round((a ? F / a : 0) * 100),
    b: Math.round(a * 100),
    a: 100
  }
}

function y({
  h: e = 0,
  s: o = 0,
  b: s = 0
} = {}) {
  const t = (Number(e) % 360 + 360) % 360,
    n = Math.min(100, Math.max(0, Number(o))) / 100,
    c = Math.min(100, Math.max(0, Number(s))) / 100,
    a = c * n,
    l = a * (1 - Math.abs(t / 60 % 2 - 1)),
    F = c - a,
    [r, i, h] = t < 60 ? [a, l, 0] : t < 120 ? [l, a, 0] : t < 180 ? [0, a, l] : t < 240 ? [0, l, a] : t < 300 ? [l, 0, a] : [a, 0, l],
    m = u => Math.round((u + F) * 255).toString(16).padStart(2, "0").toUpperCase();
  return `#${m(r)}${m(i)}${m(h)}`
}
export {
  b as COLORS, d as GROUPS, B as byGroups, g as cssVar, y as fromHSBA, A as toHSBA
};
