#!/usr/bin/env python3
"""Zero-dependency modular client bundler for Liquid Glass Miami.

Concatenates ordered source modules under `src/client/*.js` into `runtime/client.js`
(or splits `runtime/client.js` into `src/client/*.js` when invoked with `--split-from-bundle`).
Use `--check` in CI / verify.py to assert byte-for-byte parity between `src/client/` and `runtime/client.js`.
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = REPO_ROOT / "src" / "client"
OUT_FILE = REPO_ROOT / "runtime" / "client.js"

# Clean logical module boundaries (matched sequentially on line prefixes when splitting)
SPLIT_MARKERS: list[tuple[str, str | None]] = [
    ("01_core_audio_ost.js", None),
    ("02_base_styles.js", "  function ensureBaseStyles() {"),
    ("03_dom_scanners_state.js", "  function ensureBackdropRoot() {"),
    ("04_hud_thoughts_chaos.js", "  // --- Integrated Liquid Glass Usage Monitor HUD & GitHub Auto-Updater (v8) ---"),
    ("05_studio_panel.js", "  function renderStudio() {"),
    ("06_events_island_boot.js", "  // --- Keep Composer Flowing Continuously While Focused / Typing ---"),
]


def load_modular_source() -> str:
    if not SRC_DIR.is_dir():
        raise FileNotFoundError(f"Missing client source directory: {SRC_DIR}")
    parts = sorted(SRC_DIR.glob("*.js"))
    if not parts:
        raise FileNotFoundError(f"No .js modules found in {SRC_DIR}")
    chunks = [p.read_text(encoding="utf-8") for p in parts]
    return "".join(chunks)


def split_bundle_into_modules() -> int:
    if not OUT_FILE.is_file():
        print(f"[build_client] Missing bundle: {OUT_FILE}", file=sys.stderr)
        return 1
    lines = OUT_FILE.read_text(encoding="utf-8").splitlines(keepends=True)
    cut_indices: list[int] = [0]
    search_from = 0
    for filename, marker in SPLIT_MARKERS[1:]:
        assert marker is not None
        found = -1
        for idx in range(search_from, len(lines)):
            if lines[idx].startswith(marker):
                found = idx
                break
        if found < 0:
            print(f"[build_client] Could not locate split marker for {filename}: {marker!r}", file=sys.stderr)
            return 1
        cut_indices.append(found)
        search_from = found + 1
    cut_indices.append(len(lines))

    SRC_DIR.mkdir(parents=True, exist_ok=True)
    for existing in SRC_DIR.glob("*.js"):
        existing.unlink()

    for i, (filename, _) in enumerate(SPLIT_MARKERS):
        start, end = cut_indices[i], cut_indices[i + 1]
        segment = "".join(lines[start:end])
        target = SRC_DIR / filename
        target.write_text(segment, encoding="utf-8", newline="\n")
        print(f"[build_client] Wrote {target.relative_to(REPO_ROOT)} ({end - start} lines)")
    return 0


def build_bundle(check_only: bool = False) -> int:
    try:
        assembled = load_modular_source()
    except FileNotFoundError as exc:
        print(f"[build_client] ERROR: {exc}", file=sys.stderr)
        return 1

    if check_only:
        if not OUT_FILE.is_file():
            print(f"[build_client] FAILED: {OUT_FILE.relative_to(REPO_ROOT)} does not exist", file=sys.stderr)
            return 1
        current = OUT_FILE.read_text(encoding="utf-8")
        if current != assembled:
            print(
                "[build_client] FAILED: runtime/client.js is out of sync with src/client/*.js "
                "(run `python scripts/build_client.py` to rebuild).",
                file=sys.stderr,
            )
            return 1
        print("[build_client] OK: src/client/*.js matches runtime/client.js byte-for-byte.")
        return 0

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(assembled, encoding="utf-8", newline="\n")
    print(f"[build_client] Built {OUT_FILE.relative_to(REPO_ROOT)} ({len(assembled.splitlines())} lines).")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Build or verify modular runtime/client.js bundle.")
    parser.add_argument("--check", action="store_true", help="Verify src/client/*.js matches runtime/client.js")
    parser.add_argument(
        "--split-from-bundle",
        action="store_true",
        help="Split current runtime/client.js into src/client/*.js modules",
    )
    args = parser.parse_args()
    if args.split_from_bundle:
        return split_bundle_into_modules()
    return build_bundle(check_only=args.check)


if __name__ == "__main__":
    raise SystemExit(main())
