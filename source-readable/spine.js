const $ = Math.PI / 180,
  O = e => Math.cos(e * $),
  A = e => Math.sin(e * $);

function Mt(e) {
  const n = [];
  let a = null,
    o = null;
  for (const t of e.split(/\r?\n/)) {
    const s = t.trim();
    if (!s) {
      a = null, o = null;
      continue
    }
    const c = s.indexOf(":");
    if (c < 0) {
      a ? (o = {
        rotate: 0,
        offX: 0,
        offY: 0,
        origW: 0,
        origH: 0
      }, a.regions[s] = o) : (a = {
        name: s,
        width: 0,
        height: 0,
        pma: !1,
        regions: {}
      }, n.push(a));
      continue
    }
    const i = s.slice(0, c).trim(),
      l = s.slice(c + 1).split(",").map(r => r.trim());
    if (!o) {
      i === "size" && (a.width = +l[0], a.height = +l[1]), i === "pma" && (a.pma = l[0] === "true");
      continue
    }
    i === "bounds" ? (o.x = +l[0], o.y = +l[1], o.w = +l[2], o.h = +l[3], o.origW = o.origW || o.w, o.origH = o.origH || o.h) : i === "offsets" ? (o.offX = +l[0], o.offY = +l[1], o.origW = +l[2], o.origH = +l[3]) : i === "rotate" && (o.rotate = l[0] === "true" || l[0] === "90" ? 90 : +l[0] || 0)
  }
  for (const t of n)
    for (const s of Object.values(t.regions)) s.page = t, s.origW || (s.origW = s.w, s.origH = s.h);
  return n
}

function Yt(e, n, a, o, t) {
  const s = e.origH - e.offY - e.h,
    c = e.origW - e.offX - e.w;
  e.rotate === 90 ? (o[t] = (e.x - s + a * e.origH) / e.page.width, o[t + 1] = (e.y - c + (1 - n) * e.origW) / e.page.height) : (o[t] = (e.x - e.offX + n * e.origW) / e.page.width, o[t + 1] = (e.y - s + a * e.origH) / e.page.height)
}
const Xt = ["normal", "onlyTranslation", "noRotationOrReflection", "noScale", "noScaleOrReflection"];
class kt {
  constructor(n, a) {
    this.data = n, this.parent = a, this.children = [], a && a.children.push(this), this.setToSetupPose()
  }
  setToSetupPose() {
    const n = this.data;
    this.x = n.x, this.y = n.y, this.rotation = n.rotation, this.scaleX = n.scaleX, this.scaleY = n.scaleY, this.shearX = n.shearX, this.shearY = n.shearY
  }
  update() {
    const {
      x: n,
      y: a,
      rotation: o,
      scaleX: t,
      scaleY: s,
      shearX: c,
      shearY: i
    } = this, l = this.parent;
    if (!l) {
      const m = o + 90 + i;
      this.a = O(o + c) * t, this.b = O(m) * s, this.c = A(o + c) * t, this.d = A(m) * s, this.worldX = n, this.worldY = a;
      return
    }
    let r = l.a,
      f = l.b,
      h = l.c,
      d = l.d;
    switch (this.worldX = r * n + f * a + l.worldX, this.worldY = h * n + d * a + l.worldY, this.data.inherit) {
      case "normal": {
        const m = o + 90 + i,
          p = O(o + c) * t,
          u = O(m) * s,
          g = A(o + c) * t,
          b = A(m) * s;
        this.a = r * p + f * g, this.b = r * u + f * b, this.c = h * p + d * g, this.d = h * u + d * b;
        return
      }
      case "onlyTranslation": {
        const m = o + 90 + i;
        this.a = O(o + c) * t, this.b = O(m) * s, this.c = A(o + c) * t, this.d = A(m) * s;
        return
      }
      case "noRotationOrReflection": {
        let m = r * r + h * h,
          p = 0;
        m > 1e-4 ? (m = Math.abs(r * d - f * h) / m, f = h * m, d = r * m, p = Math.atan2(h, r) / $) : (r = 0, h = 0, p = 90 - Math.atan2(d, f) / $);
        const u = o + c - p,
          g = o + i - p + 90,
          b = O(u) * t,
          x = O(g) * s,
          w = A(u) * t,
          y = A(g) * s;
        this.a = r * b - f * w, this.b = r * x - f * y, this.c = h * b + d * w, this.d = h * x + d * y;
        return
      }
      default: {
        const m = O(o),
          p = A(o);
        let u = r * m + f * p,
          g = h * m + d * p,
          b = Math.sqrt(u * u + g * g);
        b > 1e-5 && (b = 1 / b), u *= b, g *= b, b = Math.sqrt(u * u + g * g), this.data.inherit === "noScale" && r * d - f * h < 0 && (b = -b);
        const x = Math.PI / 2 + Math.atan2(g, u),
          w = Math.cos(x) * b,
          y = Math.sin(x) * b,
          M = O(c) * t,
          X = O(90 + i) * s,
          F = A(c) * t,
          j = A(90 + i) * s;
        this.a = u * M + w * F, this.b = u * X + w * j, this.c = g * M + y * F, this.d = g * X + y * j
      }
    }
  }
  get worldRotationX() {
    return Math.atan2(this.c, this.a) / $
  }
}

