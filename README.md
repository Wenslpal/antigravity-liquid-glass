<p align="center">
  <img src="./assets/banner.png" alt="liquid glass miami" width="100%" />
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/profile_dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/profile_light.png" />
  <img src="./assets/profile_dark.png" alt="liquid glass miami — @Wenslpal" width="100%" />
</picture>

<p align="left">
  <b>Overview</b> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="#new-in-v380">New in v3.8.0</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="#modules">Modules</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="#shortcuts">Shortcuts</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="#install-windows">Install</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="#update--rollback">Rollback</a>
</p>

---

**Liquid Glass Miami** turns Google Antigravity into a 144Hz GPU-composited frosted-glass environment powered by Hotline Miami telemetry, a zero-lag Dynamic Island, a DPAPI-encrypted 1-click Account Vault, and Web Audio / WebGL2 shaders engineered for zero idle CPU/GPU drain.

---

### New in v3.8.0

| Upgrade | Architecture & 144Hz Discipline |
| :--- | :--- |
| **WebGL2 Liquid Refraction & Caustics** | Fragment shader (`webglCaustics`) rendering live optical caustics and cursor-reactive specular waves at `0.5x` internal resolution (`24–30 fps` cap, auto-halts on `document.hidden` or streaming throttle). |
| **OffscreenCanvas Fluid Trail Worker** | Moves pointer trail rendering off the main UI thread onto a dedicated `OffscreenCanvas` Web Worker so heavy React chat diffs never drop cursor smoothness. |
| **Dynamic Island Mission Telemetry** | Live sub-line under the Island wave displaying active agent tool ops (`READ / EDIT / CMD / WEB`), mission elapsed timer, and an instant 240ms crimson VHS chromatic-aberration pulse on tool failure. |
| **WPM Velocity Input Rim** | Keystroke cadence tracker drives a GPU-only `opacity` rim glow (`--ag-lbg-wpm-heat`) around the chat composer that shifts smoothly from cyan glass to Hotline magenta at peak typing speed. |
| **Spring Slot Wipe Preview (`Peek`)** | Hold `Peek` on any Studio slot card or press `Ctrl + Alt + Shift + 1..4` to preview another theme profile via a smooth radial clip-path wipe (`clip-path` / `opacity`) and snap back cleanly on release. |
| **Byte-Offset Push Thoughts Stream** | Replaces periodic polling with `fs.watch` + incremental byte-offset delta reads (`liquid-bg:thoughts-pushed`), pushing live RU-translated reasoning steps into chat with sub-20ms latency. |
| **Dual-Deck OST Crossfade & Alert Ducking** | Two-deck Web Audio gain crossfader (`2.2s` smooth DJ transitions between tracks) plus automatic low-pass `900 Hz` ducking (`duckOstForAlert`) whenever mission completion or quota alerts chime. |
| **Workspace Auto-Profile & Dual-Buffer Wallpapers** | Maps workspace folder paths (`workspaceRules`) directly to saved slots (`1..4`) on launch and crossfades photo/GIF/MP4/WebM wallpapers across dual DOM buffers without white flashes. |

---

### Modules

