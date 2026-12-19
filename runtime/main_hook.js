
/* __AG_LIQUID_BG_MAIN_START__ */
(() => {
  try {
    if (globalThis.__agLiquidBgMainInitialized) return;
    globalThis.__agLiquidBgMainInitialized = true;

    const fs = require('fs');
    const path = require('path');
    const os = require('os');
    const http = require('http');
    const crypto = require('crypto');
    const electron = require('electron');
    const { app, ipcMain, BrowserWindow, dialog, session } = electron;

    const PLUGIN_ROOT = path.join(os.homedir(), '.gemini', 'config', 'plugins', 'liquid-bg');
    const DATA_DIR = path.join(PLUGIN_ROOT, 'data');
    const MEDIA_DIR = path.join(DATA_DIR, 'media');
    const CONFIG_PATH = path.join(DATA_DIR, 'config.json');
    const CLIENT_PATH = path.join(PLUGIN_ROOT, 'runtime', 'client.js');

    const DEFAULT_CONFIG = {
      enabled: true,
      mode: 'liquid',          // 'liquid' | 'media' | 'hybrid'
      preset: 'aurora-glass',  // 'aurora-glass' | 'obsidian-prism' | 'ocean-silk' | 'sunset-vapor' | 'emerald-mist'
      mediaFile: '',           // filename inside data/media/
      mediaType: 'none',       // 'none' | 'image' | 'gif' | 'video'
      mediaBlur: 18,           // px blur on photo/gif/video
      mediaOpacity: 0.72,      // 0..1
      mediaScale: 1.06,        // 1.0..1.25
      mediaBrightness: 0.85,   // 0.2..1.5
      mediaSaturation: 1.25,   // 0.5..2.2
      glassBlur: 16,           // px backdrop-filter blur on UI surfaces
      glassSaturation: 1.45,   // backdrop-filter saturate
      surfaceOpacity: 0.58,    // 0.15..0.95 opacity of main app panels
      scrimOpacity: 0.28,      // 0..0.85 dark scrim for text contrast
      iridescence: 0.55,       // 0..1 dynamic liquid-glass glow intensity
      animSpeed: 1.0,          // 0.2..3.0 animation speed multiplier
      videoMuted: true,
      videoSpeed: 1.0,
      showFab: true,           // show subtle floating studio pill
      chatFontSize: 16,
      textStyle: 'hotline',
      hotlineSway: true,
      sidebarGlow: true,
      typingFx: true,
      composerAlwaysGlow: true,
      trailMode: 'fluid',
      trailIntensity: 0.52,
      trailSize: 95,
      trailDecay: 0.048,
      soundPack: 'thock',
      soundVolume: 0.35,
      dynamicAudio: true,
      uiSounds: true,
      updatedAt: 0,
    };

    const MIME_MAP = {
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.webp': 'image/webp',
      '.gif': 'image/gif',
      '.avif': 'image/avif',
      '.mp4': 'video/mp4',
      '.webm': 'video/webm',
      '.mov': 'video/quicktime',
      '.m4v': 'video/mp4',
      '.mp3': 'audio/mpeg',
      '.ogg': 'audio/ogg',
      '.wav': 'audio/wav',
      '.flac': 'audio/flac',
    };

    function ensureDirs() {
      try { fs.mkdirSync(MEDIA_DIR, { recursive: true }); } catch {}
    }

    function detectMediaType(filename) {
      const ext = path.extname(filename || '').toLowerCase();
      if (ext === '.gif') return 'gif';
      if (ext === '.mp4' || ext === '.webm' || ext === '.mov' || ext === '.m4v') return 'video';
      if (ext === '.mp3' || ext === '.ogg' || ext === '.wav' || ext === '.flac') return 'audio';
      if (ext === '.png' || ext === '.jpg' || ext === '.jpeg' || ext === '.webp' || ext === '.avif') return 'image';
      return 'none';
    }

    function readConfigSafe() {
      ensureDirs();
      try {
        if (!fs.existsSync(CONFIG_PATH)) {
          const initial = { ...DEFAULT_CONFIG, updatedAt: Date.now() };
          fs.writeFileSync(CONFIG_PATH, JSON.stringify(initial, null, 2), 'utf8');
          return initial;
        }
        const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
        const parsed = JSON.parse(raw);
        return { ...DEFAULT_CONFIG, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
      } catch {
        return { ...DEFAULT_CONFIG };
      }
    }

    function writeConfigSafe(patch) {
      ensureDirs();
      const current = readConfigSafe();
      const next = { ...current, ...(patch && typeof patch === 'object' ? patch : {}), updatedAt: Date.now() };
      if (next.mediaFile) {
        next.mediaFile = path.basename(next.mediaFile);
        next.mediaType = detectMediaType(next.mediaFile);
      } else {
        next.mediaType = 'none';
      }
      const tmp = CONFIG_PATH + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(next, null, 2), 'utf8');
      fs.renameSync(tmp, CONFIG_PATH);
      return next;
    }

    function listMediaFiles() {
      ensureDirs();
      try {
        return fs.readdirSync(MEDIA_DIR)
          .filter((name) => {
            const ext = path.extname(name).toLowerCase();
            return Boolean(MIME_MAP[ext]);
          })
          .map((name) => {
            const full = path.join(MEDIA_DIR, name);
            let size = 0;
            let mtime = 0;
            try {
              const st = fs.statSync(full);
              size = st.size;
              mtime = st.mtimeMs;
            } catch {}
            return {
              name,
              type: detectMediaType(name),
              size,
              mtime,
              url: mediaServerPort ? `http://127.0.0.1:${mediaServerPort}/media/${mediaToken}/${encodeURIComponent(name)}` : '',
            };
          })
          .sort((a, b) => b.mtime - a.mtime);
      } catch {
        return [];
      }
    }

    function sanitizeFilename(rawName) {
      const base = path.basename(rawName || 'media.png').replace(/[^a-zA-Z0-9._-]/g, '_');
      return base.length > 0 ? base : `media_${Date.now()}.png`;
    }

    const mediaToken = crypto.randomBytes(18).toString('hex');
    let mediaServerPort = 0;

    function startMediaServer() {
      return new Promise((resolve) => {
        try {
          const server = http.createServer((req, res) => {
            try {
              if (req.method !== 'GET' && req.method !== 'HEAD') {
                res.writeHead(405);
                res.end();
                return;
              }
              const parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
              const prefix = `/media/${mediaToken}/`;
              if (!parsedUrl.pathname.startsWith(prefix)) {
                res.writeHead(404);
                res.end();
                return;
              }
              const rawFile = decodeURIComponent(parsedUrl.pathname.slice(prefix.length));
              const safeName = path.basename(rawFile);
              if (!safeName || safeName !== rawFile) {
                res.writeHead(400);
                res.end();
                return;
              }
              const fullPath = path.join(MEDIA_DIR, safeName);
              if (!fs.existsSync(fullPath)) {
                res.writeHead(404);
                res.end();
                return;
              }
              const ext = path.extname(safeName).toLowerCase();
              const mime = MIME_MAP[ext] || 'application/octet-stream';
              const stat = fs.statSync(fullPath);
              const total = stat.size;
              const range = req.headers.range;

              const baseHeaders = {
                'Content-Type': mime,
                'Accept-Ranges': 'bytes',
                'Cache-Control': 'no-cache',
                'Access-Control-Allow-Origin': '*',
                'Cross-Origin-Resource-Policy': 'cross-origin',
              };

              if (range && range.startsWith('bytes=')) {
                const parts = range.replace('bytes=', '').split('-');
                const start = parseInt(parts[0], 10);
                const end = parts[1] ? parseInt(parts[1], 10) : Math.min(start + 2 * 1024 * 1024 - 1, total - 1);
                if (Number.isNaN(start) || start < 0 || start >= total || end < start) {
                  res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
                  res.end();
                  return;
                }
                const clampedEnd = Math.min(end, total - 1);
                res.writeHead(206, {
                  ...baseHeaders,
                  'Content-Range': `bytes ${start}-${clampedEnd}/${total}`,
                  'Content-Length': String(clampedEnd - start + 1),
                });
                if (req.method === 'HEAD') { res.end(); return; }
                fs.createReadStream(fullPath, { start, end: clampedEnd }).pipe(res);
              } else {
                res.writeHead(200, {
                  ...baseHeaders,
                  'Content-Length': String(total),
                });
                if (req.method === 'HEAD') { res.end(); return; }
                fs.createReadStream(fullPath).pipe(res);
              }
            } catch {
              try { res.writeHead(500); res.end(); } catch {}
            }
          });
          server.listen(0, '127.0.0.1', () => {
            const addr = server.address();
            mediaServerPort = addr && typeof addr === 'object' ? addr.port : 0;
            resolve(mediaServerPort);
          });
          server.on('error', () => resolve(0));
        } catch {
          resolve(0);
        }
      });
    }

    function buildStatePayload() {
      const config = readConfigSafe();
      const mediaList = listMediaFiles();
      const activeUrl = config.mediaFile && mediaServerPort
        ? `http://127.0.0.1:${mediaServerPort}/media/${mediaToken}/${encodeURIComponent(config.mediaFile)}?t=${config.updatedAt || 1}`
        : '';
      return {
        config,
        mediaUrl: activeUrl,
        mediaList,
        serverPort: mediaServerPort,
        pluginRoot: PLUGIN_ROOT,
      };
    }

    function broadcastState() {
      const payload = buildStatePayload();
      try {
        for (const win of BrowserWindow.getAllWindows()) {
          if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
            win.webContents.send('liquid-bg:state-changed', payload);
          }
        }
      } catch {}
    }

    function injectCspAllowlist(port) {
      if (!port || !session || !session.defaultSession) return;
      const origin = `http://127.0.0.1:${port}`;
      try {
        session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
          const headers = details.responseHeaders;
          if (!headers) {
            callback({ responseHeaders: headers });
            return;
          }
          for (const key of Object.keys(headers)) {
            if (key.toLowerCase() === 'content-security-policy') {
              headers[key] = headers[key].map((policy) => {
                let updated = policy;
                for (const dir of ['img-src', 'media-src', 'connect-src']) {
                  const re = new RegExp(`(${dir}\\s+[^;]*)`, 'i');
                  updated = updated.replace(re, (match) => {
                    if (match.includes(origin)) return match;
                    return `${match} ${origin} blob: data:`;
                  });
                }
                return updated;
              });
            }
          }
          callback({ responseHeaders: headers });
        });
      } catch {}
    }

    if (ipcMain && typeof ipcMain.handle === 'function') {
      ipcMain.handle('liquid-bg:load-client', () => {
        try {
          if (fs.existsSync(CLIENT_PATH)) {
            return fs.readFileSync(CLIENT_PATH, 'utf8');
          }
        } catch {}
        return '';
      });

      ipcMain.handle('liquid-bg:get-state', () => buildStatePayload());

      ipcMain.handle('liquid-bg:save-config', (_ev, patch) => {
        writeConfigSafe(patch);
        broadcastState();
        return buildStatePayload();
      });

      ipcMain.handle('liquid-bg:pick-media', async (ev) => {
        try {
          ensureDirs();
          const win = BrowserWindow.fromWebContents(ev.sender) || BrowserWindow.getFocusedWindow();
          const res = await dialog.showOpenDialog(win || undefined, {
            title: 'Select Background Photo, GIF, or Video',
            properties: ['openFile'],
            filters: [
              { name: 'Images, GIF & Video', extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'mp4', 'webm', 'mov', 'm4v'] },
              { name: 'Images & GIF', extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif'] },
              { name: 'Video', extensions: ['mp4', 'webm', 'mov', 'm4v'] },
            ],
          });
          if (res.canceled || !res.filePaths || !res.filePaths[0]) {
            return { ok: false, canceled: true };
          }
          const srcPath = res.filePaths[0];
          const baseName = sanitizeFilename(path.basename(srcPath));
          const destPath = path.join(MEDIA_DIR, baseName);
          if (path.resolve(srcPath) !== path.resolve(destPath)) {
            fs.copyFileSync(srcPath, destPath);
          }
          const cur = readConfigSafe();
          const nextMode = cur.mode === 'liquid' ? 'hybrid' : cur.mode;
          writeConfigSafe({
            enabled: true,
            mode: nextMode,
            mediaFile: baseName,
            mediaType: detectMediaType(baseName),
          });
          broadcastState();
          return { ok: true, state: buildStatePayload() };
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      });

      ipcMain.handle('liquid-bg:import-media-bytes', (_ev, payload) => {
        try {
          ensureDirs();
          if (!payload || !payload.name || !payload.base64) {
            return { ok: false, error: 'Missing file name or data' };
          }
          const safeName = sanitizeFilename(payload.name);
          const ext = path.extname(safeName).toLowerCase();
          if (!MIME_MAP[ext]) {
            return { ok: false, error: `Unsupported file type: ${ext}` };
          }
          const buf = Buffer.from(payload.base64, 'base64');
          fs.writeFileSync(path.join(MEDIA_DIR, safeName), buf);
          const cur = readConfigSafe();
          const nextMode = cur.mode === 'liquid' ? 'hybrid' : cur.mode;
          writeConfigSafe({
            enabled: true,
            mode: nextMode,
            mediaFile: safeName,
            mediaType: detectMediaType(safeName),
          });
          broadcastState();
          return { ok: true, state: buildStatePayload() };
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      });

      ipcMain.handle('liquid-bg:delete-media', (_ev, filename) => {
        try {
          const safeName = path.basename(String(filename || ''));
          const full = path.join(MEDIA_DIR, safeName);
          if (safeName && fs.existsSync(full)) {
            fs.unlinkSync(full);
          }
          const cur = readConfigSafe();
          if (cur.mediaFile === safeName) {
            writeConfigSafe({ mediaFile: '', mediaType: 'none', mode: 'liquid' });
          }
          broadcastState();
          return { ok: true, state: buildStatePayload() };
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      });
    }

    app.whenReady().then(async () => {
      ensureDirs();
      const port = await startMediaServer();
      injectCspAllowlist(port);
      broadcastState();

      let lastConfigMtime = 0;
      const syncFromDisk = () => {
        try {
          if (!fs.existsSync(CONFIG_PATH)) return;
          const st = fs.statSync(CONFIG_PATH);
          if (st.mtimeMs !== lastConfigMtime) {
            lastConfigMtime = st.mtimeMs;
            broadcastState();
          }
        } catch {}
      };

      let debounce = null;
      try {
        fs.watch(DATA_DIR, { persistent: false }, () => {
          if (debounce) clearTimeout(debounce);
          debounce = setTimeout(syncFromDisk, 80);
        });
      } catch {}
      setInterval(syncFromDisk, 1200);
    });
  } catch (err) {
    console.error('[LiquidBG Main] init error:', err);
  }
})();
/* __AG_LIQUID_BG_MAIN_END__ */