function wt(e, n, a, o, t, s, c) {
  const i = e.parent;
  let l = i.a,
    r = i.b,
    f = i.c,
    h = i.d,
    d = -e.shearX - e.rotation,
    m = 0,
    p = 0;
  const u = l * h - r * f,
    g = n - i.worldX,
    b = a - i.worldY;
  m = (g * h - b * r) / u - e.x, p = (b * l - g * f) / u - e.y, d += Math.atan2(p, m) / $, e.scaleX < 0 && (d += 180), d > 180 ? d -= 360 : d < -180 && (d += 360);
  let x = e.scaleX,
    w = e.scaleY;
  if (o || t) {
    const y = e.data.length * x,
      M = Math.sqrt(m * m + p * p);
    if (o && M < y || t && M > y) {
      const X = (M / y - 1) * c + 1;
      x *= X, s && (w *= X)
    }
  }
  e.rotation += d * c, e.scaleX = x, e.scaleY = w, e.update()
}

function St(e, n, a, o, t, s, c, i) {
  const l = e.x,
    r = e.y;
  let f = e.scaleX,
    h = e.scaleY,
    d = n.scaleX,
    m = 0,
    p = 0,
    u = 0;
  f < 0 ? (f = -f, m = 180, u = -1) : (m = 0, u = 1), h < 0 && (h = -h, u = -u), d < 0 ? (d = -d, p = 180) : p = 0;
  const g = n.x;
  let b = n.y,
    x = 0,
    w = 0;
  const y = e.a,
    M = e.b,
    X = e.c,
    F = e.d,
    j = Math.abs(f - h) <= 1e-4;
  !j || s ? (b = 0, x = y * g + e.worldX, w = X * g + e.worldY) : (x = y * g + M * b + e.worldX, w = X * g + F * b + e.worldY);
  const I = e.parent;
  let tt = I.a,
    et = I.b,
    nt = I.c,
    st = I.d;
  const G = tt * st - et * nt;
  let Q = x - I.worldX,
    U = w - I.worldY;
  const lt = (Q * st - U * et) / G - l,
    ft = (U * tt - Q * nt) / G - r,
    v = Math.sqrt(lt * lt + ft * ft);
  let q = n.data.length * d;
  if (v < 1e-4) {
    wt(e, a, o, !1, s, !1, i), n.rotation = 0, n.update();
    return
  }
  Q = a - I.worldX, U = o - I.worldY;
  let D = (Q * st - U * et) / G - l,
    K = (U * tt - Q * nt) / G - r;
  const H = D * D + K * K;
  let P = 0,
    S = 0;
  if (c !== 0) {
    const k = v + q,
      R = Math.sqrt(H);
    if (R > k - c && k > 1e-4) {
      const E = (R - (k - c)) / c,
        Y = 1 - E * E * .25,
        W = (k - c + c * Y) / R;
      D *= W, K *= W
    }
  }
  t: if (j) {
    const k = v * v,
      R = q * q,
      E = Math.sqrt(H);
    let Y = (H - k - R) / (2 * v * q);
    if (Y < -1) Y = -1;
    else if (Y > 1 && (Y = 1, s)) {
      const C = (E / (v + q) - 1) * i + 1;
      e.scaleX *= C, j || (e.scaleY *= C)
    }
    S = Math.acos(Y) * t;
    const W = v + q * Y,
      B = q * Math.sin(S);
    P = Math.atan2(K * W - D * B, D * W + K * B)
  } else {
    const k = f * q,
      R = h * q,
      E = k * k,
      Y = R * R,
      W = Math.atan2(K, D),
      B = Y * v * v + E * H - E * Y,
      C = -2 * Y * v,
      dt = Y - E,
      ut = C * C - 4 * dt * B;
    if (ut >= 0) {
      let N = Math.sqrt(ut);
      C < 0 && (N = -N), N = -(C + N) / 2;
      const z = N / dt,
        V = B / N,
        L = Math.abs(z) < Math.abs(V) ? z : V;
      if (L * L <= H) {
        const xt = Math.sqrt(H - L * L) * t;
        P = W - Math.atan2(xt, L), S = Math.atan2(xt / h, (L - v) / f);
        break t
      }
    }
    let mt = Math.PI,
      J = v - k,
      ot = J * J,
      pt = 0,
      gt = 0,
      Z = v + k,
      at = Z * Z,
      bt = 0,
      T = -k * v / (E - Y);
    if (T >= -1 && T <= 1) {
      T = Math.acos(T);
      let N = k * Math.cos(T) + v,
        z = R * Math.sin(T);
      const V = N * N + z * z;
      V < ot && (mt = T, ot = V, J = N, pt = z), V > at && (gt = T, at = V, Z = N, bt = z)
    }
    H <= (ot + at) / 2 ? (P = W - Math.atan2(pt * t, J), S = mt * t) : (P = W - Math.atan2(bt * t, Z), S = gt * t)
  }
  const ht = Math.atan2(b, g) * u;
  let _ = e.rotation;
  P = (P - ht) / $ + m - _, P > 180 ? P -= 360 : P < -180 && (P += 360), e.rotation = _ + P * i, _ = n.rotation, S = ((S + ht) / $ - n.shearX) * u + p - _, S > 180 ? S -= 360 : S < -180 && (S += 360), n.rotation = _ + S * i, e.update(), n.update()
}

