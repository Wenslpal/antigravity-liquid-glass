
/* __AG_LIQUID_BG_MAIN_START__ */
(() => {
  try {
    if (globalThis.__agLiquidBgMainInitialized) return;
    globalThis.__agLiquidBgMainInitialized = true;

    const fs = require('fs');
    const fsPromises = fs.promises;
    const { pipeline } = require('stream');
    const path = require('path');
    const os = require('os');
    const http = require('http');
    const https = require('https');
    const crypto = require('crypto');
    const childProcess = require('child_process');
    const electron = require('electron');
    const { app, ipcMain, BrowserWindow, dialog, session } = electron;

    const PLUGIN_ROOT = path.join(os.homedir(), '.gemini', 'config', 'plugins', 'liquid-bg');
    const DATA_DIR = path.join(PLUGIN_ROOT, 'data');
    const MEDIA_DIR = path.join(DATA_DIR, 'media');
    const CONFIG_PATH = path.join(DATA_DIR, 'config.json');
    const UPDATE_STATE_PATH = path.join(DATA_DIR, 'update_state.json');
    const HM_PACK_PATH = path.join(DATA_DIR, 'hm_pack', 'hm_pack.json');
    const EFFORT_DIR = path.join(DATA_DIR, 'effort_slider');
    const EFFORT_CLIENT_PATH = path.join(EFFORT_DIR, 'client.js');
    const EFFORT_META_PATH = path.join(EFFORT_DIR, 'meta.json');
    const EFFORT_UPSTREAM_OWNER = 'LLYSH-HANNARI';
    const EFFORT_UPSTREAM_REPO = 'antigravity-Codex-Claude-effort-slider';
    const PLUGIN_JSON_PATH = path.join(PLUGIN_ROOT, 'plugin.json');
    const CLIENT_PATH = path.join(PLUGIN_ROOT, 'runtime', 'client.js');

    const UM_DATA_DIR = path.join(os.homedir(), '.gemini', 'antigravity', 'sidecar_data', 'usage-monitor', 'panel', 'data');
    const UM_SNAPSHOT_PATH = path.join(UM_DATA_DIR, 'cli-status-snapshot.json');
    const UM_SETTINGS_PATH = path.join(UM_DATA_DIR, 'settings.json');
    const DAEMON_DIR = path.join(os.homedir(), '.gemini', 'antigravity', 'daemon');
    const ROLLBACK_STAGE_DIR = path.join(DATA_DIR, 'update_rollback');

    const GITHUB_OWNER = 'Wenslpal';
    const GITHUB_REPO = 'antigravity-liquid-glass';
    const GITHUB_BRANCH = 'main';
    const UPDATE_FILES = [
      'plugin.json',
      'mcp_config.json',
      'assets/logo.svg',
      'runtime/main_hook.js',
      'runtime/preload_hook.js',
      'runtime/client.js',
      'server/liquid_bg_mcp.py',
      'ui/panel.html',
      'scripts/patch_asar.py',
      'scripts/reapply.ps1',
      'scripts/rollback.ps1',
      'scripts/reload_ui.py',
      'scripts/account_vault.ps1',
      'scripts/_common.ps1',
    ];

    const DEFAULT_CONFIG = {
      enabled: true,
      mode: 'liquid',
      preset: 'aurora-glass',
      mediaFile: '',
      mediaType: 'none',
      mediaBlur: 18,
      mediaOpacity: 0.72,
      mediaScale: 1.06,
      mediaBrightness: 0.85,
      mediaSaturation: 1.25,
      glassBlur: 16,
      glassSaturation: 1.45,
      surfaceOpacity: 0.58,
      scrimOpacity: 0.28,
      iridescence: 0.55,
      animSpeed: 1.0,
      videoMuted: true,
      videoSpeed: 1.0,
      showFab: true,
      chatFontSize: 16,
      textStyle: 'hotline',
      hotlineSway: true,
      hotlineUnderline: true,
      hmTextJitter: true,
      heroHudLine: true,
      analogOptics: true,
      sidebarGlow: true,
      minimalSidebar: true,
      compactMetaRows: true,
      sidebarTagsEnabled: false,
      sidebarRadarEnabled: false,
      typingFx: true,
      composerAlwaysGlow: true,
      velocityRim: true,
      codeGlassGlint: true,
      webglCaustics: true,
      trailMode: 'fluid',
      trailIntensity: 0.52,
      trailSize: 95,
      trailDecay: 0.048,
      soundPack: 'velvet',
      soundVolume: 0.24,
      dynamicAudio: true,
      uiSounds: true,
      hmMask: 'richard',
      hmCombo: true,
      hmVhs: true,
      hmStageClear: true,
      hmBpmPulse: true,
      hmReticle: false,
      hmShake: true,
      hmScanlines: false,
      hmScorePopups: true,
      hmPalmParallax: false,
      hmRankGrade: true,
      hawaiiEdges: false,
      miamiCycle: false,
      beatPulseEnabled: true,
      ostVolume: 0.25,
      ostLastTrack: '',
      ostLastTime: 0,
      ostWasPlaying: false,
      ostAutoMuffleOnBlur: true,
      ostRepeatOne: false,
      ostFavorites: [],
      ostFavOnly: false,
      ostCrossfade: true,
      ostAutoBindTrack: true,
      ostMaskTracks: {},
      focusMode: false,
      usageHud: false,
      inlineQuotaBar: true,
      hideExternalUsageBar: true,
      usageWeeklyTokenBudget: 150000000,
      usageWeeklyCostBudget: 100,
      autoCheckUpdates: true,
      effortSliderEnabled: true,
      effortMotion: 'full',
      effortTicks: 'highlight',
      effortAutoUpdate: true,
      inlineThoughtsEnabled: true,
      inlineThoughtsRu: true,
      thoughtsRainbow: true,
      miniPlayerEnabled: true,
      miniPlayerPinned: false,
      ostShuffle: false,
      ostMuffled: false,
      audioReactive: true,
      chaosMode: true,
      mascotWhispers: true,
      mascotPersonality: true,
      afkDriftEnabled: true,
      answeringMachineEnabled: true,
      smartTextDodge: true,
      dynamicIsland: true,
      islandTelemetry: true,
      islandPos: null,
      showAccountName: true,
      showClaudeQuotasInMenu: false,
      maskAccountEmails: false,
      accountMenuSort: 'recent',
      islandMasksCollapsed: true,
      islandLastTab: 'acc',
      notifyAgentDone: true,
      notifyAgentDesktopToast: false,
      notifyAgentUnmuffle: true,
      pomoAutoFocus: true,
      autoReloadOnTrigger: true,
      bubbleStyle: 'miami',
      fabCompact: false,
      studioTab: 'backdrop',
      studioOpen: false,
      studioPos: null,
      autoProjectProfile: false,
      activeSlot: 0,
      profiles: {},
      focusSnapshot: null,
      projectRules: {
        1: 'hotline,liquid,miami,game',
        2: 'work,prod,review,audit,ida,reverse',
        3: 'cyber,biker,net,bot',
        4: 'noir,vhs,night',
      },
      fabPos: null,
      playerPos: null,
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

    function readJsonFile(filePath, fallback = null) {
      try {
        if (!fs.existsSync(filePath)) return fallback;
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
      } catch {
        return fallback;
      }
    }

    const POWERSHELL_EXE = path.join(
      process.env.SystemRoot || 'C:\\Windows',
      'System32',
      'WindowsPowerShell',
      'v1.0',
      'powershell.exe'
    );

    function writeFileAtomic(targetPath, content) {
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      const nonce = `${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString('hex')}`;
      const tmp = `${targetPath}.${nonce}.tmp`;
      let fd = null;
      try {
        fd = fs.openSync(tmp, 'wx');
        const buf = Buffer.isBuffer(content) ? content : Buffer.from(String(content), 'utf8');
        fs.writeSync(fd, buf, 0, buf.length, 0);
        try { fs.fsyncSync(fd); } catch {}
        fs.closeSync(fd);
        fd = null;
        let lastErr = null;
        for (let i = 0; i < 4; i++) {
          try {
            fs.renameSync(tmp, targetPath);
            lastErr = null;
            break;
          } catch (e) {
            lastErr = e;
            if (!e || (e.code !== 'EPERM' && e.code !== 'EBUSY' && e.code !== 'EACCES')) throw e;
          }
        }
        if (lastErr) throw lastErr;
      } catch (err) {
        if (fd !== null) { try { fs.closeSync(fd); } catch {} }
        try { if (fs.existsSync(tmp)) fs.unlinkSync(tmp); } catch {}
        throw err;
      }
    }

    async function pathExistsAsync(filePath) {
      try {
        await fsPromises.access(filePath);
        return true;
      } catch {
        return false;
      }
    }

    async function sha256FileAsync(filePath) {
      try {
        const buf = await fsPromises.readFile(filePath);
        return crypto.createHash('sha256').update(buf).digest('hex');
      } catch {
        return '';
      }
    }

    let cachedLocalVersion = '3.8.0';
    function getLocalVersion() {
      return cachedLocalVersion || '3.8.0';
    }

    async function refreshLocalVersionAsync() {
      try {
        const raw = await fsPromises.readFile(PLUGIN_JSON_PATH, 'utf8');
        const manifest = JSON.parse(raw);
        if (manifest && manifest.version) {
          cachedLocalVersion = String(manifest.version);
        }
      } catch {}
      return cachedLocalVersion;
    }

    // --- In-memory config & mediaList caches + serialized async config writer ---
    let cachedConfig = null;
    let cachedMediaList = null;
    let cachedMediaPort = -1;
    let configWriteChain = Promise.resolve();
    let configWriteTimer = null;
    let pendingConfigJson = null;
    let lastSelfConfigMtimeMs = 0;
    let selfConfigWriteActive = 0;
    let lastSelfConfigWriteAt = 0;

    function invalidateMediaCache() {
      cachedMediaList = null;
      cachedMediaPort = -1;
    }

    async function writeFileAtomicAsyncNoFsync(targetPath, content) {
      await fsPromises.mkdir(path.dirname(targetPath), { recursive: true });
      const nonce = `${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString('hex')}`;
      const tmp = `${targetPath}.${nonce}.tmp`;
      try {
        if (Buffer.isBuffer(content)) {
          await fsPromises.writeFile(tmp, content);
        } else {
          await fsPromises.writeFile(tmp, String(content), 'utf8');
        }
        let lastErr = null;
        for (let i = 0; i < 4; i++) {
          try {
            await fsPromises.rename(tmp, targetPath);
            lastErr = null;
            break;
          } catch (e) {
            lastErr = e;
            if (!e || (e.code !== 'EPERM' && e.code !== 'EBUSY' && e.code !== 'EACCES')) throw e;
            await new Promise((r) => setTimeout(r, 25 * (i + 1)));
          }
        }
        if (lastErr) throw lastErr;
      } catch (err) {
        try { await fsPromises.unlink(tmp); } catch {}
        throw err;
      }
    }

    let selfMediaWriteActive = 0;
    let lastSelfMediaWriteAt = 0;

    function scheduleConfigDiskFlush(jsonStr, immediate = false) {
      pendingConfigJson = jsonStr;
      const flushNow = () => {
        if (pendingConfigJson == null) return;
        const payloadToWrite = pendingConfigJson;
        pendingConfigJson = null;
        selfConfigWriteActive++;
        configWriteChain = configWriteChain
          .then(async () => {
            await writeFileAtomicAsyncNoFsync(CONFIG_PATH, payloadToWrite);
            try {
              const st = await fsPromises.stat(CONFIG_PATH);
              lastSelfConfigMtimeMs = st.mtimeMs;
            } catch {}
            lastSelfConfigWriteAt = Date.now();
          })
          .catch(() => {})
          .finally(() => {
            selfConfigWriteActive = Math.max(0, selfConfigWriteActive - 1);
          });
      };
      if (configWriteTimer) {
        clearTimeout(configWriteTimer);
        configWriteTimer = null;
      }
      if (immediate) {
        flushNow();
      } else {
        configWriteTimer = setTimeout(() => {
          configWriteTimer = null;
          flushNow();
        }, 85);
      }
    }

    function cloneDefaultConfig() {
      return {
        ...DEFAULT_CONFIG,
        ostFavorites: [],
        ostMaskTracks: {},
        profiles: {},
        projectRules: { ...DEFAULT_CONFIG.projectRules },
      };
    }

    function sanitizeConfig(raw, base = null) {
      const seed = (base && typeof base === 'object' && !Array.isArray(base)) ? base : cloneDefaultConfig();
      const src = (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
      const next = { ...cloneDefaultConfig(), ...seed, ...src };

      next.ostFavorites = Array.isArray(next.ostFavorites)
        ? next.ostFavorites.filter((x) => typeof x === 'string' && x.trim().length > 0).slice(0, 256)
        : [];
      next.ostMaskTracks = (next.ostMaskTracks && typeof next.ostMaskTracks === 'object' && !Array.isArray(next.ostMaskTracks))
        ? { ...next.ostMaskTracks }
        : {};
      next.profiles = (next.profiles && typeof next.profiles === 'object' && !Array.isArray(next.profiles))
        ? { ...next.profiles }
        : {};
      next.projectRules = {
        ...DEFAULT_CONFIG.projectRules,
        ...((next.projectRules && typeof next.projectRules === 'object' && !Array.isArray(next.projectRules)) ? next.projectRules : {}),
      };
      next.ostLastTrack = typeof next.ostLastTrack === 'string' && next.ostLastTrack.trim()
        ? path.basename(next.ostLastTrack.trim())
        : '';

      if (typeof next.mediaFile === 'string' && next.mediaFile.trim()) {
        const cleanMedia = path.basename(next.mediaFile.trim());
        const mType = detectMediaType(cleanMedia);
        if (mType === 'audio') {
          if (!next.ostLastTrack) next.ostLastTrack = cleanMedia;
          next.mediaFile = '';
          next.mediaType = 'none';
        } else {
          next.mediaFile = cleanMedia;
          next.mediaType = mType;
        }
      } else {
        next.mediaFile = '';
        next.mediaType = 'none';
      }

      const tokB = Number(next.usageWeeklyTokenBudget);
      next.usageWeeklyTokenBudget = Number.isFinite(tokB) && tokB > 0 ? tokB : DEFAULT_CONFIG.usageWeeklyTokenBudget;
      const costB = Number(next.usageWeeklyCostBudget);
      next.usageWeeklyCostBudget = Number.isFinite(costB) && costB > 0 ? costB : DEFAULT_CONFIG.usageWeeklyCostBudget;
      return next;
    }

    function readConfigFromDiskSync() {
      ensureDirs();
      try {
        if (!fs.existsSync(CONFIG_PATH)) {
          const initial = sanitizeConfig({ updatedAt: Date.now() });
          writeFileAtomic(CONFIG_PATH, JSON.stringify(initial, null, 2));
          try { lastSelfConfigMtimeMs = fs.statSync(CONFIG_PATH).mtimeMs; } catch {}
          cachedConfig = initial;
          return cachedConfig;
        }
        const parsed = readJsonFile(CONFIG_PATH, null);
        cachedConfig = sanitizeConfig(parsed);
        return cachedConfig;
      } catch {
        cachedConfig = cloneDefaultConfig();
        return cachedConfig;
      }
    }

    async function reloadConfigFromDiskAsync() {
      try {
        const raw = await fsPromises.readFile(CONFIG_PATH, 'utf8');
        const parsed = JSON.parse(raw);
        cachedConfig = sanitizeConfig(parsed);
        return cachedConfig;
      } catch {
        if (!cachedConfig) cachedConfig = cloneDefaultConfig();
        return cachedConfig;
      }
    }

    function readConfigSafe() {
      if (!cachedConfig) cachedConfig = cloneDefaultConfig();
      return cachedConfig;
    }

    function writeConfigSafe(patch, opts = {}) {
      const current = readConfigSafe();
      const safePatch = (patch && typeof patch === 'object' && !Array.isArray(patch)) ? patch : {};
      const next = sanitizeConfig({ ...safePatch, updatedAt: Date.now() }, current);
      cachedConfig = next;
      scheduleConfigDiskFlush(JSON.stringify(next, null, 2), Boolean(opts && opts.immediate));
      return next;
    }

    function listMediaFiles(force = false) {
      if (!force && cachedMediaList && cachedMediaPort === mediaServerPort) {
        return cachedMediaList;
      }
      const hadNullCache = cachedMediaList === null;
      void refreshMediaListAsync().then((items) => {
        if (hadNullCache && Array.isArray(items) && items.length > 0) {
          broadcastState();
        }
      });
      return cachedMediaList || [];
    }

    async function refreshMediaListAsync() {
      try {
        await fsPromises.mkdir(MEDIA_DIR, { recursive: true });
        const entries = await fsPromises.readdir(MEDIA_DIR);
        const filtered = entries.filter((name) => Boolean(MIME_MAP[path.extname(name).toLowerCase()]));
        const items = await Promise.all(filtered.map(async (name) => {
          const full = path.join(MEDIA_DIR, name);
          let size = 0;
          let mtime = 0;
          try {
            const st = await fsPromises.stat(full);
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
        }));
        items.sort((a, b) => b.mtime - a.mtime);
        cachedMediaList = items;
        cachedMediaPort = mediaServerPort;
        return items;
      } catch {
        return cachedMediaList || [];
      }
    }

    function sanitizeFilename(rawName) {
      const origBase = path.basename(String(rawName || 'media.png'));
      const ext = path.extname(origBase);
      const origStem = origBase.slice(0, origBase.length - ext.length) || 'media';
      let cleanStem = origStem.replace(/[^a-zA-Z0-9._-]/g, '_');
      const nonUnderscore = cleanStem.replace(/_+/g, '');
      if (origStem.length > 0 && nonUnderscore.length < Math.min(2, origStem.length)) {
        const shortHash = crypto.createHash('sha256').update(origStem, 'utf8').digest('hex').slice(0, 8);
        cleanStem = `${nonUnderscore || 'media'}_${shortHash}`;
      }
      const cleanExt = ext.replace(/[^a-zA-Z0-9.]/g, '').toLowerCase();
      const base = `${cleanStem}${cleanExt}`;
      return base.length > 0 ? base : `media_${Date.now()}.png`;
    }

    function isSameFsPath(a, b) {
      const ra = path.resolve(String(a || ''));
      const rb = path.resolve(String(b || ''));
      return process.platform === 'win32' ? ra.toLowerCase() === rb.toLowerCase() : ra === rb;
    }

    // --- Native Antigravity Language Server Direct Quota + Usage Telemetry ---
    let cachedUmPort = 0;
    let lastPortScanMs = 0;
    let cachedUsagePayload = null;
    let lastUsageFetchMs = 0;
    let cachedLsData = null;
    let cachedLsHub = null;
    let lastLsFetchMs = 0;
    let lastLsAttemptMs = 0;
    let lsFetchInFlight = null;
    let usageFetchInFlight = null;

    function httpPostJsonLocal(port, reqPath, bodyObj, headers = {}, timeoutMs = 2200) {
      return new Promise((resolve) => {
        if (!port) { resolve(null); return; }
        const bodyStr = JSON.stringify(bodyObj || {});
        const req = http.request({
          hostname: '127.0.0.1',
          port,
          path: reqPath,
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Connect-Protocol-Version': '1',
            'Content-Length': Buffer.byteLength(bodyStr),
            ...headers,
          },
          timeout: timeoutMs,
        }, (res) => {
          if (res.statusCode !== 200) {
            res.resume();
            resolve(null);
            return;
          }
          const chunks = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () => {
            try {
              resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
            } catch {
              resolve(null);
            }
          });
        });
        req.on('timeout', () => { try { req.destroy(); } catch {} resolve(null); });
        req.on('error', () => resolve(null));
        req.write(bodyStr);
        req.end();
      });
    }

    async function readJsonFileAsync(filePath, fallback = null) {
      try {
        const raw = await fsPromises.readFile(filePath, 'utf8');
        return JSON.parse(raw);
      } catch {
        return fallback;
      }
    }

    async function discoverNativeLsHubs() {
      const hubs = [];
      try {
        const entries = await fsPromises.readdir(DAEMON_DIR);
        const hubNames = entries.filter((f) => /^hub_\d+\.json$/i.test(f));
        const statted = await Promise.all(hubNames.map(async (f) => {
          const full = path.join(DAEMON_DIR, f);
          let mtime = 0;
          try { mtime = (await fsPromises.stat(full)).mtimeMs; } catch {}
          return { full, mtime };
        }));
        const top = statted.sort((a, b) => b.mtime - a.mtime).slice(0, 4);
        for (const item of top) {
          const parsed = await readJsonFileAsync(item.full, null);
          if (parsed && parsed.httpPort) {
            hubs.push({
              port: Number(parsed.httpPort),
              csrf: String(parsed.csrfToken || ''),
              pid: Number(parsed.pid || 0),
            });
          }
        }
      } catch {}
      return hubs;
    }

    async function fetchNativeLsQuotas(force = false) {
      const now = Date.now();
      const cacheHasBoth = Boolean(
        cachedLsData &&
        cachedLsData.remaining5hPct != null &&
        cachedLsData.remainingWeeklyPct != null
      );
      if (!force && cachedLsData && cacheHasBoth && now - lastLsFetchMs < 3000) return cachedLsData;
      if (!force && now - lastLsAttemptMs < 3000) return cachedLsData;
      if (lsFetchInFlight) return lsFetchInFlight;

      lastLsAttemptMs = now;
      lsFetchInFlight = (async () => {
        const discovered = await discoverNativeLsHubs();
        const hubs = [];
        if (cachedLsHub && cachedLsHub.port) {
          hubs.push(cachedLsHub);
          for (const h of discovered) {
            if (h.port !== cachedLsHub.port) hubs.push(h);
          }
        } else {
          hubs.push(...discovered);
        }
        const parseGroupBuckets = (grp) => {
          const buckets = (grp && Array.isArray(grp.buckets)) ? grp.buckets : [];
          const b5h = buckets.find((b) => b && (b.window === '5h' || /5h/i.test(String(b.bucketId || '')))) || null;
          const bWk = buckets.find((b) => b && (b.window === 'weekly' || /weekly/i.test(String(b.bucketId || '')))) || null;
          const f5 = b5h && typeof b5h.remainingFraction === 'number' ? b5h.remainingFraction : null;
          const fWk = bWk && typeof bWk.remainingFraction === 'number' ? bWk.remainingFraction : null;
          return {
            remaining5hPct: f5 != null ? Math.max(0, Math.min(100, f5 * 100)) : null,
            remainingWeeklyPct: fWk != null ? Math.max(0, Math.min(100, fWk * 100)) : null,
            reset5h: (b5h && b5h.resetTime) || null,
            resetWeekly: (bWk && bWk.resetTime) || null,
            desc5h: (b5h && b5h.description) || '',
            descWeekly: (bWk && bWk.description) || '',
          };
        };

        for (const hub of hubs) {
          const hdr = hub.csrf ? { 'X-Codeium-Csrf-Token': hub.csrf } : {};
          const [statusRes, quotaRes] = await Promise.all([
            httpPostJsonLocal(hub.port, '/exa.language_server_pb.LanguageServerService/GetUserStatus', {}, hdr, 2400),
            httpPostJsonLocal(hub.port, '/exa.language_server_pb.LanguageServerService/RetrieveUserQuotaSummary', {}, hdr, 4500),
          ]);
          if (!statusRes || !statusRes.userStatus) {
            if (cachedLsHub && cachedLsHub.port === hub.port) cachedLsHub = null;
            continue;
          }
          cachedLsHub = hub;
          const us = statusRes.userStatus || {};
          const groups = (quotaRes && quotaRes.response && Array.isArray(quotaRes.response.groups))
            ? quotaRes.response.groups
            : [];
          const gemGroup = groups.find((g) => /gemini/i.test(String((g && g.displayName) || ''))) || groups[0] || null;
          const claudeGroup = groups.find((g) => /claude|gpt|3p/i.test(String((g && g.displayName) || ''))) || null;
          const gemParsed = parseGroupBuckets(gemGroup);
          const claudeParsed = parseGroupBuckets(claudeGroup);

          const cfgs = (us.cascadeModelConfigData && Array.isArray(us.cascadeModelConfigData.clientModelConfigs))
            ? us.cascadeModelConfigData.clientModelConfigs
            : [];
          if (gemParsed.remaining5hPct == null) {
            const gemCfg = cfgs.find((c) => c && c.quotaInfo && typeof c.quotaInfo.remainingFraction === 'number' && /gemini/i.test(String(c.label || '')));
            if (gemCfg) {
              gemParsed.remaining5hPct = Math.max(0, Math.min(100, gemCfg.quotaInfo.remainingFraction * 100));
              gemParsed.reset5h = gemCfg.quotaInfo.resetTime || gemParsed.reset5h;
            }
          }
          if (claudeParsed.remaining5hPct == null) {
            const clCfg = cfgs.find((c) => c && c.quotaInfo && typeof c.quotaInfo.remainingFraction === 'number' && /claude|gpt/i.test(String(c.label || '')));
            if (clCfg) {
              claudeParsed.remaining5hPct = Math.max(0, Math.min(100, clCfg.quotaInfo.remainingFraction * 100));
              claudeParsed.reset5h = clCfg.quotaInfo.resetTime || claudeParsed.reset5h;
            }
          }

          // Never wipe known valid quota values with null when RetrieveUserQuotaSummary transiently times out
          const emailStr = String(us.email || '');
          const samePrevLs = cachedLsData && emailStr && cachedLsData.email === emailStr ? cachedLsData : null;
          let vaultFallbackQ = null;
          if ((gemParsed.remainingWeeklyPct == null || gemParsed.remaining5hPct == null) && emailStr) {
            try {
              const accId = makeAccountId(emailStr, us.name);
              const idxList = await ensureAccountsIndexAsync();
              const found = idxList.find((a) => a && a.id === accId);
              if (found && found.quotas) vaultFallbackQ = found.quotas;
            } catch {}
          }
          const prevGem = (samePrevLs && samePrevLs.groups && samePrevLs.groups.gemini) || null;
          const prevCla = (samePrevLs && samePrevLs.groups && samePrevLs.groups.claude) || null;
          if (gemParsed.remaining5hPct == null) {
            gemParsed.remaining5hPct = (prevGem && prevGem.remaining5hPct != null)
              ? prevGem.remaining5hPct
              : (vaultFallbackQ && vaultFallbackQ.gem5h != null ? Number(vaultFallbackQ.gem5h) : null);
            gemParsed.reset5h = gemParsed.reset5h || (prevGem && prevGem.reset5h) || (vaultFallbackQ && vaultFallbackQ.reset5h) || null;
          }
          if (gemParsed.remainingWeeklyPct == null) {
            gemParsed.remainingWeeklyPct = (prevGem && prevGem.remainingWeeklyPct != null)
              ? prevGem.remainingWeeklyPct
              : (vaultFallbackQ && vaultFallbackQ.gemWk != null ? Number(vaultFallbackQ.gemWk) : null);
            gemParsed.resetWeekly = gemParsed.resetWeekly || (prevGem && prevGem.resetWeekly) || (vaultFallbackQ && vaultFallbackQ.resetWk) || null;
          }
          if (claudeParsed.remaining5hPct == null) {
            claudeParsed.remaining5hPct = (prevCla && prevCla.remaining5hPct != null)
              ? prevCla.remaining5hPct
              : (vaultFallbackQ && vaultFallbackQ.claude5h != null ? Number(vaultFallbackQ.claude5h) : null);
            claudeParsed.reset5h = claudeParsed.reset5h || (prevCla && prevCla.reset5h) || (vaultFallbackQ && vaultFallbackQ.claudeReset5h) || null;
          }
          if (claudeParsed.remainingWeeklyPct == null) {
            claudeParsed.remainingWeeklyPct = (prevCla && prevCla.remainingWeeklyPct != null)
              ? prevCla.remainingWeeklyPct
              : (vaultFallbackQ && vaultFallbackQ.claudeWk != null ? Number(vaultFallbackQ.claudeWk) : null);
            claudeParsed.resetWeekly = claudeParsed.resetWeekly || (prevCla && prevCla.resetWeekly) || (vaultFallbackQ && vaultFallbackQ.claudeResetWk) || null;
          }

          const ps = us.planStatus || {};
          const pi = ps.planInfo || {};
          const ut = us.userTier || {};
          const resolvedTier = resolveTierMeta(ut.id, ut.name || pi.planName, ut.description);
          cachedLsData = {
            ok: true,
            name: String(us.name || ''),
            email: emailStr,
            avatarUrl: String(us.profilePictureUrl || ''),
            tierId: resolvedTier.tierId,
            tierName: resolvedTier.tierName || String(ut.name || pi.planName || ''),
            tierMultiplier: resolvedTier.tierMultiplier,
            planName: String(pi.planName || ''),
            availPromptCredits: ps.availablePromptCredits != null ? Number(ps.availablePromptCredits) : null,
            monthlyPromptCredits: pi.monthlyPromptCredits != null ? Number(pi.monthlyPromptCredits) : null,
            remaining5hPct: gemParsed.remaining5hPct,
            used5hPct: gemParsed.remaining5hPct != null ? Math.max(0, Math.min(100, 100 - gemParsed.remaining5hPct)) : null,
            reset5h: gemParsed.reset5h,
            remainingWeeklyPct: gemParsed.remainingWeeklyPct,
            usedWeeklyPct: gemParsed.remainingWeeklyPct != null ? Math.max(0, Math.min(100, 100 - gemParsed.remainingWeeklyPct)) : null,
            resetWeekly: gemParsed.resetWeekly,
            desc5h: gemParsed.desc5h,
            descWeekly: gemParsed.descWeekly,
            groups: {
              gemini: gemParsed,
              claude: claudeParsed,
            },
            ts: Date.now(),
          };
          lastLsFetchMs = Date.now();
          try { void syncCurrentAccountToVault(cachedLsData, false); } catch {}
          return cachedLsData;
        }
        return cachedLsData;
      })().finally(() => {
        lsFetchInFlight = null;
      });
      return lsFetchInFlight;
    }

    function httpGetJsonLocal(port, reqPath, timeoutMs = 1800) {
      return new Promise((resolve) => {
        if (!port) { resolve(null); return; }
        const req = http.request({
          hostname: '127.0.0.1',
          port,
          path: reqPath,
          method: 'GET',
          timeout: timeoutMs,
        }, (res) => {
          if (res.statusCode !== 200) {
            res.resume();
            resolve(null);
            return;
          }
          const chunks = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () => {
            try {
              resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
            } catch {
              resolve(null);
            }
          });
        });
        req.on('timeout', () => { try { req.destroy(); } catch {} resolve(null); });
        req.on('error', () => resolve(null));
        req.end();
      });
    }

    async function discoverUsageMonitorPorts() {
      const ports = [];
      let fh = null;
      try {
        const logPath = path.join(app.getPath('userData'), 'logs', 'language_server.log');
        const stat = await fsPromises.stat(logPath);
        const readLen = Math.min(stat.size, 256 * 1024);
        fh = await fsPromises.open(logPath, 'r');
        const buf = Buffer.alloc(readLen);
        await fh.read(buf, 0, readLen, Math.max(0, stat.size - readLen));
        await fh.close();
        fh = null;
        const tail = buf.toString('utf8');
        const re = /Sidecar usage-monitor\/panel gateway listening on 127\.0\.0\.1:(\d+), proxying to loopback port (\d+)/g;
        let m;
        let lastGw = 0;
        let lastLoop = 0;
        while ((m = re.exec(tail)) !== null) {
          lastGw = parseInt(m[1], 10);
          lastLoop = parseInt(m[2], 10);
        }
        if (lastLoop > 0) ports.push(lastLoop);
        if (lastGw > 0 && lastGw !== lastLoop) ports.push(lastGw);
      } catch {
        if (fh) { try { await fh.close(); } catch {} }
      }
      return ports;
    }

    function buildNormalizedUsage(rawTel, snap, umSettings, cfg, nativeLs) {
      const rawTokB = Number(cfg.usageWeeklyTokenBudget || (umSettings && umSettings.weeklyTokenBudget));
      const weeklyTokenBudget = Number.isFinite(rawTokB) && rawTokB > 0 ? rawTokB : 150000000;
      const rawCostB = Number(cfg.usageWeeklyCostBudget || (umSettings && umSettings.weeklyCostBudget));
      const weeklyCostBudget = Number.isFinite(rawCostB) && rawCostB > 0 ? rawCostB : 100;
      const quotaDisplayMode = (umSettings && umSettings.quotaDisplayMode) || 'remaining';

      const quotasRoot = (rawTel && rawTel.quotas) || (snap && snap.quotas) || {};
      const pool = quotasRoot.activePool || (Array.isArray(quotasRoot.pools) && quotasRoot.pools[0]) || {};
      const cycle5h = pool.cycle5h || { calls: 0, tokens: 0, costUsd: 0 };
      const cycleWeekly = pool.cycleWeekly || { calls: 0, tokens: 0, costUsd: 0 };

      const lsHas5h = Boolean(nativeLs && nativeLs.remaining5hPct != null);
      const lsHasWk = Boolean(nativeLs && nativeLs.remainingWeeklyPct != null);

      const hasOfficial5h = lsHas5h || Boolean(pool.has5h && (pool.usedPct != null || pool.remainingPct != null));
      const hasOfficialWeekly = lsHasWk || Boolean(pool.hasWeekly && (pool.weeklyUsedPct != null || pool.weeklyRemainingPct != null));

      const remaining5hPct = lsHas5h
        ? Number(nativeLs.remaining5hPct)
        : (pool.remainingPct != null ? Number(pool.remainingPct) : (pool.usedPct != null ? Math.max(0, 100 - Number(pool.usedPct)) : null));
      const remainingWeeklyPct = lsHasWk
        ? Number(nativeLs.remainingWeeklyPct)
        : (pool.weeklyRemainingPct != null ? Number(pool.weeklyRemainingPct) : (pool.weeklyUsedPct != null ? Math.max(0, 100 - Number(pool.weeklyUsedPct)) : null));

      const official5hPct = hasOfficial5h
        ? (quotaDisplayMode === 'used' ? (100 - remaining5hPct) : remaining5hPct)
        : null;
      const officialWeeklyPct = hasOfficialWeekly
        ? (quotaDisplayMode === 'used' ? (100 - remainingWeeklyPct) : remainingWeeklyPct)
        : null;

      const localWeeklyTokenPct = weeklyTokenBudget > 0 ? Math.min(999, (Number(cycleWeekly.tokens || 0) / weeklyTokenBudget) * 100) : 0;
      const localWeeklyCostPct = weeklyCostBudget > 0 ? Math.min(999, (Number(cycleWeekly.costUsd || 0) / weeklyCostBudget) * 100) : 0;

      const ac = (rawTel && rawTel.activeConversation) || null;
      const runningList = Array.isArray(rawTel && rawTel.runningConversations) ? rawTel.runningConversations : [];
      const activeCount = rawTel ? runningList.length : Number((snap && snap.runningCount) || 0);
      const subCount = rawTel
        ? runningList.reduce((acc, c) => acc + Number((c && c.subagentCount) || 0), 0)
        : Number((snap && snap.runningSubCount) || 0);
      const hasWaiting = rawTel
        ? runningList.some((c) => Boolean(c && c.mainActivity && c.mainActivity.waitingApproval))
        : Boolean(snap && snap.hasWaiting);

      const tps = ac ? (ac.latestTokPerSec ?? ac.lastKnownTokPerSec ?? null) : null;
      const avgTps = ac ? (ac.avgTokPerSec ?? null) : null;
      const ttft = ac ? (ac.latestTtftSec ?? ac.lastKnownTtftSec ?? null) : null;
      const stepCost = ac ? (ac.latestStepCostUsd ?? null) : null;
      const sessionCost = ac ? (ac.sessionCostUsd ?? null) : null;
      const cacheHitPct = ac ? (ac.sessionCacheHitPct ?? ac.latestCacheHitPct ?? null) : null;

      const ctx = (ac && ac.context) || null;
      const account = (nativeLs && nativeLs.name)
        ? {
            name: nativeLs.name,
            email: nativeLs.email,
            tierName: nativeLs.tierName,
            planName: nativeLs.planName,
            totalConversations: Number((rawTel && rawTel.account && rawTel.account.totalConversations) || 0),
          }
        : ((rawTel && rawTel.account) || null);
      const consumption = (rawTel && rawTel.consumption) || null;
      const la = (ac && ac.liveActivity) || null;
      const taskSteps = (la && la.taskSteps && Array.isArray(la.taskSteps.items))
        ? {
            total: Number(la.taskSteps.total || la.taskSteps.items.length),
            done: Number(la.taskSteps.done || 0),
            inProgress: Number(la.taskSteps.inProgress || 0),
            currentTitle: String(la.taskSteps.currentTitle || ''),
            items: la.taskSteps.items.slice(0, 8).map((it) => ({
              title: String((it && it.title) || '').slice(0, 80),
              status: String((it && it.status) || 'pending'),
            })),
          }
        : null;

      return {
        ok: true,
        source: nativeLs ? (rawTel ? 'ls+sidecar' : 'native-ls') : (rawTel ? 'sidecar' : (snap ? 'snapshot' : 'offline')),
        ts: Date.now(),
        isRunning: Boolean((ac && ac.isRunning) || activeCount > 0),
        activeCount,
        subCount,
        hasWaiting,
        activeTitle: (ac && ac.title) || '',
        activeModel: (ac && (ac.activeModelLabel || ac.activeModelShort)) || '',
        livePhase: (la && la.phase) || '',
        liveActivity: la ? {
          phase: String(la.phase || ''),
          toolName: String(la.toolName || ''),
          actionKey: String(la.actionKey || ''),
          waitingApproval: Boolean(la.waitingApproval),
          detail: String(la.detail || '').slice(0, 140),
          stepProgress: String(la.stepProgress || ''),
          startedAtMs: Number(la.startedAtMs || 0),
          taskSteps,
        } : null,
        latestThinkingTokens: ac && ac.latestThinkingTokens != null ? Number(ac.latestThinkingTokens) : null,
        latestOutputTokens: ac && ac.latestOutputTokens != null ? Number(ac.latestOutputTokens) : null,
        tps: tps != null ? Number(tps) : null,
        avgTps: avgTps != null ? Number(avgTps) : null,
        ttft: ttft != null ? Number(ttft) : null,
        stepCost: stepCost != null ? Number(stepCost) : null,
        sessionCost: sessionCost != null ? Number(sessionCost) : null,
        cacheHitPct: cacheHitPct != null ? Number(cacheHitPct) : null,
        context: ctx ? {
          usedPct: Number(ctx.usedPct || 0),
          totalTokens: Number(ctx.totalTokens || 0),
          limitTokens: Number(ctx.limitTokens || 0),
          messagesTokens: Number(ctx.messagesTokens || 0),
          toolResultsTokens: Number(ctx.toolResultsTokens || 0),
          systemToolsTokens: Number(ctx.systemToolsTokens || 0),
          mcpToolsTokens: Number(ctx.mcpToolsTokens || 0),
          skillsTokens: Number(ctx.skillsTokens || 0),
        } : null,
        quotas: {
          poolLabel: pool.poolLabel || 'Gemini',
          displayMode: quotaDisplayMode,
          hasOfficial5h,
          hasOfficialWeekly,
          remaining5hPct,
          remainingWeeklyPct,
          official5hPct,
          officialWeeklyPct,
          reset5h: (nativeLs && nativeLs.reset5h) || pool.resetTime || null,
          resetWeekly: (nativeLs && nativeLs.resetWeekly) || pool.weeklyResetTime || null,
          desc5h: (nativeLs && nativeLs.desc5h) || '',
          descWeekly: (nativeLs && nativeLs.descWeekly) || '',
          groups: (nativeLs && nativeLs.groups) || null,
          cycle5h: {
            calls: Number(cycle5h.calls || 0),
            tokens: Number(cycle5h.tokens || 0),
            costUsd: Number(cycle5h.costUsd || 0),
          },
          cycleWeekly: {
            calls: Number(cycleWeekly.calls || 0),
            tokens: Number(cycleWeekly.tokens || 0),
            costUsd: Number(cycleWeekly.costUsd || 0),
          },
          weeklyTokenBudget,
          weeklyCostBudget,
          localWeeklyTokenPct,
          localWeeklyCostPct,
          note: (!hasOfficial5h && !hasOfficialWeekly)
            ? 'Google Teams скрывает официальные % G5h/Gw — идёт локальный расчёт'
            : '',
        },
        account: account ? {
          name: account.name || '',
          email: account.email || '',
          tierName: account.tierName || '',
          planName: account.planName || '',
          totalConversations: Number(account.totalConversations || 0),
        } : null,
        consumption: consumption && consumption.account ? {
          accountCostUsd: Number(consumption.account.costUsd || 0),
          accountSavedUsd: Number(consumption.account.savedCostUsd || 0),
          accountTokens: Number(consumption.account.totalTokens || 0),
        } : null,
      };
    }

    async function collectUsageTelemetry(opts = {}) {
      const force = Boolean(opts && opts.force);
      const now = Date.now();
      if (!force && cachedUsagePayload && now - lastUsageFetchMs < 1500) {
        return cachedUsagePayload;
      }
      if (!force && usageFetchInFlight) return usageFetchInFlight;

      const runCollect = (async () => {
        const cfg = readConfigSafe();
        const umSettings = await readJsonFileAsync(UM_SETTINGS_PATH, {});
        let snap = null;
        try {
          const stSnap = await fsPromises.stat(UM_SNAPSHOT_PATH);
          // Ignore stale snapshots from disabled usage-monitor (> 25s old) so isRunning never jams true!
          if ((now - stSnap.mtimeMs) < 25000) {
            snap = await readJsonFileAsync(UM_SNAPSHOT_PATH, null);
          }
        } catch {}

        const nativeLs = await fetchNativeLsQuotas(force);

        let rawTel = null;
        if (cachedUmPort) {
          rawTel = await httpGetJsonLocal(cachedUmPort, '/api/telemetry', 280);
          if (!rawTel) cachedUmPort = 0;
        }
        if (!rawTel && !force && now - lastPortScanMs > 60000) {
          lastPortScanMs = now;
          const candidates = await discoverUsageMonitorPorts();
          for (const p of candidates) {
            const probe = await httpGetJsonLocal(p, '/api/telemetry', 280);
            if (probe && probe.quotas) {
              cachedUmPort = p;
              rawTel = probe;
              break;
            }
          }
        }

        cachedUsagePayload = buildNormalizedUsage(rawTel, snap, umSettings, cfg, nativeLs);
        lastUsageFetchMs = Date.now();
        return cachedUsagePayload;
      })();

      if (!force) {
        usageFetchInFlight = runCollect.finally(() => {
          if (usageFetchInFlight === runCollect) usageFetchInFlight = null;
        });
        return usageFetchInFlight;
      }
      return runCollect;
    }

    // --- Encrypted Local Account Vault & 1-Click Switcher (DPAPI via scripts/account_vault.ps1) ---
    const VAULT_DIR = path.join(DATA_DIR, 'vault');
    const ACCOUNTS_JSON = path.join(VAULT_DIR, 'accounts.json');
    const PENDING_SWITCH_JSON = path.join(VAULT_DIR, 'pending_switch.json');
    const VAULT_SCRIPT = path.join(PLUGIN_ROOT, 'scripts', 'account_vault.ps1');
    const lastVaultSnapById = new Map();
    let vaultQueue = Promise.resolve();
    let vaultSwitchInFlight = false;
    let repatchInFlight = false;
    let vaultRefreshInFlight = false;
    let cachedOAuthClientPairs = null;
    let oauthEmptyUntil = 0;
    let oauthDiscoveryInFlight = null;

    const OFFICIAL_OAUTH_CLIENT_ID_SHA256 = 'bf00c418024ba6bf606ccdc37120976e41bc429dd1d46ecf16a729aa532626ea';
    const CLOUD_CODE_HOSTS = [
      'daily-cloudcode-pa.googleapis.com',
      'cloudcode-pa.googleapis.com',
    ];
    const ACCOUNT_REFRESH_UA = `antigravity/hub/4.3.0 (os_type=windows; arch=${process.arch === 'x64' ? 'amd64' : process.arch})`;

    function resolveTierMeta(tierIdRaw, tierNameRaw, tierDescRaw = '') {
      const tierId = String(tierIdRaw || '').trim();
      const rawName = String(tierNameRaw || '').trim();
      const rawDesc = String(tierDescRaw || '').trim();
      const idLow = tierId.toLowerCase();
      const combined = `${tierId} ${rawName} ${rawDesc}`;
      const tierMultiplier = /(?:^|[-_\s])5x(?:$|[-_\s])|ultra[-_]?lite/i.test(combined)
        ? '5x'
        : (/(?:^|[-_\s])20x(?:$|[-_\s])/i.test(combined) ||
            idLow === 'g1-ultra-tier' ||
            (/^g1-ultra(?:-[a-z0-9]+)?-tier$/i.test(idLow) && !/lite|5x/i.test(idLow)))
          ? '20x'
          : '';
      const tierName = rawName || (
        /ultra/i.test(idLow)
          ? 'Google AI Ultra'
          : /pro/i.test(idLow)
            ? 'Google AI Pro'
            : /team|enterprise|business/i.test(idLow)
              ? 'Google AI Teams'
              : /free|standard/i.test(idLow)
                ? 'Google AI Free'
                : ''
      );
      const lowName = `${tierId} ${tierName}`.toLowerCase();
      const tierKind = /ultra/.test(lowName)
        ? 'ultra'
        : /team|enterprise|business/.test(lowName)
          ? 'teams'
          : /\bpro\b|g1-pro/.test(lowName)
            ? 'pro'
            : /free|standard/.test(lowName)
              ? 'free'
              : '';
      return { tierId, tierName, tierMultiplier, tierKind };
    }

    function computeTierDowngrade(prevEntry, nextMeta) {
      const prevMeta = resolveTierMeta(prevEntry && prevEntry.tierId, prevEntry && prevEntry.tierName);
      const paidKinds = new Set(['ultra', 'pro', 'teams']);
      if (paidKinds.has(nextMeta.tierKind)) return '';
      if (nextMeta.tierKind === 'free' && paidKinds.has(prevMeta.tierKind)) {
        return prevMeta.tierName || (prevEntry && prevEntry.tierName) || 'Paid';
      }
      return (prevEntry && prevEntry.tierDowngradedFrom) ? String(prevEntry.tierDowngradedFrom) : '';
    }

    function httpsPostSimple(urlStr, bodyStr, headers = {}, timeoutMs = 6000) {
      return new Promise((resolve) => {
        try {
          const u = new URL(urlStr);
          const req = https.request({
            hostname: u.hostname,
            port: u.port || 443,
            path: u.pathname + u.search,
            method: 'POST',
            headers: {
              'Content-Length': Buffer.byteLength(bodyStr),
              ...headers,
            },
            timeout: timeoutMs,
          }, (res) => {
            const chunks = [];
            res.on('data', (c) => chunks.push(c));
            res.on('end', () => {
              const text = Buffer.concat(chunks).toString('utf8');
              let json = null;
              try { json = JSON.parse(text); } catch {}
              resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode || 0, text, json });
            });
          });
          req.on('timeout', () => { try { req.destroy(); } catch {} resolve({ ok: false, status: 0, text: '', json: null, error: 'timeout' }); });
          req.on('error', (e) => resolve({ ok: false, status: 0, text: '', json: null, error: String(e && e.message ? e.message : e) }));
          req.write(bodyStr);
          req.end();
        } catch (e) {
          resolve({ ok: false, status: 0, text: '', json: null, error: String(e && e.message ? e.message : e) });
        }
      });
    }

    async function discoverNativeOAuthClientsAsync() {
      if (Array.isArray(cachedOAuthClientPairs) && cachedOAuthClientPairs.length > 0) {
        return cachedOAuthClientPairs;
      }
      if (Date.now() < oauthEmptyUntil) return [];
      if (oauthDiscoveryInFlight) return oauthDiscoveryInFlight;

      oauthDiscoveryInFlight = (async () => {
      const candidates = [];
      try {
        const execDir = path.dirname(process.execPath);
        candidates.push(path.join(execDir, 'resources', 'bin', 'language_server.exe'));
        candidates.push(path.join(execDir, 'resources', 'app', 'extensions', 'antigravity', 'bin', 'language_server_windows_x64.exe'));
      } catch {}
      const localApp = process.env.LOCALAPPDATA || '';
      if (localApp) {
        candidates.push(path.join(localApp, 'Programs', 'antigravity', 'resources', 'bin', 'language_server.exe'));
        candidates.push(path.join(localApp, 'Programs', 'Antigravity', 'resources', 'bin', 'language_server.exe'));
      }
      let binPath = '';
      for (const p of candidates) {
        if (p && await pathExistsAsync(p)) {
          binPath = p;
          break;
        }
      }
      if (!binPath) return [];
      let fh = null;
      try {
        fh = await fsPromises.open(binPath, 'r');
        let rodataBuf = null;
        try {
          const hdr = Buffer.alloc(4096);
          await fh.read(hdr, 0, hdr.length, 0);
          if (hdr.readUInt16LE(0) === 0x5a4d) {
            const pe = hdr.readUInt32LE(60);
            if (pe > 0 && pe + 24 < hdr.length && hdr.readUInt32LE(pe) === 0x4550) {
              const count = hdr.readUInt16LE(pe + 6);
              const table = pe + 24 + hdr.readUInt16LE(pe + 20);
              for (let i = 0; i < count && table + (i + 1) * 40 <= hdr.length; i++) {
                const o = table + i * 40;
                const sName = hdr.toString('ascii', o, o + 8).replace(/\0+$/, '');
                if (sName === '.rdata') {
                  const size = hdr.readUInt32LE(o + 16);
                  const start = hdr.readUInt32LE(o + 20);
                  if (size > 0 && size < 96 * 1024 * 1024) {
                    rodataBuf = Buffer.alloc(size);
                    await fh.read(rodataBuf, 0, size, start);
                  }
                  break;
                }
              }
            }
          }
        } finally {
          if (fh) { try { await fh.close(); } catch {} fh = null; }
        }
        if (!rodataBuf) return [];
        const text = rodataBuf.toString('latin1');
        const idRe = /(\d{8,})(-[A-Za-z0-9_-]{8,80}\.apps\.googleusercontent\.com)/g;
        const secRe = /GOCSPX-[A-Za-z0-9_-]{8,80}/g;
        const idMap = new Map();
        const secs = [];
        const seenSec = new Set();
        let m;
        while ((m = idRe.exec(text)) !== null) {
          const digits = m[1];
          const suffix = m[2];
          let bestId = `${digits.length > 24 ? digits.slice(-24) : digits}${suffix}`;
          let official = false;
          for (let trim = 0; trim <= digits.length - 8; trim++) {
            const cand = `${digits.slice(trim)}${suffix}`;
            const digest = crypto.createHash('sha256').update(cand, 'utf8').digest('hex');
            if (digest === OFFICIAL_OAUTH_CLIENT_ID_SHA256) {
              bestId = cand;
              official = true;
              break;
            }
          }
          const prev = idMap.get(bestId);
          if (!prev || (official && !prev.official)) {
            idMap.set(bestId, { id: bestId, official, pos: m.index });
          }
        }
        while ((m = secRe.exec(text)) !== null) {
          const raw = m[0];
          const slice = raw.length > 35 ? raw.slice(0, 35) : raw;
          if (/^GOCSPX-[A-Za-z0-9_-]{12,60}$/.test(slice) && !seenSec.has(slice)) {
            seenSec.add(slice);
            secs.push({ secret: slice, pos: m.index });
          }
        }
        const ids = [...idMap.values()].sort((a, b) => (b.official ? 1 : 0) - (a.official ? 1 : 0) || a.pos - b.pos);
        const pairs = [];
        for (const idObj of ids) {
          const nearSecs = [...secs].sort((a, b) => Math.abs(a.pos - idObj.pos) - Math.abs(b.pos - idObj.pos));
          for (const secObj of nearSecs.slice(0, 4)) {
            pairs.push({ id: idObj.id, secret: secObj.secret });
          }
        }
        if (pairs.length > 0) {
          cachedOAuthClientPairs = pairs;
        } else {
          oauthEmptyUntil = Date.now() + 30000;
        }
        return pairs;
      } catch {
        if (fh) { try { await fh.close(); } catch {} }
        oauthEmptyUntil = Date.now() + 15000;
        return [];
      }
      })().finally(() => {
        oauthDiscoveryInFlight = null;
      });
      return oauthDiscoveryInFlight;
    }

    async function exchangeRefreshTokenForAccess(refreshToken) {
      if (!refreshToken) return { ok: false, rejected: true, error: 'missing_refresh_token' };
      const discovered = await discoverNativeOAuthClientsAsync();
      const pairs = [...discovered];
      if (!pairs.length) return { ok: false, rejected: false, error: 'oauth_client_unavailable' };
      let sawInvalidGrant = false;
      for (let i = 0; i < pairs.length; i++) {
        const pair = pairs[i];
        const body = new URLSearchParams({
          client_id: pair.id,
          client_secret: pair.secret,
          grant_type: 'refresh_token',
          refresh_token: refreshToken,
        }).toString();
        const res = await httpsPostSimple(
          'https://oauth2.googleapis.com/token',
          body,
          { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': ACCOUNT_REFRESH_UA },
          5500
        );
        if (res.ok && res.json && res.json.access_token) {
          if (i > 0 && Array.isArray(cachedOAuthClientPairs)) {
            cachedOAuthClientPairs = [pair, ...cachedOAuthClientPairs.filter((p) => p !== pair)];
          }
          return { ok: true, accessToken: String(res.json.access_token) };
        }
        const errCode = String((res.json && res.json.error) || '');
        if (errCode === 'invalid_grant') {
          sawInvalidGrant = true;
          continue;
        }
        if (errCode === 'invalid_client' || errCode === 'unauthorized_client') {
          continue;
        }
        return { ok: false, rejected: false, error: errCode || `http_${res.status}` };
      }
      return { ok: false, rejected: sawInvalidGrant, error: sawInvalidGrant ? 'invalid_grant' : 'oauth_rejected' };
    }

    async function fetchCloudCodeAccountSnapshot(accessToken) {
      let preferredHost = '';
      const postCloud = async (method, payload) => {
        const hosts = preferredHost
          ? [preferredHost, ...CLOUD_CODE_HOSTS.filter((h) => h !== preferredHost)]
          : CLOUD_CODE_HOSTS;
        for (const host of hosts) {
          const res = await httpsPostSimple(
            `https://${host}/v1internal:${method}`,
            JSON.stringify(payload || {}),
            {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
              'User-Agent': ACCOUNT_REFRESH_UA,
            },
            5000
          );
          if (res.status === 401) return { unauthorized: true };
          if (res.ok && res.json && typeof res.json === 'object') {
            preferredHost = host;
            return { ok: true, data: res.json.response || res.json };
          }
        }
        return { ok: false };
      };

      const setupRes = await postCloud('loadCodeAssist', { metadata: { ideType: 'ANTIGRAVITY' } });
      if (setupRes.unauthorized) return { ok: false, unauthorized: true };
      if (!setupRes.ok || !setupRes.data) return { ok: false };
      const setup = setupRes.data;
      const tierObj = setup.paidTier || setup.currentTier || setup.userTier || {};
      const tierMeta = resolveTierMeta(tierObj.id, tierObj.name, tierObj.description);
      const proj = (setup.cloudaicompanionProject && setup.cloudaicompanionProject.id) ||
        (typeof setup.cloudaicompanionProject === 'string' ? setup.cloudaicompanionProject : '');

      let summaryRes = await postCloud('retrieveUserQuotaSummary', proj ? { project: proj } : {});
      if (summaryRes.unauthorized) return { ok: false, unauthorized: true };
      if (!summaryRes.ok && proj) {
        summaryRes = await postCloud('retrieveUserQuotaSummary', {});
      }

      const rawSummary = (summaryRes.ok && summaryRes.data && (summaryRes.data.quotaSummary || summaryRes.data)) || {};
      const groups = Array.isArray(rawSummary.groups) ? rawSummary.groups : [];
      const parseGroup = (grp) => {
        const buckets = (grp && Array.isArray(grp.buckets)) ? grp.buckets : [];
        const b5h = buckets.find((b) => b && (b.window === '5h' || /5h/i.test(String(b.bucketId || b.bucket_id || '')))) || null;
        const bWk = buckets.find((b) => b && (b.window === 'weekly' || /weekly/i.test(String(b.bucketId || b.bucket_id || '')))) || null;
        const f5 = b5h ? (b5h.remainingFraction ?? b5h.remaining_fraction) : null;
        const fW = bWk ? (bWk.remainingFraction ?? bWk.remaining_fraction) : null;
        return {
          p5: typeof f5 === 'number' ? Math.round(Math.max(0, Math.min(100, f5 * 100))) : null,
          pW: typeof fW === 'number' ? Math.round(Math.max(0, Math.min(100, fW * 100))) : null,
          r5: (b5h && (b5h.resetTime || b5h.reset_time)) || null,
          rW: (bWk && (bWk.resetTime || bWk.reset_time)) || null,
        };
      };
      const gemGroup = groups.find((g) => /gemini/i.test(String((g && (g.displayName || g.name)) || ''))) || groups[0] || null;
      const claudeGroup = groups.find((g) => /claude|gpt|3p/i.test(String((g && (g.displayName || g.name)) || ''))) || null;
      const g = parseGroup(gemGroup);
      const c = parseGroup(claudeGroup);

      // Best-effort avatar fetch via userinfo (non-blocking if unavailable)
      let avatarUrl = '';
      try {
        const uRes = await new Promise((resolve) => {
          const req = https.request({
            hostname: 'www.googleapis.com',
            port: 443,
            path: '/oauth2/v2/userinfo',
            method: 'GET',
            headers: { Authorization: `Bearer ${accessToken}`, 'User-Agent': ACCOUNT_REFRESH_UA },
            timeout: 3200,
          }, (res) => {
            const chunks = [];
            res.on('data', (ch) => chunks.push(ch));
            res.on('end', () => {
              try { resolve(res.statusCode === 200 ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : null); } catch { resolve(null); }
            });
          });
          req.on('timeout', () => { try { req.destroy(); } catch {} resolve(null); });
          req.on('error', () => resolve(null));
          req.end();
        });
        if (uRes && typeof uRes.picture === 'string' && uRes.picture.startsWith('https://')) {
          avatarUrl = uRes.picture;
        }
      } catch {}

      return {
        ok: true,
        tierMeta,
        avatarUrl,
        quotas: {
          gem5h: g.p5,
          gemWk: g.pW,
          reset5h: g.r5,
          resetWk: g.rW,
          claude5h: c.p5,
          claudeWk: c.pW,
          claudeReset5h: c.r5,
          claudeResetWk: c.rW,
        },
      };
    }

    function withVaultLock(fn) {
      const next = vaultQueue.then(() => fn(), () => fn());
      vaultQueue = next.then(() => {}, () => {});
      return next;
    }

    let cachedAccountsIndex = null;

    async function ensureAccountsIndexAsync() {
      if (Array.isArray(cachedAccountsIndex)) {
        return cachedAccountsIndex.map((a) => ({ ...a }));
      }
      const data = await readJsonFileAsync(ACCOUNTS_JSON, { accounts: [] });
      cachedAccountsIndex = Array.isArray(data && data.accounts) ? data.accounts : [];
      return cachedAccountsIndex.map((a) => ({ ...a }));
    }

    async function writeAccountsIndexAsync(accounts) {
      const next = Array.isArray(accounts) ? accounts : [];
      cachedAccountsIndex = next.map((a) => ({ ...a }));
      selfConfigWriteActive++;
      try {
        await writeFileAtomicAsyncNoFsync(ACCOUNTS_JSON, JSON.stringify({ accounts: cachedAccountsIndex }, null, 2));
        lastSelfConfigWriteAt = Date.now();
      } catch (err) {
        console.error('[LiquidBG Main] writeAccountsIndexAsync failed:', err);
      } finally {
        selfConfigWriteActive = Math.max(0, selfConfigWriteActive - 1);
      }
    }

    async function hasValidVaultSnapshotAsync(vaultFile) {
      try {
        const st = await fsPromises.stat(vaultFile);
        return st.isFile() && st.size > 64;
      } catch {
        return false;
      }
    }

    function makeAccountId(email, name) {
      const key = String(email || name || '').trim().toLowerCase();
      if (!key) return '';
      return crypto.createHash('sha256').update(key).digest('hex').slice(0, 16);
    }

    function quoteWinArg(arg) {
      const s = String(arg);
      if (s.length > 0 && !/[\s"&|<>^]/.test(s)) return s;
      return `"${s.replace(/(\\*)"/g, '$1$1\\"').replace(/(\\+)$/, '$1$1')}"`;
    }

    async function launchDetachedPsViaWmi(scriptPath, psArgs) {
      // Launch OUTSIDE Antigravity's Windows Job Object via WMI Win32_Process.Create using -EncodedCommand
      if (!(await pathExistsAsync(scriptPath))) {
        return { ok: false, error: `Script not found: ${path.basename(scriptPath)}` };
      }
      const argLine = [
        '-NoProfile',
        '-WindowStyle', 'Hidden',
        '-ExecutionPolicy', 'Bypass',
        '-File', scriptPath,
        ...psArgs,
      ].map(quoteWinArg).join(' ');
      const innerCmd = `${quoteWinArg(POWERSHELL_EXE)} ${argLine}`;
      const psEsc = innerCmd.replace(/'/g, "''");
      const wmiScript = [
        "$ErrorActionPreference = 'Stop'",
        "$si = New-CimInstance -ClassName Win32_ProcessStartup -Property @{ ShowWindow = [uint16]0 } -ClientOnly",
        `$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = '${psEsc}'; ProcessStartupInformation = $si }`,
        'if ($null -eq $r -or $r.ReturnValue -ne 0) { [Console]::Error.WriteLine("WMI_CREATE_FAILED:" + ($r.ReturnValue)); exit 1 }',
        'Write-Output ("PID:" + $r.ProcessId)',
      ].join('; ');
      const encoded = Buffer.from(wmiScript, 'utf16le').toString('base64');

      return new Promise((resolve) => {
        let settled = false;
        const done = (res) => { if (!settled) { settled = true; resolve(res); } };
        try {
          const child = childProcess.spawn(POWERSHELL_EXE, ['-NoProfile', '-WindowStyle', 'Hidden', '-ExecutionPolicy', 'Bypass', '-EncodedCommand', encoded], {
            windowsHide: true,
          });
          let out = '';
          let err = '';
          const timer = setTimeout(() => {
            try { child.kill(); } catch {}
            done({ ok: false, error: 'WMI launch timed out (12s)' });
          }, 12000);
          child.stdout.on('data', (d) => { out += d.toString('utf8'); });
          child.stderr.on('data', (d) => { err += d.toString('utf8'); });
          child.on('close', (code) => {
            clearTimeout(timer);
            const m = out.match(/PID:(\d+)/);
            if (code === 0 && m) {
              done({ ok: true, pid: Number(m[1]) });
            } else {
              done({ ok: false, error: (err || out || `WMI exited with code ${code}`).trim() });
            }
          });
          child.on('error', (e) => {
            clearTimeout(timer);
            done({ ok: false, error: String(e && e.message ? e.message : e) });
          });
        } catch (e) {
          done({ ok: false, error: String(e && e.message ? e.message : e) });
        }
      });
    }

    async function runVaultPs(args) {
      if (!(await pathExistsAsync(VAULT_SCRIPT))) {
        return { ok: false, error: 'vault script missing' };
      }
      return new Promise((resolve) => {
        let out = '';
        let err = '';
        let settled = false;
        const done = (res) => { if (!settled) { settled = true; resolve(res); } };
        try {
          const child = childProcess.spawn(POWERSHELL_EXE, ['-NoProfile', '-WindowStyle', 'Hidden', '-ExecutionPolicy', 'Bypass', '-File', VAULT_SCRIPT, ...args], {
            windowsHide: true,
          });
          const timer = setTimeout(() => {
            try { child.kill(); } catch {}
            done({ ok: false, error: 'vault save timed out (15s)' });
          }, 15000);
          child.stdout.on('data', (d) => { out += d.toString('utf8'); });
          child.stderr.on('data', (d) => { err += d.toString('utf8'); });
          child.on('close', (code) => {
            clearTimeout(timer);
            done({ ok: code === 0, code, out: out.trim(), err: err.trim() });
          });
          child.on('error', (e) => {
            clearTimeout(timer);
            done({ ok: false, error: String(e && e.message ? e.message : e) });
          });
        } catch (e) {
          done({ ok: false, error: String(e && e.message ? e.message : e) });
        }
      });
    }

    function syncCurrentAccountToVault(lsData, forceSnapshot = false) {
      return withVaultLock(async () => {
        const d = lsData || cachedLsData;
        if (!d || (!d.email && !d.name)) return { ok: false, error: 'No active account detected' };
        const id = makeAccountId(d.email, d.name);
        if (!id) return { ok: false, error: 'Invalid account identity' };
        try { await fsPromises.mkdir(VAULT_DIR, { recursive: true }); } catch {}
        const vaultFile = path.join(VAULT_DIR, `${id}.bin`);
        const now = Date.now();
        const accounts = await ensureAccountsIndexAsync();
        const idx = accounts.findIndex((a) => a && a.id === id);
        const gem = (d.groups && d.groups.gemini) || {
          remaining5hPct: d.remaining5hPct,
          remainingWeeklyPct: d.remainingWeeklyPct,
          reset5h: d.reset5h,
          resetWeekly: d.resetWeekly,
        };
        const claude = (d.groups && d.groups.claude) || null;
        const hasValidSnap = await hasValidVaultSnapshotAsync(vaultFile);
        const prevEntry = idx >= 0 ? accounts[idx] : null;
        const prevQ = (prevEntry && prevEntry.quotas) || {};
        const tierMeta = resolveTierMeta(d.tierId, d.tierName || d.planName);
        const tierDowngradedFrom = computeTierDowngrade(prevEntry, tierMeta);
        const entry = {
          id,
          name: String(d.name || d.email || 'Account'),
          email: String(d.email || ''),
          avatarUrl: String(d.avatarUrl || (prevEntry && prevEntry.avatarUrl) || ''),
          tierId: tierMeta.tierId || (prevEntry && prevEntry.tierId) || '',
          tierName: tierMeta.tierName || String(d.tierName || d.planName || ''),
          tierMultiplier: tierMeta.tierMultiplier || (prevEntry && prevEntry.tierMultiplier) || '',
          tierDowngradedFrom,
          tokenStatus: 'ok',
          lastSeenAt: now,
          quotaCheckedAt: now,
          hasSnapshot: hasValidSnap,
          quotas: {
            gem5h: gem.remaining5hPct != null ? Math.round(gem.remaining5hPct) : (prevQ.gem5h ?? null),
            gemWk: gem.remainingWeeklyPct != null ? Math.round(gem.remainingWeeklyPct) : (prevQ.gemWk ?? null),
            reset5h: gem.reset5h || prevQ.reset5h || null,
            resetWk: gem.resetWeekly || prevQ.resetWk || null,
            claude5h: claude && claude.remaining5hPct != null ? Math.round(claude.remaining5hPct) : (prevQ.claude5h ?? null),
            claudeWk: claude && claude.remainingWeeklyPct != null ? Math.round(claude.remainingWeeklyPct) : (prevQ.claudeWk ?? null),
            claudeReset5h: (claude && claude.reset5h) || prevQ.claudeReset5h || null,
            claudeResetWk: (claude && claude.resetWeekly) || prevQ.claudeResetWk || null,
          },
        };
        if (prevEntry && prevEntry.alias) {
          entry.alias = String(prevEntry.alias);
        }
        if (idx >= 0) accounts[idx] = { ...accounts[idx], ...entry };
        else accounts.push(entry);
        await writeAccountsIndexAsync(accounts);

        const lastSnap = lastVaultSnapById.get(id) || 0;
        const needSnap = forceSnapshot || !hasValidSnap || (now - lastSnap > 15 * 60 * 1000);
        if (needSnap) {
          const saveArgs = ['-Action', 'save', '-VaultFile', vaultFile];
          if (d.email) saveArgs.push('-ExpectedEmail', String(d.email));
          const r = await runVaultPs(saveArgs);
          const snapOk = r.ok && (await hasValidVaultSnapshotAsync(vaultFile));
          if (snapOk) {
            lastVaultSnapById.set(id, now);
            const curList = await ensureAccountsIndexAsync();
            const ci = curList.findIndex((a) => a && a.id === id);
            if (ci >= 0) {
              curList[ci].hasSnapshot = true;
              curList[ci].snapshotAt = now;
              await writeAccountsIndexAsync(curList);
            }
          }
          return { ok: snapOk, id, error: snapOk ? '' : (r.out || r.err || r.error || 'save failed') };
        }
        return { ok: true, id };
      });
    }

    async function consumePendingSwitchNoticeAsync(activeId) {
      try {
        if (!(await pathExistsAsync(PENDING_SWITCH_JSON))) return null;
        const pending = await readJsonFileAsync(PENDING_SWITCH_JSON, null);
        if (!pending || !pending.targetId) {
          try { await fsPromises.unlink(PENDING_SWITCH_JSON); } catch {}
          return null;
        }
        const ageMs = Date.now() - Number(pending.createdAt || 0);
        if (ageMs < 2500) return null;
        if (ageMs > 5 * 60 * 1000) {
          try { await fsPromises.unlink(PENDING_SWITCH_JSON); } catch {}
          return null;
        }
        // Wait while language_server is still booting after restart (up to 35s) instead of firing a false failure!
        if (!activeId && ageMs < 35000) {
          return null;
        }
        try { await fsPromises.unlink(PENDING_SWITCH_JSON); } catch {}
        if (activeId && activeId === pending.targetId) {
          return { ok: true, message: `Переключено на ${pending.targetName || 'аккаунт'}` };
        }
        return {
          ok: false,
          message: `Не удалось войти в ${pending.targetName || 'аккаунт'} (токен мог протухнуть — нажми «+ Акк» и войди 1 раз)`,
        };
      } catch {
        return null;
      }
    }

    async function getAccountsList() {
      const ls = await fetchNativeLsQuotas(false);
      if (ls && (ls.email || ls.name)) {
        await syncCurrentAccountToVault(ls, false);
      }
      const activeId = ls ? makeAccountId(ls.email, ls.name) : '';
      const switchNotice = await consumePendingSwitchNoticeAsync(activeId);
      const rawAccounts = await ensureAccountsIndexAsync();
      const withSnaps = await Promise.all(rawAccounts.map(async (a) => {
        const vf = path.join(VAULT_DIR, `${a.id}.bin`);
        const hasSnap = await hasValidVaultSnapshotAsync(vf);
        return {
          ...a,
          hasSnapshot: hasSnap,
          isActive: a.id === activeId,
        };
      }));
      const accounts = withSnaps.sort((a, b) => {
        if (a.isActive && !b.isActive) return -1;
        if (!a.isActive && b.isActive) return 1;
        return Number(b.lastSeenAt || 0) - Number(a.lastSeenAt || 0);
      });
      return { ok: true, activeId, accounts, switchNotice };
    }

    async function switchVaultAccount(targetId) {
      if (vaultSwitchInFlight) {
        return { ok: false, error: 'Переключение уже выполняется...' };
      }
      const safeId = String(targetId || '').replace(/[^a-f0-9]/gi, '');
      if (!safeId) return { ok: false, error: 'Invalid account id' };
      const targetFile = path.join(VAULT_DIR, `${safeId}.bin`);
      const validFile = await hasValidVaultSnapshotAsync(targetFile);
      if (!validFile) {
        return { ok: false, error: 'Нет рабочего снапшота для этого аккаунта' };
      }
      vaultSwitchInFlight = true;
      try {
        // Save fresh snapshot of current account before switching away (awaited under vault lock!)
        const ls = await fetchNativeLsQuotas(true);
        if (ls && (ls.email || ls.name)) {
          await syncCurrentAccountToVault(ls, true);
        }
        const idxList = await ensureAccountsIndexAsync();
        const targetMeta = idxList.find((a) => a && a.id === safeId);
        try {
          await writeFileAtomicAsyncNoFsync(PENDING_SWITCH_JSON, JSON.stringify({
            targetId: safeId,
            targetName: (targetMeta && targetMeta.name) || safeId,
            createdAt: Date.now(),
          }));
        } catch {}
        const res = await launchDetachedPsViaWmi(VAULT_SCRIPT, ['-Action', 'switch', '-VaultFile', targetFile, '-RestartDelaySeconds', '1']);
        if (!res.ok) {
          try { await fsPromises.unlink(PENDING_SWITCH_JSON); } catch {}
          vaultSwitchInFlight = false;
        } else {
          setTimeout(() => { vaultSwitchInFlight = false; }, 25000).unref?.();
        }
        return res;
      } catch (err) {
        vaultSwitchInFlight = false;
        return { ok: false, error: String(err && err.message ? err.message : err) };
      }
    }

    async function addNewVaultAccount() {
      if (vaultSwitchInFlight) {
        return { ok: false, error: 'Операция с аккаунтом уже выполняется...' };
      }
      vaultSwitchInFlight = true;
      try {
        // Save current account first, then locally clear credential WITHOUT calling Google OAuth revoke!
        const ls = await fetchNativeLsQuotas(true);
        if (ls && (ls.email || ls.name)) {
          await syncCurrentAccountToVault(ls, true);
        }
        const res = await launchDetachedPsViaWmi(VAULT_SCRIPT, ['-Action', 'add-new', '-RestartDelaySeconds', '1']);
        if (!res.ok) vaultSwitchInFlight = false;
        else setTimeout(() => { vaultSwitchInFlight = false; }, 25000).unref?.();
        return res;
      } catch (err) {
        vaultSwitchInFlight = false;
        return { ok: false, error: String(err && err.message ? err.message : err) };
      }
    }

    function deleteVaultAccount(targetId) {
      return withVaultLock(async () => {
        const safeId = String(targetId || '').replace(/[^a-f0-9]/gi, '');
        if (!safeId) return { ok: false, error: 'Invalid account id' };
        lastVaultSnapById.delete(safeId);
        const cur = await ensureAccountsIndexAsync();
        const accounts = cur.filter((a) => a && a.id !== safeId);
        await writeAccountsIndexAsync(accounts);
        try {
          const vf = path.join(VAULT_DIR, `${safeId}.bin`);
          await fsPromises.unlink(vf);
        } catch (err) {
          if (!err || err.code !== 'ENOENT') {
            return { ok: false, error: String(err && err.message ? err.message : err) };
          }
        }
        return { ok: true };
      });
    }

    function updateVaultAccountMeta(targetId, patch) {
      return withVaultLock(async () => {
        const safeId = String(targetId || '').replace(/[^a-f0-9]/gi, '');
        if (!safeId) return { ok: false, error: 'Invalid account id' };
        const accounts = await ensureAccountsIndexAsync();
        const idx = accounts.findIndex((a) => a && a.id === safeId);
        if (idx < 0) return { ok: false, error: 'Account not found' };
        const next = { ...accounts[idx] };
        if (patch && Object.prototype.hasOwnProperty.call(patch, 'alias')) {
          const cleanAlias = String(patch.alias || '').replace(/\s+/g, ' ').trim().slice(0, 36);
          if (cleanAlias) next.alias = cleanAlias;
          else delete next.alias;
        }
        accounts[idx] = next;
        await writeAccountsIndexAsync(accounts);
        return { ok: true, account: next };
      });
    }

    async function refreshAllVaultAccounts() {
      if (vaultRefreshInFlight) {
        const curList = await getAccountsList();
        return { ...curList, ok: true, busy: true };
      }
      vaultRefreshInFlight = true;
      try {
        const ls = await fetchNativeLsQuotas(true);
        const activeId = ls ? makeAccountId(ls.email, ls.name) : '';
        if (ls && (ls.email || ls.name)) {
          await syncCurrentAccountToVault(ls, true);
        }

        let tokenItems = [];
        const readRes = await runVaultPs(['-Action', 'read-tokens']);
        if (readRes.ok && readRes.out) {
          try {
            const parsed = JSON.parse(String(readRes.out).replace(/^\uFEFF/, '').trim());
            tokenItems = Array.isArray(parsed) ? parsed : (parsed && parsed.id ? [parsed] : []);
          } catch {}
        }

        const targets = tokenItems.filter((t) => t && t.id && t.id !== activeId);
        let refreshed = activeId ? 1 : 0;
        let failed = 0;

        const updates = await Promise.all(targets.map(async (tok) => {
          try {
            let accessToken = String(tok.accessToken || '');
            const expMs = Date.parse(String(tok.expiry || ''));
            const needsRefresh = !accessToken || !Number.isFinite(expMs) || expMs <= Date.now() + 90_000;
            if (needsRefresh) {
              const ex = await exchangeRefreshTokenForAccess(String(tok.refreshToken || ''));
              if (!ex.ok) return { id: tok.id, ok: false, expired: Boolean(ex.rejected) };
              accessToken = ex.accessToken;
            }
            let snap = await fetchCloudCodeAccountSnapshot(accessToken);
            if (snap && snap.unauthorized && tok.refreshToken) {
              const ex = await exchangeRefreshTokenForAccess(String(tok.refreshToken || ''));
              if (!ex.ok) return { id: tok.id, ok: false, expired: Boolean(ex.rejected) };
              snap = await fetchCloudCodeAccountSnapshot(ex.accessToken);
            }
            if (!snap || !snap.ok) {
              return { id: tok.id, ok: false, expired: Boolean(snap && snap.unauthorized) };
            }
            return { id: tok.id, ok: true, snap };
          } catch {
            return { id: tok.id, ok: false, expired: false };
          }
        }));

        await withVaultLock(async () => {
          const accounts = await ensureAccountsIndexAsync();
          const now = Date.now();
          let dirty = false;
          for (const u of updates) {
            const idx = accounts.findIndex((a) => a && a.id === u.id);
            if (idx < 0) continue;
            const prev = accounts[idx];
            if (u.ok && u.snap) {
              refreshed++;
              const tm = u.snap.tierMeta || resolveTierMeta(prev.tierId, prev.tierName);
              const mergedQuotas = {
                ...(prev.quotas || {}),
                ...Object.fromEntries(Object.entries(u.snap.quotas || {}).filter(([, v]) => v !== null && v !== undefined)),
              };
              accounts[idx] = {
                ...prev,
                avatarUrl: u.snap.avatarUrl || prev.avatarUrl || '',
                tierId: tm.tierId || prev.tierId || '',
                tierName: tm.tierName || prev.tierName || '',
                tierMultiplier: tm.tierMultiplier || prev.tierMultiplier || '',
                tierDowngradedFrom: computeTierDowngrade(prev, tm),
                tokenStatus: 'ok',
                quotaCheckedAt: now,
                quotas: mergedQuotas,
              };
              dirty = true;
            } else {
              failed++;
              if (u.expired) {
                accounts[idx] = { ...prev, tokenStatus: 'expired', quotaCheckedAt: now };
                dirty = true;
              }
            }
          }
          if (dirty) await writeAccountsIndexAsync(accounts);
        });

        const list = await getAccountsList();
        return {
          ...list,
          ok: true,
          refreshed,
          failed,
          total: (activeId ? 1 : 0) + targets.length,
        };
      } catch (err) {
        return { ok: false, error: String(err && err.message ? err.message : err) };
      } finally {
        vaultRefreshInFlight = false;
      }
    }

    // --- Live In-Chat Thoughts Reader + Cached RU Translator (+ Optional Gemini Rewrite) ---
    const BRAIN_DIR = path.join(os.homedir(), '.gemini', 'antigravity', 'brain');
    const ruTransCache = new Map();
    const ruTransInFlight = new Map();
    const ruTransFailUntil = new Map();
    let ruTransConsecutiveFails = 0;
    let ruTransCircuitOpenUntil = 0;
    const thoughtParseCache = new Map();
    const transcriptPathCache = new Map();
    let latestTranscriptCache = null;
    let latestTranscriptScanAt = 0;

    function isMostlyRussian(text) {
      const s = String(text || '');
      const cyr = (s.match(/[А-Яа-яЁё]/g) || []).length;
      const lat = (s.match(/[A-Za-z]/g) || []).length;
      return cyr > 12 && cyr >= lat * 0.8;
    }

    function hasTranslatableEnglish(text) {
      const s = String(text || '').trim();
      if (!s || isMostlyRussian(s)) return false;
      const latWords = s.match(/[A-Za-z]{3,}/g) || [];
      return latWords.length >= 1;
    }

    function extractCoreEnglishThought(rawEn) {
      const raw = String(rawEn || '')
        .replace(/\r\n/g, '\n')
        .replace(/\*\*([^*\n]+)\*\*/g, '$1')
        .replace(/__([^_\n]+)__/g, '$1')
        .trim();
      if (!raw || isMostlyRussian(raw)) return raw;

      // Split into sentences without breaking filenames (client.js), versions (v3.6.0), or abbreviations
      const paras = raw
        .split(/\n+/)
        .map((p) => p.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, '').trim())
        .filter(Boolean);
      const sentences = [];
      for (const p of paras) {
        const parts = p
          .split(/(?<=[.!?])\s+(?=[A-Z0-9`"'(\[])/)
          .map((x) => x.replace(/\s+/g, ' ').trim())
          .filter((x) => x.length >= 8);
        if (parts.length > 0) sentences.push(...parts);
        else if (p.length >= 8) sentences.push(p.replace(/\s+/g, ' ').trim());
      }
      if (sentences.length === 0) return raw.replace(/`([^`\n]+)`/g, '$1');

      const WATER_RX = /\b(initial target|unintended side effects|global and local scopes|the user wants|the user is asking|let's carefully|it is important to|in order to ensure|comprehensive|seamlessly)\b/gi;
      const FILE_RX = /\b[\w.-]+\.(?:js|mjs|ts|tsx|py|ps1|md|json|asar|css|html|bat|sh|exe|log|yml|yaml)\b/gi;
      const PATH_RX = /(?:^|[\s(`"'])(?:[A-Za-z]:\\|[\w.-]+\/[\w./-]+)/g;
      const IDENT_RX = /\b(?:[a-z]+[A-Z][A-Za-z0-9]*|[a-zA-Z]+_[a-zA-Z0-9_]+)\b/g;
      const NUM_RX = /\b\d+(?:\.\d+)?(?:%|ms|s|px|kb|mb|hz|fps)?\b/gi;
      const VERB_RX = /\b(?:inspect(?:ing|ed)?|check(?:ing|ed)?|read(?:ing)?|patch(?:ing|ed)?|fix(?:ing|ed)?|remov(?:e|ing|ed)|add(?:ing|ed)?|verif(?:y|ying|ied)|run(?:ning)?|test(?:ing|ed)?)\b/gi;

      const scored = sentences.map((text, idx) => {
        const backticks = (text.match(/`[^`\n]{2,64}`/g) || []).length;
        const files = (text.match(FILE_RX) || []).length;
        const paths = (text.match(PATH_RX) || []).length;
        const idents = (text.match(IDENT_RX) || []).length;
        const nums = (text.match(NUM_RX) || []).length;
        const verbs = (text.match(VERB_RX) || []).length;
        const water = (text.match(WATER_RX) || []).length;

        const hasArtifact = (backticks + files + paths + idents + nums) > 0;
        let score = 0;
        score += Math.min(2, backticks) * 3.5;
        score += Math.min(2, files) * 3.5;
        score += Math.min(2, paths) * 3.0;
        score += Math.min(3, idents) * 2.2;
        score += Math.min(3, nums) * 1.4;
        score += Math.min(3, verbs) * 1.5;

        if (water > 0) {
          score -= hasArtifact ? (water * 1.5) : (water * 6.0);
        }
        if (text.length < 18) score -= 1.5;
        if (text.length > 260) score -= 1.2;

        // Subtle preference for the second half of the paragraph on equal scores (decision/action vs prompt recap)
        const posRatio = sentences.length > 1 ? idx / (sentences.length - 1) : 1;
        const tieScore = score + posRatio * 0.45;
        return { text, idx, score, tieScore, hasArtifact, water };
      });

      const nonEmptyPreamble = scored.filter((s) => !(s.water > 0 && !s.hasArtifact));
      const pool = nonEmptyPreamble.length > 0 ? nonEmptyPreamble : scored;

      const ranked = pool.slice().sort((a, b) => b.tieScore - a.tieScore);
      const picked = [ranked[0]];
      if (ranked.length > 1 && ranked[0].text.length < 130) {
        const second = ranked[1];
        if (second.score >= Math.max(0, ranked[0].score - 4.5)) {
          picked.push(second);
        }
      }
      picked.sort((a, b) => a.idx - b.idx);

      const normalizeLead = (sent) => {
        let out = sent.replace(/`([^`\n]+)`/g, '$1').trim();
        out = out
          .replace(/^(Inspecting|Checking|Examining)\b/i, "I'm checking")
          .replace(/^(Reading|Looking at)\b/i, "I'm reading")
          .replace(/^(Updating|Patching|Fixing|Modifying)\b/i, "I'm fixing")
          .replace(/^Let's\s+/i, "I'll ")
          .replace(/^Need to\s+/i, 'I need to ');
        return out;
      };

      const core = picked.map((p) => normalizeLead(p.text)).join(' ').replace(/\s+/g, ' ').trim();
      return core || normalizeLead(sentences[0]);
    }

    function simplifyDevEnglishBeforeTranslate(enText) {
      let s = String(enText || '').replace(/\s+/g, ' ').trim();
      if (!s || isMostlyRussian(s)) return s;

      // Strip auto-summarizer corporate openings and filler tails before gtx translation
      s = s
        .replace(/^(?:The\s+)?(?:next|final|last|current|subsequent|following)\s+(?:step|stage|phase|execution\s+protocol|protocol|pass|action)\s+(?:requires|involves|entails|needs)\s+([a-z]+ing)\b/i, 'Next, I am $1')
        .replace(/^(?:The\s+)?[a-z\s]{0,24}\bprotocol\s+(?:requires|involves|entails)\s+([a-z]+ing)\b/i, 'I am $1')
        .replace(/^(?:The\s+)?(?:initial\s+|current\s+|target(?:ed)?\s+)?(?:target\s+)?(?:scope|plan|objective|goal|task|approach|strategy|focus|work)\s+(?:involves|includes|requires|centers on|focuses on|entails|is)\s+([a-z]+ing)\b/i, 'I am $1')
        .replace(/^(?:The\s+)?(?:initial\s+|current\s+|visual\s+)?(?:investigation|inspection|analysis|review|audit|check|examination)(?:\s+of\s+[^,.;]+?)?\s+(?:reveals|shows|indicates|confirms|suggests)\s+(?:that\s+)?/i, 'I see that ')
        .replace(/^Targeted\s+/i, '')
        .replace(/,\s*simultaneously\s+([a-z]+ing)\b/gi, ' and $1')
        .replace(/\s+that\s+(?:inflate|complicate)s?\s+the\s+logic\s+unnecessarily\b/gi, '');

      // Replace false-friend dev jargon with unambiguous terms/filenames before gtx translates & inflects
      const DEV_EN_MAP = [
        [/\bruntime\s+hooks?\b/gi, 'main_hook.js'],
        [/\bpreload\s+hooks?\b/gi, 'preload_hook.js'],
        [/\bclient\s+(?:script|runtime)\b/gi, 'client.js'],
        [/\bMCP\s+(?:server|script)\b/gi, 'liquid_bg_mcp.py'],
        [/\b(?:live\s+)?(?:reasoning|thoughts?)\s+pipeline\b/gi, 'thoughts logic'],
        [/\b(?:action|status|tool|UI)\s+pills?\b/gi, 'action badges'],
        [/\bpills\b/gi, 'badges'],
        [/\bpill\b/gi, 'badge'],
        [/\b(?:studio\s+)?drawer\b/gi, 'Studio panel'],
        [/\bcomposer(?:\s+(?:card|input|box))?\b/gi, 'chat input'],
        [/\btarget\s+scope\b/gi, 'current task'],
        [/\bworkspace\b/gi, 'project folder'],
        [/\bserver\s+backend\b/gi, 'backend'],
        [/\bASAR\s+hooks?\b/gi, 'ASAR patch'],
        [/\b(?:git\s+hooks?|pre-commit\s+hook)\b/gi, 'pre-commit check'],
        [/\bhooks\b/gi, 'handlers'],
        [/\bhook\b/gi, 'handler'],
        [/\bdebounced?\b/gi, 'delay filter'],
        [/\bfallback\b/gi, 'backup option'],
        [/\bnode\s+(--?check|check|script|test)\b/gi, 'Node.js $1'],
        [/\bnode\b(?!\.js)/gi, 'Node.js'],
        [/\bmirroring\b/gi, 'copying'],
        [/\blive\s+environment\b/gi, 'live plugin folder'],
        [/\brepository\s+path\b/gi, 'repo'],
        [/\b(?:verification|check)\s+script\b/gi, 'verify.py'],
      ];
      for (const [rx, rep] of DEV_EN_MAP) {
        s = s.replace(rx, rep);
      }

      return s.replace(/\s+([,.:;!?])/g, '$1').replace(/\s{2,}/g, ' ').trim();
    }

    function httpsGetJsonSimple(hostname, reqPath, timeoutMs = 3200) {
      return new Promise((resolve) => {
        const req = https.request({
          hostname,
          port: 443,
          path: reqPath,
          method: 'GET',
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36' },
          timeout: timeoutMs,
        }, (res) => {
          if (res.statusCode !== 200) {
            res.resume();
            resolve(null);
            return;
          }
          const bufs = [];
          res.on('data', (c) => bufs.push(c));
          res.on('end', () => {
            try {
              resolve(JSON.parse(Buffer.concat(bufs).toString('utf8')));
            } catch {
              resolve(null);
            }
          });
        });
        req.on('timeout', () => { try { req.destroy(); } catch {} resolve(null); });
        req.on('error', () => resolve(null));
        req.end();
      });
    }

    async function translateChunkToRu(chunk) {
      const clean = String(chunk || '').trim();
      if (!clean || isMostlyRussian(clean)) return clean;
      const key = crypto.createHash('sha256').update(`gtx:${clean}`).digest('hex');
      if (ruTransCache.has(key)) return ruTransCache.get(key);
      if (Date.now() < ruTransCircuitOpenUntil) return clean;

      let out = '';
      const gt = await httpsGetJsonSimple(
        'translate.googleapis.com',
        `/translate_a/single?client=gtx&sl=en&tl=ru&dt=t&q=${encodeURIComponent(clean)}`,
        3000
      );
      if (Array.isArray(gt) && Array.isArray(gt[0])) {
        let joined = '';
        for (const seg of gt[0]) {
          if (Array.isArray(seg) && typeof seg[0] === 'string') joined += seg[0];
        }
        if (joined.trim()) out = joined.trim();
      }

      if (out) {
        ruTransConsecutiveFails = 0;
      } else {
        ruTransConsecutiveFails++;
        if (ruTransConsecutiveFails >= 3) {
          ruTransCircuitOpenUntil = Date.now() + 30000;
        }
      }

      const finalTxt = out || clean;
      if (out && out !== clean) {
        if (ruTransCache.size > 420) {
          const firstKey = ruTransCache.keys().next().value;
          if (firstKey) ruTransCache.delete(firstKey);
        }
        ruTransCache.set(key, finalTxt);
      }
      return finalTxt;
    }

    function splitForTranslate(raw, maxLen = 440) {
      const paras = String(raw || '').split(/\n+/);
      const chunks = [];
      let cur = '';
      const pushPiece = (piece) => {
        if (!piece) return;
        if (cur && cur.length + piece.length + 1 > maxLen) {
          chunks.push(cur);
          cur = '';
        }
        if (piece.length <= maxLen) {
          cur = cur ? `${cur}\n${piece}` : piece;
          return;
        }
        // Split long paragraph on sentence boundaries
        const sents = piece.split(/(?<=[.!?])\s+/);
        for (const s of sents) {
          if (cur && cur.length + s.length + 1 > maxLen) {
            chunks.push(cur);
            cur = '';
          }
          if (s.length <= maxLen) {
            cur = cur ? `${cur} ${s}` : s;
          } else {
            for (let i = 0; i < s.length; i += maxLen) {
              chunks.push(s.slice(i, i + maxLen));
            }
          }
        }
      };
      for (const p of paras) pushPiece(p.trim());
      if (cur) chunks.push(cur);
      return chunks;
    }

    async function translateLongTextToRu(text) {
      const raw = String(text || '').trim();
      if (!raw || isMostlyRussian(raw)) return raw;
      const fullKey = crypto.createHash('sha256').update(`gtx:${raw}`).digest('hex');
      if (ruTransCache.has(fullKey)) return ruTransCache.get(fullKey);

      const chunks = splitForTranslate(raw, 440).slice(0, 9);
      const translated = [];
      for (let i = 0; i < chunks.length; i += 3) {
        const batch = chunks.slice(i, i + 3);
        const res = await Promise.all(batch.map((ch) => translateChunkToRu(ch)));
        translated.push(...res);
      }
      const joined = translated.join('\n').trim() || raw;
      if (joined !== raw) {
        if (ruTransCache.size > 420) {
          const firstKey = ruTransCache.keys().next().value;
          if (firstKey) ruTransCache.delete(firstKey);
        }
        ruTransCache.set(fullKey, joined);
      }
      return joined;
    }

    function lookupRuTranslationNonBlocking(text, convIdForInvalidate) {
      const raw = String(text || '').trim();
      if (!raw || isMostlyRussian(raw)) return { text: raw, translating: false, fallback: false, promise: null };

      const fullKey = crypto.createHash('sha256').update(`gtx:${raw}`).digest('hex');

      if (ruTransCache.has(fullKey)) {
        return { text: ruTransCache.get(fullKey), translating: false, fallback: false, promise: null };
      }
      if (Date.now() < ruTransCircuitOpenUntil) {
        return { text: raw, translating: false, fallback: true, promise: null };
      }
      const failUntil = ruTransFailUntil.get(fullKey);
      if (failUntil) {
        if (Date.now() < failUntil) {
          return { text: raw, translating: false, fallback: true, promise: null };
        }
        ruTransFailUntil.delete(fullKey);
      }
      let taskPromise = ruTransInFlight.get(fullKey) || null;
      if (!taskPromise) {
        const markFailCooldown = () => {
          if (ruTransFailUntil.size > 420) {
            const firstKey = ruTransFailUntil.keys().next().value;
            if (firstKey) ruTransFailUntil.delete(firstKey);
          }
          ruTransFailUntil.set(fullKey, Date.now() + 45000);
          if (convIdForInvalidate) {
            thoughtParseCache.delete(`${convIdForInvalidate}:ru`);
          }
        };
        taskPromise = translateLongTextToRu(raw)
          .then((res) => {
            if (res && res !== raw) {
              if (ruTransCache.size > 420) {
                const firstKey = ruTransCache.keys().next().value;
                if (firstKey) ruTransCache.delete(firstKey);
              }
              ruTransCache.set(fullKey, res);
              ruTransFailUntil.delete(fullKey);
              if (convIdForInvalidate) {
                thoughtParseCache.delete(`${convIdForInvalidate}:ru`);
                scheduleThoughtsPush(convIdForInvalidate, 75);
              }
            } else {
              markFailCooldown();
            }
          })
          .catch(() => {
            markFailCooldown();
          })
          .finally(() => {
            ruTransInFlight.delete(fullKey);
          });
        ruTransInFlight.set(fullKey, taskPromise);
      }
      return { text: raw, translating: true, fallback: false, promise: taskPromise };
    }

    const CMD_NON_VERB_STARTS = new Set([
      'the', 'a', 'an', 'in', 'on', 'at', 'for', 'to', 'from', 'with', 'by', 'of',
      'all', 'new', 'old', 'my', 'our', 'no', 'not', 'and', 'or', 'if', 'is', 'are',
      'was', 'were', 'be', 'file', 'files', 'code', 'repo', 'git', 'npm', 'pip',
      'python', 'powershell', 'cmd', 'bash', 'node', 'live', 'local', 'syntax',
      'status', 'diff', 'log', 'logs', 'dir', 'path', 'plugin', 'script', 'scripts',
    ]);

    function translateActionTargetNonBlocking(rawTarget, convIdForInvalidate, opts = {}) {
      const src = String(rawTarget || '').trim();
      if (!src || !hasTranslatableEnglish(src)) return { text: src, verb: null, translating: false, promise: null };

      const isCmd = Boolean(opts && opts.isCmd);
      const normSrc = src
        .replace(/\bnode\s+(--?check|check|script|test)\b/gi, 'Node.js $1')
        .replace(/\bnode\b(?!\.js)/gi, 'Node.js')
        .replace(/\bmirroring\b/gi, 'copying')
        .replace(/\blive\s+environment\b/gi, 'live plugin folder')
        .replace(/\brepository\s+path\b/gi, 'repo')
        .replace(/\b(?:verification|check)\s+script\b/gi, 'verify.py');

      // Protect filenames, paths, CLI flags (--check / -v), and camelCase/snake_case identifiers from translation
      const tokens = [];
      const PROTECT_RX = /(?:[A-Za-z]:\\[\w.\\/-]+|[\w.-]+\/[\w./-]+|\b[\w.-]+\.(?:js|mjs|ts|tsx|py|ps1|md|json|asar|css|html|bat|sh|exe|log)\b|(?:^|(?<=\s))--?[a-zA-Z0-9][a-zA-Z0-9_-]*|\b(?:[a-z]+[A-Z][A-Za-z0-9]*|[a-zA-Z]+_[a-zA-Z0-9_]+)\b)/g;
      const masked = normSrc.replace(PROTECT_RX, (match) => {
        const idx = tokens.length;
        tokens.push(match);
        return `[[${idx}]]`;
      });
      // If everything was a technical token (nothing English left to translate), return untouched
      if (!/[A-Za-z]{3,}/.test(masked)) {
        return { text: src, verb: null, translating: false, promise: null };
      }

      // Rewrite imperative/base English verb in run_command toolSummary to 1st-person ("I sync ...") so gtx produces 1st-person Russian instead of imperative ("Синхронизируйте...")
      let queryText = masked;
      let prependedFirstPerson = false;
      if (isCmd) {
        const leadMatch = masked.match(/^([A-Za-z][a-z]{1,20})(\s+.+)$/);
        if (leadMatch) {
          const firstWord = leadMatch[1];
          const firstLow = firstWord.toLowerCase();
          const rest = leadMatch[2];
          if (!CMD_NON_VERB_STARTS.has(firstLow)) {
            if (/ing$/.test(firstLow) && firstLow.length >= 5) {
              queryText = `I am ${firstLow}${rest}`;
              prependedFirstPerson = true;
            } else {
              queryText = `I ${firstLow}${rest}`;
              prependedFirstPerson = true;
            }
          }
        }
      }

      const tr = lookupRuTranslationNonBlocking(queryText, convIdForInvalidate);
      if (tr.translating) {
        return { text: src, verb: null, translating: true, fallback: false, promise: tr.promise };
      }
      if (tr.fallback) {
        return { text: src, verb: null, translating: false, fallback: true, promise: null };
      }
      let restored = tr.text
        .replace(/\[\s*\[\s*(\d+)\s*\]\s*\]/g, (_, idxStr) => {
          const i = Number(idxStr);
          return (i >= 0 && i < tokens.length) ? tokens[i] : _;
        })
        .replace(/\s+/g, ' ')
        .trim();

      let extractedVerb = null;
      if (prependedFirstPerson && isMostlyRussian(restored)) {
        restored = restored.replace(/^Я\s+/i, '').trim();
        const verbSplit = restored.match(/^([А-ЯЁа-яё]{3,24})\s+(.+)$/);
        if (verbSplit) {
          const v = verbSplit[1];
          extractedVerb = v[0].toUpperCase() + v.slice(1).toLowerCase();
          restored = verbSplit[2].trim();
        }
      }

      return { text: restored || src, verb: extractedVerb, translating: tr.translating, fallback: Boolean(tr.fallback), promise: tr.promise };
    }

    async function resolveTranscriptPathAsync(convId) {
      const safeId = String(convId || '').trim();
      if (safeId && /^[a-zA-Z0-9_-]{8,80}$/.test(safeId)) {
        const cached = transcriptPathCache.get(safeId);
        if (cached) return cached;
        const direct = path.join(BRAIN_DIR, safeId, '.system_generated', 'logs', 'transcript.jsonl');
        try {
          await fsPromises.access(direct);
          const hit = { convId: safeId, filePath: direct };
          if (transcriptPathCache.size > 64) {
            const oldest = transcriptPathCache.keys().next().value;
            if (oldest) transcriptPathCache.delete(oldest);
          }
          transcriptPathCache.set(safeId, hit);
          return hit;
        } catch {
          // Explicit conversation has no transcript yet — never leak thoughts from another chat or subagent!
          return null;
        }
      }
      const now = Date.now();
      if (latestTranscriptCache && (now - latestTranscriptScanAt) < 2500) {
        return latestTranscriptCache;
      }
      try {
        const entries = await fsPromises.readdir(BRAIN_DIR);
        let best = null;
        await Promise.all(entries.map(async (entry) => {
          const cand = path.join(BRAIN_DIR, entry, '.system_generated', 'logs', 'transcript.jsonl');
          try {
            const st = await fsPromises.stat(cand);
            if (!best || st.mtimeMs > best.mtimeMs) {
              best = { convId: entry, filePath: cand, mtimeMs: st.mtimeMs };
            }
          } catch {}
        }));
        latestTranscriptCache = best;
        latestTranscriptScanAt = now;
        if (best) transcriptPathCache.set(best.convId, { convId: best.convId, filePath: best.filePath });
        return best;
      } catch {
        return latestTranscriptCache;
      }
    }

    // --- Incremental Byte-Offset Transcript Streamer & Reactive Push Watcher ---
    let transcriptStreamState = {
      convId: '',
      filePath: '',
      size: 0,
      safeOffset: 0,
      entries: [],
      lastUserIdx: -1,
    };
    let activeTranscriptWatcher = null;
    let watchedTranscriptConvId = '';
    let watchedTranscriptDir = '';
    let thoughtsPushTimer = null;
    let thoughtsPushInFlight = false;
    let thoughtsPushQueuedConvId = '';
    let lastPushedThoughtsSig = '';

    function closeTranscriptWatcher() {
      if (thoughtsPushTimer) {
        clearTimeout(thoughtsPushTimer);
        thoughtsPushTimer = null;
      }
      if (activeTranscriptWatcher) {
        try { activeTranscriptWatcher.close(); } catch {}
        activeTranscriptWatcher = null;
      }
      watchedTranscriptConvId = '';
      watchedTranscriptDir = '';
    }

    function broadcastThoughtsPush(payload) {
      if (!payload || !payload.ok) return;
      const lastThought = Array.isArray(payload.thoughts) && payload.thoughts.length > 0
        ? payload.thoughts[payload.thoughts.length - 1]
        : null;
      const lastAct = Array.isArray(payload.actions) && payload.actions.length > 0
        ? payload.actions[payload.actions.length - 1]
        : null;
      const sig = [
        payload.convId || '',
        payload.turnKey || '',
        payload.count || 0,
        payload.turnDone ? 1 : 0,
        payload.translating ? 1 : 0,
        payload.errorCount || 0,
        payload.liveFocus || '',
        lastThought ? `${lastThought.stepIndex}:${(lastThought.ru || '').length}:${lastThought.translating ? 1 : 0}` : '',
        lastAct ? `${lastAct.kind}:${lastAct.verb}:${lastAct.target}:${(lastAct.detail || '').length}` : '',
      ].join('|');
      if (sig === lastPushedThoughtsSig) return;
      lastPushedThoughtsSig = sig;
      try {
        for (const win of BrowserWindow.getAllWindows()) {
          if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
            win.webContents.send('liquid-bg:thoughts-pushed', payload);
          }
        }
      } catch {}
    }

    function scheduleThoughtsPush(convId, delayMs = 55) {
      const targetId = String(convId || watchedTranscriptConvId || '').trim();
      if (!targetId) return;
      thoughtsPushQueuedConvId = targetId;
      if (thoughtsPushTimer) return;
      thoughtsPushTimer = setTimeout(async () => {
        thoughtsPushTimer = null;
        if (thoughtsPushInFlight) {
          scheduleThoughtsPush(thoughtsPushQueuedConvId, 75);
          return;
        }
        const runId = thoughtsPushQueuedConvId;
        if (!runId) return;
        thoughtsPushInFlight = true;
        try {
          const cfg = readConfigSafe();
          if (cfg && cfg.enabled !== false && cfg.inlineThoughtsEnabled !== false) {
            const payload = await getLiveThoughts({ convId: runId, _fromPush: true });
            if (payload && payload.ok) {
              broadcastThoughtsPush(payload);
            }
          }
        } catch {} finally {
          thoughtsPushInFlight = false;
        }
      }, Math.max(25, Number(delayMs) || 55));
    }

    function ensureTranscriptWatcher(convId, filePath) {
      const safeId = String(convId || '').trim();
      if (!safeId || !filePath) return;
      const dir = path.dirname(filePath);
      if (activeTranscriptWatcher && watchedTranscriptDir === dir && watchedTranscriptConvId === safeId) {
        return;
      }
      closeTranscriptWatcher();
      watchedTranscriptConvId = safeId;
      watchedTranscriptDir = dir;
      try {
        const w = fs.watch(dir, { persistent: false }, (_eventType, filename) => {
          if (!filename || filename === 'transcript.jsonl') {
            scheduleThoughtsPush(safeId, 50);
          }
        });
        w.on('error', () => {
          if (activeTranscriptWatcher === w) closeTranscriptWatcher();
        });
        activeTranscriptWatcher = w;
      } catch {
        watchedTranscriptConvId = '';
        watchedTranscriptDir = '';
      }
    }

    async function readTranscriptTailEntries(filePath, fileSize) {
      const CHUNK_INIT = 220 * 1024;
      const CHUNK_STEP = 384 * 1024;
      const MAX_TAIL = 2 * 1024 * 1024;
      const limit = Math.min(fileSize, MAX_TAIL);
      let fh = null;
      try {
        fh = await fsPromises.open(filePath, 'r');
        let loaded = 0;
        let parts = [];
        let parsedEntries = [];
        let lastUserIdx = -1;
        let safeOffset = fileSize;
        while (loaded < limit) {
          const want = loaded === 0 ? CHUNK_INIT : CHUNK_STEP;
          const readLen = Math.min(want, limit - loaded);
          const pos = Math.max(0, fileSize - loaded - readLen);
          const buf = Buffer.alloc(readLen);
          const { bytesRead } = await fh.read(buf, 0, readLen, pos);
          if (bytesRead <= 0) break;
          const slice = bytesRead === readLen ? buf : buf.subarray(0, bytesRead);
          parts.unshift(slice);
          loaded += bytesRead;

          const combined = Buffer.concat(parts);
          const lastNl = combined.lastIndexOf(0x0a);
          safeOffset = lastNl >= 0 ? (pos + lastNl + 1) : pos;

          const text = combined.toString('utf8');
          const lines = text.split(/\r?\n/);
          const entries = [];
          for (let i = 0; i < lines.length; i++) {
            const ln = lines[i].trim();
            if (!ln || ln[0] !== '{') continue;
            try { entries.push(JSON.parse(ln)); } catch {}
          }
          parsedEntries = entries;
          lastUserIdx = -1;
          for (let i = entries.length - 1; i >= 0; i--) {
            if (entries[i] && entries[i].type === 'USER_INPUT') {
              lastUserIdx = i;
              break;
            }
          }
          if (lastUserIdx >= 0 || pos === 0) break;
        }
        return { entries: parsedEntries, lastUserIdx, safeOffset };
      } finally {
        if (fh) { try { await fh.close(); } catch {} }
      }
    }

    async function readTranscriptEntriesIncremental(convId, filePath, fileSize) {
      const MAX_DELTA = 512 * 1024;
      if (
        transcriptStreamState.convId === convId &&
        transcriptStreamState.filePath === filePath &&
        fileSize >= transcriptStreamState.size &&
        (fileSize - transcriptStreamState.safeOffset) <= MAX_DELTA &&
        transcriptStreamState.entries.length > 0
      ) {
        if (fileSize === transcriptStreamState.size) {
          return {
            entries: transcriptStreamState.entries,
            lastUserIdx: transcriptStreamState.lastUserIdx,
          };
        }
        const readPos = Math.max(0, transcriptStreamState.safeOffset);
        const readLen = fileSize - readPos;
        if (readLen > 0) {
          let fh = null;
          try {
            fh = await fsPromises.open(filePath, 'r');
            const buf = Buffer.alloc(readLen);
            const { bytesRead } = await fh.read(buf, 0, readLen, readPos);
            if (bytesRead > 0) {
              const slice = bytesRead === readLen ? buf : buf.subarray(0, bytesRead);
              const lastNl = slice.lastIndexOf(0x0a);
              const completeBuf = lastNl >= 0 ? slice.subarray(0, lastNl + 1) : slice;
              const nextSafeOffset = lastNl >= 0 ? (readPos + lastNl + 1) : readPos;
              const lines = completeBuf.toString('utf8').split(/\r?\n/);
              const nextEntries = transcriptStreamState.entries.slice();
              let nextLastUserIdx = transcriptStreamState.lastUserIdx;
              for (let i = 0; i < lines.length; i++) {
                const ln = lines[i].trim();
                if (!ln || ln[0] !== '{') continue;
                try {
                  const parsed = JSON.parse(ln);
                  nextEntries.push(parsed);
                  if (parsed && parsed.type === 'USER_INPUT') {
                    nextLastUserIdx = nextEntries.length - 1;
                  }
                } catch {}
              }
              if (nextLastUserIdx > 64) {
                const drop = nextLastUserIdx - 16;
                nextEntries.splice(0, drop);
                nextLastUserIdx -= drop;
              } else if (nextLastUserIdx < 0 && nextEntries.length > 180) {
                nextEntries.splice(0, nextEntries.length - 120);
              }
              transcriptStreamState = {
                convId,
                filePath,
                size: lastNl >= 0 ? fileSize : transcriptStreamState.size,
                safeOffset: nextSafeOffset,
                entries: nextEntries,
                lastUserIdx: nextLastUserIdx,
              };
              return { entries: nextEntries, lastUserIdx: nextLastUserIdx };
            }
          } catch {
            // Fall through to full tail re-sync on transient error
          } finally {
            if (fh) { try { await fh.close(); } catch {} }
          }
        }
      }

      const fresh = await readTranscriptTailEntries(filePath, fileSize);
      transcriptStreamState = {
        convId,
        filePath,
        size: fileSize,
        safeOffset: fresh.safeOffset,
        entries: fresh.entries,
        lastUserIdx: fresh.lastUserIdx,
      };
      return { entries: fresh.entries, lastUserIdx: fresh.lastUserIdx };
    }

    async function getLiveThoughts(opts = {}) {
      try {
        const cfg = readConfigSafe();
        const wantRu = (opts && typeof opts.translateRu === 'boolean')
          ? opts.translateRu
          : (cfg.inlineThoughtsRu !== false);
        const resolved = await resolveTranscriptPathAsync(opts && opts.convId);
        if (!resolved || !resolved.filePath) return { ok: false, thoughts: [] };
        if (!opts || !opts._fromPush) {
          ensureTranscriptWatcher(resolved.convId, resolved.filePath);
        }

        let st;
        try {
          st = await fsPromises.stat(resolved.filePath);
        } catch {
          transcriptPathCache.delete(resolved.convId);
          return { ok: false, thoughts: [] };
        }
        const cacheKey = `${resolved.convId}:${wantRu ? 'ru' : 'en'}`;
        const prev = thoughtParseCache.get(cacheKey);
        if (prev && prev.size === st.size && prev.mtimeMs === st.mtimeMs) {
          return prev.payload;
        }

        const { entries, lastUserIdx } = await readTranscriptEntriesIncremental(resolved.convId, resolved.filePath, st.size);
        let turnKey = '0';
        if (lastUserIdx >= 0 && entries[lastUserIdx]) {
          turnKey = String(entries[lastUserIdx].step_index || entries[lastUserIdx].created_at || lastUserIdx);
        }

        const unquoteArg = (v) => {
          if (typeof v !== 'string') return '';
          let s = v.trim();
          if (s.startsWith('"') && s.endsWith('"')) {
            try { s = JSON.parse(s); } catch { s = s.slice(1, -1); }
          }
          return String(s || '').trim();
        };

        const rawThoughts = [];
        const rawActions = [];
        let liveFocus = '';
        let errorCount = 0;
        let startedAtMs = 0;
        if (lastUserIdx >= 0 && entries[lastUserIdx] && entries[lastUserIdx].created_at) {
          const parsedStart = Date.parse(String(entries[lastUserIdx].created_at));
          if (Number.isFinite(parsedStart)) startedAtMs = parsedStart;
        }
        const shortPath = (fp) => {
          const clean = String(fp || '').replace(/\\/g, '/').trim();
          if (!clean) return '';
          const parts = clean.split('/').filter(Boolean);
          return parts.length > 3 ? `.../${parts.slice(-3).join('/')}` : clean;
        };
        const startIdx = lastUserIdx >= 0 ? lastUserIdx + 1 : Math.max(0, entries.length - 25);
        for (let i = startIdx; i < entries.length; i++) {
          const e = entries[i];
          if (!e) continue;
          if (!startedAtMs && e.created_at) {
            const ps = Date.parse(String(e.created_at));
            if (Number.isFinite(ps)) startedAtMs = ps;
          }
          if (e.type !== 'PLANNER_RESPONSE') {
            const stStr = String(e.status || '').toUpperCase();
            const cStr = typeof e.content === 'string' ? e.content : '';
            if (
              stStr === 'ERROR' || stStr === 'FAILED' ||
              /Command exited with code [1-9]\d*/i.test(cStr) ||
              /^\s*(Error|SyntaxError|TypeError|ReferenceError):/m.test(cStr)
            ) {
              errorCount++;
            }
            continue;
          }
          const txt = typeof e.thinking === 'string' ? e.thinking.trim() : '';
          if (txt) {
            rawThoughts.push({
              stepIndex: Number(e.step_index || i),
              createdAt: String(e.created_at || ''),
              original: txt.length > 4200 ? txt.slice(0, 4200) + '...' : txt,
            });
          }
          if (Array.isArray(e.tool_calls)) {
            for (const tc of e.tool_calls) {
              if (!tc || typeof tc.name !== 'string') continue;
              const nm = tc.name;
              const args = (tc.args && typeof tc.args === 'object') ? tc.args : {};
              if (nm === 'update_focus') {
                const f = unquoteArg(args.focus);
                if (f) liveFocus = f.slice(0, 64);
                continue;
              }
              let act = null;
              if (nm === 'read_file') {
                const p = unquoteArg(args.Path);
                const base = p ? path.basename(p) : 'файл';
                const sl = args.StartLine != null ? Number(args.StartLine) : 0;
                const el = args.EndLine != null ? Number(args.EndLine) : 0;
                const range = (sl && el) ? ` · L${sl}-${el}` : (sl ? ` · L${sl}+` : '');
                act = { kind: 'read', verb: 'Читаю', target: base, detail: `${shortPath(p) || base}${range}` };
              } else if (nm === 'edit_file') {
                const p = unquoteArg(args.Path);
                const base = p ? path.basename(p) : 'файл';
                const nEdits = Array.isArray(args.Edits) ? args.Edits.length : 1;
                act = { kind: 'edit', verb: 'Правлю', target: base, detail: `${shortPath(p) || base} · ${nEdits} ${nEdits === 1 ? 'правка' : (nEdits < 5 ? 'правки' : 'правок')}` };
              } else if (nm === 'write_file') {
                const p = unquoteArg(args.Path);
                const base = p ? path.basename(p) : 'файл';
                act = { kind: 'write', verb: 'Пишу', target: base, detail: `${shortPath(p) || base} · запись файла` };
              } else if (nm === 'run_command') {
                const sum = unquoteArg(args.toolSummary) || 'команду';
                const cmd = unquoteArg(args.CommandLine);
                act = { kind: 'cmd', verb: 'Команда', target: sum.slice(0, 44), detail: cmd ? cmd.slice(0, 180) : sum };
              } else if (nm === 'search_web') {
                const q = unquoteArg(args.query) || 'поиск';
                act = { kind: 'web', verb: 'Ищу', target: q.slice(0, 34), detail: q.slice(0, 140) };
              }
              if (act) {
                const lastA = rawActions[rawActions.length - 1];
                if (!lastA || lastA.kind !== act.kind || lastA.target !== act.target) {
                  rawActions.push(act);
                } else if (act.detail) {
                  lastA.detail = act.detail;
                }
              }
            }
          }
        }

        // Determine exact turn completion directly from transcript entries (zero reliance on stale usage-monitor!)
        let turnDone = false;
        for (let i = entries.length - 1; i >= startIdx; i--) {
          const e = entries[i];
          if (!e || e.type === 'SYSTEM_MESSAGE') continue;
          if (e.type === 'PLANNER_RESPONSE') {
            const hasTc = Array.isArray(e.tool_calls) && e.tool_calls.length > 0;
            const hasFinalTxt = typeof e.content === 'string' && e.content.trim().length > 0;
            turnDone = hasFinalTxt && !hasTc;
          }
          break;
        }

        const recent = rawThoughts.slice(-6);
        const rawRecentActions = rawActions.slice(-6);
        const preparedThoughts = recent.map((item) => ({
          item,
          coreEn: wantRu ? simplifyDevEnglishBeforeTranslate(extractCoreEnglishThought(item.original)) : item.original,
        }));

        const pendingPromises = [];
        const collectPass = () => {
          const outThoughts = [];
          let outAnyTranslating = false;
          let outHadFallback = false;
          for (const { item, coreEn } of preparedThoughts) {
            if (wantRu) {
              const tr = lookupRuTranslationNonBlocking(coreEn, resolved.convId);
              if (tr.translating) {
                outAnyTranslating = true;
                if (tr.promise) pendingPromises.push(tr.promise);
              } else if (tr.fallback) {
                outHadFallback = true;
              }
              outThoughts.push({
                stepIndex: item.stepIndex,
                createdAt: item.createdAt,
                original: item.original,
                ru: tr.text,
                translating: tr.translating,
              });
            } else {
              outThoughts.push({
                stepIndex: item.stepIndex,
                createdAt: item.createdAt,
                original: item.original,
                ru: item.original,
                translating: false,
              });
            }
          }

          const outActions = rawRecentActions.map((act) => {
            if (!act) return act;
            const rawTarget = String(act.target || '');
            if (wantRu && (act.kind === 'cmd' || act.kind === 'web') && hasTranslatableEnglish(rawTarget)) {
              const trAct = translateActionTargetNonBlocking(rawTarget, resolved.convId, { isCmd: act.kind === 'cmd' });
              if (trAct.translating) {
                outAnyTranslating = true;
                if (trAct.promise) pendingPromises.push(trAct.promise);
              } else if (trAct.fallback) {
                outHadFallback = true;
              }
              return {
                ...act,
                verb: (act.kind === 'cmd' && trAct.verb) ? trAct.verb : act.verb,
                rawVerb: act.verb,
                rawTarget,
                target: trAct.text.slice(0, 52),
              };
            }
            return { ...act, rawVerb: act.verb, rawTarget };
          });

          return { thoughts: outThoughts, recentActions: outActions, anyTranslating: outAnyTranslating, hadFallback: outHadFallback };
        };

        let pass = collectPass();
        if (wantRu && pendingPromises.length > 0) {
          await Promise.race([
            Promise.all(pendingPromises.map((p) => p.catch(() => {}))),
            new Promise((r) => setTimeout(r, 380)),
          ]);
          pendingPromises.length = 0;
          pass = collectPass();
        }
        const { thoughts, recentActions, anyTranslating, hadFallback } = pass;

        const payload = {
          ok: true,
          convId: resolved.convId,
          turnKey,
          count: rawThoughts.length,
          thoughts,
          actions: recentActions,
          liveFocus,
          startedAt: startedAtMs || Math.round(st.mtimeMs),
          errorCount,
          turnDone,
          translating: anyTranslating,
          updatedAt: Math.round(st.mtimeMs),
        };
        if (!anyTranslating && !hadFallback) {
          if (!thoughtParseCache.has(cacheKey) && thoughtParseCache.size >= 256) {
            const oldestKey = thoughtParseCache.keys().next().value;
            if (oldestKey !== undefined) thoughtParseCache.delete(oldestKey);
          }
          thoughtParseCache.set(cacheKey, { size: st.size, mtimeMs: st.mtimeMs, payload });
        }
        return payload;
      } catch (err) {
        return { ok: false, error: String(err && err.message ? err.message : err), thoughts: [] };
      }
    }

    // --- Live Workspace Radar & Git Project Telemetry (100% Async + Bounded TTL Cache) ---
    const SUMMARIES_DB_PATH = path.join(os.homedir(), '.gemini', 'antigravity', 'conversation_summaries.db');
    const SCRATCH_ROOT_DIR = path.join(os.homedir(), '.gemini', 'antigravity', 'scratch');
    let radarCache = null;
    let radarCacheAt = 0;
    let radarInFlight = null;
    let gitProjectsCache = new Map();
    let scratchDirsCache = new Map();
    let gitProjectsScanAt = 0;
    let gitProjectsInFlight = null;
    let gitUnavailableUntil = 0;
    let pySqliteUnavailableUntil = 0;
    const radarPreviouslyActive = new Map(); // convId -> lastActiveMs (for fresh DONE badges)

    function execFileUtf8Async(cmd, args, timeoutMs = 2600) {
      return new Promise((resolve) => {
        try {
          childProcess.execFile(
            cmd,
            args,
            {
              timeout: timeoutMs,
              maxBuffer: 1024 * 1024,
              windowsHide: true,
              encoding: 'utf8',
            },
            (err, stdout, stderr) => {
              resolve({
                ok: !err,
                code: err && err.code ? err.code : 0,
                stdout: typeof stdout === 'string' ? stdout : '',
                stderr: typeof stderr === 'string' ? stderr : '',
              });
            }
          );
        } catch (err) {
          resolve({ ok: false, code: 'SPAWN_ERR', stdout: '', stderr: String(err || '') });
        }
      });
    }

    function decodeWorkspaceUriToLocalPath(rawUri) {
      const s = String(rawUri || '').trim();
      if (!s) return '';
      let target = s;
      if (s[0] === '[') {
        try {
          const arr = JSON.parse(s);
          if (Array.isArray(arr) && arr.length) {
            target = String(arr[0] || '').trim();
          }
        } catch {}
      }
      if (!target) return '';
      if (target.toLowerCase().startsWith('file://')) {
        try {
          let p = decodeURIComponent(target.slice(7));
          if (/^\/[a-zA-Z]:/.test(p)) p = p.slice(1);
          p = p.split('/').join(path.sep);
          return p;
        } catch {
          return '';
        }
      }
      return target;
    }

    function normalizeRadarTitleKey(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 72);
    }

    function parseIsoTimestampMs(raw) {
      if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
      const s = String(raw || '').trim();
      if (!s) return 0;
      const iso = s.includes('T') ? s : s.replace(' ', 'T');
      const ms = Date.parse(iso);
      return Number.isFinite(ms) ? ms : 0;
    }

    async function queryConversationSummariesAsync() {
      const dbExists = await pathExistsAsync(SUMMARIES_DB_PATH);
      if (!dbExists) return { ok: false, rows: [], workspaces: [] };

      // 1. Fast path: built-in node:sqlite (Node 22.5+ / Electron 34+)
      try {
        const mod = require('node:sqlite');
        if (mod && typeof mod.DatabaseSync === 'function') {
          const db = new mod.DatabaseSync(SUMMARIES_DB_PATH, { readOnly: true });
          try {
            const rows = db.prepare(`
              SELECT conversation_id, title, status, not_fully_idle, project_id,
                     workspace_uris, last_modified_time, step_count, parent_conversation_id
              FROM conversation_summaries
              WHERE killed = 0
              ORDER BY last_modified_time DESC
              LIMIT 72
            `).all();
            const workspaces = db.prepare(`
              SELECT workspace_uris, project_id, COUNT(*) AS chat_count,
                     MAX(last_modified_time) AS last_mod
              FROM conversation_summaries
              WHERE workspace_uris != '' AND killed = 0
              GROUP BY workspace_uris, project_id
              ORDER BY last_mod DESC
              LIMIT 28
            `).all();
            return { ok: true, rows: Array.isArray(rows) ? rows : [], workspaces: Array.isArray(workspaces) ? workspaces : [] };
          } finally {
            try { db.close(); } catch {}
          }
        }
      } catch {}

      // 2. Fallback: short bounded python sqlite3 read-only query
      const now = Date.now();
      if (now < pySqliteUnavailableUntil) return { ok: false, rows: [], workspaces: [] };
      const pyCode = [
        'import json, pathlib, sqlite3, sys',
        'uri = pathlib.Path(sys.argv[1]).resolve().as_uri() + "?mode=ro"',
        'con = sqlite3.connect(uri, uri=True, timeout=1.2)',
        'con.row_factory = sqlite3.Row',
        'rows = [dict(r) for r in con.execute("SELECT conversation_id, title, status, not_fully_idle, project_id, workspace_uris, last_modified_time, step_count, parent_conversation_id FROM conversation_summaries WHERE killed = 0 ORDER BY last_modified_time DESC LIMIT 72")]',
        'ws = [dict(r) for r in con.execute("SELECT workspace_uris, project_id, COUNT(*) AS chat_count, MAX(last_modified_time) AS last_mod FROM conversation_summaries WHERE length(workspace_uris) > 0 AND killed = 0 GROUP BY workspace_uris, project_id ORDER BY last_mod DESC LIMIT 28")]',
        'print(json.dumps({"rows": rows, "workspaces": ws}, ensure_ascii=False))',
      ].join('\n');
      const res = await execFileUtf8Async('python', ['-c', pyCode, SUMMARIES_DB_PATH], 3000);
      if (!res.ok || !res.stdout) {
        pySqliteUnavailableUntil = now + 60000;
        return { ok: false, rows: [], workspaces: [] };
      }
      try {
        const parsed = JSON.parse(res.stdout.trim());
        return {
          ok: true,
          rows: Array.isArray(parsed.rows) ? parsed.rows : [],
          workspaces: Array.isArray(parsed.workspaces) ? parsed.workspaces : [],
        };
      } catch {
        return { ok: false, rows: [], workspaces: [] };
      }
    }

    async function probeTranscriptLivePhaseAsync(convId) {
      const safeId = String(convId || '').trim();
      if (!safeId || !/^[a-zA-Z0-9_-]{8,80}$/.test(safeId)) return null;
      const unquoteArg = (v) => {
        if (typeof v !== 'string') return '';
        let s = v.trim();
        if (s.startsWith('"') && s.endsWith('"')) {
          try { s = JSON.parse(s); } catch { s = s.slice(1, -1); }
        }
        return String(s || '').trim();
      };
      const fp = path.join(BRAIN_DIR, safeId, '.system_generated', 'logs', 'transcript.jsonl');
      let fh = null;
      try {
        const st = await fsPromises.stat(fp);
        const readLen = Math.min(st.size, 40 * 1024);
        if (readLen <= 0) return { mtimeMs: st.mtimeMs, phase: 'think', detail: '', turnDone: false };
        fh = await fsPromises.open(fp, 'r');
        const buf = Buffer.alloc(readLen);
        const { bytesRead } = await fh.read(buf, 0, readLen, Math.max(0, st.size - readLen));
        const text = buf.subarray(0, bytesRead).toString('utf8');
        const lines = text.split(/\r?\n/);
        const entries = [];
        for (let i = Math.max(0, lines.length - 18); i < lines.length; i++) {
          const ln = lines[i].trim();
          if (!ln || ln[0] !== '{') continue;
          try { entries.push(JSON.parse(ln)); } catch {}
        }
        let phase = 'think';
        let detail = '';
        let turnDone = false;
        let waitingUser = false;
        let lastEntry = null;
        for (let i = entries.length - 1; i >= 0; i--) {
          const e = entries[i];
          if (!e || e.type === 'SYSTEM_MESSAGE') continue;
          if (!lastEntry) lastEntry = e;
          if (e.type === 'PLANNER_RESPONSE') {
            const tcs = Array.isArray(e.tool_calls) ? e.tool_calls : [];
            const hasFinal = typeof e.content === 'string' && e.content.trim().length > 0;
            if (e === lastEntry && hasFinal && tcs.length === 0) {
              turnDone = true;
            }
            for (let j = tcs.length - 1; j >= 0; j--) {
              const tc = tcs[j];
              if (!tc || typeof tc.name !== 'string') continue;
              const nm = tc.name;
              const args = (tc.args && typeof tc.args === 'object') ? tc.args : {};
              if (nm === 'update_focus' && !detail) {
                const f = unquoteArg(args.focus);
                if (f) detail = f.slice(0, 46);
                continue;
              }
              if (nm === 'ask_question') {
                waitingUser = true;
                phase = 'wait';
                if (!detail) detail = 'Ждёт ответа';
                break;
              }
              if (nm === 'edit_file') {
                phase = 'edit';
                if (!detail) detail = path.basename(unquoteArg(args.Path) || 'файл');
                break;
              }
              if (nm === 'write_file') {
                phase = 'write';
                if (!detail) detail = path.basename(unquoteArg(args.Path) || 'файл');
                break;
              }
              if (nm === 'run_command') {
                phase = 'cmd';
                if (!detail) detail = (unquoteArg(args.toolSummary) || 'команда').slice(0, 38);
                break;
              }
              if (nm === 'read_file') {
                phase = 'read';
                if (!detail) detail = path.basename(unquoteArg(args.Path) || 'файл');
                break;
              }
              if (nm === 'search_web' || nm === 'invoke_subagent') {
                phase = nm === 'search_web' ? 'web' : 'think';
                if (!detail) detail = (unquoteArg(args.query) || unquoteArg(args.Role) || nm).slice(0, 38);
                break;
              }
            }
            if (phase !== 'think' || detail || turnDone) break;
          }
        }
        return { mtimeMs: st.mtimeMs, phase, detail, turnDone, waitingUser };
      } catch {
        return null;
      } finally {
        if (fh) { try { await fh.close(); } catch {} }
      }
    }

    async function inspectSingleGitRepoAsync(dirPath) {
      const info = {
        path: dirPath,
        exists: false,
        isGit: false,
        branch: '',
        dirty: 0,
        ahead: 0,
        behind: 0,
        checkedAt: Date.now(),
      };
      if (!dirPath) return info;
      try {
        const st = await fsPromises.stat(dirPath);
        if (!st.isDirectory()) return info;
        info.exists = true;
      } catch {
        return info;
      }
      if (Date.now() < gitUnavailableUntil) return info;
      const hasGit = await pathExistsAsync(path.join(dirPath, '.git'));
      if (!hasGit) return info;
      info.isGit = true;
      const res = await execFileUtf8Async('git', ['-C', dirPath, 'status', '--porcelain=v1', '-b'], 2200);
      if (!res.ok) {
        if (res.code === 'ENOENT') gitUnavailableUntil = Date.now() + 60000;
        return info;
      }
      const lines = res.stdout.split(/\r?\n/).filter((l) => l.length > 0);
      if (lines.length && lines[0].startsWith('## ')) {
        const head = lines[0].slice(3).trim();
        const branchRaw = head.split('...')[0].replace(/^No commits yet on\s+/i, '').trim();
        info.branch = branchRaw.slice(0, 26);
        const mAhead = head.match(/ahead\s+(\d+)/i);
        const mBehind = head.match(/behind\s+(\d+)/i);
        if (mAhead) info.ahead = Number(mAhead[1]) || 0;
        if (mBehind) info.behind = Number(mBehind[1]) || 0;
      }
      let dirty = 0;
      for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) dirty++;
      }
      info.dirty = dirty;
      return info;
    }

    async function refreshGitProjectsAsync(dirMap) {
      for (const [k, p] of scratchDirsCache.entries()) {
        if (!dirMap.has(k)) dirMap.set(k, p);
      }
      const now = Date.now();
      if (gitProjectsInFlight) return gitProjectsInFlight;
      const needScan = (now - gitProjectsScanAt) > 10000 || [...dirMap.values()].some((p) => !gitProjectsCache.has(p));
      if (!needScan) return gitProjectsCache;

      gitProjectsInFlight = (async () => {
        try {
          // Discover top-level dirs inside scratch/ and cache them so they never blink out between 10s scans
          try {
            const entries = await fsPromises.readdir(SCRATCH_ROOT_DIR, { withFileTypes: true });
            const nextScratch = new Map();
            for (const ent of entries) {
              if (!ent || !ent.isDirectory() || ent.name.startsWith('_') || ent.name.startsWith('.')) continue;
              const key = ent.name.toLowerCase();
              const fullDir = path.join(SCRATCH_ROOT_DIR, ent.name);
              nextScratch.set(key, fullDir);
              if (!dirMap.has(key)) dirMap.set(key, fullDir);
            }
            scratchDirsCache = nextScratch;
          } catch {}

          const targets = [...dirMap.entries()].slice(0, 18);
          const results = await Promise.all(targets.map(async ([key, dirPath]) => {
            const gitInfo = await inspectSingleGitRepoAsync(dirPath);
            return [key, gitInfo];
          }));
          for (const [, gitInfo] of results) {
            if (!gitProjectsCache.has(gitInfo.path) && gitProjectsCache.size >= 64) {
              const oldest = gitProjectsCache.keys().next().value;
              if (oldest !== undefined) gitProjectsCache.delete(oldest);
            }
            gitProjectsCache.set(gitInfo.path, gitInfo);
          }
          gitProjectsScanAt = Date.now();
        } finally {
          gitProjectsInFlight = null;
        }
        return gitProjectsCache;
      })();
      return gitProjectsInFlight;
    }

    async function getWorkspaceRadar(opts = {}) {
      const now = Date.now();
      const force = Boolean(opts && opts.force);
      if (!force && radarCache && (now - radarCacheAt) < 1800) {
        return radarCache;
      }
      if (radarInFlight) return radarInFlight;

      radarInFlight = (async () => {
        try {
          const dbRes = await queryConversationSummariesAsync();
          const sessions = {};
          const byTitle = {};
          const projectStats = new Map(); // lowerName -> meta
          const projectDirMap = new Map(); // lowerName -> localPath
          const liveCandidates = [];

          for (const ws of dbRes.workspaces) {
            const localPath = decodeWorkspaceUriToLocalPath(ws.workspace_uris);
            if (!localPath) continue;
            const name = path.basename(localPath) || localPath;
            const lower = name.toLowerCase();
            if (!projectDirMap.has(lower)) projectDirMap.set(lower, localPath);
            const prev = projectStats.get(lower) || {
              name,
              path: localPath,
              chatCount: 0,
              activeCount: 0,
              waitingCount: 0,
              doneFreshCount: 0,
              lastUpdatedMs: 0,
            };
            prev.chatCount += Number(ws.chat_count || 0);
            const lm = parseIsoTimestampMs(ws.last_mod);
            if (lm > prev.lastUpdatedMs) prev.lastUpdatedMs = lm;
            projectStats.set(lower, prev);
          }

          for (const row of dbRes.rows) {
            const cid = String(row.conversation_id || '').trim();
            if (!cid) continue;
            // Skip child subagent threads so sidebar stays clean
            if (row.parent_conversation_id) continue;
            const title = String(row.title || '').trim();
            const statusStr = String(row.status || '').toUpperCase();
            const notIdle = Boolean(row.not_fully_idle);
            const updatedAtMs = parseIsoTimestampMs(row.last_modified_time);
            const ageMs = updatedAtMs > 0 ? Math.max(0, now - updatedAtMs) : 999999999;
            const localPath = decodeWorkspaceUriToLocalPath(row.workspace_uris);
            const projectName = localPath ? path.basename(localPath) : '';
            if (projectName && localPath) {
              const lk = projectName.toLowerCase();
              if (!projectDirMap.has(lk)) projectDirMap.set(lk, localPath);
              if (!projectStats.has(lk)) {
                projectStats.set(lk, {
                  name: projectName,
                  path: localPath,
                  chatCount: 0,
                  activeCount: 0,
                  waitingCount: 0,
                  doneFreshCount: 0,
                  lastUpdatedMs: updatedAtMs,
                });
              }
            }

            let state = 'idle';
            const explicitRunning = statusStr.includes('RUNNING');
            if (explicitRunning) {
              state = 'running';
            } else if (statusStr.includes('WAITING')) {
              state = 'waiting';
            } else if (notIdle && ageMs < 90 * 1000) {
              state = 'running';
            } else if (notIdle && ageMs < 20 * 60 * 1000) {
              state = 'waiting';
            }

            if (state === 'running' || state === 'waiting') {
              liveCandidates.push(cid);
              radarPreviouslyActive.set(cid, now);
            } else if (radarPreviouslyActive.has(cid)) {
              const prevAt = radarPreviouslyActive.get(cid) || 0;
              if ((now - prevAt) < 12 * 60 * 1000) {
                state = 'done';
              } else {
                radarPreviouslyActive.delete(cid);
              }
            } else if (ageMs < 6 * 60 * 1000 && Number(row.step_count || 0) > 2) {
              state = 'done';
            }

            const rec = {
              id: cid,
              title,
              state,
              explicitRunning,
              phase: state === 'waiting' ? 'wait' : (state === 'running' ? 'think' : ''),
              detail: '',
              projectName,
              projectPath: localPath,
              stepCount: Number(row.step_count || 0),
              updatedAtMs,
            };
            sessions[cid] = rec;
            const normTitle = normalizeRadarTitleKey(title);
            if (normTitle && !byTitle[normTitle]) byTitle[normTitle] = cid;
          }

          // Prune expired entries in radarPreviouslyActive so the Map stays bounded
          for (const [oldCid, activeTs] of radarPreviouslyActive.entries()) {
            if ((now - activeTs) >= 12 * 60 * 1000 || radarPreviouslyActive.size > 128) {
              radarPreviouslyActive.delete(oldCid);
            }
          }

          // Probe transcript tails ONLY for active/waiting chats (max 6) + refresh git status in parallel
          const [probedList] = await Promise.all([
            Promise.all(liveCandidates.slice(0, 6).map(async (cid) => [cid, await probeTranscriptLivePhaseAsync(cid)])),
            refreshGitProjectsAsync(projectDirMap),
          ]);

          for (const [cid, probe] of probedList) {
            const rec = sessions[cid];
            if (!rec || !probe) continue;
            if (probe.mtimeMs > rec.updatedAtMs) rec.updatedAtMs = probe.mtimeMs;
            if (probe.waitingUser) {
              rec.state = 'waiting';
              rec.phase = 'wait';
              rec.detail = probe.detail || 'Ждёт ответа';
            } else if (probe.turnDone && !rec.explicitRunning) {
              rec.state = 'done';
              rec.phase = '';
              rec.detail = 'Готово';
            } else if (rec.state === 'running') {
              rec.phase = probe.phase || 'think';
              rec.detail = probe.detail || '';
            }
          }

          const activeList = [];
          let activeCount = 0;
          let waitingCount = 0;
          for (const cid of Object.keys(sessions)) {
            const rec = sessions[cid];
            const pk = rec.projectName ? rec.projectName.toLowerCase() : '';
            const pStat = pk ? projectStats.get(pk) : null;
            if (rec.state === 'running') {
              activeCount++;
              if (pStat) pStat.activeCount++;
              activeList.push(rec);
            } else if (rec.state === 'waiting') {
              waitingCount++;
              if (pStat) pStat.waitingCount++;
              activeList.push(rec);
            } else if (rec.state === 'done') {
              if (pStat) pStat.doneFreshCount++;
            }
          }
          activeList.sort((a, b) => (b.updatedAtMs || 0) - (a.updatedAtMs || 0));

          const projects = {};
          for (const [lower, dirPath] of projectDirMap.entries()) {
            const stat = projectStats.get(lower) || {
              name: path.basename(dirPath) || lower,
              path: dirPath,
              chatCount: 0,
              activeCount: 0,
              waitingCount: 0,
              doneFreshCount: 0,
              lastUpdatedMs: 0,
            };
            const gitInfo = gitProjectsCache.get(dirPath) || {
              exists: true,
              isGit: false,
              branch: '',
              dirty: 0,
              ahead: 0,
              behind: 0,
            };
            projects[lower] = {
              name: stat.name,
              path: dirPath,
              exists: gitInfo.exists,
              isGit: gitInfo.isGit,
              branch: gitInfo.branch,
              dirty: gitInfo.dirty,
              ahead: gitInfo.ahead,
              behind: gitInfo.behind,
              chatCount: stat.chatCount,
              activeCount: stat.activeCount,
              waitingCount: stat.waitingCount,
              doneFreshCount: stat.doneFreshCount,
              lastUpdatedMs: stat.lastUpdatedMs,
            };
          }

          const payload = {
            ok: true,
            ts: Date.now(),
            activeCount,
            waitingCount,
            sessions,
            byTitle,
            activeList: activeList.slice(0, 6),
            projects,
          };
          radarCache = payload;
          radarCacheAt = payload.ts;
          return payload;
        } catch (err) {
          return {
            ok: false,
            error: String(err && err.message ? err.message : err),
            ts: Date.now(),
            activeCount: 0,
            waitingCount: 0,
            sessions: {},
            byTitle: {},
            activeList: [],
            projects: {},
          };
        } finally {
          radarInFlight = null;
        }
      })();
      return radarInFlight;
    }

    // --- Integrated Reasoning Effort Slider Loader & Upstream Auto-Updater ---
    let lastEffortUpdateStatus = null;
    let cachedEffortVersion = '0.0.0';

    function getEffortVersion() {
      return cachedEffortVersion || '0.0.0';
    }

    async function refreshEffortVersionAsync() {
      const meta = await readJsonFileAsync(EFFORT_META_PATH, null);
      if (meta && meta.version) {
        cachedEffortVersion = String(meta.version).replace(/^v/i, '');
        return cachedEffortVersion;
      }
      try {
        const raw = await fsPromises.readFile(EFFORT_CLIENT_PATH, 'utf8');
        const head = raw.slice(0, 12000);
        const m = head.match(/PLUGIN_VERSION\s*=\s*["']([^"']+)["']/);
        if (m) {
          cachedEffortVersion = m[1].replace(/^v/i, '');
          return cachedEffortVersion;
        }
      } catch {}
      cachedEffortVersion = '0.0.0';
      return cachedEffortVersion;
    }

    function broadcastEffortUpdateStatus(status) {
      lastEffortUpdateStatus = status;
      try {
        for (const win of BrowserWindow.getAllWindows()) {
          if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
            win.webContents.send('liquid-bg:effort-update-status', status);
          }
        }
      } catch {}
    }

    async function checkEffortSliderUpdate() {
      const localVersion = await refreshEffortVersionAsync();
      try {
        const relRaw = await httpsGetBuffer(`https://api.github.com/repos/${EFFORT_UPSTREAM_OWNER}/${EFFORT_UPSTREAM_REPO}/releases/latest`);
        const rel = JSON.parse(relRaw.toString('utf8'));
        const remoteVersion = String(rel.tag_name || '').replace(/^v/i, '') || localVersion;
        const assets = Array.isArray(rel.assets) ? rel.assets : [];
        const clientAsset = assets.find((a) => a && a.name === 'client.js' && a.browser_download_url);
        const downloadUrl = clientAsset
          ? clientAsset.browser_download_url
          : `https://raw.githubusercontent.com/${EFFORT_UPSTREAM_OWNER}/${EFFORT_UPSTREAM_REPO}/${rel.tag_name || 'main'}/lib/client.js`;
        const hasLocal = await pathExistsAsync(EFFORT_CLIENT_PATH);
        const missingLocal = !hasLocal;
        const updateAvailable = missingLocal || compareSemver(remoteVersion, localVersion) > 0;
        const status = {
          ok: true,
          installed: !missingLocal,
          localVersion,
          remoteVersion,
          updateAvailable,
          downloadUrl,
          releaseNotes: String(rel.name || rel.tag_name || '').slice(0, 120),
          checkedAt: Date.now(),
        };
        broadcastEffortUpdateStatus(status);
        return status;
      } catch (err) {
        const installedNow = await pathExistsAsync(EFFORT_CLIENT_PATH);
        const status = {
          ok: false,
          installed: installedNow,
          localVersion,
          remoteVersion: localVersion,
          updateAvailable: false,
          error: String(err && err.message ? err.message : err),
          checkedAt: Date.now(),
        };
        broadcastEffortUpdateStatus(status);
        return status;
      }
    }

    let effortUpdateInFlight = null;
    async function applyEffortSliderUpdate(opts = {}) {
      if (effortUpdateInFlight) return effortUpdateInFlight;
      effortUpdateInFlight = (async () => {
        try {
          const check = await checkEffortSliderUpdate();
          if (!check.ok || !check.downloadUrl) {
            return { ok: false, error: check.error || 'Cannot reach Effort Slider release' };
          }
          if (!check.updateAvailable && !(opts && opts.force)) {
            return { ok: true, alreadyUpToDate: true, version: check.localVersion };
          }
          const buf = await httpsGetBuffer(check.downloadUrl, 5);
          const code = buf.toString('utf8');
          if (code.length < 5000 || !code.includes('AntigravityCodexEffortSlider')) {
            throw new Error('Downloaded Effort Slider client.js failed integrity check');
          }
          selfConfigWriteActive++;
          try {
            await writeFileAtomicAsyncNoFsync(EFFORT_CLIENT_PATH, code);
            await writeFileAtomicAsyncNoFsync(EFFORT_META_PATH, JSON.stringify({
              version: check.remoteVersion,
              repo: `${EFFORT_UPSTREAM_OWNER}/${EFFORT_UPSTREAM_REPO}`,
              syncedAt: Date.now(),
            }, null, 2));
            lastSelfConfigWriteAt = Date.now();
          } finally {
            selfConfigWriteActive = Math.max(0, selfConfigWriteActive - 1);
          }
          cachedEffortVersion = String(check.remoteVersion).replace(/^v/i, '');
          const nextStatus = {
            ...check,
            installed: true,
            localVersion: check.remoteVersion,
            updateAvailable: false,
            justUpdated: true,
          };
          broadcastEffortUpdateStatus(nextStatus);
          return { ok: true, version: check.remoteVersion, reloaded: false };
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      })().finally(() => {
        effortUpdateInFlight = null;
      });
      return effortUpdateInFlight;
    }

    async function loadEffortSliderCode() {
      try {
        const code = await fsPromises.readFile(EFFORT_CLIENT_PATH, 'utf8');
        const ver = cachedEffortVersion && cachedEffortVersion !== '0.0.0'
          ? cachedEffortVersion
          : await refreshEffortVersionAsync();
        return { ok: true, version: ver, code };
      } catch {}
      return { ok: false, version: '0.0.0', code: '' };
    }

    // --- 1-Click GitHub Auto-Updater (Wenslpal/antigravity-liquid-glass) ---
    let lastUpdateStatus = null;
    let githubUpdateInFlight = null;

    function httpsGetBuffer(url, redirects = 3, maxBytes = 16 * 1024 * 1024) {
      return new Promise((resolve, reject) => {
        let settled = false;
        const finishOk = (buf) => { if (!settled) { settled = true; clearTimeout(hardTimer); resolve(buf); } };
        const finishErr = (err) => { if (!settled) { settled = true; clearTimeout(hardTimer); reject(err); } };
        let parsedTarget;
        try {
          parsedTarget = new URL(url);
          if (parsedTarget.protocol !== 'https:') throw new Error(`Refusing non-HTTPS URL: ${url}`);
        } catch (e) {
          reject(e);
          return;
        }
        const req = https.get(parsedTarget, {
          headers: {
            'User-Agent': `antigravity-liquid-glass/${getLocalVersion()}`,
            'Accept': 'application/vnd.github+json, */*',
            'Cache-Control': 'no-cache',
          },
          timeout: 12000,
        }, (res) => {
          if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
            res.resume();
            try {
              const nextUrl = new URL(res.headers.location, parsedTarget).toString();
              clearTimeout(hardTimer);
              settled = true;
              httpsGetBuffer(nextUrl, redirects - 1, maxBytes).then(resolve, reject);
            } catch (e) {
              finishErr(e);
            }
            return;
          }
          if (res.statusCode !== 200) {
            res.resume();
            finishErr(new Error(`HTTP ${res.statusCode} for ${url}`));
            return;
          }
          const chunks = [];
          let totalBytes = 0;
          res.on('data', (c) => {
            totalBytes += c.length;
            if (totalBytes > maxBytes) {
              try { req.destroy(); } catch {}
              finishErr(new Error(`Response exceeded ${maxBytes} bytes: ${url}`));
              return;
            }
            chunks.push(c);
          });
          res.on('end', () => finishOk(Buffer.concat(chunks)));
          res.on('error', finishErr);
        });
        const hardTimer = setTimeout(() => {
          try { req.destroy(); } catch {}
          finishErr(new Error(`Wall-clock timeout: ${url}`));
        }, 18000);
        req.on('timeout', () => { try { req.destroy(); } catch {} finishErr(new Error(`Timeout: ${url}`)); });
        req.on('error', finishErr);
      });
    }

    function compareSemver(a, b) {
      const pa = String(a || '0.0.0').replace(/^v/, '').split('.').map((x) => parseInt(x, 10) || 0);
      const pb = String(b || '0.0.0').replace(/^v/, '').split('.').map((x) => parseInt(x, 10) || 0);
      for (let i = 0; i < 3; i++) {
        const diff = (pa[i] || 0) - (pb[i] || 0);
        if (diff !== 0) return diff > 0 ? 1 : -1;
      }
      return 0;
    }

    function broadcastUpdateStatus(status) {
      lastUpdateStatus = status;
      try {
        for (const win of BrowserWindow.getAllWindows()) {
          if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
            win.webContents.send('liquid-bg:update-status', status);
          }
        }
      } catch {}
    }

    async function checkForUpdates() {
      const localVersion = await refreshLocalVersionAsync();
      const state = (await readJsonFileAsync(UPDATE_STATE_PATH, {})) || {};
      const localSha = String(state.commitSha || '');
      try {
        const commitRaw = await httpsGetBuffer(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/commits/${GITHUB_BRANCH}`);
        const commitObj = JSON.parse(commitRaw.toString('utf8'));
        const remoteSha = String(commitObj.sha || '');
        const commitMsg = String((commitObj.commit && commitObj.commit.message) || '').split('\n')[0].slice(0, 120);
        const commitDate = String((commitObj.commit && commitObj.commit.committer && commitObj.commit.committer.date) || '');

        const remoteManifestRaw = await httpsGetBuffer(`https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${remoteSha || GITHUB_BRANCH}/plugin.json`);
        const remoteManifest = JSON.parse(remoteManifestRaw.toString('utf8'));
        const remoteVersion = String(remoteManifest.version || localVersion);

        const verCmp = compareSemver(remoteVersion, localVersion);
        const updateAvailable = verCmp > 0 || (Boolean(localSha) && Boolean(remoteSha) && remoteSha !== localSha && verCmp >= 0);

        const status = {
          ok: true,
          localVersion,
          remoteVersion,
          localSha: localSha.slice(0, 7),
          remoteSha,
          remoteShortSha: remoteSha.slice(0, 7),
          commitMsg,
          commitDate,
          updateAvailable,
          checkedAt: Date.now(),
          repoUrl: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`,
        };
        broadcastUpdateStatus(status);
        return status;
      } catch (err) {
        const status = {
          ok: false,
          localVersion,
          remoteVersion: localVersion,
          updateAvailable: false,
          error: String(err && err.message ? err.message : err),
          checkedAt: Date.now(),
          repoUrl: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`,
        };
        broadcastUpdateStatus(status);
        return status;
      }
    }

    async function applyGithubUpdate(opts = {}) {
      if (githubUpdateInFlight) return githubUpdateInFlight;
      githubUpdateInFlight = (async () => {
        try {
          const check = await checkForUpdates();
          if (!check.ok || !check.remoteSha) {
            return { ok: false, error: check.error || 'Could not reach GitHub repository' };
          }
          if (!check.updateAvailable && !(opts && opts.force)) {
            return { ok: true, alreadyUpToDate: true, version: check.localVersion };
          }

          const ref = check.remoteSha;
          const downloaded = new Map();
          for (const rel of UPDATE_FILES) {
            const url = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${ref}/${rel}`;
            const buf = await httpsGetBuffer(url);
            downloaded.set(rel, buf);
          }

          // Validate syntax and markers of EVERY JS file before touching disk!
          const vm = require('vm');
          const manifestText = downloaded.get('plugin.json').toString('utf8');
          const parsedManifest = JSON.parse(manifestText);
          if (!parsedManifest || !parsedManifest.version) {
            throw new Error('Downloaded plugin.json is invalid');
          }
          const clientRaw = downloaded.get('runtime/client.js').toString('utf8');
          const mainRaw = downloaded.get('runtime/main_hook.js').toString('utf8');
          const preloadRaw = downloaded.get('runtime/preload_hook.js').toString('utf8');
          if (clientRaw.length < 1000 || !mainRaw.includes('__AG_LIQUID_BG_MAIN_START__') || !preloadRaw.includes('__AG_LIQUID_BG_PRELOAD_START__')) {
            throw new Error('Downloaded runtime files failed integrity check');
          }
          for (const [label, src] of [['client.js', clientRaw], ['main_hook.js', mainRaw], ['preload_hook.js', preloadRaw]]) {
            try {
              new vm.Script(src, { filename: label });
            } catch (synErr) {
              throw new Error(`Syntax error in downloaded ${label}: ${synErr.message}`);
            }
          }

          // Snapshot pre-update ASAR hook hashes + mandatory backup for automatic rollback on write error
          const prevMainHash = await sha256FileAsync(path.join(PLUGIN_ROOT, 'runtime', 'main_hook.js'));
          const prevPreloadHash = await sha256FileAsync(path.join(PLUGIN_ROOT, 'runtime', 'preload_hook.js'));
          const backedUp = [];
          selfConfigWriteActive++;
          try {
            await fsPromises.mkdir(ROLLBACK_STAGE_DIR, { recursive: true });
            for (const rel of UPDATE_FILES) {
              const curPath = path.join(PLUGIN_ROOT, rel);
              if (await pathExistsAsync(curPath)) {
                const bakDest = path.join(ROLLBACK_STAGE_DIR, rel);
                await fsPromises.mkdir(path.dirname(bakDest), { recursive: true });
                await fsPromises.copyFile(curPath, bakDest);
                backedUp.push({ rel, bakDest, curPath });
              }
            }

            // Re-attach local extracted Hotline Miami asset pack if present on disk
            let finalClientText = clientRaw;
            if (await pathExistsAsync(HM_PACK_PATH)) {
              try {
                const hmPackRaw = (await fsPromises.readFile(HM_PACK_PATH, 'utf8')).trim();
                if (hmPackRaw.startsWith('{') && !finalClientText.includes('window.__AG_HM_PACK__ =')) {
                  finalClientText = `/* __LOCAL_HM_ASSETS_START__ */\nwindow.__AG_HM_PACK__ = ${hmPackRaw};\n/* __LOCAL_HM_ASSETS_END__ */\n` + finalClientText;
                }
              } catch {}
            }

            // Write ALL files atomically (with EPERM/EBUSY retries + .tmp cleanup) and full rollback on error
            try {
              for (const [rel, buf] of downloaded.entries()) {
                const dest = path.join(PLUGIN_ROOT, rel);
                await writeFileAtomicAsyncNoFsync(dest, rel === 'runtime/client.js' ? finalClientText : buf);
              }
            } catch (writeErr) {
              for (const b of backedUp) {
                try { await fsPromises.copyFile(b.bakDest, b.curPath); } catch {}
              }
              throw writeErr;
            }
            await refreshLocalVersionAsync();

            const nextMainHash = await sha256FileAsync(path.join(PLUGIN_ROOT, 'runtime', 'main_hook.js'));
            const nextPreloadHash = await sha256FileAsync(path.join(PLUGIN_ROOT, 'runtime', 'preload_hook.js'));
            const needsAsarPatch = (prevMainHash !== nextMainHash) || (prevPreloadHash !== nextPreloadHash);

            await writeFileAtomicAsyncNoFsync(UPDATE_STATE_PATH, JSON.stringify({
              version: String(parsedManifest.version),
              commitSha: ref,
              updatedAt: Date.now(),
              lastCheckedAt: Date.now(),
            }, null, 2));
            lastSelfConfigWriteAt = Date.now();

            const updatedStatus = {
              ...check,
              localVersion: String(parsedManifest.version),
              localSha: ref.slice(0, 7),
              updateAvailable: false,
              needsAsarPatch,
              justUpdated: true,
            };
            broadcastUpdateStatus(updatedStatus);

            return {
              ok: true,
              version: String(parsedManifest.version),
              commitSha: ref.slice(0, 7),
              needsAsarPatch,
            };
          } finally {
            selfConfigWriteActive = Math.max(0, selfConfigWriteActive - 1);
          }
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      })().finally(() => {
        githubUpdateInFlight = null;
      });
      return githubUpdateInFlight;
    }

    async function launchDetachedRepatch() {
      if (repatchInFlight) {
        return { ok: false, error: 'Repatch already scheduled' };
      }
      repatchInFlight = true;
      try {
        const script = path.join(PLUGIN_ROOT, 'scripts', 'reapply.ps1');
        const res = await launchDetachedPsViaWmi(script, ['-Delay']);
        if (!res.ok) repatchInFlight = false;
        else setTimeout(() => { repatchInFlight = false; }, 35000).unref?.();
        return res;
      } catch (err) {
        repatchInFlight = false;
        return { ok: false, error: String(err && err.message ? err.message : err) };
      }
    }

    // --- Local Loopback Media Server ---
    const mediaToken = crypto.randomBytes(18).toString('hex');
    let mediaServerPort = 0;
    let mediaHttpServer = null;

    function startMediaServer() {
      return new Promise((resolve) => {
        try {
          const streamFileToRes = (filePath, streamOpts, res) => {
            const rs = fs.createReadStream(filePath, streamOpts);
            const cleanup = () => {
              try { if (!rs.destroyed) rs.destroy(); } catch {}
            };
            res.once('close', cleanup);
            pipeline(rs, res, () => {
              cleanup();
            });
          };

          const corsHeaders = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
            'Access-Control-Allow-Headers': 'Range',
            'Access-Control-Expose-Headers': 'Content-Range, Content-Length, Accept-Ranges',
            'Cross-Origin-Resource-Policy': 'cross-origin',
            'X-Content-Type-Options': 'nosniff',
          };

          const server = http.createServer(async (req, res) => {
            try {
              if (req.method === 'OPTIONS') {
                res.writeHead(204, corsHeaders);
                res.end();
                return;
              }
              if (req.method !== 'GET' && req.method !== 'HEAD') {
                res.writeHead(405, corsHeaders);
                res.end();
                return;
              }
              const parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
              const prefix = `/media/${mediaToken}/`;
              if (!parsedUrl.pathname.startsWith(prefix)) {
                res.writeHead(404, corsHeaders);
                res.end();
                return;
              }
              let rawFile = '';
              try {
                rawFile = decodeURIComponent(parsedUrl.pathname.slice(prefix.length));
              } catch {
                res.writeHead(400, corsHeaders);
                res.end();
                return;
              }
              const safeName = path.basename(rawFile);
              if (!safeName || safeName === '.' || safeName === '..' || safeName !== rawFile) {
                res.writeHead(400, corsHeaders);
                res.end();
                return;
              }
              const ext = path.extname(safeName).toLowerCase();
              const mime = MIME_MAP[ext];
              if (!mime) {
                res.writeHead(404, corsHeaders);
                res.end();
                return;
              }
              const fullPath = path.join(MEDIA_DIR, safeName);
              let stat;
              try {
                stat = await fsPromises.stat(fullPath);
                if (!stat.isFile()) throw new Error('not file');
              } catch {
                res.writeHead(404, corsHeaders);
                res.end();
                return;
              }
              const total = stat.size;
              const range = typeof req.headers.range === 'string' ? req.headers.range.trim() : '';

              const baseHeaders = {
                ...corsHeaders,
                'Content-Type': mime,
                'Accept-Ranges': 'bytes',
                'Cache-Control': 'no-cache',
              };

              if (range && range.toLowerCase().startsWith('bytes=')) {
                const mRange = range.match(/^bytes=(\d*)-(\d*)$/i);
                if (!mRange || (mRange[1] === '' && mRange[2] === '') || total <= 0) {
                  res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
                  res.end();
                  return;
                }
                let start = 0;
                let clampedEnd = total - 1;
                if (mRange[1] === '') {
                  const suffixLen = parseInt(mRange[2], 10);
                  if (!Number.isInteger(suffixLen) || suffixLen <= 0) {
                    res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
                    res.end();
                    return;
                  }
                  start = Math.max(0, total - suffixLen);
                  clampedEnd = total - 1;
                } else {
                  start = parseInt(mRange[1], 10);
                  const rawEnd = mRange[2] !== ''
                    ? parseInt(mRange[2], 10)
                    : Math.min(start + 2 * 1024 * 1024 - 1, total - 1);
                  if (!Number.isInteger(start) || !Number.isInteger(rawEnd) || start < 0 || start >= total || rawEnd < start) {
                    res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
                    res.end();
                    return;
                  }
                  clampedEnd = Math.min(rawEnd, total - 1);
                }
                res.writeHead(206, {
                  ...baseHeaders,
                  'Content-Range': `bytes ${start}-${clampedEnd}/${total}`,
                  'Content-Length': String(clampedEnd - start + 1),
                });
                if (req.method === 'HEAD') { res.end(); return; }
                streamFileToRes(fullPath, { start, end: clampedEnd }, res);
              } else {
                res.writeHead(200, {
                  ...baseHeaders,
                  'Content-Length': String(total),
                });
                if (req.method === 'HEAD') { res.end(); return; }
                streamFileToRes(fullPath, undefined, res);
              }
            } catch {
              try { if (!res.headersSent) res.writeHead(500); res.end(); } catch {}
            }
          });
          mediaHttpServer = server;
          server.listen(0, '127.0.0.1', () => {
            server.unref?.();
            const addr = server.address();
            mediaServerPort = addr && typeof addr === 'object' ? addr.port : 0;
            invalidateMediaCache();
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
      const mediaList = listMediaFiles(false);
      const mediaBaseUrl = mediaServerPort ? `http://127.0.0.1:${mediaServerPort}/media/${mediaToken}/` : '';
      const activeUrl = config.mediaFile && mediaBaseUrl
        ? `${mediaBaseUrl}${encodeURIComponent(config.mediaFile)}?t=${config.updatedAt || 1}`
        : '';
      return {
        config,
        version: getLocalVersion(),
        mediaUrl: activeUrl,
        mediaBaseUrl,
        mediaList,
        serverPort: mediaServerPort,
        pluginRoot: PLUGIN_ROOT,
        updateStatus: lastUpdateStatus,
        effortVersion: getEffortVersion(),
        effortUpdateStatus: lastEffortUpdateStatus,
      };
    }

    function broadcastState(prebuiltPayload = null) {
      const payload = prebuiltPayload || buildStatePayload();
      try {
        for (const win of BrowserWindow.getAllWindows()) {
          if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
            win.webContents.send('liquid-bg:state-changed', payload);
          }
        }
      } catch {}
      return payload;
    }

    let cspAllowlistRegistered = false;
    function patchCspPolicyString(policy, origin) {
      let updated = String(policy || '');
      const defaultMatch = updated.match(/(?:^|;)\s*default-src\s+([^;]*)/i);
      const defaultVal = defaultMatch ? defaultMatch[1].trim() : "'self'";
      for (const dir of ['img-src', 'media-src', 'connect-src']) {
        const re = new RegExp(`(^|;\\s*)(${dir}\\s+[^;]*)`, 'i');
        const extraImg = dir === 'img-src' ? ' https://*.googleusercontent.com' : '';
        if (re.test(updated)) {
          updated = updated.replace(re, (_full, lead, clause) => {
            const addImg = extraImg && !clause.includes('googleusercontent.com') ? extraImg : '';
            if (clause.includes(origin)) return addImg ? `${lead}${clause}${addImg}` : `${lead}${clause}`;
            return `${lead}${clause} ${origin} blob: data:${addImg}`;
          });
        } else if (defaultMatch) {
          const sep = updated.trim().endsWith(';') || !updated.trim() ? ' ' : '; ';
          updated = `${updated}${sep}${dir} ${defaultVal} ${origin} blob: data:${extraImg}`;
        }
      }
      const workerRe = /(^|;\s*)(worker-src\s+[^;]*)/i;
      if (workerRe.test(updated)) {
        updated = updated.replace(workerRe, (_full, lead, clause) => (
          /\bblob:/i.test(clause) ? `${lead}${clause}` : `${lead}${clause} blob:`
        ));
      } else if (defaultMatch) {
        const scriptMatch = updated.match(/(?:^|;)\s*script-src\s+([^;]*)/i);
        const workerBase = scriptMatch ? scriptMatch[1].trim() : defaultVal;
        if (!/\bblob:/i.test(workerBase)) {
          const sep = updated.trim().endsWith(';') || !updated.trim() ? ' ' : '; ';
          updated = `${updated}${sep}worker-src ${workerBase} blob:`;
        }
      }
      return updated;
    }

    function injectCspAllowlist(port) {
      if (cspAllowlistRegistered || !port || !session || !session.defaultSession) return;
      cspAllowlistRegistered = true;
      const origin = `http://127.0.0.1:${port}`;
      try {
        session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
          const headers = details.responseHeaders;
          if (!headers) {
            callback({ responseHeaders: headers });
            return;
          }
          let modified = false;
          const nextHeaders = { ...headers };
          for (const key of Object.keys(nextHeaders)) {
            if (key.toLowerCase() === 'content-security-policy' && Array.isArray(nextHeaders[key])) {
              nextHeaders[key] = nextHeaders[key].map((policy) => {
                const updated = patchCspPolicyString(policy, origin);
                if (updated !== policy) modified = true;
                return updated;
              });
            }
          }
          callback({ responseHeaders: modified ? nextHeaders : headers });
        });
      } catch {
        cspAllowlistRegistered = false;
      }
    }

    if (ipcMain && typeof ipcMain.handle === 'function') {
      ipcMain.handle('liquid-bg:load-client', async () => {
        try {
          return await fsPromises.readFile(CLIENT_PATH, 'utf8');
        } catch {}
        return '';
      });

      ipcMain.handle('liquid-bg:get-state', () => buildStatePayload());

      ipcMain.handle('liquid-bg:save-config', (_ev, patch) => {
        try {
          writeConfigSafe(patch);
          const payload = buildStatePayload();
          broadcastState(payload);
          return payload;
        } catch (err) {
          console.error('[LiquidBG Main] save-config error:', err);
          return buildStatePayload();
        }
      });

      ipcMain.handle('liquid-bg:get-usage', (_ev, opts) => collectUsageTelemetry(opts));
      ipcMain.handle('liquid-bg:get-accounts', () => getAccountsList());
      ipcMain.handle('liquid-bg:save-current-account', async () => {
        const ls = await fetchNativeLsQuotas(true);
        const r = await syncCurrentAccountToVault(ls, true);
        const list = await getAccountsList();
        return { ...list, ...r, ok: Boolean(r && r.ok) };
      });
      ipcMain.handle('liquid-bg:refresh-all-accounts', () => refreshAllVaultAccounts());
      ipcMain.handle('liquid-bg:update-account-meta', async (_ev, id, patch) => {
        const r = await updateVaultAccountMeta(id, patch);
        const list = await getAccountsList();
        return { ...list, ...r, ok: Boolean(r && r.ok) };
      });
      ipcMain.handle('liquid-bg:switch-account', (_ev, id) => switchVaultAccount(id));
      ipcMain.handle('liquid-bg:add-new-account', () => addNewVaultAccount());
      ipcMain.handle('liquid-bg:delete-account', (_ev, id) => deleteVaultAccount(id));
      ipcMain.handle('liquid-bg:get-live-thoughts', (_ev, opts) => getLiveThoughts(opts));
      ipcMain.handle('liquid-bg:get-workspace-radar', (_ev, opts) => getWorkspaceRadar(opts));
      ipcMain.handle('liquid-bg:load-effort-slider', () => loadEffortSliderCode());
      ipcMain.handle('liquid-bg:check-effort-update', () => checkEffortSliderUpdate());
      ipcMain.handle('liquid-bg:apply-effort-update', (_ev, opts) => applyEffortSliderUpdate(opts));
      ipcMain.handle('liquid-bg:check-update', () => checkForUpdates());
      ipcMain.handle('liquid-bg:apply-update', (_ev, opts) => applyGithubUpdate(opts));
      ipcMain.handle('liquid-bg:relaunch-and-patch', () => launchDetachedRepatch());
      ipcMain.handle('liquid-bg:focus-window', (ev) => {
        try {
          const senderWin = (ev && ev.sender && !ev.sender.isDestroyed())
            ? BrowserWindow.fromWebContents(ev.sender)
            : null;
          const fallbackWin = BrowserWindow.getAllWindows().find(
            (w) => w && !w.isDestroyed() && (w.isVisible() || w.isMinimized())
          ) || null;
          const win = (senderWin && !senderWin.isDestroyed()) ? senderWin : fallbackWin;
          if (win && !win.isDestroyed()) {
            if (win.isMinimized()) win.restore();
            if (!win.isVisible()) win.show();
            win.focus();
            return { ok: true };
          }
        } catch {}
        return { ok: false };
      });

      const applyImportedMediaConfig = (safeName) => {
        const mType = detectMediaType(safeName);
        if (mType === 'audio') {
          writeConfigSafe({ ostLastTrack: safeName }, { immediate: true });
        } else {
          const cur = readConfigSafe();
          const nextMode = cur.mode === 'liquid' ? 'hybrid' : cur.mode;
          writeConfigSafe({
            enabled: true,
            mode: nextMode,
            mediaFile: safeName,
            mediaType: mType,
          }, { immediate: true });
        }
      };

      ipcMain.handle('liquid-bg:pick-media', async (ev) => {
        try {
          await fsPromises.mkdir(MEDIA_DIR, { recursive: true });
          const senderWin = (ev && ev.sender && !ev.sender.isDestroyed())
            ? BrowserWindow.fromWebContents(ev.sender)
            : null;
          const focusWin = BrowserWindow.getFocusedWindow();
          const win = (senderWin && !senderWin.isDestroyed())
            ? senderWin
            : ((focusWin && !focusWin.isDestroyed()) ? focusWin : undefined);
          const res = await dialog.showOpenDialog(win, {
            title: 'Select Background Photo, GIF, Video or OST Audio',
            properties: ['openFile'],
            filters: [
              { name: 'Images, GIF, Video & Audio', extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'mp4', 'webm', 'mov', 'm4v', 'mp3', 'ogg', 'wav', 'flac'] },
              { name: 'Images & GIF', extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif'] },
              { name: 'Video', extensions: ['mp4', 'webm', 'mov', 'm4v'] },
              { name: 'Audio (OST)', extensions: ['mp3', 'ogg', 'wav', 'flac'] },
            ],
          });
          if (res.canceled || !res.filePaths || !res.filePaths[0]) {
            return { ok: false, canceled: true };
          }
          const srcPath = res.filePaths[0];
          const baseName = sanitizeFilename(path.basename(srcPath));
          const ext = path.extname(baseName).toLowerCase();
          if (!MIME_MAP[ext]) {
            return { ok: false, error: `Unsupported file type: ${ext || 'unknown'}` };
          }
          const destPath = path.join(MEDIA_DIR, baseName);
          selfMediaWriteActive++;
          try {
            if (!isSameFsPath(srcPath, destPath)) {
              await fsPromises.copyFile(srcPath, destPath);
            }
          } finally {
            lastSelfMediaWriteAt = Date.now();
            selfMediaWriteActive = Math.max(0, selfMediaWriteActive - 1);
          }
          await refreshMediaListAsync();
          applyImportedMediaConfig(baseName);
          const payload = buildStatePayload();
          broadcastState(payload);
          return { ok: true, state: payload };
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      });

      ipcMain.handle('liquid-bg:import-media-path', async (_ev, rawPath) => {
        try {
          await fsPromises.mkdir(MEDIA_DIR, { recursive: true });
          const srcPath = String(rawPath || '').trim();
          if (!srcPath) return { ok: false, error: 'Missing file path' };
          const st = await fsPromises.stat(srcPath);
          if (!st.isFile()) return { ok: false, error: 'Path is not a file' };
          const safeName = sanitizeFilename(path.basename(srcPath));
          const ext = path.extname(safeName).toLowerCase();
          if (!MIME_MAP[ext]) {
            return { ok: false, error: `Unsupported file type: ${ext}` };
          }
          const destPath = path.join(MEDIA_DIR, safeName);
          selfMediaWriteActive++;
          try {
            if (!isSameFsPath(srcPath, destPath)) {
              await fsPromises.copyFile(srcPath, destPath);
            }
          } finally {
            lastSelfMediaWriteAt = Date.now();
            selfMediaWriteActive = Math.max(0, selfMediaWriteActive - 1);
          }
          await refreshMediaListAsync();
          applyImportedMediaConfig(safeName);
          const payload = buildStatePayload();
          broadcastState(payload);
          return { ok: true, state: payload };
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      });

      ipcMain.handle('liquid-bg:import-media-bytes', async (_ev, payloadIn) => {
        try {
          await fsPromises.mkdir(MEDIA_DIR, { recursive: true });
          if (!payloadIn || typeof payloadIn.name !== 'string' || typeof payloadIn.base64 !== 'string' || !payloadIn.name || !payloadIn.base64) {
            return { ok: false, error: 'Missing file name or data' };
          }
          const safeName = sanitizeFilename(payloadIn.name);
          const ext = path.extname(safeName).toLowerCase();
          if (!MIME_MAP[ext]) {
            return { ok: false, error: `Unsupported file type: ${ext}` };
          }
          const cleanB64 = payloadIn.base64.replace(/^data:[^,]+,/, '');
          if (cleanB64.length > 360 * 1024 * 1024) {
            return { ok: false, error: 'Media payload exceeds size limit (256 MB)' };
          }
          const buf = Buffer.from(cleanB64, 'base64');
          selfMediaWriteActive++;
          try {
            await writeFileAtomicAsyncNoFsync(path.join(MEDIA_DIR, safeName), buf);
          } finally {
            lastSelfMediaWriteAt = Date.now();
            selfMediaWriteActive = Math.max(0, selfMediaWriteActive - 1);
          }
          await refreshMediaListAsync();
          applyImportedMediaConfig(safeName);
          const payload = buildStatePayload();
          broadcastState(payload);
          return { ok: true, state: payload };
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      });

      ipcMain.handle('liquid-bg:delete-media', async (_ev, filename) => {
        try {
          const safeName = path.basename(String(filename || '').trim());
          if (!safeName || safeName === '.' || safeName === '..') {
            return { ok: false, error: 'Invalid media filename' };
          }
          const ext = path.extname(safeName).toLowerCase();
          if (!MIME_MAP[ext]) {
            return { ok: false, error: `Refusing to delete non-media file: ${safeName}` };
          }
          const full = path.join(MEDIA_DIR, safeName);
          selfMediaWriteActive++;
          try {
            try { await fsPromises.unlink(full); } catch (e) { if (e && e.code !== 'ENOENT') throw e; }
          } finally {
            lastSelfMediaWriteAt = Date.now();
            selfMediaWriteActive = Math.max(0, selfMediaWriteActive - 1);
          }
          await refreshMediaListAsync();
          const cur = readConfigSafe();
          const cleanupPatch = {};
          let needCleanup = false;
          if (cur.mediaFile === safeName) {
            cleanupPatch.mediaFile = '';
            cleanupPatch.mediaType = 'none';
            cleanupPatch.mode = 'liquid';
            needCleanup = true;
          }
          if (cur.ostLastTrack === safeName) {
            cleanupPatch.ostLastTrack = '';
            needCleanup = true;
          }
          if (Array.isArray(cur.ostFavorites) && cur.ostFavorites.includes(safeName)) {
            cleanupPatch.ostFavorites = cur.ostFavorites.filter((f) => f !== safeName);
            needCleanup = true;
          }
          if (cur.ostMaskTracks && typeof cur.ostMaskTracks === 'object') {
            const nextMap = { ...cur.ostMaskTracks };
            let mapChanged = false;
            for (const mk of Object.keys(nextMap)) {
              if (nextMap[mk] === safeName) {
                delete nextMap[mk];
                mapChanged = true;
              }
            }
            if (mapChanged) {
              cleanupPatch.ostMaskTracks = nextMap;
              needCleanup = true;
            }
          }
          if (needCleanup) {
            writeConfigSafe(cleanupPatch, { immediate: true });
          }
          const payload = buildStatePayload();
          broadcastState(payload);
          return { ok: true, state: payload };
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
      });
    }

    app.on('before-quit', () => {
      if (configWriteTimer) {
        clearTimeout(configWriteTimer);
        configWriteTimer = null;
      }
      if (pendingConfigJson != null) {
        const finalJson = pendingConfigJson;
        pendingConfigJson = null;
        try { writeFileAtomic(CONFIG_PATH, finalJson); } catch {}
      }
      closeTranscriptWatcher();
      if (mediaHttpServer) {
        try { mediaHttpServer.close(); } catch {}
        mediaHttpServer = null;
      }
    });

    app.whenReady().then(async () => {
      ensureDirs();
      readConfigFromDiskSync();
      // Start media server & CSP allowlist immediately so early BrowserWindow loads never see port 0 or CSP blocks
      const portPromise = startMediaServer().then((p) => {
        injectCspAllowlist(p);
        return p;
      });
      await Promise.all([
        portPromise,
        refreshLocalVersionAsync(),
        refreshEffortVersionAsync(),
        ensureAccountsIndexAsync(),
      ]);
      await refreshMediaListAsync();
      broadcastState();

      const RELOAD_TRIGGER_PATH = path.join(DATA_DIR, 'reload.trigger');
      let lastConfigMtime = lastSelfConfigMtimeMs;
      let lastReloadMtime = 0;
      try {
        lastConfigMtime = (await fsPromises.stat(CONFIG_PATH)).mtimeMs;
      } catch {}
      try {
        lastReloadMtime = (await fsPromises.stat(RELOAD_TRIGGER_PATH)).mtimeMs;
      } catch {}

      let syncInFlight = false;
      let syncQueued = false;
      const syncFromDiskAsync = async () => {
        if (syncInFlight) {
          syncQueued = true;
          return;
        }
        syncInFlight = true;
        try {
          try {
            const st = await fsPromises.stat(CONFIG_PATH);
            if (st.mtimeMs !== lastConfigMtime) {
              lastConfigMtime = st.mtimeMs;
              const isOwnWrite =
                selfConfigWriteActive > 0 ||
                st.mtimeMs === lastSelfConfigMtimeMs ||
                (Date.now() - lastSelfConfigWriteAt < 250 && Math.abs(st.mtimeMs - lastSelfConfigMtimeMs) < 50);
              if (!isOwnWrite) {
                await reloadConfigFromDiskAsync();
                broadcastState();
              }
            }
          } catch {}
          try {
            const rst = await fsPromises.stat(RELOAD_TRIGGER_PATH);
            if (rst.mtimeMs !== lastReloadMtime) {
              lastReloadMtime = rst.mtimeMs;
              const curCfg = readConfigSafe();
              if (!curCfg || curCfg.autoReloadOnTrigger !== false) {
                for (const win of BrowserWindow.getAllWindows()) {
                  if (
                    win &&
                    !win.isDestroyed() &&
                    (win.isVisible() || win.isMinimized()) &&
                    win.webContents &&
                    !win.webContents.isDestroyed()
                  ) {
                    win.webContents.reloadIgnoringCache();
                  }
                }
              }
            }
          } catch {}
        } finally {
          syncInFlight = false;
          if (syncQueued) {
            syncQueued = false;
            void syncFromDiskAsync();
          }
        }
      };

      let debounce = null;
      let dataWatchActive = false;
      try {
        fs.watch(DATA_DIR, { persistent: false }, (_ev, fname) => {
          if (selfConfigWriteActive > 0) return;
          if (fname && fname !== 'config.json' && fname !== 'reload.trigger') return;
          if (debounce) clearTimeout(debounce);
          debounce = setTimeout(() => { void syncFromDiskAsync(); }, 90);
        });
        dataWatchActive = true;
      } catch {}

      let mediaDebounce = null;
      try {
        fs.watch(MEDIA_DIR, { persistent: false }, () => {
          if (selfMediaWriteActive > 0 || (Date.now() - lastSelfMediaWriteAt < 450)) return;
          if (mediaDebounce) clearTimeout(mediaDebounce);
          mediaDebounce = setTimeout(() => {
            if (selfMediaWriteActive > 0 || (Date.now() - lastSelfMediaWriteAt < 450)) return;
            invalidateMediaCache();
            void refreshMediaListAsync().then(() => broadcastState());
          }, 180);
        });
      } catch {}

      // Fallback async stat polling (5s when fs.watch is healthy, 2s if unavailable)
      setInterval(() => { void syncFromDiskAsync(); }, dataWatchActive ? 5000 : 2000).unref?.();

      // Background GitHub update checks (Liquid Glass Miami + integrated Effort Slider)
      setTimeout(async () => {
        const cfg = readConfigSafe();
        if (cfg.autoCheckUpdates !== false) void checkForUpdates();
        if (cfg.effortSliderEnabled !== false) {
          if (!(await pathExistsAsync(EFFORT_CLIENT_PATH))) {
            await applyEffortSliderUpdate({ force: true });
          } else if (cfg.effortAutoUpdate !== false) {
            const st = await checkEffortSliderUpdate();
            if (st && st.ok && st.updateAvailable) {
              await applyEffortSliderUpdate({ force: false });
            }
          }
        }
      }, 15000).unref?.();
      setInterval(() => {
        const cfg = readConfigSafe();
        if (cfg.autoCheckUpdates !== false) void checkForUpdates();
        if (cfg.effortSliderEnabled !== false && cfg.effortAutoUpdate !== false) {
          void checkEffortSliderUpdate().then((st) => {
            if (st && st.ok && st.updateAvailable) void applyEffortSliderUpdate({ force: false });
          });
        }
      }, 4 * 60 * 60 * 1000).unref?.();
    });
  } catch (err) {
    console.error('[LiquidBG Main] init error:', err);
  }
})();
/* __AG_LIQUID_BG_MAIN_END__ */
