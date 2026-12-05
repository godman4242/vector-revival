#!/usr/bin/env python3
"""
Vector — offline installer and launcher.

First run downloads the game's files from their original public source (vector.game)
and keeps them in game/. Every run after that serves them locally with no network.

Python 3 standard library only: no pip, no npm, no dependencies.

Usage:
    python3 play.py
"""
import http.server
import os
import socket
import socketserver
import sys
import threading
import urllib.error
import urllib.request
import webbrowser
from concurrent.futures import ThreadPoolExecutor
from functools import partial

HERE = os.path.dirname(os.path.abspath(__file__))
ORIGIN = "https://vector.game/"
GAME_DIR = os.path.join(HERE, "game")
MANIFEST = os.path.join(HERE, "manifest.txt")
GAME_URL_PATH = "/game/"
UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120 Safari/537.36")


# ------------------------------------------------------------------ download

def read_manifest():
    if not os.path.isfile(MANIFEST):
        raise SystemExit("ERROR: manifest.txt is missing — cannot install without it.")
    with open(MANIFEST, encoding="utf-8") as fh:
        return [ln.strip() for ln in fh if ln.strip() and not ln.startswith("#")]


def fetch_one(relpath, retries=2):
    """Download one file to its manifest path. Returns (ok, detail)."""
    dest = os.path.join(HERE, relpath)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    url = ORIGIN + relpath.replace(os.sep, "/")
    last = ""
    for _attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Referer": ORIGIN + "game/"})
            with urllib.request.urlopen(req, timeout=45) as resp:
                data = resp.read()
            tmp = dest + ".part"
            with open(tmp, "wb") as fh:
                fh.write(data)
            os.replace(tmp, dest)
            return True, len(data)
        except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, OSError) as exc:
            last = str(exc)
    return False, last


def install(paths):
    todo = [p for p in paths if not os.path.isfile(os.path.join(HERE, p))]
    if not todo:
        print("  %d game files ready." % len(paths))
        return True

    print("  First run: downloading %d files (~30 MB) from %s" % (len(todo), ORIGIN))
    print("  One time only. Later runs are instant and need no network.\n")

    total = len(todo)
    done = 0
    failed = []
    lock = threading.Lock()

    def worker(rel):
        nonlocal done
        ok, info = fetch_one(rel)
        with lock:
            done += 1
            if not ok:
                failed.append((rel, info))
            if done % 20 == 0 or done == total:
                bar = int(28 * done / total)
                sys.stdout.write("\r  [%s%s] %d/%d  " % ("#" * bar, "." * (28 - bar), done, total))
                sys.stdout.flush()

    # Assets are small and numerous; modest concurrency is a big win and stays polite.
    with ThreadPoolExecutor(max_workers=12) as pool:
        list(pool.map(worker, todo))
    sys.stdout.write("\n\n")

    if failed:
        print("  %d file(s) could not be downloaded:" % len(failed))
        for rel, why in failed[:8]:
            print("    %s  (%s)" % (rel, str(why)[:60]))
        print("\n  The game usually still runs. Re-run to retry the rest.\n")
    return True


# ------------------------------------------------------------------ serve

def find_port(preferred=8080):
    for port in range(preferred, preferred + 40):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            try:
                s.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    raise SystemExit("No free port between 8080 and 8119.")


def heal(relpath, dest):
    """Fetch one missing file from the live origin and keep it.

    The engine builds some asset paths at runtime, so a fixed file list can never be
    provably complete. Whenever the running game asks for something absent, pull it
    once and keep it forever — that makes the install self-completing.
    """
    try:
        req = urllib.request.Request(ORIGIN + relpath, headers={"User-Agent": UA, "Referer": ORIGIN + "game/"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
    except Exception:
        return False
    try:
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        tmp = dest + ".heal"
        with open(tmp, "wb") as fh:
            fh.write(data)
        os.replace(tmp, dest)
    except OSError:
        return False
    return True


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".wasm": "application/wasm",
        ".webp": "image/webp",
        ".json": "application/json",
        ".m4a": "audio/mp4",
        ".mp4": "video/mp4",
        ".webm": "video/webm",
        ".ogg": "audio/ogg",
        ".ktx2": "image/ktx2",
        ".glb": "model/gltf-binary",
        ".gltf": "model/gltf+json",
        ".woff": "font/woff",
        ".woff2": "font/woff2",
        ".atlas": "text/plain",
        ".bin": "application/octet-stream",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        super().end_headers()

    def do_GET(self):
        # Serve from disk; if a path is absent, try the origin once and keep it.
        target = self.translate_path(self.path)
        if not os.path.isfile(target):
            rel = os.path.relpath(target, HERE).replace(os.sep, "/")
            if rel.startswith("game/") and not rel.startswith("../"):
                if heal(rel, target):
                    sys.stderr.write("  + fetched %s\n" % rel)
        return super().do_GET()

    def do_POST(self):
        # The build probes a few POST endpoints that do not exist offline.
        # Answer 204 so the console gets a clean reply instead of a 501.
        self.send_response(204)
        self.send_header("Content-Length", "0")
        self.end_headers()

    do_PUT = do_POST

    def log_message(self, fmt, *args):
        # Quiet unless something is genuinely missing. log_request passes
        # (requestline, code, size), so the status code is args[1].
        code = str(args[1]) if len(args) > 1 else ""
        if code[:1] in ("4", "5"):
            sys.stderr.write("  ! %s %s\n" % (code, args[0] if args else ""))


def serve():
    port = find_port()
    url = "http://127.0.0.1:%d%s" % (port, GAME_URL_PATH)
    handler = partial(Handler, directory=HERE)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.ThreadingTCPServer(("127.0.0.1", port), handler)
    httpd.daemon_threads = True

    print("  VECTOR — offline edition")
    print("  ------------------------------------------------")
    print("  %s" % url)
    print()
    print("  Opening your browser... press Ctrl-C to stop.")
    print()
    threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n  Stopped. The game stays on disk — run this again any time.\n")
    finally:
        httpd.server_close()


def main():
    # Show progress live even when stdout is a pipe (block-buffered by default).
    try:
        sys.stdout.reconfigure(line_buffering=True)
        sys.stderr.reconfigure(line_buffering=True)
    except AttributeError:
        pass

    print()
    paths = read_manifest()
    install(paths)

    if not os.path.isfile(os.path.join(GAME_DIR, "index.html")):
        raise SystemExit(
            "\n  ERROR: game/index.html is missing, so the download did not finish.\n"
            "  Check your connection and run this again.\n"
        )

    serve()


if __name__ == "__main__":
    main()
