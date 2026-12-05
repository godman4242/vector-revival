import {
  ArrayBufferTarget as C,
  Muxer as I
} from "./clip-mp4.js";
let o = null,
  c = null,
  u = {
    maxSeconds: 50,
    maxBytes: 32 << 20,
    keySeconds: .5,
    hardware: "prefer-hardware"
  },
  y = null,
  t = [],
  m = 0,
  k = 0,
  b = !0,
  w = 0,
  S = 0,
  v = 0;
const p = (r, e) => self.postMessage(r, e || []),
  z = (r, e) => p({
    type: "error",
    stage: r,
    message: String(e && e.message ? e.message : e)
  }),
  A = () => {
    if (!t.length) return 0;
    const r = t[0],
      e = t[t.length - 1];
    return e.timestamp + (e.duration || 0) - r.timestamp
  };
let M = 0;

function B(r) {
  for (let e = 0; e < r; e++) m -= t[e].data.byteLength;
  t.splice(0, r), M += r
}

function L() {
  if (!t.length) return !1;
  const r = t[t.length - 1].timestamp + (t[t.length - 1].duration || 0),
    e = u.maxSeconds * 1e6;
  let a = 0;
  for (let n = 1; n < t.length; n++)
    if (t[n].type === "key")
      if (r - t[n].timestamp >= e) a = n;
      else break;
  for (a > 0 && B(a); m > u.maxBytes;) {
    let n = -1;
    for (let s = 1; s < t.length; s++)
      if (t[s].type === "key") {
        n = s;
        break
      } if (n < 0) break;
    B(n)
  }
  return m > u.maxBytes ? (t = [], m = 0, !0) : !1
}

function R(r, e) {
  if (!t.length) return {
    out: [],
    durationUs: 0,
    startUs: 0
  };
  const a = t[0].timestamp,
    n = a + Math.max(0, r || 0),
    s = e == null ? 1 / 0 : a + e;
  let l = -1,
    h = 1 / 0;
  for (let f = 0; f < t.length; f++) {
    if (t[f].type !== "key") continue;
    if (t[f].timestamp >= s) break;
    const U = Math.abs(t[f].timestamp - n);
    if (U <= h) h = U, l = f;
    else break
  }
  if (l < 0 && (l = t.findIndex(f => f.type === "key")), l < 0) return {
    out: [],
    durationUs: 0,
    startUs: 0
  };
  const i = [];
  for (let f = l; f < t.length && !(t[f].timestamp >= s); f++) i.push(t[f]);
  if (!i.length) return {
    out: i,
    durationUs: 0,
    startUs: 0
  };
  const d = i[i.length - 1];
  return {
    out: i,
    durationUs: d.timestamp + (d.duration || 0) - i[0].timestamp,
    startUs: i[0].timestamp - a
  }
}

function E() {
  const r = new VideoEncoder({
    output: Q,
    error: e => {
      o = null, z("encode", e)
    }
  });
  return r.configure({
    codec: "avc1.42001f",
    width: c.width,
    height: c.height,
    bitrate: c.bitrate,
    framerate: c.fps,
    latencyMode: "realtime",
    hardwareAcceleration: u.hardware,
    avc: {
      format: "avc"
    }
  }), r
}

function g(r) {
  const e = performance.now();
  !r && e - v < 100 || (v = e, p({
    type: "stat",
    received: w,
    seconds: A() / 1e6,
    bytes: m,
    dropped: M,
    queue: o ? o.encodeQueueSize : 0
  }))
}

function Q(r, e) {
  e && e.decoderConfig && (y = e.decoderConfig);
  const a = new Uint8Array(r.byteLength);
  r.copyTo(a), t.push({
    data: a,
    type: r.type,
    timestamp: r.timestamp,
    duration: r.duration || Math.round(1e6 / c.fps)
  }), m += a.byteLength, L() && (b = !0), S++, g(!1)
}

function x(r) {
  if (t = [], m = 0, M = 0, k = 0, b = !0, w = 0, S = 0, r && o) {
    try {
      o.close()
    } catch {}
    o = null
  }
}
self.onmessage = async r => {
  const e = r.data;
  try {
    switch (e.type) {
      case "init": {
        c = e.profile, u = {
          ...u,
          ...e.cfg
        }, x(!0), y = null, o = E(), p({
          type: "ready"
        });
        break
      }
      case "frame": {
        const a = e.frame;
        if (w++, !o || o.state !== "configured") {
          a.close(), g(!1);
          break
        }
        if (o.encodeQueueSize > 4 && !u.offline) {
          a.close(), g(!1);
          break
        }
        const n = Math.max(1, Math.round(c.fps * u.keySeconds)),
          s = b || k % n === 0;
        o.encode(a, {
          keyFrame: s
        }), a.close(), s && (b = !1), k++, g(u.offline);
        break
      }
      case "mux": {
        o && o.state === "configured" && await o.flush();
        const a = R(e.fromUs, e.toUs);
        if (!a.out.length || !y) {
          p({
            type: "clip",
            id: e.id,
            error: "empty"
          });
          break
        }
        const n = performance.now(),
          s = new I({
            target: new C,
            video: {
              codec: "avc",
              width: c.width,
              height: c.height,
              frameRate: c.fps
            },
            fastStart: "in-memory"
          }),
          l = a.out[0].timestamp;
        for (let i = 0; i < a.out.length; i++) {
          const d = a.out[i];
          s.addVideoChunkRaw(d.data, d.type, d.timestamp - l, d.duration, i === 0 ? {
            decoderConfig: y
          } : void 0)
        }
        s.finalize();
        const h = s.target.buffer;
        p({
          type: "clip",
          id: e.id,
          buffer: h,
          width: c.width,
          height: c.height,
          durationMs: Math.round(a.durationUs / 1e3),
          frames: a.out.length,
          startedAtMs: Math.round(a.startUs / 1e3),
          totalMs: Math.round(A() / 1e3),
          muxMs: Math.round(performance.now() - n)
        }, [h]);
        break
      }
      case "ping":
        g(!0);
        break;
      case "reset":
        x(!1);
        break;
      case "close":
        x(!0);
        break;
      default:
        break
    }
  } catch (a) {
    z(e && e.type, a)
  }
};
