"""Hot-reload the live Antigravity renderer window via main_hook reload.trigger (fallback: local CDP)."""
from __future__ import annotations

import base64
import json
import os
import pathlib
import socket
import struct
import sys
import time
import urllib.request


PLUGIN_ROOT = pathlib.Path(os.environ.get("USERPROFILE", "")) / ".gemini" / "config" / "plugins" / "liquid-bg"
RELOAD_TRIGGER = PLUGIN_ROOT / "data" / "reload.trigger"


def find_cdp_port() -> int | None:
    appdata = os.environ.get("APPDATA", "")
    for name in ("Antigravity", "antigravity"):
        p = pathlib.Path(appdata) / name / "DevToolsActivePort"
        if p.exists():
            try:
                first = p.read_text(encoding="utf-8").splitlines()[0].strip()
                if first.isdigit():
                    return int(first)
            except OSError:
                pass
    return None


def reload_page_cdp(ws_url: str) -> bool:
    host_port = ws_url.split("://", 1)[1].split("/", 1)[0]
    host, port_s = host_port.split(":", 1)
    port = int(port_s)
    path = "/" + ws_url.split("://", 1)[1].split("/", 1)[1]

    sock = socket.create_connection((host, port), timeout=3)
    try:
        key = base64.b64encode(os.urandom(16)).decode("ascii")
        req = (
            f"GET {path} HTTP/1.1\r\n"
            f"Host: {host_port}\r\n"
            "Upgrade: websocket\r\n"
            "Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            "Sec-WebSocket-Version: 13\r\n\r\n"
        )
        sock.sendall(req.encode("ascii"))
        resp = b""
        while b"\r\n\r\n" not in resp:
            chunk = sock.recv(4096)
            if not chunk:
                return False
            resp += chunk
        status_line = resp.split(b"\r\n", 1)[0].decode("ascii", errors="ignore")
        if " 101 " not in status_line:
            return False

        payload = json.dumps({"id": 1, "method": "Page.reload", "params": {"ignoreCache": True}}).encode("utf-8")
        mask = os.urandom(4)
        hdr = bytearray([0x81])
        n = len(payload)
        if n < 126:
            hdr.append(0x80 | n)
        elif n < 65536:
            hdr.append(0x80 | 126)
            hdr.extend(struct.pack("!H", n))
        else:
            hdr.append(0x80 | 127)
            hdr.extend(struct.pack("!Q", n))
        hdr.extend(mask)
        masked = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        sock.sendall(bytes(hdr) + masked)
        return True
    finally:
        sock.close()


def main() -> int:
    # Primary: native Electron main_hook reload.trigger (works with or without CDP!)
    try:
        RELOAD_TRIGGER.parent.mkdir(parents=True, exist_ok=True)
        RELOAD_TRIGGER.write_text(f"{time.time():.6f}\n", encoding="utf-8")
        print(f"Triggered native renderer hot-reload via {RELOAD_TRIGGER}")
        return 0
    except OSError as exc:
        print(f"reload.trigger write failed ({exc}), trying CDP fallback...", file=sys.stderr)

    port = find_cdp_port()
    if not port:
        print("DevToolsActivePort not found", file=sys.stderr)
        return 1
    try:
        targets = json.loads(urllib.request.urlopen(f"http://127.0.0.1:{port}/json", timeout=2).read())
    except Exception as exc:
        print(f"Failed to query CDP port {port}: {exc}", file=sys.stderr)
        return 1

    reloaded = 0
    for pg in targets:
        if pg.get("type") != "page" or not pg.get("webSocketDebuggerUrl"):
            continue
        url = str(pg.get("url", ""))
        if "127.0.0.1" in url or "localhost" in url or url.startswith("file://"):
            if reload_page_cdp(pg["webSocketDebuggerUrl"]):
                reloaded += 1
    print(f"Reloaded {reloaded} Antigravity renderer page(s) via CDP port {port}")
    return 0 if reloaded > 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
