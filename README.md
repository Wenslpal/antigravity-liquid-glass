<p align="center">
  <img src="./assets/banner.svg" alt="Liquid Glass Miami" width="920" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Antigravity-Plugin-00f5ff?style=for-the-badge&labelColor=0b0e18" alt="Antigravity Plugin" />
  <img src="https://img.shields.io/badge/Version-3.2.2-ffbe0b?style=for-the-badge&labelColor=0b0e18" alt="Version 3.2.2" />
  <img src="https://img.shields.io/badge/Windows-PowerShell-ff2a85?style=for-the-badge&labelColor=0b0e18" alt="Windows" />
  <img src="https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge&labelColor=0b0e18" alt="MIT License" />
</p>

<p align="center">
  <b>Liquid Glass Miami</b> turns Google Antigravity into a 144Hz frosted-glass workspace with Hotline Miami energy.<br/>
  Dynamic Island. 1-Click Account Switcher. Live In-Chat Thoughts. Zero bloat.
</p>

---

### What's Inside

| Module | What it does |
| :--- | :--- |
| **Apple Liquid Glass × Miami Dynamic Island** | Smart top-bar pill with a 9-bar audio wave and live status orb. Auto-centers smoothly when toggling the sidebar, drags anywhere with magnetic snap-back, and opens the **Account Switcher** on hover. |
| **1-Click Local Account Vault & Switcher** | Automatically captures DPAPI-encrypted (`CurrentUser`) local snapshots of your Antigravity sessions, shows live `5h / wk` quota bars with auto-reset countdowns, supports `+ Акк` clean logins without revoking tokens, and switches accounts in 1 click with atomic rollback. |
| **Live In-Chat Thoughts & Action Masks** | Native borderless reasoning stream right inside the chat with live action pills (hover for path/command tooltip, click to copy), Hotline combo stopwatch, phase neon bar, and dynamic masks that switch per action (`read / edit / write / cmd / web`) with error/finish reactions. |
| **Liquid Glass & Hotline 3D Typography** | 144Hz GPU-composited frosted glass (including code cards & `Review` bars), 7 animated presets (incl. `Hawaii 85`), photo/GIF/MP4/WebM wallpapers over `127.0.0.1`, clean `::selection` over Hotline 3D headings, and a Minimal Glass Sidebar with mission tags (`HOT / VIP / DEV / OK` + custom right-click tags). |
| **Inline Dual-Pool `5h / wk` Quotas** | Reads Antigravity's native Language Server directly for both Gemini and Claude/GPT pools and displays compact `5h / wk` micro-bars right under the model selector. |
| **Integrated Reasoning Effort Slider** | Built-in Codex/Claude effort slider inside the model picker with 1-click ON/OFF toggle, animation/tick controls, Liquid Glass styling, and upstream GitHub updates. |
| **Spotify-Style Floating OST Player** | Draggable auto-compact glass pill with live Web Audio spectrum, clickable scrub bar, Shuffle, **Club Muffle** (auto-muffles on window blur), and audio-reactive background splashes. |
| **Miami Velvet Stereo Audio & Chaos Engine** | Warm stereo typing engine, Backspace tape-rewind sweep, composer draft auto-save across reloads, Miami Roulette (`dblclick`), and 1-click GitHub auto-updater. |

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
