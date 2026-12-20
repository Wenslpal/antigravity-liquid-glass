
/* __AG_LIQUID_BG_MAIN_START__ */
(() => {
  try {
    if (globalThis.__agLiquidBgMainInitialized) return;
    globalThis.__agLiquidBgMainInitialized = true;

    const fs = require('fs');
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
      sidebarGlow: true,
      typingFx: true,
      composerAlwaysGlow: true,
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
      ostVolume: 0.25,
      ostLastTrack: '',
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
      miniPlayerEnabled: true,
      miniPlayerPinned: false,
      ostShuffle: false,
      ostMuffled: false,
      audioReactive: true,
      chaosMode: true,
      mascotWhispers: true,
      showAccountName: true,
      bubbleStyle: 'miami',
      fabCompact: false,
      studioTab: 'backdrop',
      studioOpen: false,
      studioPos: null,
      autoProjectProfile: false,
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

    function sha256File(filePath) {
      try {
        if (!fs.existsSync(filePath)) return '';
        return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
      } catch {
        return '';
      }
    }

    function getLocalVersion() {
      const manifest = readJsonFile(PLUGIN_JSON_PATH, {});
      return String((manifest && manifest.version) || '1.8.0');
    }

    function readConfigSafe() {
      ensureDirs();
      try {
        if (!fs.existsSync(CONFIG_PATH)) {
          const initial = { ...DEFAULT_CONFIG, updatedAt: Date.now() };
          writeFileAtomic(CONFIG_PATH, JSON.stringify(initial, null, 2));
          return initial;
        }
        const parsed = readJsonFile(CONFIG_PATH, null);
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
      writeFileAtomic(CONFIG_PATH, JSON.stringify(next, null, 2));
      return next;
    }

    function listMediaFiles() {
      ensureDirs();
      try {
        return fs.readdirSync(MEDIA_DIR)
          .filter((name) => Boolean(MIME_MAP[path.extname(name).toLowerCase()]))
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

    // --- Native Antigravity Language Server Direct Quota + Usage Telemetry ---
    let cachedUmPort = 0;
    let lastPortScanMs = 0;
    let cachedUsagePayload = null;
    let lastUsageFetchMs = 0;
    let cachedLsData = null;
    let cachedLsHub = null;
    let lastLsFetchMs = 0;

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

    function discoverNativeLsHubs() {
      const hubs = [];
      try {
        if (!fs.existsSync(DAEMON_DIR)) return hubs;
        const files = fs.readdirSync(DAEMON_DIR)
          .filter((f) => /^hub_\d+\.json$/i.test(f))
          .map((f) => {
            const full = path.join(DAEMON_DIR, f);
            let mtime = 0;
            try { mtime = fs.statSync(full).mtimeMs; } catch {}
            return { full, mtime };
          })
          .sort((a, b) => b.mtime - a.mtime)
          .slice(0, 4);
        for (const item of files) {
          const parsed = readJsonFile(item.full, null);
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
      if (!force && cachedLsData && now - lastLsFetchMs < 3000) return cachedLsData;
      const discovered = discoverNativeLsHubs();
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
          httpPostJsonLocal(hub.port, '/exa.language_server_pb.LanguageServerService/GetUserStatus', {}, hdr, 900),
          httpPostJsonLocal(hub.port, '/exa.language_server_pb.LanguageServerService/RetrieveUserQuotaSummary', {}, hdr, 900),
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

        const ps = us.planStatus || {};
        const pi = ps.planInfo || {};
        cachedLsData = {
          ok: true,
          name: String(us.name || ''),
          email: String(us.email || ''),
          tierName: String((us.userTier && us.userTier.name) || pi.planName || ''),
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
          ts: now,
        };
        lastLsFetchMs = now;
        try { void syncCurrentAccountToVault(cachedLsData, false); } catch {}
        return cachedLsData;
      }
      return cachedLsData;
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

    function discoverUsageMonitorPorts() {
      const ports = [];
      try {
        const logPath = path.join(app.getPath('userData'), 'logs', 'language_server.log');
        if (fs.existsSync(logPath)) {
          const stat = fs.statSync(logPath);
          const readLen = Math.min(stat.size, 256 * 1024);
          const fd = fs.openSync(logPath, 'r');
          const buf = Buffer.alloc(readLen);
          fs.readSync(fd, buf, 0, readLen, Math.max(0, stat.size - readLen));
          fs.closeSync(fd);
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
        }
      } catch {}
      return ports;
    }

    function buildNormalizedUsage(rawTel, snap, umSettings, cfg, nativeLs) {
      const weeklyTokenBudget = Number(cfg.usageWeeklyTokenBudget || (umSettings && umSettings.weeklyTokenBudget) || 150000000);
      const weeklyCostBudget = Number(cfg.usageWeeklyCostBudget || (umSettings && umSettings.weeklyCostBudget) || 100);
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
      const cfg = readConfigSafe();
      const umSettings = readJsonFile(UM_SETTINGS_PATH, {});
      const snap = readJsonFile(UM_SNAPSHOT_PATH, null);

      const nativeLs = await fetchNativeLsQuotas(force);

      let rawTel = null;
      if (cachedUmPort) {
        rawTel = await httpGetJsonLocal(cachedUmPort, '/api/telemetry', 280);
        if (!rawTel) cachedUmPort = 0;
      }
      if (!rawTel && !force && now - lastPortScanMs > 60000) {
        lastPortScanMs = now;
        const candidates = discoverUsageMonitorPorts();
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
      lastUsageFetchMs = now;
      return cachedUsagePayload;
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

    function withVaultLock(fn) {
      const next = vaultQueue.then(() => fn(), () => fn());
      vaultQueue = next.then(() => {}, () => {});
      return next;
    }

    function readAccountsIndex() {
      const data = readJsonFile(ACCOUNTS_JSON, { accounts: [] });
      return Array.isArray(data && data.accounts) ? data.accounts : [];
    }

    function writeAccountsIndex(accounts) {
      try {
        if (!fs.existsSync(VAULT_DIR)) fs.mkdirSync(VAULT_DIR, { recursive: true });
        writeFileAtomic(ACCOUNTS_JSON, JSON.stringify({ accounts }, null, 2));
      } catch {}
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

    function launchDetachedPsViaWmi(scriptPath, psArgs) {
      // Launch OUTSIDE Antigravity's Windows Job Object via WMI Win32_Process.Create using -EncodedCommand
      if (!fs.existsSync(scriptPath)) {
        return Promise.resolve({ ok: false, error: `Script not found: ${path.basename(scriptPath)}` });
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
        `$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = '${psEsc}' }`,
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

    function runVaultPs(args) {
      return new Promise((resolve) => {
        if (!fs.existsSync(VAULT_SCRIPT)) { resolve({ ok: false, error: 'vault script missing' }); return; }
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
        if (!fs.existsSync(VAULT_DIR)) {
          try { fs.mkdirSync(VAULT_DIR, { recursive: true }); } catch {}
        }
        const vaultFile = path.join(VAULT_DIR, `${id}.bin`);
        const now = Date.now();
        const accounts = readAccountsIndex();
        const idx = accounts.findIndex((a) => a && a.id === id);
        const gem = (d.groups && d.groups.gemini) || {
          remaining5hPct: d.remaining5hPct,
          remainingWeeklyPct: d.remainingWeeklyPct,
          reset5h: d.reset5h,
          resetWeekly: d.resetWeekly,
        };
        const claude = (d.groups && d.groups.claude) || null;
        const hasValidSnap = (() => {
          try { return fs.existsSync(vaultFile) && fs.statSync(vaultFile).size > 64; } catch { return false; }
        })();
        const entry = {
          id,
          name: String(d.name || d.email || 'Account'),
          email: String(d.email || ''),
          tierName: String(d.tierName || d.planName || ''),
          lastSeenAt: now,
          hasSnapshot: hasValidSnap,
          quotas: {
            gem5h: gem.remaining5hPct != null ? Math.round(gem.remaining5hPct) : null,
            gemWk: gem.remainingWeeklyPct != null ? Math.round(gem.remainingWeeklyPct) : null,
            reset5h: gem.reset5h || null,
            resetWk: gem.resetWeekly || null,
            claude5h: claude && claude.remaining5hPct != null ? Math.round(claude.remaining5hPct) : null,
            claudeWk: claude && claude.remainingWeeklyPct != null ? Math.round(claude.remainingWeeklyPct) : null,
          },
        };
        if (idx >= 0) accounts[idx] = { ...accounts[idx], ...entry };
        else accounts.push(entry);
        writeAccountsIndex(accounts);

        const lastSnap = lastVaultSnapById.get(id) || 0;
        const needSnap = forceSnapshot || !hasValidSnap || (now - lastSnap > 15 * 60 * 1000);
        if (needSnap) {
          const saveArgs = ['-Action', 'save', '-VaultFile', vaultFile];
          if (d.email) saveArgs.push('-ExpectedEmail', String(d.email));
          const r = await runVaultPs(saveArgs);
          const snapOk = r.ok && fs.existsSync(vaultFile) && (() => {
            try { return fs.statSync(vaultFile).size > 64; } catch { return false; }
          })();
          if (snapOk) {
            lastVaultSnapById.set(id, now);
            const curList = readAccountsIndex();
            const ci = curList.findIndex((a) => a && a.id === id);
            if (ci >= 0) {
              curList[ci].hasSnapshot = true;
              curList[ci].snapshotAt = now;
              writeAccountsIndex(curList);
            }
          }
          return { ok: snapOk, id, error: snapOk ? '' : (r.out || r.err || r.error || 'save failed') };
        }
        return { ok: true, id };
      });
    }

    function consumePendingSwitchNotice(activeId) {
      try {
        if (!fs.existsSync(PENDING_SWITCH_JSON)) return null;
        const pending = readJsonFile(PENDING_SWITCH_JSON, null);
        if (!pending || !pending.targetId) {
          try { fs.unlinkSync(PENDING_SWITCH_JSON); } catch {}
          return null;
        }
        const ageMs = Date.now() - Number(pending.createdAt || 0);
        if (ageMs < 2500) return null;
        if (ageMs > 5 * 60 * 1000) {
          try { fs.unlinkSync(PENDING_SWITCH_JSON); } catch {}
          return null;
        }
        // Wait while language_server is still booting after restart (up to 35s) instead of firing a false failure!
        if (!activeId && ageMs < 35000) {
          return null;
        }
        try { fs.unlinkSync(PENDING_SWITCH_JSON); } catch {}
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
      const switchNotice = consumePendingSwitchNotice(activeId);
      const accounts = readAccountsIndex()
        .map((a) => {
          const vf = path.join(VAULT_DIR, `${a.id}.bin`);
          let hasSnap = false;
          try { hasSnap = fs.existsSync(vf) && fs.statSync(vf).size > 64; } catch {}
          return {
            ...a,
            hasSnapshot: hasSnap,
            isActive: a.id === activeId,
          };
        })
        .sort((a, b) => {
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
      let validFile = false;
      try { validFile = fs.existsSync(targetFile) && fs.statSync(targetFile).size > 64; } catch {}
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
        const targetMeta = readAccountsIndex().find((a) => a && a.id === safeId);
        try {
          writeFileAtomic(PENDING_SWITCH_JSON, JSON.stringify({
            targetId: safeId,
            targetName: (targetMeta && targetMeta.name) || safeId,
            createdAt: Date.now(),
          }));
        } catch {}
        const res = await launchDetachedPsViaWmi(VAULT_SCRIPT, ['-Action', 'switch', '-VaultFile', targetFile, '-RestartDelaySeconds', '1']);
        if (!res.ok) {
          try { if (fs.existsSync(PENDING_SWITCH_JSON)) fs.unlinkSync(PENDING_SWITCH_JSON); } catch {}
          vaultSwitchInFlight = false;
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
        const accounts = readAccountsIndex().filter((a) => a && a.id !== safeId);
        writeAccountsIndex(accounts);
        try {
          const vf = path.join(VAULT_DIR, `${safeId}.bin`);
          if (fs.existsSync(vf)) fs.unlinkSync(vf);
        } catch (err) {
          return { ok: false, error: String(err && err.message ? err.message : err) };
        }
        return { ok: true };
      });
    }

    // --- Live In-Chat Thoughts Reader + Cached RU Translator ---
    const BRAIN_DIR = path.join(os.homedir(), '.gemini', 'antigravity', 'brain');
    const ruTransCache = new Map();
    const thoughtParseCache = new Map();

    function isMostlyRussian(text) {
      const s = String(text || '');
      const cyr = (s.match(/[А-Яа-яЁё]/g) || []).length;
      const lat = (s.match(/[A-Za-z]/g) || []).length;
      return cyr > 12 && cyr >= lat * 0.8;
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
      const key = crypto.createHash('sha256').update(clean).digest('hex');
      if (ruTransCache.has(key)) return ruTransCache.get(key);

      let out = '';
      // Primary: MyMemory (reliable on VPN/residential IPs, no Google captcha)
      const mm = await httpsGetJsonSimple(
        'api.mymemory.translated.net',
        `/get?q=${encodeURIComponent(clean)}&langpair=en|ru`,
        3400
      );
      if (mm && mm.responseStatus === 200 && mm.responseData && typeof mm.responseData.translatedText === 'string') {
        const cand = mm.responseData.translatedText.trim();
        if (cand && !/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(cand)) {
          out = cand;
        }
      }

      // Fallback: Google Translate public endpoint
      if (!out) {
        const gt = await httpsGetJsonSimple(
          'translate.googleapis.com',
          `/translate_a/single?client=gtx&sl=auto&tl=ru&dt=t&q=${encodeURIComponent(clean)}`,
          3000
        );
        if (Array.isArray(gt) && Array.isArray(gt[0])) {
          let joined = '';
          for (const seg of gt[0]) {
            if (Array.isArray(seg) && typeof seg[0] === 'string') joined += seg[0];
          }
          if (joined.trim()) out = joined.trim();
        }
      }

      const finalTxt = out || clean;
      if (out) {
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
      const fullKey = crypto.createHash('sha256').update(raw).digest('hex');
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

    function resolveTranscriptPath(convId) {
      const safeId = String(convId || '').trim();
      if (safeId && /^[a-zA-Z0-9_-]{8,80}$/.test(safeId)) {
        const direct = path.join(BRAIN_DIR, safeId, '.system_generated', 'logs', 'transcript.jsonl');
        if (fs.existsSync(direct)) return { convId: safeId, filePath: direct };
      }
      try {
        if (!fs.existsSync(BRAIN_DIR)) return null;
        let best = null;
        for (const entry of fs.readdirSync(BRAIN_DIR)) {
          const cand = path.join(BRAIN_DIR, entry, '.system_generated', 'logs', 'transcript.jsonl');
          try {
            const st = fs.statSync(cand);
            if (!best || st.mtimeMs > best.mtimeMs) {
              best = { convId: entry, filePath: cand, mtimeMs: st.mtimeMs };
            }
          } catch {}
        }
        return best;
      } catch {
        return null;
      }
    }

    async function getLiveThoughts(opts = {}) {
      try {
        const wantRu = opts && opts.translateRu !== false;
        const resolved = resolveTranscriptPath(opts && opts.convId);
        if (!resolved || !resolved.filePath) return { ok: false, thoughts: [] };

        const st = fs.statSync(resolved.filePath);
        const cacheKey = `${resolved.convId}:${wantRu ? 'ru' : 'en'}`;
        const prev = thoughtParseCache.get(cacheKey);
        if (prev && prev.size === st.size && prev.mtimeMs === st.mtimeMs) {
          return prev.payload;
        }

        const readLen = Math.min(st.size, 220 * 1024);
        const fd = fs.openSync(resolved.filePath, 'r');
        const buf = Buffer.alloc(readLen);
        fs.readSync(fd, buf, 0, readLen, Math.max(0, st.size - readLen));
        fs.closeSync(fd);

        const lines = buf.toString('utf8').split(/\r?\n/);
        const entries = [];
        for (let i = 0; i < lines.length; i++) {
          const ln = lines[i].trim();
          if (!ln || ln[0] !== '{') continue;
          try {
            entries.push(JSON.parse(ln));
          } catch {}
        }

        let lastUserIdx = -1;
        let turnKey = '0';
        for (let i = entries.length - 1; i >= 0; i--) {
          if (entries[i] && entries[i].type === 'USER_INPUT') {
            lastUserIdx = i;
            turnKey = String(entries[i].step_index || entries[i].created_at || i);
            break;
          }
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
                act = { kind: 'cmd', verb: 'Запуск', target: sum.slice(0, 38), detail: cmd ? cmd.slice(0, 150) : sum };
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

        const recent = rawThoughts.slice(-6);
        const thoughts = [];
        for (const item of recent) {
          const ru = wantRu ? await translateLongTextToRu(item.original) : item.original;
          thoughts.push({
            stepIndex: item.stepIndex,
            createdAt: item.createdAt,
            original: item.original,
            ru,
          });
        }

        const payload = {
          ok: true,
          convId: resolved.convId,
          turnKey,
          count: rawThoughts.length,
          thoughts,
          actions: rawActions.slice(-6),
          liveFocus,
          startedAt: startedAtMs || Math.round(st.mtimeMs),
          errorCount,
          updatedAt: Math.round(st.mtimeMs),
        };
        const hasUntranslated = wantRu && thoughts.some((t) => {
          const txt = String(t.ru || '');
          return txt.length > 20 && !isMostlyRussian(txt) && /[a-zA-Z]{5,}/.test(txt);
        });
        if (!hasUntranslated) {
          thoughtParseCache.set(cacheKey, { size: st.size, mtimeMs: st.mtimeMs, payload });
        }
        return payload;
      } catch (err) {
        return { ok: false, error: String(err && err.message ? err.message : err), thoughts: [] };
      }
    }

    // --- Integrated Reasoning Effort Slider Loader & Upstream Auto-Updater ---
    let lastEffortUpdateStatus = null;

    function getEffortVersion() {
      const meta = readJsonFile(EFFORT_META_PATH, null);
      if (meta && meta.version) return String(meta.version).replace(/^v/i, '');
      try {
        if (fs.existsSync(EFFORT_CLIENT_PATH)) {
          const head = fs.readFileSync(EFFORT_CLIENT_PATH, 'utf8').slice(0, 12000);
          const m = head.match(/PLUGIN_VERSION\s*=\s*["']([^"']+)["']/);
          if (m) return m[1].replace(/^v/i, '');
        }
      } catch {}
      return '0.0.0';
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
      const localVersion = getEffortVersion();
      try {
        const relRaw = await httpsGetBuffer(`https://api.github.com/repos/${EFFORT_UPSTREAM_OWNER}/${EFFORT_UPSTREAM_REPO}/releases/latest`);
        const rel = JSON.parse(relRaw.toString('utf8'));
        const remoteVersion = String(rel.tag_name || '').replace(/^v/i, '') || localVersion;
        const assets = Array.isArray(rel.assets) ? rel.assets : [];
        const clientAsset = assets.find((a) => a && a.name === 'client.js' && a.browser_download_url);
        const downloadUrl = clientAsset
          ? clientAsset.browser_download_url
          : `https://raw.githubusercontent.com/${EFFORT_UPSTREAM_OWNER}/${EFFORT_UPSTREAM_REPO}/${rel.tag_name || 'main'}/lib/client.js`;
        const missingLocal = !fs.existsSync(EFFORT_CLIENT_PATH);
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
        const status = {
          ok: false,
          installed: fs.existsSync(EFFORT_CLIENT_PATH),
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

    async function applyEffortSliderUpdate(opts = {}) {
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
        writeFileAtomic(EFFORT_CLIENT_PATH, code);
        writeFileAtomic(EFFORT_META_PATH, JSON.stringify({
          version: check.remoteVersion,
          repo: `${EFFORT_UPSTREAM_OWNER}/${EFFORT_UPSTREAM_REPO}`,
          syncedAt: Date.now(),
        }, null, 2));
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
    }

    function loadEffortSliderCode() {
      try {
        if (fs.existsSync(EFFORT_CLIENT_PATH)) {
          return { ok: true, version: getEffortVersion(), code: fs.readFileSync(EFFORT_CLIENT_PATH, 'utf8') };
        }
      } catch {}
      return { ok: false, version: '0.0.0', code: '' };
    }

    // --- 1-Click GitHub Auto-Updater (Wenslpal/antigravity-liquid-glass) ---
    let lastUpdateStatus = null;

    function httpsGetBuffer(url, redirects = 3) {
      return new Promise((resolve, reject) => {
        const req = https.get(url, {
          headers: {
            'User-Agent': `antigravity-liquid-glass/${getLocalVersion()}`,
            'Accept': 'application/vnd.github+json, */*',
            'Cache-Control': 'no-cache',
          },
          timeout: 12000,
        }, (res) => {
          if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
            res.resume();
            httpsGetBuffer(res.headers.location, redirects - 1).then(resolve, reject);
            return;
          }
          if (res.statusCode !== 200) {
            res.resume();
            reject(new Error(`HTTP ${res.statusCode} for ${url}`));
            return;
          }
          const chunks = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () => resolve(Buffer.concat(chunks)));
        });
        req.on('timeout', () => { try { req.destroy(); } catch {} reject(new Error(`Timeout: ${url}`)); });
        req.on('error', reject);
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
      const localVersion = getLocalVersion();
      const state = readJsonFile(UPDATE_STATE_PATH, {}) || {};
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

        // Snapshot pre-update ASAR hook hashes + backup current files for automatic rollback on write error
        const prevMainHash = sha256File(path.join(PLUGIN_ROOT, 'runtime', 'main_hook.js'));
        const prevPreloadHash = sha256File(path.join(PLUGIN_ROOT, 'runtime', 'preload_hook.js'));
        const backedUp = [];
        try {
          fs.mkdirSync(ROLLBACK_STAGE_DIR, { recursive: true });
          for (const rel of UPDATE_FILES) {
            const curPath = path.join(PLUGIN_ROOT, rel);
            if (fs.existsSync(curPath)) {
              const bakDest = path.join(ROLLBACK_STAGE_DIR, rel);
              fs.mkdirSync(path.dirname(bakDest), { recursive: true });
              fs.copyFileSync(curPath, bakDest);
              backedUp.push({ rel, bakDest, curPath });
            }
          }
        } catch {}

        // Re-attach local extracted Hotline Miami asset pack if present on disk
        let finalClientText = clientRaw;
        if (fs.existsSync(HM_PACK_PATH)) {
          try {
            const hmPackRaw = fs.readFileSync(HM_PACK_PATH, 'utf8').trim();
            if (hmPackRaw.startsWith('{') && !finalClientText.includes('window.__AG_HM_PACK__ =')) {
              finalClientText = `/* __LOCAL_HM_ASSETS_START__ */\nwindow.__AG_HM_PACK__ = ${hmPackRaw};\n/* __LOCAL_HM_ASSETS_END__ */\n` + finalClientText;
            }
          } catch {}
        }

        // Write all files atomically with full rollback if any file write fails
        try {
          for (const [rel, buf] of downloaded.entries()) {
            const dest = path.join(PLUGIN_ROOT, rel);
            if (rel === 'runtime/client.js') {
              writeFileAtomic(dest, finalClientText);
            } else {
              fs.mkdirSync(path.dirname(dest), { recursive: true });
              const tmp = `${dest}.${process.pid}.tmp`;
              fs.writeFileSync(tmp, buf);
              fs.renameSync(tmp, dest);
            }
          }
        } catch (writeErr) {
          for (const b of backedUp) {
            try { fs.copyFileSync(b.bakDest, b.curPath); } catch {}
          }
          throw writeErr;
        }

        const nextMainHash = sha256File(path.join(PLUGIN_ROOT, 'runtime', 'main_hook.js'));
        const nextPreloadHash = sha256File(path.join(PLUGIN_ROOT, 'runtime', 'preload_hook.js'));
        const needsAsarPatch = (prevMainHash !== nextMainHash) || (prevPreloadHash !== nextPreloadHash);

        writeFileAtomic(UPDATE_STATE_PATH, JSON.stringify({
          version: String(parsedManifest.version),
          commitSha: ref,
          updatedAt: Date.now(),
          lastCheckedAt: Date.now(),
        }, null, 2));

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
      } catch (err) {
        return { ok: false, error: String(err && err.message ? err.message : err) };
      }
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
        return res;
      } catch (err) {
        repatchInFlight = false;
        return { ok: false, error: String(err && err.message ? err.message : err) };
      }
    }

    // --- Local Loopback Media Server ---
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

      ipcMain.handle('liquid-bg:get-usage', (_ev, opts) => collectUsageTelemetry(opts));
      ipcMain.handle('liquid-bg:get-accounts', () => getAccountsList());
      ipcMain.handle('liquid-bg:save-current-account', async () => {
        const ls = await fetchNativeLsQuotas(true);
        const r = await syncCurrentAccountToVault(ls, true);
        const list = await getAccountsList();
        return { ...list, ...r, ok: Boolean(r && r.ok) };
      });
      ipcMain.handle('liquid-bg:switch-account', (_ev, id) => switchVaultAccount(id));
      ipcMain.handle('liquid-bg:add-new-account', () => addNewVaultAccount());
      ipcMain.handle('liquid-bg:delete-account', (_ev, id) => deleteVaultAccount(id));
      ipcMain.handle('liquid-bg:get-live-thoughts', (_ev, opts) => getLiveThoughts(opts));
      ipcMain.handle('liquid-bg:load-effort-slider', () => loadEffortSliderCode());
      ipcMain.handle('liquid-bg:check-effort-update', () => checkEffortSliderUpdate());
      ipcMain.handle('liquid-bg:apply-effort-update', (_ev, opts) => applyEffortSliderUpdate(opts));
      ipcMain.handle('liquid-bg:check-update', () => checkForUpdates());
      ipcMain.handle('liquid-bg:apply-update', (_ev, opts) => applyGithubUpdate(opts));
      ipcMain.handle('liquid-bg:relaunch-and-patch', () => launchDetachedRepatch());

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

      const RELOAD_TRIGGER_PATH = path.join(DATA_DIR, 'reload.trigger');
      let lastConfigMtime = 0;
      let lastReloadMtime = 0;
      try {
        if (fs.existsSync(RELOAD_TRIGGER_PATH)) {
          lastReloadMtime = fs.statSync(RELOAD_TRIGGER_PATH).mtimeMs;
        }
      } catch {}
      const syncFromDisk = () => {
        try {
          if (fs.existsSync(CONFIG_PATH)) {
            const st = fs.statSync(CONFIG_PATH);
            if (st.mtimeMs !== lastConfigMtime) {
              lastConfigMtime = st.mtimeMs;
              broadcastState();
            }
          }
        } catch {}
        try {
          if (fs.existsSync(RELOAD_TRIGGER_PATH)) {
            const rst = fs.statSync(RELOAD_TRIGGER_PATH);
            if (rst.mtimeMs !== lastReloadMtime) {
              lastReloadMtime = rst.mtimeMs;
              for (const win of BrowserWindow.getAllWindows()) {
                if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
                  win.webContents.reloadIgnoringCache();
                }
              }
            }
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

      // Background GitHub update checks (Liquid Glass Miami + integrated Effort Slider)
      setTimeout(async () => {
        const cfg = readConfigSafe();
        if (cfg.autoCheckUpdates !== false) void checkForUpdates();
        if (cfg.effortSliderEnabled !== false) {
          if (!fs.existsSync(EFFORT_CLIENT_PATH)) {
            await applyEffortSliderUpdate({ force: true });
          } else if (cfg.effortAutoUpdate !== false) {
            const st = await checkEffortSliderUpdate();
            if (st && st.ok && st.updateAvailable) {
              await applyEffortSliderUpdate({ force: false });
            }
          }
        }
      }, 15000);
      setInterval(() => {
        const cfg = readConfigSafe();
        if (cfg.autoCheckUpdates !== false) void checkForUpdates();
        if (cfg.effortSliderEnabled !== false && cfg.effortAutoUpdate !== false) {
          void checkEffortSliderUpdate().then((st) => {
            if (st && st.ok && st.updateAvailable) void applyEffortSliderUpdate({ force: false });
          });
        }
      }, 4 * 60 * 60 * 1000);
    });
  } catch (err) {
    console.error('[LiquidBG Main] init error:', err);
  }
})();
/* __AG_LIQUID_BG_MAIN_END__ */
