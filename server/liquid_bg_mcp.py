"""MCP App server for Antigravity Liquid Glass BG Studio."""

from __future__ import annotations

import base64
import json
import os
import re
import shutil
import subprocess
import time
from pathlib import Path
from typing import Any

from mcp.server.mcpserver import MCPServer

PLUGIN_ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = PLUGIN_ROOT / "data"
MEDIA_DIR = DATA_DIR / "media"
CONFIG_PATH = DATA_DIR / "config.json"
PANEL_HTML_PATH = PLUGIN_ROOT / "ui" / "panel.html"

APP_URI = "ui://liquid-bg/panel.html"

SUPPORTED_EXTS = {
    ".png": "image",
    ".jpg": "image",
    ".jpeg": "image",
    ".webp": "image",
    ".avif": "image",
    ".gif": "gif",
    ".mp4": "video",
    ".webm": "video",
    ".mov": "video",
    ".m4v": "video",
}

DEFAULT_CONFIG: dict[str, Any] = {
    "enabled": True,
    "mode": "liquid",
    "preset": "aurora-glass",
    "mediaFile": "",
    "mediaType": "none",
    "mediaBlur": 18,
    "mediaOpacity": 0.72,
    "mediaScale": 1.06,
    "mediaBrightness": 0.85,
    "mediaSaturation": 1.25,
    "glassBlur": 16,
    "glassSaturation": 1.45,
    "surfaceOpacity": 0.58,
    "scrimOpacity": 0.28,
    "iridescence": 0.55,
    "animSpeed": 1.0,
    "videoMuted": True,
    "videoSpeed": 1.0,
    "showFab": True,
    "chatFontSize": 16,
    "textStyle": "hotline",
    "hotlineSway": True,
    "hotlineUnderline": True,
    "hmTextJitter": True,
    "heroHudLine": True,
    "analogOptics": True,
    "sidebarGlow": True,
    "minimalSidebar": True,
    "compactMetaRows": True,
    "sidebarTagsEnabled": False,
    "sidebarRadarEnabled": False,
    "typingFx": True,
    "composerAlwaysGlow": True,
    "velocityRim": True,
    "codeGlassGlint": True,
    "webglCaustics": True,
    "trailMode": "fluid",
    "trailIntensity": 0.52,
    "trailSize": 95,
    "trailDecay": 0.048,
    "soundPack": "velvet",
    "soundVolume": 0.24,
    "dynamicAudio": True,
    "uiSounds": True,
    "hmMask": "richard",
    "hmCombo": True,
    "hmVhs": True,
    "hmStageClear": True,
    "hmBpmPulse": True,
    "hmReticle": False,
    "hmShake": True,
    "hmScanlines": False,
    "hmScorePopups": True,
    "hmPalmParallax": False,
    "hmRankGrade": True,
    "hawaiiEdges": False,
    "miamiCycle": False,
    "beatPulseEnabled": True,
    "ostVolume": 0.25,
    "ostLastTrack": "",
    "ostLastTime": 0,
    "ostWasPlaying": False,
    "ostAutoMuffleOnBlur": True,
    "ostRepeatOne": False,
    "ostFavorites": [],
    "ostFavOnly": False,
    "ostCrossfade": True,
    "ostAutoBindTrack": True,
    "ostMaskTracks": {},
    "focusMode": False,
    "usageHud": False,
    "inlineQuotaBar": True,
    "hideExternalUsageBar": True,
    "usageWeeklyTokenBudget": 150000000,
    "usageWeeklyCostBudget": 100,
    "autoCheckUpdates": True,
    "effortSliderEnabled": True,
    "effortMotion": "full",
    "effortTicks": "highlight",
    "effortAutoUpdate": True,
    "inlineThoughtsEnabled": True,
    "inlineThoughtsRu": True,
    "thoughtsRainbow": True,
    "miniPlayerEnabled": True,
    "miniPlayerPinned": False,
    "ostShuffle": False,
    "ostMuffled": False,
    "audioReactive": True,
    "chaosMode": True,
    "mascotWhispers": True,
    "mascotPersonality": True,
    "afkDriftEnabled": True,
    "answeringMachineEnabled": True,
    "smartTextDodge": True,
    "dynamicIsland": True,
    "islandTelemetry": True,
    "islandPos": None,
    "showAccountName": True,
    "showClaudeQuotasInMenu": False,
    "maskAccountEmails": False,
    "accountMenuSort": "recent",
    "islandMasksCollapsed": True,
    "islandLastTab": "acc",
    "notifyAgentDone": True,
    "notifyAgentDesktopToast": False,
    "notifyAgentUnmuffle": True,
    "pomoAutoFocus": True,
    "autoReloadOnTrigger": True,
    "bubbleStyle": "miami",
    "fabCompact": False,
    "studioTab": "backdrop",
    "studioOpen": False,
    "studioPos": None,
    "autoProjectProfile": False,
    "activeSlot": 0,
    "profiles": {},
    "focusSnapshot": None,
    "projectRules": {
        "1": "hotline,liquid,miami,game",
        "2": "work,prod,review,audit,ida,reverse",
        "3": "cyber,biker,net,bot",
        "4": "noir,vhs,night",
    },
    "fabPos": None,
    "playerPos": None,
    "updatedAt": 0,
}


