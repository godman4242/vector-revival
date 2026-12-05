#!/usr/bin/env python3
"""
Build the COMPLETE file list for Vector's offline install.

The naive approach (crawl what the page references) under-collects: the engine builds
most asset paths at runtime, so a static crawl can never be exhaustive. The reliable
approach is to ask the game itself — it ships JSON indexes that name every asset it
will ever load:

    game/art/items/items.json     -> every bonus sprite  (bonus_*_idle.webp ...)
    game/meta/tricks.json         -> every trick sprite  (TRACK_TRICK_*.webp)
    game/meta/heroes.json         -> hero ids
    game/meta/rewards.json        -> reward ids

This script walks the mirror, reads those indexes, expands them into concrete file
paths, and (optionally) probes the origin so the manifest only contains paths that
actually exist.

Run from a folder containing game/:
    python3 build-manifest.py            # build from local index files
    python3 build-manifest.py --probe    # also verify each path against the origin
"""
import hashlib
import json
import os
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
GAME = os.path.join(HERE, "game")
ORIGIN = "https://vector.game/"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"


def load_json(relpath):
    path = os.path.join(HERE, relpath)
    if not os.path.isfile(path):
        return None
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except (ValueError, OSError):
        return None


def webp_refs(node):
    """Every asset filename mentioned anywhere in a JSON blob."""
    found = set()
    text = json.dumps(node)
    found.update(re.findall(r"[A-Za-z0-9_\-/]+\.webp", text))
    return found


def audio_names(node):
    """Sound ids and filename refs from an audio index."""
    names = set()
    text = json.dumps(node)
    # explicit filenames
    for m in re.findall(r"[A-Za-z0-9_\-/]+\.(?:ogg|m4a)", text):
        names.add(m)
    # bare sound ids -> engine builds `${base}${id}.ogg`
    def walk(n):
        if isinstance(n, dict):
            for k, v in n.items():
                if re.fullmatch(r"[A-Za-z0-9_\-]{2,60}", str(k)):
                    names.add(str(k))
                walk(v)
        elif isinstance(n, list):
            for v in n:
                walk(v)
    walk(node)
    return names


def build():
    paths = set()

    # 1. Everything already mirrored.
    for root, _dirs, files in os.walk(GAME):
        for name in files:
            paths.add(os.path.relpath(os.path.join(root, name), HERE).replace(os.sep, "/"))

    # 2. The item index names every bonus sprite. This is the authoritative list.
    items = load_json("game/art/items/items.json")
    if items:
        for ref in webp_refs(items):
            paths.add("game/art/items/" + os.path.basename(ref))

    # 3. Tricks index -> one sprite per trick.
    tricks = load_json("game/meta/tricks.json")
    if tricks and isinstance(tricks.get("tricks"), dict):
        for key in tricks["tricks"]:
            short = key.replace("TRICK_", "", 1)
            paths.add("game/art/tricks/TRACK_TRICK_%s.webp" % short)

    # 4. Clip packs: streamed by index. Probe range.
    for i in range(0, 32):
        paths.add("game/clips/pack-%d.bin" % i)

    # 5. Audio: sounds.json is the authoritative sound index. Its `sfx` and `music`
    #    entries are relative names without an extension, e.g. "Ball" or
    #    "Android_Lady/Android_Lady_bodyfall1". The engine appends `.ogg`.
    sounds = load_json("game/audio/sounds.json")
    if isinstance(sounds, dict):
        for key, ext in (("sfx", ".ogg"), ("music", ".m4a"), ("baseSfx", ".ogg")):
            for name in sounds.get(key) or []:
                if not isinstance(name, str):
                    continue
                name = name.strip().lstrip("/")
                if name.endswith((".ogg", ".m4a")):
                    paths.add("game/audio/" + name)
                elif key == "music":
                    paths.add("game/audio/music/%s%s" % (name, ext))
                else:
                    paths.add("game/audio/%s%s" % (name, ext))

    # 5. Any other JSON in the mirror may name more assets — expand them all.
    for root, _dirs, files in os.walk(GAME):
        for name in files:
            if not name.endswith(".json"):
                continue
            rel = os.path.relpath(os.path.join(root, name), HERE).replace(os.sep, "/")
            data = load_json(rel)
            if data is None:
                continue
            base = os.path.dirname(rel)
            for ref in webp_refs(data):
                # only use refs that look local, and resolve against the file's folder
                if ref.startswith(("game/", "/")):
                    paths.add(ref.lstrip("/"))
                else:
                    paths.add(os.path.normpath(os.path.join(base, os.path.basename(ref))).replace(os.sep, "/"))


    # 6. Levels: levels/index.json is the runtime list of every playable level.
    #    The engine builds `levels/<NAME>.json` flat (measured), NOT the nested
    #    `file` paths in meta/levels.json — those 404 on the origin.
    lv = load_json("game/levels/index.json")
    if isinstance(lv, list):
        for entry in lv:
            name = entry.get("name") if isinstance(entry, dict) else None
            if name:
                paths.add("game/levels/%s.json" % name)

    return sorted(p for p in paths if p.startswith("game/"))


def probe(paths):
    """Keep only paths the origin actually serves (200)."""
    def check(rel):
        req = urllib.request.Request(ORIGIN + rel, headers={"User-Agent": UA, "Referer": ORIGIN + "game/"}, method="HEAD")
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return rel, r.status == 200
        except Exception:
            return rel, False

    with ThreadPoolExecutor(max_workers=12) as pool:
        results = list(pool.map(check, paths))
    alive = [r for r, ok in results if ok]
    dead = len(results) - len(alive)
    print("probe: %d alive, %d not served (dropped)" % (len(alive), dead))
    return sorted(alive)


def main():
    paths = build()
    print("enumerated %d candidate paths" % len(paths))
    if "--probe" in sys.argv:
        paths = probe(paths)

    with open(os.path.join(HERE, "manifest.txt"), "w", encoding="utf-8") as fh:
        fh.write("# Vector offline install — one path per line, relative to the repo root.\n")
        fh.write("# Generated by build-manifest.py. Paths the origin does not serve are dropped.\n")
        for p in paths:
            fh.write(p + "\n")
    print("wrote manifest.txt (%d paths)" % len(paths))

    lines = []
    for rel in paths:
        abs_path = os.path.join(HERE, rel)
        if os.path.isfile(abs_path):
            h = hashlib.sha256()
            with open(abs_path, "rb") as fh:
                for chunk in iter(lambda: fh.read(1 << 20), b""):
                    h.update(chunk)
            lines.append("%s  %s" % (h.hexdigest(), rel))
    with open(os.path.join(HERE, "manifest-sha256.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    print("wrote manifest-sha256.txt (%d hashes, %d pending download)" % (len(lines), len(paths) - len(lines)))


if __name__ == "__main__":
    main()
