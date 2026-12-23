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


def read_asar_header(asar_path: Path) -> tuple[dict[str, Any], int]:
    with asar_path.open("rb") as f:
        hdr = f.read(16)
        if len(hdr) < 16:
            raise ValueError("Invalid ASAR archive (too small)")
        _, header_size, _, json_len = struct.unpack("<IIII", hdr)
        meta_bytes = f.read(json_len)
        if len(meta_bytes) < json_len:
            raise ValueError("Invalid ASAR archive (truncated header)")
    meta = json.loads(meta_bytes.decode("utf-8"))
    base_offset = 8 + header_size
    return meta, base_offset


def get_node(meta: dict[str, Any], rel_path: str) -> dict[str, Any]:
    node = meta
    for part in rel_path.split("/"):
        files = node.get("files")
        if not isinstance(files, dict) or part not in files:
            raise KeyError(f"Missing {rel_path} in app.asar")
        node = files[part]
    return node


def read_entry(asar_path: Path, meta: dict[str, Any], base_offset: int, rel_path: str) -> bytes:
    node = get_node(meta, rel_path)
    if node.get("unpacked"):
        raise ValueError(f"Entry {rel_path} is unpacked")
    off = base_offset + int(node["offset"])
    sz = int(node["size"])
    with asar_path.open("rb") as f:
        f.seek(off)
        return f.read(sz)


def strip_block(text: str, markers: tuple[str, str]) -> str:
    start_m, end_m = markers
    pattern = re.compile(
        r"\r?\n?" + re.escape(start_m) + r".*?" + re.escape(end_m) + r"\r?\n?",
        re.DOTALL,
    )
    return pattern.sub("\n", text).rstrip() + "\n"


def has_block(text: str, markers: tuple[str, str]) -> bool:
    return markers[0] in text and markers[1] in text


def _copy_range(src_f: Any, dst_f: Any, offset: int, size: int, buf_size: int = 1024 * 1024) -> None:
    src_f.seek(offset)
    remaining = size
    while remaining > 0:
        chunk = src_f.read(min(buf_size, remaining))
        if not chunk:
            raise EOFError(f"Unexpected EOF while streaming ASAR entry at offset {offset}")
        dst_f.write(chunk)
        remaining -= len(chunk)


def repack_asar(
    src_asar_path: Path,
    meta: dict[str, Any],
    base_offset: int,
    replacements: dict[str, bytes],
    out_path: Path,
) -> None:
    new_meta = copy.deepcopy(meta)
    # List of (is_replacement, payload_or_src_offset, size)
    write_plan: list[tuple[bool, bytes | int, int]] = []
    cur_offset = 0

    def walk_and_plan(node: dict[str, Any], prefix: str = "") -> None:
        nonlocal cur_offset
        files = node.get("files")
        if not isinstance(files, dict):
            return
        for name, entry in files.items():
            rel = f"{prefix}/{name}" if prefix else name
            if "files" in entry:
                walk_and_plan(entry, rel)
            elif entry.get("unpacked") or "link" in entry:
                continue
            else:
                if rel in replacements:
                    data = replacements[rel]
                    entry["offset"] = str(cur_offset)
                    entry["size"] = len(data)
                    # Remove integrity ONLY for genuinely modified entries (preserve original integrity elsewhere!)
                    if "integrity" in entry:
                        del entry["integrity"]
                    write_plan.append((True, data, len(data)))
                    cur_offset += len(data)
                else:
                    old_off = base_offset + int(entry["offset"])
                    old_sz = int(entry["size"])
                    entry["offset"] = str(cur_offset)
                    write_plan.append((False, old_off, old_sz))
                    cur_offset += old_sz

    walk_and_plan(new_meta)

    json_bytes = json.dumps(new_meta, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    pad_len = (4 - (len(json_bytes) % 4)) % 4
    padded_json = json_bytes + (b"\x00" * pad_len)

    header_size = 8 + len(padded_json)
    size_field = 4 + len(padded_json)
    prefix_header = struct.pack("<IIII", 4, header_size, size_field, len(json_bytes))

    tmp_path = out_path.with_suffix(".asar.liquid-tmp")
    with src_asar_path.open("rb") as src_f, tmp_path.open("wb") as dst_f:
        dst_f.write(prefix_header)
        dst_f.write(padded_json)
        for is_repl, src_or_bytes, sz in write_plan:
            if is_repl:
                assert isinstance(src_or_bytes, (bytes, bytearray))
                dst_f.write(src_or_bytes)
            else:
                assert isinstance(src_or_bytes, int)
                _copy_range(src_f, dst_f, src_or_bytes, sz)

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
    meta, base_offset = read_asar_header(asar_path)
    main_js = read_entry(asar_path, meta, base_offset, "dist/main.js").decode("utf-8", errors="replace")
    preload_js = read_entry(asar_path, meta, base_offset, "dist/preload.js").decode("utf-8", errors="replace")
    m = has_block(main_js, MAIN_MARKERS)
    p = has_block(preload_js, PRELOAD_MARKERS)
    print(json.dumps({"asar": str(asar_path), "mainPatched": m, "preloadPatched": p, "active": m and p}, indent=2))
    return 0


def cmd_apply(asar_path: Path, backup: bool, strip_legacy_effort: bool = True) -> int:
    if not MAIN_HOOK_PATH.exists() or not PRELOAD_HOOK_PATH.exists():
        print("Error: hook files not found under plugin runtime/", file=sys.stderr)
        return 2

    meta, base_offset = read_asar_header(asar_path)
    main_js = read_entry(asar_path, meta, base_offset, "dist/main.js").decode("utf-8")
    preload_js = read_entry(asar_path, meta, base_offset, "dist/preload.js").decode("utf-8")

    if backup:
        bak_path = asar_path.with_suffix(".asar.liquid-bg-bak")
        is_clean_asar = not has_block(main_js, MAIN_MARKERS) and not has_block(preload_js, PRELOAD_MARKERS)
        if not bak_path.exists() or is_clean_asar:
            tmp_bak = asar_path.with_suffix(".asar.liquid-bg-bak.tmp")
            shutil.copy2(asar_path, tmp_bak)
            os.replace(tmp_bak, bak_path)
            print(f"{'Updated' if is_clean_asar else 'Created'} clean backup: {bak_path}")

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
        asar_path,
        meta,
        base_offset,
        {"dist/main.js": new_main, "dist/preload.js": new_preload},
        asar_path,
    )
    print(f"Patched successfully: {asar_path} ({datetime.datetime.now().isoformat(timespec='seconds')})")
    return 0