def _ensure_dirs() -> None:
    MEDIA_DIR.mkdir(parents=True, exist_ok=True)


def _detect_media_type(filename: str) -> str:
    ext = Path(filename).suffix.lower()
    return SUPPORTED_EXTS.get(ext, "none")


def _sanitize_name(raw_name: str) -> str:
    base = Path(raw_name).name
    cleaned = re.sub(r"[^a-zA-Z0-9._-]", "_", base)
    return cleaned or f"media_{int(time.time())}.png"


def _read_config() -> dict[str, Any]:
    _ensure_dirs()
    if not CONFIG_PATH.exists():
        initial = {**DEFAULT_CONFIG, "updatedAt": int(time.time() * 1000)}
        CONFIG_PATH.write_text(json.dumps(initial, indent=2), encoding="utf-8")
        return initial
    try:
        parsed = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
        if isinstance(parsed, dict):
            return {**DEFAULT_CONFIG, **parsed}
    except Exception:
        pass
    return dict(DEFAULT_CONFIG)


def _write_config(patch: dict[str, Any]) -> dict[str, Any]:
    _ensure_dirs()
    cur = _read_config()
    safe_patch = patch if isinstance(patch, dict) else {}
    nxt = {**cur, **safe_patch, "updatedAt": int(time.time() * 1000)}
    raw_mf = nxt.get("mediaFile")
    mf = raw_mf.strip() if isinstance(raw_mf, str) else ""
    if mf:
        nxt["mediaFile"] = Path(mf).name
        nxt["mediaType"] = _detect_media_type(nxt["mediaFile"])
        if nxt["mediaType"] == "none":
            nxt["mediaFile"] = ""
    else:
        nxt["mediaFile"] = ""
        nxt["mediaType"] = "none"
    tmp = CONFIG_PATH.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(nxt, indent=2), encoding="utf-8")
    os.replace(tmp, CONFIG_PATH)
    return nxt


def _list_media() -> list[dict[str, Any]]:
    _ensure_dirs()
    items: list[dict[str, Any]] = []
    for entry in MEDIA_DIR.iterdir():
        if not entry.is_file():
            continue
        mtype = _detect_media_type(entry.name)
        if mtype == "none":
            continue
        st = entry.stat()
        items.append({
            "name": entry.name,
            "type": mtype,
            "size": st.st_size,
            "mtime": int(st.st_mtime * 1000),
        })
    items.sort(key=lambda x: x["mtime"], reverse=True)
    return items


def _state_payload() -> dict[str, Any]:
    return {
        "config": _read_config(),
        "mediaList": _list_media(),
        "mediaDir": str(MEDIA_DIR),
    }


mcp = MCPServer("liquid-bg-studio")

PANE_META = {
    "ui": {"resourceUri": APP_URI},
    "com.google.antigravity/ui": {
        "entrypoints": [
            {"type": "aux_pane", "title": "Liquid Glass Miami"},
            {"type": "global", "title": "Liquid Glass Miami"},
        ]
    },
}

APP_ONLY_META = {"ui": {"visibility": ["app"]}}


@mcp.resource(
    APP_URI,
    name="Liquid Glass BG Studio",
    mime_type="text/html;profile=mcp-app",
    meta={"ui": {"prefersBorder": False}},
)
def panel_html() -> str:
    return PANEL_HTML_PATH.read_text(encoding="utf-8")


@mcp.tool(
    name="open_studio",
    title="Liquid Glass Miami",
    description="Open Liquid Glass Miami studio to customize Antigravity's dynamic liquid-glass blur, wallpapers, audio-reactive Hotline Miami FX, OST player, and Usage HUD.",
    meta=PANE_META,
    structured_output=True,
)
def open_studio() -> dict[str, Any]:
    return _state_payload()