function Ot(e) {
  const n = e.target,
    a = n.a,
    o = n.b,
    t = n.c,
    s = n.d,
    c = a * s - o * t > 0 ? 1 : -1,
    i = e.data.offsetRotation * $ * c,
    l = e.data.offsetShearY * $ * c;
  for (const r of e.bones) {
    if (e.mixRotate !== 0) {
      const f = r.a,
        h = r.b,
        d = r.c,
        m = r.d;
      let p = Math.atan2(t, a) - Math.atan2(d, f) + i;
      p > Math.PI ? p -= Math.PI * 2 : p < -Math.PI && (p += Math.PI * 2), p *= e.mixRotate;
      const u = Math.cos(p),
        g = Math.sin(p);
      r.a = u * f - g * d, r.b = u * h - g * m, r.c = g * f + u * d, r.d = g * h + u * m
    }
    if ((e.mixX !== 0 || e.mixY !== 0) && (r.worldX += (n.worldX + n.a * e.data.offsetX + n.b * e.data.offsetY - r.worldX) * e.mixX, r.worldY += (n.worldY + n.c * e.data.offsetX + n.d * e.data.offsetY - r.worldY) * e.mixY), e.mixScaleX !== 0) {
      let f = Math.sqrt(r.a * r.a + r.c * r.c);
      f !== 0 && (f = (f + (Math.sqrt(a * a + t * t) - f + e.data.offsetScaleX) * e.mixScaleX) / f), r.a *= f, r.c *= f
    }
    if (e.mixScaleY !== 0) {
      let f = Math.sqrt(r.b * r.b + r.d * r.d);
      f !== 0 && (f = (f + (Math.sqrt(o * o + s * s) - f + e.data.offsetScaleY) * e.mixScaleY) / f), r.b *= f, r.d *= f
    }
    if (e.mixShearY !== 0) {
      const f = r.b,
        h = r.d,
        d = Math.atan2(h, f);
      let m = Math.atan2(s, o) - Math.atan2(t, a) - (d - Math.atan2(r.c, r.a));
      m > Math.PI ? m -= Math.PI * 2 : m < -Math.PI && (m += Math.PI * 2), m = d + (m + l) * e.mixShearY;
      const p = Math.sqrt(f * f + h * h);
      r.b = Math.cos(m) * p, r.d = Math.sin(m) * p
    }
  }
}

