import {
  loadSkeleton as Y,
  build as W,
  bounds as H
} from "./spine.js";
const k = `
attribute vec2 aPos; attribute vec2 aUV; attribute vec4 aColor;
uniform vec4 uView;              // x0, y0, \u0448\u0438\u0440\u0438\u043D\u0430, \u0432\u044B\u0441\u043E\u0442\u0430 \u0432 \u0435\u0434\u0438\u043D\u0438\u0446\u0430\u0445 \u0441\u043A\u0435\u043B\u0435\u0442\u0430
varying vec2 vUV; varying vec4 vColor;
void main() {
  vec2 p = (aPos - uView.xy) / uView.zw;
  gl_Position = vec4(p.x * 2.0 - 1.0, p.y * 2.0 - 1.0, 0.0, 1.0);
  vUV = aUV; vColor = aColor;
}`,
  q = `
precision mediump float;
uniform sampler2D uTex;
varying vec2 vUV; varying vec4 vColor;
void main() { gl_FragColor = texture2D(uTex, vUV) * vColor; }`;

function w(i, m, f) {
  const s = i.createShader(m);
  if (i.shaderSource(s, f), i.compileShader(s), !i.getShaderParameter(s, i.COMPILE_STATUS)) throw new Error("spine: shader did not compile \u2014 " + i.getShaderInfoLog(s));
  return s
}
async function $(i, m, {
  anim: f = null,
  pivot: s = [0, 0],
  fps: F = 0
} = {}) {
  const {
    skeleton: A,
    pages: z,
    images: D
  } = await Y(m), b = A.animationNames(), _ = f && b.includes(f) ? f : b[0], o = H(A, _), S = A.duration || 1, t = document.createElement("canvas");
  t.className = "spine";
  const d = (a, R) => t.style.setProperty(a, `calc(var(--ui) * ${R.toFixed(1)}px)`);
  t.style.position = "absolute", t.style.pointerEvents = "none", d("left", s[0] + o.x0), d("top", s[1] - o.y1), d("width", o.x1 - o.x0), d("height", o.y1 - o.y0), i.append(t);
  const e = t.getContext("webgl", {
    alpha: !0,
    premultipliedAlpha: !0,
    antialias: !0
  });
  if (!e) throw t.remove(), new Error("spine: no WebGL");
  const c = e.createProgram();
  e.attachShader(c, w(e, e.VERTEX_SHADER, k)), e.attachShader(c, w(e, e.FRAGMENT_SHADER, q)), e.linkProgram(c), e.useProgram(c);
  const U = e.getAttribLocation(c, "aPos"),
    y = e.getAttribLocation(c, "aUV"),
    P = e.getAttribLocation(c, "aColor"),
    C = e.getUniformLocation(c, "uView"),
    N = e.createBuffer(),
    V = e.createBuffer();
  e.bindBuffer(e.ARRAY_BUFFER, N), e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, V), e.enableVertexAttribArray(U), e.enableVertexAttribArray(y), e.enableVertexAttribArray(P);
  const v = 32;
  e.vertexAttribPointer(U, 2, e.FLOAT, !1, v, 0), e.vertexAttribPointer(y, 2, e.FLOAT, !1, v, 8), e.vertexAttribPointer(P, 4, e.FLOAT, !1, v, 16);
  const B = e.createTexture();
  e.bindTexture(e.TEXTURE_2D, B), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, D[0]), e.enable(e.BLEND);
  let n = new Float32Array(4096),
    T = new Uint16Array(4096);

  function I() {
    const a = t.getBoundingClientRect(),
      R = Math.min(window.devicePixelRatio || 1, 2),
      r = Math.max(1, Math.round(a.width * R)),
      l = Math.max(1, Math.round(a.height * R));
    (t.width !== r || t.height !== l) && (t.width = r, t.height = l), e.viewport(0, 0, t.width, t.height)
  }

  function M(a) {
    A.pose(_, a % S);
    const R = W(A);
    I(), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.uniform4f(C, o.x0, o.y0, o.x1 - o.x0, o.y1 - o.y0);
    for (const r of R) {
      const l = r.verts.length / 2;
      if (!l || !r.tris.length) continue;
      n.length < l * 8 && (n = new Float32Array(l * 16)), T.length < r.tris.length && (T = new Uint16Array(r.tris.length * 2));
      const [G, O, X, h] = r.color;
      for (let u = 0; u < l; u++) {
        const E = u * 8;
        n[E] = r.verts[u * 2], n[E + 1] = r.verts[u * 2 + 1], n[E + 2] = r.uvs[u * 2], n[E + 3] = r.uvs[u * 2 + 1], n[E + 4] = G * h, n[E + 5] = O * h, n[E + 6] = X * h, n[E + 7] = h
      }
      T.set(r.tris), e.blendFunc(e.ONE, r.blend === "additive" ? e.ONE : e.ONE_MINUS_SRC_ALPHA), e.bufferData(e.ARRAY_BUFFER, n.subarray(0, l * 8), e.DYNAMIC_DRAW), e.bufferData(e.ELEMENT_ARRAY_BUFFER, T.subarray(0, r.tris.length), e.DYNAMIC_DRAW), e.drawElements(e.TRIANGLES, r.tris.length, e.UNSIGNED_SHORT, 0)
    }
  }
  let x = 0,
    p = 0,
    g = !1;
  const L = a => {
    g || (p || (p = a), M((a - p) / 1e3 * 1), x = requestAnimationFrame(L))
  };
  return x = requestAnimationFrame(L), {
    canvas: t,
    box: o,
    skeleton: A,
    animation: _,
    stop() {
      g || (g = !0, cancelAnimationFrame(x), e.getExtension("WEBGL_lose_context")?.loseContext(), t.remove())
    }
  }
}
export {
  $ as mountSpine
};
