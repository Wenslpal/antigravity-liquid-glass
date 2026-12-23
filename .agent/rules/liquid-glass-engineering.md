---
trigger: always_on
description: Local engineering invariants, 144Hz renderer discipline, Electron IPC safety, and verification gate for antigravity-liquid-glass.
---

# Liquid Glass Miami — Local Engineering Rules

These rules apply strictly to the `antigravity-liquid-glass` repository and govern all code changes, audits, and syncs between this repo and the live plugin copy (`~/.gemini/config/plugins/liquid-bg`).

## 1. 144Hz Renderer & React DOM Safety (`runtime/client.js`)
- **Never mutate React-owned DOM**: Do NOT modify `textContent` / `innerHTML` or reparent/wrap child nodes inside native Antigravity React components (causes `NotFoundError: removeChild`). Apply styling and status overrides strictly via `data-ag-lbg-*` attributes and CSS `::before` / `::after`.
- **Strict Read/Write Phase Separation**: In all DOM scanners (`scanSurfaces`, `scanPopovers`, `scanSidebarSections`, `scanChatTypography`, etc.), separate geometry/style reads (`getBoundingClientRect`, `getComputedStyle`) from DOM writes (`setAttribute`, `classList`, `style`) into two distinct passes to avoid forced synchronous reflow.
- **Zero Sync Layout in `MutationObserver`**: Never call `getBoundingClientRect` or `getComputedStyle` inside a `new MutationObserver(...)` callback — only enqueue candidate nodes into a `Set` and process them in a batched `requestAnimationFrame`.
- **GPU & `backdrop-filter` Budget**: Never attach `backdrop-filter` to repeating chat cards, sidebar rows, or hidden layers (`opacity: 0`). Hidden heavy layers must use `display: none` or `animation-play-state: paused`.
- **Streaming Discipline**: While `isAgentStreamingNow()` is true, do NOT run full-document `document.querySelectorAll(...)` scans and do NOT use `:not(:has(...))` selectors on live chat containers. When scanning text nodes in the DOM, filter by `children.length === 0`, string length, and `RegExp` strictly BEFORE calling `.closest(...)`.
- **Self-Stopping `rAF` & Audio Pooling**: Every `requestAnimationFrame` loop must stop itself (`rafId = 0`) once the effect settles or when `document.hidden === true`. In Web Audio, reuse a shared noise `AudioBuffer` and a fixed pool of `StereoPannerNode` instances with zero per-keypress/per-click allocations.

## 2. Electron Main & Preload (`runtime/main_hook.js`, `runtime/preload_hook.js`)
- **Zero Sync I/O in Hot IPC**: Inside `ipcMain.handle(...)` registrations, synchronous filesystem calls (`readFileSync`, `writeFileSync`, `statSync`, `readdirSync`, `fsyncSync`, `copyFileSync`) are forbidden — use in-memory caches and `fs.promises`.
- **Self-Write Watch Guards**: Wrap all own writes, copies, and deletes inside `DATA_DIR` and `MEDIA_DIR` with `selfConfigWriteActive` / `selfMediaWriteActive` guards so `fs.watch` never re-triggers on self-initiated operations.
- **Bounded Network & Safe Media Streaming**: All network requests and background translation calls must enforce an explicit timeout and a TTL cooldown/circuit-breaker on failure or offline state so polling never tight-loops. Serve local media files via `stream.pipeline` and call `rs.destroy()` on `res.once('close')`.
- **No `eval()` in Preload**: Never use `eval(` in `runtime/preload_hook.js` — use `webFrame.executeJavaScript`.

## 3. ASAR, Processes & Repo vs Live Hygiene
- **Scoped Process Termination**: In `.ps1` scripts, never kill `language_server*` globally by name (`Stop-Process -Name`). Terminate only by PID for processes inside the Antigravity install directory or child processes of `Antigravity.exe`, wait for actual exclusive `app.asar` lock release, and pass explicit `--asar $asar` to `patch_asar.py`.
- **Repo vs Live HM Pack Boundary**: The Git repository copy of `runtime/client.js` must NEVER contain `/* __LOCAL_HM_ASSETS_START__ */ ... /* __LOCAL_HM_ASSETS_END__ */` (`window.__AG_HM_PACK__ =`). When syncing to the live plugin copy (`~/.gemini/config/plugins/liquid-bg/runtime/client.js`), preserve that local asset block if `data/hm_pack/hm_pack.json` exists.
- **Config & Version Parity**: Keep `DEFAULT_CONFIG` synchronized between `runtime/main_hook.js` and `server/liquid_bg_mcp.py`. Evaluate default-enabled boolean flags via `!== false` on both backend and UI. Keep version strings synchronized across `plugin.json`, `window.__AG_LIQUID_BG_VER__` in `runtime/client.js`, and the version badge in `README.md`.
- **Dev-Only Gatekeeper Files**: Do NOT add `scripts/verify.py` or `.agent/rules/*` to `UPDATE_FILES` in `runtime/main_hook.js`.

## 4. Workflow & Definition of Done
- **Pre-Edit Micro-Plan**: Before modifying scroll handling, streaming guards, DOM scanners, or Web Audio, write a short 3–4 line plan stating which selectors/events are touched and how Read/Write phases are separated.
- **Mandatory Gatekeeper Check**: Before finishing any turn with code edits, run `python scripts/verify.py` and resolve every failure until exit code is `0`.
