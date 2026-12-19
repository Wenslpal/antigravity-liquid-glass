# Antigravity Liquid Glass BG (Hotline Miami Edition v8)

Dynamic Liquid Glass backdrop, custom photo / GIF / looping video wallpaper engine, integrated **Liquid Glass Usage Monitor HUD**, **1-click GitHub auto-updater**, local OST radio player with low-pass club muffle, 4 profile slots, Focus mode, adaptive stereo Web Audio typing synthesizer, and **Hotline Miami 1 & 2** interactive FX studio for **Google Antigravity**.

## Features

- **Integrated Usage Monitor HUD (`HUD` tab & Topbar Capsule)**:
  - Sleek Liquid Glass topbar pill mirroring `active`, `t/s`, `TTFT`, `context %`, `5h`, and `Weekly` metrics with a frosted glass hover breakdown (`Speed`, `TTFT`, `Avg t/s`, `Step Cost`, Context tokens/cache hit, and budget progress bars).
  - Automatically tracks real local 5h & weekly token/cost budgets when Google Teams Premium hides official `G5h/Gw` percentages (never shows useless `--%`).
  - Optional 1-click toggle to hide the duplicate standalone `usage-monitor` bar while keeping its live sidecar telemetry flowing.
- **1-Click GitHub Auto-Updater**:
  - Checks `Wenslpal/antigravity-liquid-glass` automatically on startup (and on demand via `Upd` / `Check Updates`).
  - Downloads updates atomically while preserving your `data/` media, config, profiles, and optional local HM asset pack — hot-reloads UI instantly for renderer updates, or runs a detached patch & relaunch automatically when `app.asar` hooks change.
- **Liquid Glass & Media Engine**:
  - 3 backdrop modes: **Liquid** (6 animated iridescent presets), **Hybrid** (photo/GIF/MP4/WebM + live liquid aurora), and **Media**.
  - Local `127.0.0.1` HTTP server with `Range` byte streaming for smooth looping MP4/WebM videos and local MP3/OGG/WAV audio.
  - Non-destructive frosted glass surfaces (`backdrop-filter`) for sidebar, chat bars, user bubbles, tooltips, popovers, code blocks, and a hollow masked rotating neon composer rim (zero interior color bleed).
  - Distinct iridescent prism cards for **Pinned**, **Projects**, and **Conversations** sidebar sections.
- **Fluid Liquid Backdrop Trails & Parallax**:
  - Lightweight 0.33x GPU-blurred `<canvas>` with **Liquid Ink**, **Water Ripples**, and **Prism Mist** trails (auto-sleeps when idle) + whisper-smooth mouse parallax.
- **Hotline Miami Interactive Studio (`Mask` & `OST` tabs)**:
  - **10 Masks** (`Richard`, `Tony`, `Biker`, `Rasmus`, `Richter`, `Mark`, `Corey`, `Alex & Ash`, `Dennis`, `Aubrey`) syncing input glow, sparks, sound profile, and shake physics.
  - **Local OST Radio Player (`OST` tab)**: drop any `.mp3`/`.ogg`/`.wav` into `data/media/` to stream right inside Antigravity with Play/Pause/Prev/Next, volume control, and **Club Muffle** (real-time Web Audio low-pass filter).
  - **4 One-Click Profile Slots**: save and recall full theme setups (`Hotline Drive`, `Night Focus`, `Biker Cyber`, `VHS Noir`).
  - **Focus / Work Mode (`Ctrl+Shift+H` or `Focus` button)**: instantly silences FX & sounds to clean glass (and muffles radio) for calls or deep work; press again to restore.
  - **Combo & Score HUD** (triggers cleanly on fast streaks >= 10 keys), **VHS Tape Switch**, **`STAGE CLEAR` Banner**, **Typing BPM Pulse**, **Click Reticle**, and **Hotline Miami Neon Text**.
- **Adaptive Stereo Sound Engine (Web Audio API)**:
  - `Thock Pro`, `Liquid Harp`, `Neon Synth`, `Wood & Rain`, `Model M`, and `Muted` (plus optional local game WAV pack support if you extract assets from your own copy of Hotline Miami).
- **MCP App + Built-in Floating Studio**:
  - Open anytime with **`Ctrl+Shift+B`** (EN/RU layouts) or via the button next to `Settings`, or from Antigravity's Plugins sidebar (**Liquid Glass BG**).

## Quick Install (Windows)

```powershell
git clone https://github.com/Wenslpal/antigravity-liquid-glass.git
cd antigravity-liquid-glass
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

`install.ps1` installs the plugin to `%USERPROFILE%\.gemini\config\plugins\liquid-bg`, creates a clean backup of `app.asar` (`app.asar.liquid-bg-bak`), surgically injects the loader hook (preserving any other existing patches), and relaunches Antigravity.

## Updating

- **Inside Antigravity (Recommended)**: click **`Upd`** in Liquid Glass Studio (or the glowing **`⬆ vX.Y.Z`** pill in the topbar HUD) to download and apply updates automatically.
- **After Antigravity App Updates**:

```powershell
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.gemini\config\plugins\liquid-bg\scripts\reapply.ps1"
```

## Full Rollback / Uninstall

```powershell
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.gemini\config\plugins\liquid-bg\scripts\rollback.ps1"
```

## License

MIT License — Copyright (c) 2026 [Wenslpal](https://github.com/Wenslpal)
