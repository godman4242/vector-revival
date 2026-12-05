import {
  dom as o
} from "../../dom.js";
import {
  ArtKeyart as c
} from "../../components/art/art-keyart/art-keyart.js";
import {
  LogoGame as l
} from "../../components/art/logo-game/logo-game.js";
import {
  SectionLoading as v
} from "../../components/loading/section-loading/section-loading.js";
const f = {
    canvas: 716,
    content: 692,
    section: 152,
    artBox: {
      w: 512,
      h: 768,
      x: -76,
      y: -76
    },
    art: {
      w: 1920,
      h: 768,
      x: -464
    }
  },
  _ = {
    content: 532,
    section: 72,
    artBox: {
      w: 944,
      h: 640,
      y: -66
    },
    art: {
      w: 1600,
      h: 640,
      x: -328
    },
    logo: {
      w: 576,
      h: 144,
      x: 320,
      y: 290
    }
  };

function u({
  progress: n = 0,
  label: d,
  artType: e = "01",
  ariaLabel: s,
  percent: a
} = {}) {
  const i = v({
      progress: n,
      label: d,
      ...s ? {
        ariaLabel: s
      } : {},
      ...a ? {
        percent: a
      } : {}
    }),
    t = o("div", {
      class: "vs-loading"
    }, [o("div", {
      class: "vs-loading__scene"
    }, [o("div", {
      class: "vs-loading__layer"
    }, [o("div", {
      class: "vs-loading__bg"
    }, o("div", {
      class: "vs-loading__art"
    }, c({
      type: e,
      fill: !0
    }))), o("div", {
      class: "vs-loading__fade-top"
    }), o("div", {
      class: "vs-loading__fade-bottom"
    }), o("div", {
      class: "vs-loading__logo"
    }, l({
      width: _.logo.w,
      decor: !0
    }))]), o("div", {
      class: "vs-loading__section"
    }, i)])]);
  return t.update = r => (i.update?.(r), t), t
}
export {
  _ as LOADING_ALBUM, f as LOADING_SCREEN, u as LoadingScreen
};
