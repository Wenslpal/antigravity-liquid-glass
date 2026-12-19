# Antigravity Liquid Glass BG (Hotline Miami Edition)

Dynamic Liquid Glass backdrop, custom photo / GIF / looping video wallpaper engine, adaptive stereo Web Audio typing synthesizer, and **Hotline Miami 1 & 2** interactive FX studio for **Google Antigravity**.

## Features

- **Liquid Glass & Media Engine**:
  - 3 backdrop modes: **Liquid** (6 animated iridescent presets), **Hybrid** (photo/GIF/MP4/WebM + live liquid aurora), and **Media**.
  - Local `127.0.0.1` HTTP media server with `Range` byte streaming for smooth looping MP4/WebM videos.
  - Non-destructive frosted glass surfaces (`backdrop-filter`) for sidebar, chat bars, user bubbles, tooltips, and code blocks.
  - Distinct iridescent prism cards for **Pinned**, **Projects**, and **Conversations** sidebar sections.
- **Fluid Liquid Backdrop Trails**:
  - 60fps half-res GPU-blurred `<canvas>` with **Liquid Ink**, **Water Ripples**, and **Prism Mist** trails (auto-sleeps when idle).
- **Hotline Miami Interactive Studio (`Hotline` tab)**:
  - **5 Interactive Masks**: `Richard`, `Tony` (heavy screen-shake + sub-bass punch), `Biker`, `Rasmus`, `Richter` (dark VHS noir + CRT scanlines).
  - **3D Combo Counter & Score HUD** (`x14 COMBO!` + session PTS + cash-in burst on `Enter`).
  - **VHS Tape Switch** glitch transition (`PLAY ▶` / `SCENE XX`) when switching conversations.
  - **`STAGE CLEAR` + Rank Banner** (`S` / `A+`) when the agent completes a turn.
  - **Typing BPM Pulse**, **Spinning Click Reticle**, and **Hotline Miami 2 3D Text & Neon Underlines**.
- **Adaptive Stereo Sound Engine (Web Audio API, zero audio files)**:
  - `Thock Pro`, `Liquid Harp`, `Neon Synth`, `Wood & Rain`, `Model M`, and `Muted` with left/right stereo panning and dynamic combo resonance.
- **MCP App + Built-in Floating Studio**:
  - Open anytime with **`Ctrl+Shift+B`** (works on EN/RU layouts) or via the glass pill next to `Settings`, or from Antigravity's Plugins sidebar (**Liquid Glass BG**).

## Quick Install (Windows)

```powershell
git clone https://github.com/Wenslpal/antigravity-liquid-glass.git
cd antigravity-liquid-glass
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

`install.ps1` copies the plugin to `%USERPROFILE%\.gemini\config\plugins\liquid-bg`, creates a clean backup of `app.asar` (`app.asar.liquid-bg-bak`), surgically injects the loader hook (preserving any other existing patches), and relaunches Antigravity.

## Updating After Antigravity Auto-Updates

```powershell
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.gemini\config\plugins\liquid-bg\scripts\reapply.ps1"
```

## Full Rollback / Uninstall

```powershell
powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.gemini\config\plugins\liquid-bg\scripts\rollback.ps1"
```

## License

MIT License — Copyright (c) 2026 [Wenslpal](https://github.com/Wenslpal)
