"""Surgical, reversible ASAR patcher for Antigravity Liquid BG.

Preserves all existing files, unpacked entries, and third-party patches in app.asar.
Only adds or removes blocks delimited by:
  /* __AG_LIQUID_BG_MAIN_START__ */ ... /* __AG_LIQUID_BG_MAIN_END__ */
  /* __AG_LIQUID_BG_PRELOAD_START__ */ ... /* __AG_LIQUID_BG_PRELOAD_END__ */
"""

from __future__ import annotations

import argparse
import copy
import datetime
import json
import os
import re
import shutil
import struct
import sys
from pathlib import Path
from typing import Any

DEFAULT_ASAR = Path(os.environ.get("LOCALAPPDATA", "")) / "Programs" / "antigravity" / "resources" / "app.asar"
PLUGIN_ROOT = Path.home() / ".gemini" / "config" / "plugins" / "liquid-bg"
MAIN_HOOK_PATH = PLUGIN_ROOT / "runtime" / "main_hook.js"
PRELOAD_HOOK_PATH = PLUGIN_ROOT / "runtime" / "preload_hook.js"

MAIN_MARKERS = ("/* __AG_LIQUID_BG_MAIN_START__ */", "/* __AG_LIQUID_BG_MAIN_END__ */")
PRELOAD_MARKERS = ("/* __AG_LIQUID_BG_PRELOAD_START__ */", "/* __AG_LIQUID_BG_PRELOAD_END__ */")
LEGACY_EFFORT_MAIN_MARKERS = ("/* __AG_CODEX_EFFORT_SLIDER_MAIN_START__ */", "/* __AG_CODEX_EFFORT_SLIDER_MAIN_END__ */")
LEGACY_EFFORT_PRELOAD_MARKERS = ("/* __AG_CODEX_EFFORT_SLIDER_START__ */", "/* __AG_CODEX_EFFORT_SLIDER_END__ */")


def read_asar(asar_path: Path) -> tuple[dict[str, Any], int, bytes]:
    raw = asar_path.read_bytes()
    if len(raw) < 16:
        raise ValueError("Invalid ASAR archive (too small)")
    _, header_size, _, json_len = struct.unpack("<IIII", raw[:16])
    meta = json.loads(raw[16 : 16 + json_len].decode("utf-8"))
    base_offset = 8 + header_size
    return meta, base_offset, raw


def get_node(meta: dict[str, Any], rel_path: str) -> dict[str, Any]:
    node = meta
    for part in rel_path.split("/"):
        files = node.get("files")
        if not isinstance(files, dict) or part not in files:
            raise KeyError(f"Missing {rel_path} in app.asar")
        node = files[part]
    return node


def read_entry(meta: dict[str, Any], base_offset: int, raw: bytes, rel_path: str) -> bytes:
    node = get_node(meta, rel_path)
    if node.get("unpacked"):
        raise ValueError(f"Entry {rel_path} is unpacked")
    off = base_offset + int(node["offset"])
    sz = int(node["size"])
    return raw[off : off + sz]


def strip_block(text: str, markers: tuple[str, str]) -> str:
    start_m, end_m = markers
    pattern = re.compile(
        r"\r?\n?" + re.escape(start_m) + r".*?" + re.escape(end_m) + r"\r?\n?",
        re.DOTALL,
    )
    return pattern.sub("\n", text).rstrip() + "\n"


def has_block(text: str, markers: tuple[str, str]) -> bool:
    return markers[0] in text and markers[1] in text


