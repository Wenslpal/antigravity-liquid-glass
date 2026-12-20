<p align="center">
  <img src="./assets/banner.svg" alt="Liquid Glass Miami" width="920" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Antigravity-Plugin-00f5ff?style=for-the-badge&labelColor=0b0e18" alt="Antigravity Plugin" />
  <img src="https://img.shields.io/badge/Windows-PowerShell-ff2a85?style=for-the-badge&labelColor=0b0e18" alt="Windows" />
  <img src="https://img.shields.io/badge/Auto--Updater-1--Click-ffe600?style=for-the-badge&labelColor=0b0e18" alt="Auto-Updater" />
  <img src="https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge&labelColor=0b0e18" alt="MIT License" />
</p>

<p align="center">
  <b>Liquid Glass Miami</b> turns Google Antigravity into a living frosted-glass workspace with Hotline Miami energy.<br/>
  Zero bloat. Instant scroll. Real audio reactivity. Toggle every effect in one click.
</p>

---

### What's Inside

| Module | What it does |
| :--- | :--- |
| **Liquid Glass & Real 3D Text** | 144Hz GPU-composited frosted glass (including code cards & diff review bars), 6 animated aurora presets, photo/GIF/MP4/WebM wallpapers over `127.0.0.1`, and true 3-layer Z-depth Hotline 3D headings with a stationary neon laser bar. |
| **Inline Hotline 5h/Wk Quota Pill** | Reads Antigravity's native Language Server directly (no standalone usage-monitor needed) and renders a compact Hotline Miami `5H / WK` mini-bar right beside your model selector. |
| **Integrated Reasoning Effort Slider** | Built-in physical Codex/Claude effort slider inside the model picker with 1-click ON/OFF toggle, animation/tick controls, Liquid Glass styling, and automatic upstream GitHub updates. |
| **Spotify-Style Floating OST Player** | Draggable auto-compact glass pill that expands on hover with a live 10-bar Web Audio spectrum, clickable scrub bar, Shuffle, and **Club Muffle** low-pass filter. |
| **Audio-Reactive Visuals** | Real-time `AnalyserNode` FFT makes background orbs, glass composer rim, fluid splashes, and the mascot bubble pulse with the bassline. |
| **50 Blessings AI Mission Feed** | Auto-opening draggable live panel showing what the AI is thinking and doing right now (steps, speed, timer, clean action log) — auto-hides when done, or pin/hide anytime. |
| **Miami Velvet Stereo Audio** | Studio-filtered warm typing engine with stereo key imaging, descending tape-rewind Backspace sweep, smooth combo blooms, and 8 switchable packs. |
| **Draggable Mascot & Chaos Engine** | Translucent glass mascot pill with live status dot, account badge, and hover quick-actions (OST / Focus / Surprise) — drag anywhere (position saved) or enable the toggleable **Chaos Engine**. |
| **Optional Usage HUD & Auto-Updater** | Toggleable glass topbar telemetry (`active`, `t/s`, `TTFT`, `ctx%`, `5h`, `Weekly`) and **1-click GitHub auto-update** that preserves your media, config, and local packs. |

---

### Shortcuts

- **`Ctrl + Shift + B`** — Open / close **Liquid Glass Miami** studio (EN & RU layouts)
- **`Ctrl + Shift + H`** — **Focus Mode** (instant clean glass, mutes FX, muffles OST)
- **`Ctrl + Alt + 1..4`** — Switch saved profile slots (`Hotline Drive`, `Night Focus`, `Biker Cyber`, `VHS Noir`)

---

### Install (Windows)

```powershell
git clone https://github.com/Wenslpal/antigravity-liquid-glass.git
cd antigravity-liquid-glass
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

Backs up `app.asar` cleanly (`app.asar.liquid-bg-bak`), injects hooks surgically without disturbing other patches, and relaunches Antigravity.

---

### Update & Rollback

- **Inside Antigravity:** click **`Upd`** in Studio (or the glowing **`⬆`** badge in the topbar HUD).
- **After Antigravity updates:**
  ```powershell
  powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.gemini\config\plugins\liquid-bg\scripts\reapply.ps1"
  ```
- **Clean uninstall:**
  ```powershell
  powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.gemini\config\plugins\liquid-bg\scripts\rollback.ps1"
  ```

---

<p align="center">
  Built by <a href="https://github.com/Wenslpal"><b>Wenslpal</b></a> &bull; MIT License
</p>