def cmd_rollback(asar_path: Path, preserve_third_party: bool = False) -> int:
    meta, base_offset = read_asar_header(asar_path)
    main_js = read_entry(asar_path, meta, base_offset, "dist/main.js").decode("utf-8")
    preload_js = read_entry(asar_path, meta, base_offset, "dist/preload.js").decode("utf-8")

    has_hooks = has_block(main_js, MAIN_MARKERS) or has_block(preload_js, PRELOAD_MARKERS)
    new_main_str = strip_block(main_js, MAIN_MARKERS)
    new_preload_str = strip_block(preload_js, PRELOAD_MARKERS)

    bak_path = asar_path.with_suffix(".asar.liquid-bg-bak")
    if bak_path.exists():
        try:
            bak_meta, bak_base = read_asar_header(bak_path)
            bak_main = read_entry(bak_path, bak_meta, bak_base, "dist/main.js").decode("utf-8")
            bak_preload = read_entry(bak_path, bak_meta, bak_base, "dist/preload.js").decode("utf-8")
            matches_backup = (
                new_main_str.strip() == bak_main.strip()
                and new_preload_str.strip() == bak_preload.strip()
            )
            if matches_backup:
                tmp_restore = asar_path.with_suffix(".asar.liquid-restore-tmp")
                shutil.copy2(bak_path, tmp_restore)
                os.replace(tmp_restore, asar_path)
                print(f"Restored clean original backup cleanly to: {asar_path}")
                return 0
            print("Backup belongs to a different IDE version or third-party patches are present; using surgical hook strip...")
        except Exception as exc:
            print(f"Backup validation skipped ({exc}), falling back to surgical hook strip...", file=sys.stderr)

    if not has_hooks:
        print("No Liquid BG hooks found in app.asar; nothing to remove.")
        return 0

    repack_asar(
        asar_path,
        meta,
        base_offset,
        {"dist/main.js": new_main_str.encode("utf-8"), "dist/preload.js": new_preload_str.encode("utf-8")},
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
    parser.add_argument("--preserve-third-party", action="store_true")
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
            return cmd_rollback(args.asar, preserve_third_party=args.preserve_third_party)
    except PermissionError as exc:
        print(f"LOCKED: {exc}", file=sys.stderr)
        return 3
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