function yt(e, n, a, o, t, s, c, i, l) {
  let r = 0,
    f = 1,
    h = (e - n) / (i - n || 1);
  for (let m = 0; m < 24; m++) {
    const p = 1 - h,
      u = p * p * p * n + 3 * p * p * h * o + 3 * p * h * h * s + h * h * h * i;
    if (Math.abs(u - e) < 1e-4) break;
    u < e ? r = h : f = h, h = (r + f) / 2
  }
  const d = 1 - h;
  return d * d * d * a + 3 * d * d * h * t + 3 * d * h * h * c + h * h * h * l
}

function it(e, n, a, o) {
  const t = e.length,
    s = a.map((u, g) => o[g]);
  if (!t) return s;
  if (n <= (e[0].time || 0)) return a.forEach((u, g) => {
    s[g] = e[0][u] !== void 0 ? e[0][u] : o[g]
  }), s;
  let c = 0;
  for (let u = 1; u < t && !((e[u].time || 0) > n); u++) c = u;
  const i = e[c],
    l = e[c + 1],
    r = a.map((u, g) => i[u] !== void 0 ? i[u] : o[g]);
  if (!l) return r;
  const f = a.map((u, g) => l[u] !== void 0 ? l[u] : o[g]),
    h = i.time || 0,
    d = l.time || 0,
    m = i.curve;
  if (m === "stepped") return r;
  const p = d > h ? (n - h) / (d - h) : 0;
  return a.map((u, g) => {
    if (Array.isArray(m)) {
      const b = g * 4;
      if (m.length >= b + 4) return yt(n, h, r[g], m[b], m[b + 1], m[b + 2], m[b + 3], d, f[g])
    }
    return r[g] + (f[g] - r[g]) * p
  })
}
const At = new Set(["rotate", "translate", "scale"]),
  It = new Set(["attachment", "rgba", "rgb", "alpha"]);