def repack_asar(
    meta: dict[str, Any],
    base_offset: int,
    raw: bytes,
    replacements: dict[str, bytes],
    out_path: Path,
) -> None:
    new_meta = copy.deepcopy(meta)
    payload_chunks: list[bytes] = []
    cur_offset = 0

    def walk_and_collect(node: dict[str, Any], prefix: str = "") -> None:
        nonlocal cur_offset
        files = node.get("files")
        if not isinstance(files, dict):
            return
        for name, entry in files.items():
            rel = f"{prefix}/{name}" if prefix else name
            if "files" in entry:
                walk_and_collect(entry, rel)
            elif entry.get("unpacked") or "link" in entry:
                continue
            else:
                if rel in replacements:
                    data = replacements[rel]
                else:
                    old_off = base_offset + int(entry["offset"])
                    old_sz = int(entry["size"])
                    data = raw[old_off : old_off + old_sz]
                entry["offset"] = str(cur_offset)
                entry["size"] = len(data)
                if "integrity" in entry:
                    del entry["integrity"]
                payload_chunks.append(data)
                cur_offset += len(data)

    walk_and_collect(new_meta)

    json_bytes = json.dumps(new_meta, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    pad_len = (4 - (len(json_bytes) % 4)) % 4
    padded_json = json_bytes + (b"\x00" * pad_len)

    header_size = 8 + len(padded_json)
    size_field = 4 + len(padded_json)
    prefix_header = struct.pack("<IIII", 4, header_size, size_field, len(json_bytes))

    tmp_path = out_path.with_suffix(".asar.liquid-tmp")
    with tmp_path.open("wb") as f:
        f.write(prefix_header)
        f.write(padded_json)
        for chunk in payload_chunks:
            f.write(chunk)

    # Atomic replace (or staged if Antigravity holds a read lock)
    try:
        os.replace(tmp_path, out_path)
    except PermissionError:
        staged = out_path.with_suffix(".asar.liquid-staged")
        if staged.exists():
            staged.unlink()
        os.replace(tmp_path, staged)
        raise PermissionError(
            f"app.asar is locked by a running Antigravity process. "
            f"Patched archive staged at {staged}. Close Antigravity and re-run."
        )


def cmd_status(asar_path: Path) -> int:
    meta, base_offset, raw = read_asar(asar_path)
    main_js = read_entry(meta, base_offset, raw, "dist/main.js").decode("utf-8", errors="replace")
    preload_js = read_entry(meta, base_offset, raw, "dist/preload.js").decode("utf-8", errors="replace")
    m = has_block(main_js, MAIN_MARKERS)
    p = has_block(preload_js, PRELOAD_MARKERS)
    print(json.dumps({"asar": str(asar_path), "mainPatched": m, "preloadPatched": p, "active": m and p}, indent=2))
    return 0


def cmd_apply(asar_path: Path, backup: bool, strip_legacy_effort: bool = True) -> int:
    if not MAIN_HOOK_PATH.exists() or not PRELOAD_HOOK_PATH.exists():
        print("Error: hook files not found under plugin runtime/", file=sys.stderr)
        return 2

    meta, base_offset, raw = read_asar(asar_path)
    main_js = read_entry(meta, base_offset, raw, "dist/main.js").decode("utf-8")
    preload_js = read_entry(meta, base_offset, raw, "dist/preload.js").decode("utf-8")

    if backup:
        bak_path = asar_path.with_suffix(".asar.liquid-bg-bak")
        if not bak_path.exists():
            shutil.copy2(asar_path, bak_path)
            print(f"Created clean backup: {bak_path}")

    main_clean = strip_block(main_js, MAIN_MARKERS)
    preload_clean = strip_block(preload_js, PRELOAD_MARKERS)

    # Remove legacy standalone effort-slider ASAR hooks so integrated Liquid Glass Miami slider owns it without conflict
    if strip_legacy_effort:
        if has_block(main_clean, LEGACY_EFFORT_MAIN_MARKERS):
            main_clean = strip_block(main_clean, LEGACY_EFFORT_MAIN_MARKERS)
            print("Removed legacy standalone Effort Slider main hook from app.asar")
        if has_block(preload_clean, LEGACY_EFFORT_PRELOAD_MARKERS):
            preload_clean = strip_block(preload_clean, LEGACY_EFFORT_PRELOAD_MARKERS)
            print("Removed legacy standalone Effort Slider preload hook from app.asar")

    main_hook = MAIN_HOOK_PATH.read_text(encoding="utf-8").strip()
    preload_hook = PRELOAD_HOOK_PATH.read_text(encoding="utf-8").strip()

    new_main = (main_clean + "\n" + main_hook + "\n").encode("utf-8")
    new_preload = (preload_clean + "\n" + preload_hook + "\n").encode("utf-8")

    repack_asar(
        meta,
        base_offset,
        raw,
        {"dist/main.js": new_main, "dist/preload.js": new_preload},
        asar_path,
    )
    print(f"Patched successfully: {asar_path} ({datetime.datetime.now().isoformat(timespec='seconds')})")
    return 0


def cmd_rollback(asar_path: Path) -> int:
    meta, base_offset, raw = read_asar(asar_path)
    main_js = read_entry(meta, base_offset, raw, "dist/main.js").decode("utf-8")
    preload_js = read_entry(meta, base_offset, raw, "dist/preload.js").decode("utf-8")

    if not has_block(main_js, MAIN_MARKERS) and not has_block(preload_js, PRELOAD_MARKERS):
        print("No Liquid BG hooks found in app.asar; nothing to remove.")
        return 0

    new_main = strip_block(main_js, MAIN_MARKERS).encode("utf-8")
    new_preload = strip_block(preload_js, PRELOAD_MARKERS).encode("utf-8")

    repack_asar(
        meta,
        base_offset,
        raw,
        {"dist/main.js": new_main, "dist/preload.js": new_preload},
        asar_path,
    )
    print(f"Removed Liquid BG hooks cleanly from: {asar_path}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Surgical ASAR patcher for Antigravity Liquid BG")
    parser.add_argument("action", choices=["apply", "rollback", "status"])
    parser.add_argument("--asar", type=Path, default=DEFAULT_ASAR)
    parser.add_argument("--no-backup", action="store_true")
    parser.add_argument("--keep-legacy-effort", action="store_true")
    args = parser.parse_args()

    if not args.asar.exists():
        print(f"Error: ASAR not found at {args.asar}", file=sys.stderr)
        return 1

    try:
        if args.action == "status":
            return cmd_status(args.asar)
        if args.action == "apply":
            return cmd_apply(args.asar, backup=not args.no_backup, strip_legacy_effort=not args.keep_legacy_effort)
        if args.action == "rollback":
            return cmd_rollback(args.asar)
    except PermissionError as exc:
        print(f"LOCKED: {exc}", file=sys.stderr)
        return 3
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
