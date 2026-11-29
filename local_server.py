#!/usr/bin/env python3
"""
Nokia N-Gage Web Arcade — Local Desktop Server
----------------------------------------------
Runs the entire 51-game Nokia N-Gage WebAssembly Arcade 100% locally & offline:
  • Zero network latency (instant SSD loading of firmware & game packages)
  • Native Cross-Origin Isolation headers (COOP/COEP) for SharedArrayBuffer
    without relying on ServiceWorker reload tricks or browser cache quirks
  • Persistent real-disk save backups in ./saves/<game-id>.json
"""
import argparse
import json
import mimetypes
import os
import re
import sys
import tempfile
import threading
import urllib.parse
import urllib.request
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
SAVES_DIR = ROOT_DIR / "saves"
GAME_ID_RE = re.compile(r"^[a-z0-9_-]{1,48}$")

mimetypes.add_type("application/wasm", ".wasm")
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/json", ".json")
mimetypes.add_type("image/jpeg", ".jpg")


class NGageLocalHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        # Native Cross-Origin Isolation for WebAssembly pthreads & AudioWorklet
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        path = urllib.parse.urlsplit(self.path).path
        if path.endswith((".html", ".js", ".css", ".json")) or path == "/":
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        if parsed.path == "/api/health":
            return self._send_json(200, {"ok": True, "service": "ngage-local-arcade", "games": 51})

        if parsed.path.startswith("/api/saves/"):
            game_id = urllib.parse.unquote(parsed.path[len("/api/saves/"):]).strip("/")
            if not GAME_ID_RE.match(game_id):
                return self._send_json(400, {"ok": False, "error": "Invalid game id"})
            save_file = SAVES_DIR / f"{game_id}.json"
            if not save_file.exists():
                return self._send_json(200, {"ok": True, "game": game_id, "files": []})
            try:
                data = json.loads(save_file.read_text(encoding="utf-8"))
                return self._send_json(200, {
                    "ok": True,
                    "game": game_id,
                    "files": data.get("files", []) if isinstance(data, dict) else [],
                })
            except Exception as exc:
                return self._send_json(500, {"ok": False, "error": str(exc)})

        return super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlsplit(self.path)
        if parsed.path.startswith("/api/saves/"):
            game_id = urllib.parse.unquote(parsed.path[len("/api/saves/"):]).strip("/")
            if not GAME_ID_RE.match(game_id):
                return self._send_json(400, {"ok": False, "error": "Invalid game id"})
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > 32 * 1024 * 1024:
                return self._send_json(400, {"ok": False, "error": "Invalid payload size"})
            raw = self.rfile.read(length)
            try:
                payload = json.loads(raw.decode("utf-8"))
                if not isinstance(payload, dict) or not isinstance(payload.get("files"), list):
                    return self._send_json(400, {"ok": False, "error": "Invalid save format"})
                SAVES_DIR.mkdir(parents=True, exist_ok=True)
                target = SAVES_DIR / f"{game_id}.json"
                fd, tmp_path = tempfile.mkstemp(prefix=f".{game_id}-", suffix=".tmp", dir=str(SAVES_DIR))
                try:
                    with os.fdopen(fd, "w", encoding="utf-8") as fh:
                        json.dump(payload, fh)
                    os.replace(tmp_path, target)
                finally:
                    if os.path.exists(tmp_path):
                        os.unlink(tmp_path)
                return self._send_json(200, {"ok": True, "saved": len(payload["files"]), "path": str(target)})
            except Exception as exc:
                return self._send_json(500, {"ok": False, "error": str(exc)})

        return self._send_json(404, {"ok": False, "error": "Not found"})

    def log_message(self, fmt, *args):
        # Keep console output clean and readable
        msg = fmt % args
        if "/api/health" in msg:
            return
        sys.stdout.write(f"[N-Gage Local] {msg}\n")
        sys.stdout.flush()


def is_already_running(host: str, port: int) -> bool:
    try:
        with urllib.request.urlopen(f"http://{host}:{port}/api/health", timeout=0.6) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return bool(data.get("ok") and data.get("service") == "ngage-local-arcade")
    except Exception:
        return False


def main():
    parser = argparse.ArgumentParser(description="Nokia N-Gage Local Desktop Arcade Server")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8792, help="Bind port (default: 8792)")
    parser.add_argument("--no-open", action="store_true", help="Do not auto-open browser")
    args = parser.parse_args()

    SAVES_DIR.mkdir(parents=True, exist_ok=True)

    for candidate in range(args.port, args.port + 15):
        if is_already_running(args.host, candidate):
            url = f"http://{args.host}:{candidate}/"
            print(f"Nokia N-Gage Local Arcade is already running at {url}")
            if not args.no_open:
                webbrowser.open(url)
            return

    server = None
    port = args.port
    for candidate in range(args.port, args.port + 15):
        try:
            ThreadingHTTPServer.allow_reuse_address = True
            server = ThreadingHTTPServer((args.host, candidate), NGageLocalHandler)
            port = candidate
            break
        except OSError:
            continue

    if server is None:
        print(f"Could not bind a local port between {args.port} and {args.port + 14}.", file=sys.stderr)
        sys.exit(1)

    url = f"http://{args.host}:{port}/"
    print("=" * 62)
    print("  NOKIA N-GAGE LOCAL DESKTOP ARCADE (51 GAMES)")
    print("=" * 62)
    print(f"  Arcade URL : {url}")
    print(f"  Disk Saves : {SAVES_DIR}")
    print("  Mode       : 100% Offline SSD + Native COOP/COEP Isolation")
    print("  Stop       : Press Ctrl+C or close this Terminal window")
    print("=" * 62)

    if not args.no_open:
        threading.Timer(0.35, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Nokia N-Gage Local Arcade. Goodbye!")
        server.server_close()


if __name__ == "__main__":
    main()
