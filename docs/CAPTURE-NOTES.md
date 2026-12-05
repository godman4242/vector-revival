# Capture notes — how this repo was built, and what it cost

## Method

```
1. Recon     curl https://vector.game/            -> a marketing shell, nothing playable
             read site bundle                      -> the deploy path is /game/
             curl https://vector.game/game/        -> the real game, plain static files
2. Classify  type="module" scripts + loose art/audio -> HTML5/JS static (not Unity, not SWF)
3. Crawl     mirror-web.mjs crawl --scope /       -> 516 files, 9.6 MB
4. Rebase    404 -> retry against importing module's dir  -> +33 files
5. Boot      serve --heal https://vector.game     -> +287 files (runtime-only assets)
6. Verify    headless Brave: canvas, console, requests, keypress  -> playable
7. Beautify  66 modules -> source-readable/      -> readable, still parses as ES modules
```

## Numbers, measured

| Stage | Files | Size |
|---|---|---|
| Static crawl (scope `/`) | 516 | 9.6 MB |
| + rebase recovery | 549 | — |
| + heal during boot | **802** | **24 MB** |
| Remaining 404s | 1 (`POST /api/auth/token`, harmless) | — |

## Traps, in the order they bit

**1. The entry point is not the landing page.**
`vector.game` is a Vite marketing site. The game is at `/game/`. It is not in the HTML — the deploy path was
found by grepping the site's own JS bundle. Do that first next time instead of probing directories.

**2. Scope too narrow hides half the game.**
Defaulting the crawl to the start URL's directory (`/game/`) misses `/art/`, `/assets/`, `/builds/`.
Symptom: the loading bar sits at 0% and nothing errors obviously. Fix: `--scope /`, and read the
"SKIPPED" list when it is non-empty.

**3. Assets resolve against the importing module.**
`new URL('../../../art/x.webp', import.meta.url)` — resolved from the wrong base gives a 404 for a file
that exists. This is the single most expensive mistake in this capture. Both fixes are in `mirror-web.mjs`.

**4. A crawl can never be complete; the boot can.**
287 of the 802 files were only discovered because the game *asked for them while running*. Any future
capture should assume a static crawl gets you roughly two-thirds of the way and treat the first real boot
as the actual completeness test.

**5. ES modules cannot load from `file://`.**
Double-clicking `index.html` produces a blank page and module-CORS errors in the console. It must be served
over http. This is not a bug in the copy.

## What was NOT done

- No authentication, no account, no cookies.
- No POST to any endpoint except the incidental `api/auth/token` probe the game itself makes (which 404s).
- **No file was patched or modified.** The mirror is byte-identical to what Nekki serves.
- No decompilation was needed: this game ships unminified-ish JavaScript, so "readable source" here means
  *formatted*, not *decompiled*. `source-readable/` is the same code with line breaks — nothing was
  rewritten, renamed or reconstructed. That distinction matters if you compare this to the Straw Hat
  Samurai SWF work, which genuinely required a decompiler.

## How the public installer differs from this capture

This capture is a **full local mirror**: 802 files on disk, 24 MB, byte-identical to what Nekki serves.

The public repo (`vector-revival`) deliberately does **not** ship those files. It ships the recipe — the
802 paths — and fetches them from `vector.game` on first run. Same files, same result, but nothing of
Nekki's is republished, and the repo stays a few MB instead of 27 MB.

Measured: a clean install pulls all 802 files in **under 40 seconds** with 12 concurrent connections, and
shasum-copies **802/802 byte-identical** to this mirror. So the shortcut costs the user half a minute and
costs nobody anything legally.

## Reproducing the full mirror

`mirror-web.mjs` is self-contained (Node 18+, zero dependencies):

```bash
node mirror-web.mjs crawl "https://vector.game/game/" out --scope / --max 4000 --concurrency 5 --delay 25
node mirror-web.mjs verify out
node mirror-web.mjs serve out --port 8080 --heal https://vector.game
```