class Pt {
  constructor(n, a) {
    this.json = n, this.atlas = a, this.bones = [], this.byName = new Map;
    for (const t of n.bones) {
      const s = {
        name: t.name,
        length: t.length || 0,
        x: t.x || 0,
        y: t.y || 0,
        rotation: t.rotation || 0,
        scaleX: t.scaleX === void 0 ? 1 : t.scaleX,
        scaleY: t.scaleY === void 0 ? 1 : t.scaleY,
        shearX: t.shearX || 0,
        shearY: t.shearY || 0,
        inherit: t.transform || "normal"
      };
      if (!Xt.includes(s.inherit)) throw new Error(`spine: unknown inherit mode "${s.inherit}"`);
      const c = new kt(s, t.parent ? this.byName.get(t.parent) : null);
      this.bones.push(c), this.byName.set(t.name, c)
    }
    this.slots = (n.slots || []).map((t, s) => ({
      data: t,
      index: s,
      bone: this.byName.get(t.bone),
      attachment: t.attachment || null,
      color: t.color || "ffffffff",
      blend: t.blend || "normal",
      deform: null
    })), this.drawOrder = this.slots.slice(), this.constraints = [];
    for (const t of n.ik || []) this.constraints.push({
      kind: "ik",
      order: t.order || 0,
      data: t,
      bones: t.bones.map(s => this.byName.get(s)),
      target: this.byName.get(t.target),
      mix: t.mix === void 0 ? 1 : t.mix,
      softness: t.softness || 0,
      bendDirection: t.bendPositive === !1 ? -1 : 1,
      compress: !!t.compress,
      stretch: !!t.stretch,
      uniform: !!t.uniform
    });
    for (const t of n.transform || []) {
      const s = t.mixX === void 0 ? 1 : t.mixX,
        c = t.mixScaleX === void 0 ? 1 : t.mixScaleX;
      this.constraints.push({
        kind: "transform",
        order: t.order || 0,
        data: {
          offsetRotation: t.rotation || 0,
          offsetX: t.x || 0,
          offsetY: t.y || 0,
          offsetScaleX: t.scaleX || 0,
          offsetScaleY: t.scaleY || 0,
          offsetShearY: t.shearY || 0
        },
        bones: t.bones.map(i => this.byName.get(i)),
        target: this.byName.get(t.target),
        mixRotate: t.mixRotate === void 0 ? 1 : t.mixRotate,
        mixX: s,
        mixY: t.mixY === void 0 ? s : t.mixY,
        mixScaleX: c,
        mixScaleY: t.mixScaleY === void 0 ? c : t.mixScaleY,
        mixShearY: t.mixShearY === void 0 ? 1 : t.mixShearY
      })
    }
    for (const t of ["path", "physics"])
      if (n[t] && n[t].length) throw new Error(`spine: ${t} constraints are not ported`);
    this.constraints.sort((t, s) => t.order - s.order);
    const o = n.skins || [];
    if (o.length > 1) throw new Error("spine: the skeleton has several skins");
    this.skin = (o[0] || {}).attachments || {}, this.cache = new Map
  }
  get duration() {
    let n = 0;
    for (const a of Object.values(this.json.animations || {}))
      for (const o of Object.values(a))
        for (const t of Object.values(o))
          for (const s of Object.values(t))
            if (Array.isArray(s))
              for (const c of s) n = Math.max(n, c.time || 0);
    return n
  }
  animationNames() {
    return Object.keys(this.json.animations || {})
  }
  attachment(n, a) {
    const o = `${n.data.name}/${a}`;
    if (this.cache.has(o)) return this.cache.get(o);
    const t = (this.skin[n.data.name] || {})[a];
    let s = null;
    if (t) {
      const c = t.type || "region";
      if (c === "region" || c === "mesh" || c === "linkedmesh" || c === "clipping") s = {
        ...t,
        type: c,
        name: a,
        path: t.path || a
      };
      else throw new Error(`spine: attachment "${c}" is not ported`);
      if (c === "linkedmesh" && (s = {
          ...(this.skin[t.skin || n.data.name] || {})[t.parent],
          ...s,
          type: "mesh"
        }), s.type !== "clipping") {
        const i = s.sequence,
          l = i ? s.path + String((i.start || 0) + (i.setupIndex || 0)).padStart(i.digits || 0, "0") : s.path;
        if (s.region = this.atlas.regions[l], !s.region) throw new Error(`spine: the atlas has no "${l}"`)
      }(s.type === "mesh" || s.type === "clipping") && jt(s)
    }
    return this.cache.set(o, s), s
  }
  pose(n, a) {
    for (const t of this.bones) t.setToSetupPose();
    for (const t of this.slots) t.attachment = t.data.attachment || null, t.color = t.data.color || "ffffffff", t.deform = null;
    this.drawOrder = this.slots.slice();
    const o = (this.json.animations || {})[n];
    o && this.applyAnimation(o, a);
    for (const t of this.bones) t.update();
    for (const t of this.constraints) this.applyConstraint(t)
  }
  applyConstraint(n) {
    if (n.kind === "ik") {
      if (n.mix === 0) return;
      n.bones.length === 1 ? wt(n.bones[0], n.target.worldX, n.target.worldY, n.compress, n.stretch, n.uniform, n.mix) : St(n.bones[0], n.bones[1], n.target.worldX, n.target.worldY, n.bendDirection, n.stretch, n.softness, n.mix);
      for (const a of n.bones) this.updateChildren(a);
      return
    }
    Ot(n);
    for (const a of n.bones) this.updateChildren(a)
  }
  updateChildren(n) {
    for (const a of n.children) a.update(), this.updateChildren(a)
  }
  applyAnimation(n, a) {
    for (const [o, t] of Object.entries(n.bones || {})) {
      const s = this.byName.get(o);
      if (s)
        for (const [c, i] of Object.entries(t)) {
          if (!At.has(c)) throw new Error(`spine: bone timeline "${c}" is not ported`);
          if (c === "rotate") s.rotation += it(i, a, ["value"], [0])[0];
          else if (c === "translate") {
            const [l, r] = it(i, a, ["x", "y"], [0, 0]);
            s.x += l, s.y += r
          } else {
            const [l, r] = it(i, a, ["x", "y"], [1, 1]);
            s.scaleX *= l, s.scaleY *= r
          }
        }
    }
    for (const [o, t] of Object.entries(n.slots || {})) {
      const s = this.slots.find(c => c.data.name === o);
      if (s)
        for (const [c, i] of Object.entries(t)) {
          if (!It.has(c)) throw new Error(`spine: slot timeline "${c}" is not ported`);
          if (c === "attachment") {
            let l = s.data.attachment || null;
            for (const r of i) {
              if ((r.time || 0) > a) break;
              l = r.name === void 0 ? r.value : r.name
            }
            s.attachment = l
          } else {
            const l = i.findLast ? i.findLast(r => (r.time || 0) <= a) : [...i].reverse().find(r => (r.time || 0) <= a);
            l && (s.color = l.color || l.light || s.color)
          }
        }
    }
    for (const o of Object.values(n.attachments || {}))
      for (const [t, s] of Object.entries(o)) {
        const c = this.slots.find(i => i.data.name === t);
        if (c)
          for (const [i, l] of Object.entries(s)) {
            const r = l.deform;
            r && c.attachment === i && (c.deform = Nt(r, a))
          }
      }
    if (n.drawOrder) {
      let o = null;
      for (const t of n.drawOrder) {
        if ((t.time || 0) > a) break;
        o = t.offsets || []
      }
      o && (this.drawOrder = $t(this.slots, o))
    }
  }
}

