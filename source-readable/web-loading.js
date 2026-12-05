import {
  mountShell as v,
  attachStyles as E
} from "./redesign/shell.js";
import {
  LoadingScreen as g
} from "./redesign/screens/loading/loading.js";
import {
  phrase as d,
  onWordsChange as L
} from "./web-words.js";
const S = 3e3,
  P = 900;

function T(c, e) {
  const i = c.map(t => t.sheet ? Promise.resolve() : new Promise(o => {
    t.addEventListener("load", o, {
      once: !0
    }), t.addEventListener("error", o, {
      once: !0
    })
  }));
  return e && i.push(e.complete ? Promise.resolve() : new Promise(t => {
    e.addEventListener("load", t, {
      once: !0
    }), e.addEventListener("error", t, {
      once: !0
    })
  })), Promise.race([Promise.all(i), new Promise(t => setTimeout(t, S))])
}

function N({
  onReady: c = () => {}
} = {}) {
  let e = null,
    i = null,
    t = null,
    o = null,
    l = !1,
    s = 0,
    r = 0;
  L(() => t?.update({
    ariaLabel: d("loading"),
    percent: d("percent")
  }));

  function f() {
    if (e) return;
    const n = E();
    e = document.createElement("div"), e.id = "webloading", e.dataset.notInGame = "", e.hidden = !0, e.style.position = "absolute", e.style.inset = "0", e.style.zIndex = "20", (document.getElementById("view") || document.body).append(e), i = v(e, {
      screen: "loading",
      phoneInset: !1
    }), t = g({
      progress: 0,
      ariaLabel: d("loading"),
      percent: d("percent")
    }), i.domNode.append(t), o = T(n, t.querySelector(".vi-art-keyart__img"))
  }

  function h(n = 0) {
    f(), l = !0, t.update({
      progress: n
    }), r && (clearTimeout(r), r = 0), o.then(() => {
      l && (e.hidden = !1, s || (s = performance.now()), c())
    })
  }

  function w(n = {}) {
    t && t.update(n)
  }
  const p = [];

  function u() {
    for (const n of p.splice(0)) try {
      n()
    } catch (a) {
      console.warn("curtain callback failed", a)
    }
  }

  function y(n) {
    if (l = !1, n && p.push(n), !e) {
      u();
      return
    }
    if (r) return;
    const a = () => {
        r = 0, s = 0, e.hidden = !0, u()
      },
      m = s ? P - (performance.now() - s) : 0;
    m > 0 ? r = setTimeout(a, m) : a()
  }

  function b() {
    f(), t.querySelector(".vi-loading__bar").style.visibility = "hidden", l = !0, r && (clearTimeout(r), r = 0), u(), o.then(() => {
      l && (e.hidden = !1)
    })
  }
  return {
    open: h,
    update: w,
    close: y,
    backdrop: b
  }
}
export {
  N as mountWebLoading
};