@mcp.tool(
    name="set_background",
    title="Set Antigravity background",
    description="Update Antigravity Liquid Glass BG settings or assign a local photo/GIF/video path.",
    structured_output=True,
)
def set_background(
    enabled: bool | None = None,
    mode: str | None = None,
    preset: str | None = None,
    media_path: str | None = None,
    glass_blur: float | None = None,
    media_blur: float | None = None,
    surface_opacity: float | None = None,
    iridescence: float | None = None,
    scrim_opacity: float | None = None,
    anim_speed: float | None = None,
) -> dict[str, Any]:
    patch: dict[str, Any] = {}
    if enabled is not None:
        patch["enabled"] = bool(enabled)
    if mode in ("liquid", "media", "hybrid"):
        patch["mode"] = mode
    if preset in ("aurora-glass", "hotline-neon", "hawaii-85", "obsidian-prism", "ocean-silk", "sunset-vapor", "emerald-mist"):
        patch["preset"] = preset
    if glass_blur is not None:
        patch["glassBlur"] = max(0.0, min(48.0, float(glass_blur)))
    if media_blur is not None:
        patch["mediaBlur"] = max(0.0, min(60.0, float(media_blur)))
    if surface_opacity is not None:
        patch["surfaceOpacity"] = max(0.15, min(0.95, float(surface_opacity)))
    if iridescence is not None:
        patch["iridescence"] = max(0.0, min(1.0, float(iridescence)))
    if scrim_opacity is not None:
        patch["scrimOpacity"] = max(0.0, min(0.85, float(scrim_opacity)))
    if anim_speed is not None:
        patch["animSpeed"] = max(0.2, min(3.0, float(anim_speed)))

    if media_path:
        src = Path(media_path)
        if not src.exists() or not src.is_file():
            raise ValueError(f"Media file not found: {media_path}")
        if _detect_media_type(src.name) == "none":
            raise ValueError(f"Unsupported media extension: {src.suffix}")
        _ensure_dirs()
        dest_name = _sanitize_name(src.name)
        dest = MEDIA_DIR / dest_name
        if src.resolve() != dest.resolve():
            shutil.copy2(src, dest)
        patch["mediaFile"] = dest_name
        patch.setdefault("mode", "hybrid")
        patch.setdefault("enabled", True)

    _write_config(patch)
    return _state_payload()


@mcp.tool(name="app_get_state", meta=APP_ONLY_META, structured_output=True)
def app_get_state() -> dict[str, Any]:
    return _state_payload()


@mcp.tool(name="app_save_config", meta=APP_ONLY_META, structured_output=True)
def app_save_config(patch: dict[str, Any]) -> dict[str, Any]:
    _write_config(patch)
    return _state_payload()


@mcp.tool(name="app_pick_media", meta=APP_ONLY_META, structured_output=True)
def app_pick_media() -> dict[str, Any]:
    ps_script = (
        "Add-Type -AssemblyName System.Windows.Forms; "
        "$d = New-Object System.Windows.Forms.OpenFileDialog; "
        "$d.Title = 'Select Background Photo, GIF, or Video'; "
        "$d.Filter = 'Media (*.png;*.jpg;*.jpeg;*.webp;*.avif;*.gif;*.mp4;*.webm;*.mov;*.m4v)|*.png;*.jpg;*.jpeg;*.webp;*.avif;*.gif;*.mp4;*.webm;*.mov;*.m4v|All (*.*)|*.*'; "
        "if ($d.ShowDialog() -eq 'OK') { Write-Output $d.FileName }"
    )
    proc = subprocess.run(
        ["powershell", "-NoProfile", "-STA", "-Command", ps_script],
        capture_output=True,
        text=True,
        timeout=120,
        check=False,
    )
    chosen = proc.stdout.strip()
    if not chosen:
        return {"canceled": True, **_state_payload()}
    src = Path(chosen)
    if not src.exists() or _detect_media_type(src.name) == "none":
        return {"error": f"Unsupported file: {chosen}", **_state_payload()}
    _ensure_dirs()
    dest_name = _sanitize_name(src.name)
    dest = MEDIA_DIR / dest_name
    if src.resolve() != dest.resolve():
        shutil.copy2(src, dest)
    cur = _read_config()
    next_mode = "hybrid" if cur.get("mode") == "liquid" else cur.get("mode", "hybrid")
    _write_config({"enabled": True, "mode": next_mode, "mediaFile": dest_name})
    return {"canceled": False, **_state_payload()}


@mcp.tool(name="app_upload_media", meta=APP_ONLY_META, structured_output=True)
def app_upload_media(filename: str, data_base64: str) -> dict[str, Any]:
    safe_name = _sanitize_name(filename)
    if _detect_media_type(safe_name) == "none":
        raise ValueError(f"Unsupported media file: {filename}")
    _ensure_dirs()
    raw = base64.b64decode(data_base64)
    (MEDIA_DIR / safe_name).write_bytes(raw)
    cur = _read_config()
    next_mode = "hybrid" if cur.get("mode") == "liquid" else cur.get("mode", "hybrid")
    _write_config({"enabled": True, "mode": next_mode, "mediaFile": safe_name})
    return _state_payload()


@mcp.tool(name="app_delete_media", meta=APP_ONLY_META, structured_output=True)
def app_delete_media(filename: str) -> dict[str, Any]:
    safe_name = Path(filename).name
    target = MEDIA_DIR / safe_name
    if safe_name and target.exists() and target.is_file():
        target.unlink()
    cur = _read_config()
    if cur.get("mediaFile") == safe_name:
        _write_config({"mediaFile": "", "mode": "liquid"})
    return _state_payload()


if __name__ == "__main__":
    mcp.run(transport="stdio")