function Nt(e, n) {
  const a = d => {
    const m = d.vertices || [];
    return {
      off: d.offset || 0,
      v: m
    }
  };
  let o = -1;
  for (let d = 0; d < e.length && !((e[d].time || 0) > n); d++) o = d;
  if (o < 0) return null;
  const t = a(e[o]),
    s = e[o + 1] ? a(e[o + 1]) : null;
  if (!s || e[o].curve === "stepped") return t;
  const c = e[o].time || 0,
    i = e[o + 1].time || 0,
    l = e[o].curve;
  let r = i > c ? (n - c) / (i - c) : 0;
  Array.isArray(l) && l.length >= 4 && (r = yt(n, c, 0, l[0], l[1], l[2], l[3], i, 1));
  const f = Math.max(t.off + t.v.length, s.off + s.v.length),
    h = new Float32Array(f);
  for (let d = 0; d < f; d++) {
    const m = d >= t.off && d < t.off + t.v.length ? t.v[d - t.off] : 0,
      p = d >= s.off && d < s.off + s.v.length ? s.v[d - s.off] : 0;
    h[d] = m + (p - m) * r
  }
  return {
    off: 0,
    v: h
  }
}

function $t(e, n) {
  const a = e.length,
    o = new Array(a).fill(null),
    t = [],
    s = new Set;
  for (const i of n) s.add(i.slot), o[i.slot + i.offset] = e[i.slot];
  for (let i = 0; i < a; i++) s.has(i) || t.push(e[i]);
  let c = 0;
  for (let i = 0; i < a; i++) o[i] || (o[i] = t[c++]);
  return o
}