| Module | What it does |
| :--- | :--- |
| **Dynamic Island HUD** | Top-bar glass pill with a 9-bar audio wave, live status orb, mission telemetry, wheel volume (`Wheel`), track skip (`Shift + Wheel`), and middle-click Play/Pause. Smoothly re-centers around sidebar toggles and opens the **Account Switcher** on hover. |
| **1-Click Local Account Vault** | Captures DPAPI-encrypted (`CurrentUser`) local session snapshots, displays live `5h / wk` quota bars with reset countdowns, supports clean `+ Acc` sign-ins without token revocation, and switches accounts in 1 click with atomic rollback. |
| **Live In-Chat Thoughts & Action Masks** | Borderless reasoning stream inside chat with interactive action pills (hover to inspect path/command, click to copy), Hotline combo stopwatch, phase bar, and context-reactive masks (`read / edit / write / cmd / web`). |
| **144Hz Frosted Glass & 3D Typography** | Strict two-phase Read/Write DOM scanners, zero `MutationObserver` synchronous layout, 3D Hero Greeting parallax, 7 animated presets (incl. `Hawaii 85`), local loopback media streaming (`127.0.0.1`), and Minimal Glass Sidebar tags (`HOT / VIP / DEV / OK`). |
| **Inline Dual-Pool `5h / wk` Quotas** | Queries Antigravity's local Language Server directly for both Gemini and Claude/GPT pools and renders compact `5h / wk` micro-bars under the model selector. |
| **Integrated Reasoning Effort Slider** | Native Codex/Claude reasoning effort slider embedded inside the model picker with 1-click toggle, tick audio feedback, Liquid Glass styling, and upstream GitHub sync. |
| **Floating OST Radio & Club Muffle** | Draggable auto-compact glass player with Web Audio spectrum analyzer, scrub bar, Shuffle, **Club Muffle** (`window.blur` low-pass filter), and audio-reactive background splashes. |
| **Miami Velvet Stereo Audio & Studio** | Pooled zero-allocation Web Audio stereo typing engine, Backspace tape-rewind sweep, composer draft persistence across reloads, Miami Roulette (`dblclick`), and 1-click GitHub updater. |

---

### Shortcuts

- **`Ctrl + Shift + B`** — Open / close **Liquid Glass Miami** Studio (EN & RU keyboard layouts)
- **`Ctrl + Shift + H`** — **Focus Mode** (clean glass, mutes typing FX, muffles OST)
- **`Ctrl + Alt + 1..4`** — Switch saved profile slots (`Hotline Drive`, `Night Focus`, `Biker Cyber`, `VHS Noir`)
- **`Ctrl + Alt + Shift + 1..4`** — **Hold-to-Peek** spring radial wipe preview of slot `1..4`
- **Dynamic Island Pointer Controls** — `Wheel` adjusts OST volume &bull; `Shift + Wheel` switches tracks &bull; `Middle-Click` toggles Play/Pause

---

### Install (Windows)

```powershell
git clone https://github.com/Wenslpal/antigravity-liquid-glass.git
cd antigravity-liquid-glass
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

Creates an automatic clean backup (`app.asar.liquid-bg-bak`), injects main/preload hooks without disturbing neighboring patches, syncs runtime assets to `~/.gemini/config/plugins/liquid-bg`, and relaunches Antigravity.

---

### Update & Rollback

- **In-App Auto-Update:** open Studio (`Ctrl + Shift + B`) and click **`Upd`** (or click the topbar update pill when a new release is detected).
- **Re-apply after an Antigravity IDE update:**
  ```powershell
  powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.gemini\config\plugins\liquid-bg\scripts\reapply.ps1"
  ```
- **Clean uninstall & restore stock `app.asar`:**
  ```powershell
  powershell -ExecutionPolicy Bypass -File "$env:USERPROFILE\.gemini\config\plugins\liquid-bg\scripts\rollback.ps1"
  ```

---

<p align="left">
  <img src="https://img.shields.io/badge/Antigravity-Plugin-f1f1f1?style=flat-square&labelColor=18181b&color=27272a" alt="Antigravity Plugin" />
  <img src="https://img.shields.io/badge/Version-3.8.0-f1f1f1?style=flat-square&labelColor=18181b&color=27272a" alt="Version 3.8.0" />
  <img src="https://img.shields.io/badge/Engine-144Hz_WebGL2-f1f1f1?style=flat-square&labelColor=18181b&color=27272a" alt="144Hz WebGL2" />
  <img src="https://img.shields.io/badge/Platform-Windows-f1f1f1?style=flat-square&labelColor=18181b&color=27272a" alt="Windows" />
  <img src="https://img.shields.io/badge/License-MIT-f1f1f1?style=flat-square&labelColor=18181b&color=27272a" alt="MIT License" />
</p>

<p align="left">
  Built by <a href="https://github.com/Wenslpal"><b>@Wenslpal</b></a> &bull; MIT License
</p>
