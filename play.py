#!/usr/bin/env python3
"""
Vector — offline installer and launcher.

Fetches the game's files from their original public source (vector.game), saves them
into game/, then serves the result and opens your browser. Python 3 standard library
only: no pip, no npm, no dependencies.

First run downloads ~24 MB. Every run after that is instant and works with the network
completely off.
"""
import hashlib
import http.server
import os
import queue
import shutil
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
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"


# ---------------------------------------------------------------- download phase

def read_manifest():
    if not os.path.isfile(MANIFEST):
        raise SystemExit("ERROR: manifest.txt is missing — this installer cannot run without it.")
    with open(MANIFEST, encoding="utf-8") as fh:
        return [line.strip() for line in fh if line.strip() and not line.startswith("#")]


def already_installed(paths):
    return [p for p in paths if os.path.isfile(os.path.join(HERE, p))]


def fetch(relpath):
    """Download one file to its manifest path. Returns True on success."""
    dest = os.path.join(HERE, relpath)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    req = urllib.request.Request(ORIGIN + relpath, headers={"User-Agent": UA, "Referer": ORIGIN + "game/"})
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            data = resp.read()
    except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError) as exc:
        return False, str(exc)
    tmp = dest + ".part"
    with open(tmp, "wb") as fh:
        fh.write(data)
    os.replace(tmp, dest)
    return True, len(data)


def install(paths):
    todo = [p for p in paths if not os.path.isfile(os.path.join(HERE, p))]
    if not todo:
        print("  Game files already present (%d). Nothing to download." % len(paths))
        return True

    print("  First run: downloading %d files (~24 MB) from %s" % (len(todo), ORIGIN))
    print("  This happens once. Later runs start instantly and need no network.\n")

    total = len(todo)
    done = 0
    failed = []
    lock = threading.Lock()

    def worker(rel):
        nonlocal done
        ok, info = fetch(rel)
        with lock:
            done += 1
            if not ok:
                failed.append((rel, info))
            if done % 20 == 0 or done == total:
                bar = int(28 * done / total)
                sys.stdout.write("\r  [%s%s] %d/%d  " % ("#" * bar, "." * (28 - bar), done, total))
                sys.stdout.flush()

    # Small asset files dominate, so modest concurrency is a large win and stays polite.
    with ThreadPoolExecutor(max_workers=12) as pool:
        list(pool.map(worker, todo))

    sys.stdout.write("\n\n")

    if failed:
        print("  %d file(s) could not be downloaded:" % len(failed))
        for rel, why in failed[:10]:
            print("    %s  (%s)" % (rel, str(why)[:70]))
        print("\n  The game may still run — most misses are optional assets.")
        print("  Re-run this script to retry the missing ones.")
    return True


# ---------------------------------------------------------------- serve phase

def find_port(preferred=8080):
    for port in range(preferred, preferred + 40):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            try:
                s.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    raise SystemExit("No free port found between 8080 and 8119.")


class Handler(http.server.SimpleHTTPRequestHandler):
    # MIME types the stdlib map lacks on some Python builds.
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
        # Same-origin isolation: required if the game uses workers/SharedArrayBuffer.
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        super().end_headers()

    def do_POST(self):
        # The build probes a few POST endpoints that do not exist offline.
        # Answer 204 so the console gets a clean reply instead of a 501.
        self.send_response(204)
        self.send_header("Content-Length", "0")
        self.end_headers()

    do_PUT = do_POST

    def log_message(self, fmt, *args):
        # Quiet unless something is actually missing. log_request passes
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
    # Print as work happens, even when stdout is a pipe (block-buffered by default),
    # so a long first-run download shows live progress in every context.
    try:
        sys.stdout.reconfigure(line_buffering=True)
        sys.stderr.reconfigure(line_buffering=True)
    except AttributeError:
        pass

    print()
    paths = read_manifest()

    have = already_installed(paths)
    if len(have) < len(paths):
        install(paths)
    else:
        print("  %d game files ready." % len(paths))

    if not os.path.isfile(os.path.join(GAME_DIR, "index.html")):
        raise SystemExit(
            "\n  ERROR: game/index.html is missing, so the download did not complete.\n"
            "  Check your internet connection and run this again.\n"
        )

    serve()


if __name__ == "__main__":
    main()