function jt(e) {
  const n = e.type === "clipping" ? e.vertexCount : e.uvs.length / 2,
    a = e.vertices || [];
  if (a.length === n * 2) {
    e.mesh = {
      bones: null,
      verts: Float32Array.from(a)
    };
    return
  }
  const o = [],
    t = [];
  for (let s = 0; s < a.length;) {
    const c = a[s++];
    o.push(c);
    for (let i = 0; i < c; i++) o.push(a[s++]), t.push(a[s++], a[s++], a[s++])
  }
  e.mesh = {
    bones: Int32Array.from(o),
    verts: Float32Array.from(t)
  }
}

function vt(e, n, a) {
  const o = n.mesh.bones,
    t = n.mesh.verts,
    s = e.deform ? e.deform.v : null,
    c = e.skeleton;
  if (!o) {
    const h = e.bone;
    for (let d = 0, m = 0; d < t.length; d += 2, m += 2) {
      const p = t[d] + (s && s[d] || 0),
        u = t[d + 1] + (s && s[d + 1] || 0);
      a[m] = p * h.a + u * h.b + h.worldX, a[m + 1] = p * h.c + u * h.d + h.worldY
    }
    return
  }
  let i = 0,
    l = 0,
    r = 0,
    f = 0;
  for (; i < o.length;) {
    const h = o[i++];
    let d = 0,
      m = 0;
    for (let p = 0; p < h; p++) {
      const u = c.bones[o[i++]];
      let g = t[l],
        b = t[l + 1];
      const x = t[l + 2];
      s && (g += s[r] || 0, b += s[r + 1] || 0), l += 3, r += 2, d += (g * u.a + b * u.b + u.worldX) * x, m += (g * u.c + b * u.d + u.worldY) * x
    }
    a[f++] = d, a[f++] = m
  }
}

function qt(e, n, a) {
  const o = n.region,
    t = n.width,
    s = n.height,
    c = n.scaleX === void 0 ? 1 : n.scaleX,
    i = n.scaleY === void 0 ? 1 : n.scaleY,
    l = t / o.origW * c,
    r = s / o.origH * i,
    f = -t / 2 * c + o.offX * l,
    h = -s / 2 * i + o.offY * r,
    d = f + o.w * l,
    m = h + o.h * r,
    p = n.rotation || 0,
    u = O(p),
    g = A(p),
    b = n.x || 0,
    x = n.y || 0,
    w = e.bone,
    y = (M, X, F) => {
      const j = M * u - X * g + b,
        I = M * g + X * u + x;
      a[F] = j * w.a + I * w.b + w.worldX, a[F + 1] = j * w.c + I * w.d + w.worldY
    };
  y(f, h, 0), y(f, m, 2), y(d, m, 4), y(d, h, 6)
}

function Rt(e, n) {
  const a = e.x / e.page.width,
    o = e.y / e.page.height,
    t = (e.x + (e.rotate === 90 ? e.h : e.w)) / e.page.width,
    s = (e.y + (e.rotate === 90 ? e.w : e.h)) / e.page.height;
  e.rotate === 90 ? (n[0] = a, n[1] = s, n[2] = t, n[3] = s, n[4] = t, n[5] = o, n[6] = a, n[7] = o) : (n[0] = a, n[1] = s, n[2] = a, n[3] = o, n[4] = t, n[5] = o, n[6] = t, n[7] = s)
}
const Et = [0, 1, 2, 2, 3, 0];

function Wt(e) {
  const n = [];
  let a = null;
  for (const o of e.drawOrder) {
    if (o.skeleton = e, !o.attachment) {
      a && a.end === o.data.name && (a = null);
      continue
    }
    const t = e.attachment(o, o.attachment);
    if (!t) {
      a && a.end === o.data.name && (a = null);
      continue
    }
    if (t.type === "clipping") {
      const r = new Float32Array(t.vertexCount * 2);
      vt(o, t, r), a = {
        poly: r,
        end: t.end
      };
      continue
    }
    let s, c, i;
    if (t.type === "mesh") {
      const r = t.uvs.length;
      s = new Float32Array(r), vt(o, t, s), c = new Float32Array(r);
      for (let f = 0; f < r; f += 2) Yt(t.region, t.uvs[f], t.uvs[f + 1], c, f);
      i = t.triangles
    } else s = new Float32Array(8), qt(o, t, s), c = new Float32Array(8), Rt(t.region, c), i = Et;
    const l = {
      verts: s,
      uvs: c,
      tris: i,
      blend: o.blend,
      color: Tt(o, t)
    };
    n.push(a ? Ft(l, a.poly) : l), a && a.end === o.data.name && (a = null)
  }
  return n
}

