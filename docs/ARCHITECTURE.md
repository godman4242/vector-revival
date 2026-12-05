# Architecture — measured from the files in this repo

Everything below was read out of the captured files, not assumed.

## Shape

| | |
|---|---|
| Engine | **Custom HTML5 + WebGL**, native ES modules |
| Not | Unity / Flash / Godot / Unreal — no `WebGL.wasm`, no `.swf`, no `.pck` |
| Entry | `game/index.html` → `web-loading-boot.js` → `level.js` |
| Core module | `game/level.js` — **1.6 MB**, ~57,000 readable lines |
| Modules total | 66 `.js` files |
| Art | **497 WebP** images, 7.2 MB, under `game/art/` |
| Audio | 3.9 MB under `game/audio/` |
| Animation index | `game/clips/all.json` (17.8 KB; keys `parts`, `at`, `levelPacks`) |
| Level content | `game/content.json` — **560 KB** |
| Character data | `game/moves.json` (232 KB), `moves-hunter.json` (252 KB), `moves-nekkifest.json` (272 KB) |
| Binaries | 10 `.bin`, 5.4 MB |
| Other roots | `redesign/` 3.1 MB, `faces/` 840 KB, `meta/` 192 KB, `cuts/` 136 KB |

## Boot sequence

```
game/index.html
  ├─ playgama.com/ads/v0.3.js            (ad SDK, external — fails harmlessly offline)
  ├─ web-loading-boot.js  (module)       -> imports web-loading.js, then dynamic-imports the rest
  └─ level.js             (module)       -> the game proper
```

`web-loading-boot.js` is only 6 KB but it is the control point: it mounts the loading UI, then hands off.
That is why the loading bar is the first thing you see, and why a crawl that misses one module shows 0% forever.

## The four "gate" modules

These names look alarming and are worth reading before assuming the worst:

| Module | What it actually does |
|---|---|
| `cheat-gate.js` | **Whitelists localhost** (`localhost`, `127.0.0.1`, `[::1]`, `0.0.0.0`) and detects devtools. Its localhost entry is why this copy runs unpatched |
| `intro-gate.js` | The "PRESS ANY KEY" legal/intro overlay. Cleared by any keypress — no patch needed |
| `entitlements.js` | Reads a store/entitlement value. In single-player it resolves without a purchase |
| `web-payment.js` | Store/checkout UI. Never invoked on the single-player path |

**Nothing in this repo was patched.** The mirror is byte-identical to what Nekki serves (see
`MANIFEST.sha256`), minus files that were never requested.

## The asset-path trap (the one that matters if you crawl it again)

Assets are addressed relative to the **importing module**, not to the file containing the string:

```js
new URL('../../../art/vfx/gradient_mesh_6fcff351.webp', import.meta.url)
```

From a deeply nested module such as `redesign/…/pixi-icon.js`, a naive crawl resolves that to
`/art/vfx/gradient_mesh_6fcff351.webp` → **404**. The real file is
`/game/art/vfx/gradient_mesh_6fcff351.webp` → **200**.

Consequence: a static crawl can never be complete. Two mechanisms close the gap:

1. **Rebase recovery** — on a 404, retry against the start directory and with leading segments stripped.
   Recovered **33 files**.
2. **Heal on boot** — serve a 404 by fetching that exact path once from the live origin and saving it.
   Recovered **287 files**, which is what took the game from "0% loading bar" to playable.

Both live in `mirror-web.mjs`. Lesson for any future capture: **the boot is the completeness check**, not
the crawl.

## Why there are no `.mp4` clips

`game/clips/` is 5.4 MB and contains no video files. Clips are built at runtime by
`clip-encoder.js` / `clip-mp4.js` from the art and the animation index — the "video" is generated, not
downloaded. Do not go looking for a missing video directory.
