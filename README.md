# Vector — offline revival

Play **Vector** (Nekki) on your PC, locally, with no internet after the first run.

One command. No dependencies. **Python 3 only** — which already ships on macOS and Linux, so there is
nothing to install.

---

## Play it

### macOS / Linux

```bash
git clone https://github.com/godman4242/vector-revival.git && cd vector-revival && python3 play.py
```

### Windows (PowerShell)

```powershell
git clone https://github.com/godman4242/vector-revival.git; cd vector-revival; python play.py
```

Your browser opens automatically at `http://127.0.0.1:8080/game/`.

**First run** downloads the game (1,388 files, ~44 MB) from Vector's own public servers — about **75 seconds**
on a normal connection. Every run after that is instant and needs **no network at all**.

Press **Ctrl-C** in the terminal to stop.

---

## What you should see

A loading bar runs to completion → a **"PRESS ANY KEY"** screen → press any key → a tutorial prompt
**"Press a key: Jump — W or ↑"** → press **Space** twice → you are in **LEVEL 1-1**.

Verified end-to-end in a real browser from a clean install **with the game's servers unreachable**: the game
reaches `PAUSED — LEVEL 1-1 — TIME 0:03.02`, **zero failed requests, zero missing files**.

---

## How this works, and why it is not a copy of the game

**This repository contains no game assets.** No art, no audio, no code from the game.

What it contains is a **recipe**: the exact list of 802 file paths the game loads (`manifest.txt`), plus a
launcher that fetches them from their original public source (`vector.game`) — the same requests a browser
makes when you visit the official site — and serves them locally.

That is a meaningful difference from redistributing someone's game, and it is deliberate:

| | |
|---|---|
| Redistributing the assets | Would be republishing Nekki's copyrighted work |
| Fetching from Nekki's own servers, locally | The same thing your browser already does; nothing is republished |

It also means this repo stays small, and it will keep working as long as Vector's official site does.

If you want it truly permanent, run it once and keep the `game/` folder that appears — after that the
network is never needed again.

---

## What is in here

| Path | What it is |
|---|---|
| `play.py` | Fetches the game, then serves it and opens your browser |
| `manifest.txt` | The 1,388 file paths the game needs |
| `build-manifest.py` | How that list was generated, from the game's own indexes |
| `manifest-sha256.txt` | SHA-256 of each file, so an install can be proven correct |
| `source-readable/` | All 66 of the game's JavaScript modules, formatted as readable source |
| `docs/ARCHITECTURE.md` | How the game is put together, measured from the real files |
| `docs/CAPTURE-NOTES.md` | How this was captured, and the traps worth knowing |

**Why `source-readable/` is here:** the game ships plain, unobfuscated JavaScript, so its code is already
readable — it just arrived as very long lines. These are the same modules with normal formatting. Nothing
was decompiled, rewritten or reconstructed. This is useful if you want to understand how the game works;
it is not required to play.

---

## Requirements

- **Python 3.7+** — already on macOS and Linux. On Windows, install from python.org (tick "Add to PATH").
- **Git** — to clone. Or just download the ZIP from GitHub and run `play.py` inside it.
- No `pip install`, no `npm`, no build step, no virtualenv.

---

## Known-harmless console messages

These are expected and do not affect play:

| Message | Why |
|---|---|
| `POST /api/auth/token` → 204 | Offline stub for an online auth endpoint. Single-player never needs it |
| `vector.nekki.com/meta` blocked | Analytics beacon; needs the network it does not have |
| `ERR_BLOCKED_BY_RESPONSE … COEP` | Analytics under cross-origin isolation |

If a level shows a missing asset, re-run `python3 play.py` — it retries anything absent.

---

## Verify an install

```bash
shasum -a 256 -c manifest-sha256.txt
```

Lines ending in `OK` mean that file matches the verified capture byte for byte.

---

## Want it permanently offline?

This repo downloads the game on first run, so a fresh install needs `vector.game` to be up. Once you
have run it once, `game/` on your disk is complete and permanent — the network is never needed again.

A full self-contained archive (the game and its source already inside the repo, nothing to download)
lives in a **separate private repo**: `vector-game-vault`. It is private because it contains Nekki's
files verbatim rather than fetching them. Ask the owner for access if you need it.

---

## Attribution

- **Vector** is developed and published by [Nekki](https://nekki.com/). © Nekki Limited. **All rights reserved.**
- Official free-to-play version: **https://vector.game/** — if you enjoy it, play it there, and support the studio.
- This repo contains **no game assets**. It stores the list of files the game loads and fetches them from
  Nekki's own public servers, which is what a browser already does when you visit the official game.
- This project is an unofficial local-play convenience. It is not affiliated with, endorsed by, or supported
  by Nekki. If Nekki asks for it to be taken down, it comes down.
- Capture method and measurements: `docs/CAPTURE-NOTES.md`.