function Tt(e, n) {
  const a = t => [parseInt(t.slice(0, 2), 16) / 255, parseInt(t.slice(2, 4), 16) / 255, parseInt(t.slice(4, 6), 16) / 255, parseInt(t.slice(6, 8), 16) / 255],
    o = a(e.color.length >= 8 ? e.color : "ffffffff");
  if (n.color) {
    const t = a(n.color);
    for (let s = 0; s < 4; s++) o[s] *= t[s]
  }
  return o
}

function Ft(e, n) {
  const a = [],
    o = [],
    t = [],
    s = (c, i, l, r) => (a.push(c, i), o.push(l, r), a.length / 2 - 1);
  for (let c = 0; c < e.tris.length; c += 3) {
    let i = [];
    for (let l = 0; l < 3; l++) {
      const r = e.tris[c + l] * 2;
      i.push([e.verts[r], e.verts[r + 1], e.uvs[r], e.uvs[r + 1]])
    }
    for (let l = 0; l < n.length && i.length; l += 2) {
      const r = n[l],
        f = n[l + 1],
        h = n[(l + 2) % n.length],
        d = n[(l + 3) % n.length],
        m = u => (h - r) * (u[1] - f) - (d - f) * (u[0] - r),
        p = [];
      for (let u = 0; u < i.length; u++) {
        const g = i[u],
          b = i[(u + 1) % i.length],
          x = m(g),
          w = m(b);
        if (x >= 0 && p.push(g), x >= 0 != w >= 0) {
          const y = x / (x - w);
          p.push(g.map((M, X) => M + (b[X] - M) * y))
        }
      }
      i = p
    }
    for (let l = 2; l < i.length; l++) {
      const r = s(...i[0]),
        f = s(...i[l - 1]),
        h = s(...i[l]);
      t.push(r, f, h)
    }
  }
  return {
    ...e,
    verts: new Float32Array(a),
    uvs: new Float32Array(o),
    tris: t
  }
}

function Ht(e, n, a = 24) {
  let o = 1 / 0,
    t = 1 / 0,
    s = -1 / 0,
    c = -1 / 0;
  const i = e.duration || 0;
  for (let l = 0; l < a; l++) {
    e.pose(n, i * l / a);
    for (const r of Wt(e)) {
      const f = r.verts;
      for (let h = 0; h < f.length; h += 2) f[h] < o && (o = f[h]), f[h] > s && (s = f[h]), f[h + 1] < t && (t = f[h + 1]), f[h + 1] > c && (c = f[h + 1])
    }
  }
  return {
    x0: o,
    y0: t,
    x1: s,
    y1: c
  }
}
const rt = new Map,
  ct = 2;

function Ct(e) {
  if (rt.has(e)) return rt.get(e);
  const n = (async () => {
    const [a, o] = await Promise.all([fetch(`${e}/skeleton.json?v=${ct}`).then(i => i.json()), fetch(`${e}/skeleton.atlas?v=${ct}`).then(i => i.text())]), t = Mt(o), s = await Promise.all(t.map(i => new Promise((l, r) => {
      const f = new Image;
      f.onload = () => l(f), f.onerror = () => r(new Error(`spine: ${i.name} does not load`)), f.src = `${e}/${i.name.replace(/\.png$/i,".webp")}?v=${ct}`
    }))), c = {};
    for (const i of t) Object.assign(c, i.regions);
    return {
      skeleton: new Pt(a, {
        regions: c
      }),
      pages: t,
      images: s
    }
  })();
  return rt.set(e, n), n
}
export {
  Pt as Skeleton, Ht as bounds, Wt as build, Ct as loadSkeleton, Mt as parseAtlas, Yt as regionUV
};
