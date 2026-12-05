const u = new Set(["disabled", "checked", "selected", "value", "textContent"]);

function c(e) {
  return e ? typeof e == "string" ? e : Array.isArray(e) ? e.filter(Boolean).join(" ") : Object.keys(e).filter(t => e[t]).join(" ") : ""
}

function i(e, t) {
  if (!(t == null || t === !1 || t === !0)) {
    if (Array.isArray(t)) {
      for (const f of t) i(e, f);
      return
    }
    e.append(t instanceof Node ? t : String(t))
  }
}

function a(e, t = null, f = null) {
  const r = document.createElement(e);
  for (const s in t) {
    const n = t[s];
    if (!(n == null || n === !1)) {
      if (s === "class") {
        const o = c(n);
        o && (r.className = o);
        continue
      }
      if (s === "style") {
        if (typeof n == "string") r.style.cssText = n;
        else
          for (const o in n) r.style.setProperty(o, String(n[o]));
        continue
      }
      if (s === "dataset") {
        for (const o in n) r.dataset[o] = n[o];
        continue
      }
      if (s.startsWith("on") && typeof n == "function") {
        r.addEventListener(s.slice(2).toLowerCase(), n);
        continue
      }
      if (u.has(s)) {
        r[s] = n;
        continue
      }
      r.setAttribute(s, n === !0 ? "" : String(n))
    }
  }
  return i(r, f), r
}

function l(e, t) {
  return e.replaceChildren(), i(e, t), e
}
export {
  a as dom, l as fill
};
