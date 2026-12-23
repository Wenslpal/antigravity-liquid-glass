(() => {
  if (window.__agLiquidBgClientActive) return;
  window.__agLiquidBgClientActive = true;
  window.__AG_LIQUID_BG_VER__ = '3.8.0';

  const api = window.__agLiquidBg;
  if (!api) return;

  const PRESETS = {
    'aurora-glass': {
      label: 'Aurora Glass',
      base: 'radial-gradient(125% 110% at 15% 15%, #192d4d 0%, #0d1324 58%, #090c16 100%)',
      orbs: [
        'radial-gradient(circle at 50% 50%, rgba(72, 206, 255, 0.72) 0%, rgba(72, 206, 255, 0) 66%)',
        'radial-gradient(circle at 50% 50%, rgba(178, 96, 255, 0.72) 0%, rgba(178, 96, 255, 0) 68%)',
        'radial-gradient(circle at 50% 50%, rgba(48, 245, 198, 0.62) 0%, rgba(48, 245, 198, 0) 66%)',
      ],
      palette: [[45, 195, 255], [175, 85, 255], [35, 230, 185], [255, 95, 185]],
      accent: '#68d4ff',
    },
    'hotline-neon': {
      label: 'Hotline Miami',
      base: 'radial-gradient(125% 110% at 20% 20%, #2a0a2e 0%, #10071f 58%, #070512 100%)',
      orbs: [
        'radial-gradient(circle at 50% 50%, rgba(255, 42, 133, 0.76) 0%, rgba(255, 42, 133, 0) 66%)',
        'radial-gradient(circle at 50% 50%, rgba(0, 240, 255, 0.70) 0%, rgba(0, 240, 255, 0) 68%)',
        'radial-gradient(circle at 50% 50%, rgba(255, 196, 36, 0.52) 0%, rgba(255, 196, 36, 0) 66%)',
      ],
      palette: [[255, 42, 133], [0, 238, 255], [255, 196, 36], [175, 65, 255]],
      accent: '#ff2a85',
    },
    'hawaii-85': {
      label: "Hawaii '85",
      base: 'radial-gradient(120% 115% at 50% 48%, #221229 0%, #0d1d22 56%, #070c12 100%)',
      orbs: [
        'radial-gradient(circle at 50% 50%, rgba(255, 122, 48, 0.72) 0%, rgba(255, 42, 133, 0.24) 36%, rgba(255, 42, 133, 0) 68%)',
        'radial-gradient(circle at 50% 50%, rgba(0, 238, 186, 0.68) 0%, rgba(20, 180, 255, 0.22) 38%, rgba(0, 238, 186, 0) 68%)',
        'radial-gradient(circle at 50% 50%, rgba(255, 206, 56, 0.56) 0%, rgba(255, 80, 145, 0.22) 40%, rgba(255, 206, 56, 0) 66%)',
      ],
      palette: [[255, 118, 52], [0, 236, 186], [255, 42, 133], [255, 206, 62]],
      accent: '#ff8a3d',
      hawaiiEdges: true,
    },
    'obsidian-prism': {
      label: 'Obsidian Prism',
      base: 'radial-gradient(125% 110% at 80% 20%, #241d38 0%, #0d0d16 64%, #07070d 100%)',
      orbs: [
        'radial-gradient(circle at 50% 50%, rgba(180, 204, 255, 0.45) 0%, rgba(180, 204, 255, 0) 64%)',
        'radial-gradient(circle at 50% 50%, rgba(132, 92, 255, 0.68) 0%, rgba(132, 92, 255, 0) 68%)',
        'radial-gradient(circle at 50% 50%, rgba(255, 108, 184, 0.56) 0%, rgba(255, 108, 184, 0) 66%)',
      ],
      palette: [[140, 175, 255], [132, 92, 255], [255, 88, 174], [60, 215, 255]],
      accent: '#b894ff',
    },
    'ocean-silk': {
      label: 'Ocean Silk',
      base: 'radial-gradient(125% 110% at 25% 80%, #0e354f 0%, #081a2b 62%, #050f1a 100%)',
      orbs: [
        'radial-gradient(circle at 50% 50%, rgba(36, 194, 255, 0.72) 0%, rgba(36, 194, 255, 0) 66%)',
        'radial-gradient(circle at 50% 50%, rgba(26, 226, 192, 0.64) 0%, rgba(26, 226, 192, 0) 68%)',
        'radial-gradient(circle at 50% 50%, rgba(82, 124, 255, 0.66) 0%, rgba(82, 124, 255, 0) 66%)',
      ],
      palette: [[26, 190, 255], [22, 225, 190], [82, 124, 255], [120, 235, 255]],
      accent: '#38e8ff',
    },
    'sunset-vapor': {
      label: 'Sunset Vapor',
      base: 'radial-gradient(125% 110% at 20% 20%, #3a1932 0%, #170d20 62%, #0d0814 100%)',
      orbs: [
        'radial-gradient(circle at 50% 50%, rgba(255, 92, 144, 0.72) 0%, rgba(255, 92, 144, 0) 66%)',
        'radial-gradient(circle at 50% 50%, rgba(255, 168, 72, 0.62) 0%, rgba(255, 168, 72, 0) 68%)',
        'radial-gradient(circle at 50% 50%, rgba(168, 82, 255, 0.68) 0%, rgba(168, 82, 255, 0) 66%)',
      ],
      palette: [[255, 88, 142], [255, 168, 72], [168, 82, 255], [72, 205, 255]],
      accent: '#ff8ec4',
    },
    'emerald-mist': {
      label: 'Emerald Mist',
      base: 'radial-gradient(125% 110% at 75% 85%, #0e382e 0%, #081c18 62%, #05110f 100%)',
      orbs: [
        'radial-gradient(circle at 50% 50%, rgba(38, 230, 168, 0.68) 0%, rgba(38, 230, 168, 0) 66%)',
        'radial-gradient(circle at 50% 50%, rgba(52, 178, 255, 0.62) 0%, rgba(52, 178, 255, 0) 68%)',
        'radial-gradient(circle at 50% 50%, rgba(150, 240, 120, 0.48) 0%, rgba(150, 240, 120, 0) 66%)',
      ],
      palette: [[36, 228, 168], [52, 178, 255], [140, 235, 115], [120, 150, 255]],
      accent: '#46f5c0',
    },
  };

  const SOUND_PACKS = {
    velvet: { label: 'Miami Velvet', desc: 'Warm creamy thock + soft synth harmonics' },
    thock: { label: 'Thock Pro', desc: 'Deep lubed mech + gentle combo resonance' },
    glass: { label: 'Liquid Harp', desc: 'Silky glass drops climbing minor scale' },
    synth: { label: 'Neon Synth', desc: 'Warm analog pluck with lowpass sweep' },
    marimba: { label: 'Wood & Rain', desc: 'Organic kalimba + mist shimmer' },
    hm1: { label: 'HM1 Warm', desc: 'Filtered retro HM1 tape & arcade clicks' },
    hm2: { label: 'HM2 Warm', desc: 'Filtered HM2 muffled hits & lock taps' },
    retro: { label: 'Model M', desc: 'Tactile vintage spring + soft bell' },
    off: { label: 'Muted', desc: 'Complete silence' },
  };

  const TRAIL_MODES = {
    fluid: 'Liquid Ink',
    ripples: 'Water Ripples',
    aurora: 'Prism Mist',
    off: 'Off',
  };

  const TEXT_STYLES = {
    hotline: 'Miami 3D',
    liquid: 'Liquid Glass',
    clean: 'Crisp Clean',
  };

  const HOTLINE_MASKS = {
    richard: {
      label: 'Richard',
      role: 'HM1 Sunset Purple + Cyan',
      preset: 'hotline-neon',
      soundPack: 'hm1',
      trailMode: 'fluid',
      sparkA: '#ff2a85',
      sparkB: '#00f5ff',
      shake: 0.45,
      hotlineSway: true,
      hmTextJitter: true,
      chaosMode: true,
      scanlines: false,
      selectSfx: 'menuAccept',
    },
    tony: {
      label: 'Tony',
      role: 'Blood-Orange Neon + Aggro',
      preset: 'sunset-vapor',
      soundPack: 'hm2',
      trailMode: 'fluid',
      sparkA: '#ff1e42',
      sparkB: '#ff7a00',
      shake: 1.0,
      hotlineSway: true,
      hmTextJitter: true,
      chaosMode: true,
      scanlines: false,
      selectSfx: 'punch',
    },
    biker: {
      label: 'Biker',
      role: 'Cyan Synth Blade',
      preset: 'ocean-silk',
      soundPack: 'synth',
      trailMode: 'aurora',
      sparkA: '#00f5ff',
      sparkB: '#ff2a85',
      shake: 0.65,
      hotlineSway: true,
      hmTextJitter: true,
      chaosMode: true,
      scanlines: false,
      selectSfx: 'lock',
    },
    rasmus: {
      label: 'Rasmus',
      role: 'Cold Violet Focus (Calm FX)',
      preset: 'obsidian-prism',
      soundPack: 'glass',
      trailMode: 'ripples',
      sparkA: '#a855f7',
      sparkB: '#00f5ff',
      shake: 0.15,
      hotlineSway: false,
      hmTextJitter: false,
      chaosMode: false,
      scanlines: false,
      selectSfx: 'glass',
    },
    richter: {
      label: 'Richter',
      role: 'Rat + VHS Noir',
      preset: 'obsidian-prism',
      soundPack: 'hm1',
      trailMode: 'off',
      sparkA: '#94a3b8',
      sparkB: '#e2e8f0',
      shake: 0,
      scanlines: true,
      selectSfx: 'vhsIn',
    },
    mark: {
      label: 'Mark',
      role: 'Bear + Thock Pro',
      preset: 'sunset-vapor',
      soundPack: 'thock',
      trailMode: 'fluid',
      sparkA: '#f59e0b',
      sparkB: '#ef4444',
      shake: 0.75,
      scanlines: false,
      selectSfx: 'shotgun',
    },
    corey: {
      label: 'Corey',
      role: 'Zebra + Prism',
      preset: 'aurora-glass',
      soundPack: 'hm1',
      trailMode: 'aurora',
      sparkA: '#ffffff',
      sparkB: '#38bdf8',
      shake: 0.4,
      scanlines: false,
      selectSfx: 'menuAccept',
    },
    alex: {
      label: 'Alex & Ash',
      role: 'Swan + Combat',
      preset: 'emerald-mist',
      soundPack: 'hm2',
      trailMode: 'fluid',
      sparkA: '#46f5c0',
      sparkB: '#ff7b00',
      shake: 0.8,
      scanlines: false,
      selectSfx: 'hit',
    },
    dennis: {
      label: 'Dennis',
      role: 'Wolf + Midnight',
      preset: 'obsidian-prism',
      soundPack: 'thock',
      trailMode: 'ripples',
      sparkA: '#c084fc',
      sparkB: '#f43f5e',
      shake: 0.55,
      scanlines: false,
      selectSfx: 'hit',
    },
    aubrey: {
      label: 'Aubrey',
      role: 'Pig + Miami Heat',
      preset: 'hotline-neon',
      soundPack: 'hm2',
      trailMode: 'fluid',
      sparkA: '#ff66b2',
      sparkB: '#ffd166',
      shake: 0.7,
      scanlines: false,
      selectSfx: 'shotgun',
    },
  };

  function getHmPack() {
    return (window.__AG_HM_PACK__ && typeof window.__AG_HM_PACK__ === 'object') ? window.__AG_HM_PACK__ : null;
  }

  function getHmSprite(key) {
    const p = getHmPack();
    return (p && p.sprites && p.sprites[key]) || '';
  }

  const sfxBufferCache = new Map();
  const sfxDecodePending = new Map();

  function b64ToArrayBuffer(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }

  function getGameSfxBuffer(ctx, key) {
    if (sfxBufferCache.has(key)) return Promise.resolve(sfxBufferCache.get(key));
    if (sfxDecodePending.has(key)) return sfxDecodePending.get(key);
    const pack = getHmPack();
    const b64 = pack && pack.sounds && pack.sounds[key];
    if (!b64) return Promise.resolve(null);
    const prom = ctx.decodeAudioData(b64ToArrayBuffer(b64))
      .then((buf) => {
        sfxBufferCache.set(key, buf);
        sfxDecodePending.delete(key);
        return buf;
      })
      .catch(() => {
        sfxDecodePending.delete(key);
        return null;
      });
    sfxDecodePending.set(key, prom);
    return prom;
  }

  function playGameSfx(key, volMult = 1.0, rate = 1.0, pan = 0) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return false;
    const vol = Math.max(0, Math.min(1, Number(cfg.soundVolume ?? 0.38)));
    if (vol <= 0.01) return false;
    const pack = getHmPack();
    if (!pack || !pack.sounds || !pack.sounds[key]) return false;
    const ctx = getAudioCtx();
    if (!ctx) return false;

    const trigger = (buf) => {
      if (!buf) return;
      try {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = Math.max(0.62, Math.min(1.48, rate));
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        // Warm studio roll-off so 80s raw WAVs never pierce ears
        lp.frequency.value = 3200;
        lp.Q.value = 0.7;
        const gain = ctx.createGain();
        gain.gain.value = Math.min(0.45, vol * volMult * 0.34);
        const out = makePanner(ctx, pan);
        src.connect(lp);
        lp.connect(gain);
        gain.connect(out);
        src.start(0);
      } catch {}
    };

    const runTrigger = (buf) => {
      if (!buf) return;
      if (ctx.state === 'suspended') {
        ctx.resume().then(() => trigger(buf)).catch(() => {});
      } else {
        trigger(buf);
      }
    };

    if (sfxBufferCache.has(key)) {
      runTrigger(sfxBufferCache.get(key));
    } else {
      void getGameSfxBuffer(ctx, key).then(runTrigger);
    }
    return true;
  }

  function preloadGameSfx() {
    const pack = getHmPack();
    if (!pack || !pack.sounds) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    for (const k of Object.keys(pack.sounds)) {
      void getGameSfxBuffer(ctx, k);
    }
  }

  let currentState = null;
  let studioOpen = false;
  let activeTab = 'hotline'; // 'backdrop' | 'fx' | 'hotline' | 'sound' | 'ui'
  let lastMediaBaseUrl = '';
  let lastMediaType = 'none';
  let lastAppliedUpdatedAt = 0;
  let scanTimer = null;
  let scanRaf = 0;

  // Hotline Miami v5 live HUD & FX state
  let hmComboCount = 0;
  let hmScore = 0;
  let hmComboTimer = null;
  let hmHudHideTimer = null;
  let hmVhsTimer = null;
  let hmStageTimer = null;
  let hmSceneIndex = 1;
  let hmLastStageTs = 0;
  let hmLastVhsTs = 0;
  let hmKnownWorkedCount = -1;
  let hmBootTs = Date.now();
  let bpmEnergy = 0;
  let bpmRaf = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let targetParallaxX = 0;
  let targetParallaxY = 0;
  let parallaxRaf = 0;
  let pendingPatch = {};
  let isDraggingSlider = false;
  let saveDebounce = null;
  let audioCtx = null;
  let lastSoundTime = 0;
  let typingCombo = 0;
  let lastKeyTs = 0;
  let activeComposerEl = null;
  let typingCoolTimer = null;

  const STYLE_ID = 'ag-liquid-bg-style';
  const ROOT_ID = 'ag-liquid-bg-root';
  const FAB_ID = 'ag-liquid-bg-fab';
  const STUDIO_ID = 'ag-liquid-bg-studio';
  const FX_LAYER_ID = 'ag-liquid-bg-fx';
  const FLUID_CANVAS_ID = 'ag-lbg-fluid-canvas';
  const CAUSTICS_CANVAS_ID = 'ag-lbg-caustics-canvas';
  const SLOT_WIPE_ID = 'ag-lbg-slot-wipe';
  const USAGE_HUD_ID = 'ag-lbg-usage-hud';
  const USAGE_POP_ID = 'ag-lbg-usage-popover';
  const MINI_PLAYER_ID = 'ag-lbg-mini-player';
  const CHAT_THOUGHTS_ID = 'ag-lbg-chat-thoughts';

  // Usage Monitor HUD + Auto-Updater + Mini-Player + In-Chat RU Thoughts + Chaos Engine state
  let usageData = null;
  let usagePollTimer = null;
  let usageHoverOpen = false;
  let usageHoverCloseTimer = null;
  let updateStatus = null;
  let updateBusy = false;
  let effortUpdateStatus = null;
  let effortUpdateBusy = false;
  let effortLoaded = false;
  let effortActive = false;
  let audioMasterNode = null;
  let eraseStreak = 0;
  let lastEraseTs = 0;
  let ostAnalyser = null;
  let ostFreqData = null;
  let ostVisRaf = 0;
  let ostShuffle = false;
  let lastBeatSplashTs = 0;
  let miniPlayerPinned = false;
  let chaosTimer = null;
  let chaosHueTimer = null;
  let mascotWhisperTimer = null;
  let mascotAnimTimer = null;
  let liveThoughtsData = null;
  let thoughtCollapsedTurn = null;
  let thoughtPollTimer = null;
  let thoughtFetching = false;
  let lastKnownConvId = '';
  let didRestoreInitialUi = false;
  let lastAutoProjectTitle = '';
  let fastScrollRaf = 0;
  let cachedSidebarRoot = null;
  let cachedNewConvBtn = null;
  let cachedHeroEl = null;
  let cachedHeroLogoEl = null;
  const lastAppliedPosKeys = { fab: '', island: '', player: '', studio: '' };
  const videoThumbCache = new Map();
  const videoThumbPending = new Set();

  function evictVideoThumbByName(filename) {
    if (!filename) return;
    const enc = encodeURIComponent(String(filename));
    for (const k of Array.from(videoThumbCache.keys())) {
      if (k.includes(enc) || k.endsWith(`/${filename}`)) {
        videoThumbCache.delete(k);
      }
    }
  }

  function loadLazyVideoThumb(tileEl, url) {
    if (!(tileEl instanceof HTMLElement) || !url) return;
    if (videoThumbCache.size > 48) {
      const oldestKey = videoThumbCache.keys().next().value;
      if (oldestKey) videoThumbCache.delete(oldestKey);
    }
    const cached = videoThumbCache.get(url);
    if (cached) {
      const ph = tileEl.querySelector('.lbg-media-vid-ph');
      if (ph) {
        const img = document.createElement('img');
        img.src = cached;
        img.alt = '';
        ph.replaceWith(img);
      }
      return;
    }
    if (videoThumbPending.has(url)) return;
    videoThumbPending.add(url);
    try {
      const v = document.createElement('video');
      v.muted = true;
      v.playsInline = true;
      v.crossOrigin = 'anonymous';
      v.preload = 'metadata';
      const cleanup = () => {
        videoThumbPending.delete(url);
        try { v.pause(); v.removeAttribute('src'); v.load(); } catch {}
      };
      const timer = setTimeout(cleanup, 4000);
      v.addEventListener('loadeddata', () => {
        try {
          if (Number.isFinite(v.duration) && v.duration > 0.4) {
            v.currentTime = Math.min(0.6, v.duration * 0.15);
          } else {
            v.dispatchEvent(new Event('seeked'));
          }
        } catch {
          clearTimeout(timer);
          cleanup();
        }
      }, { once: true });
      v.addEventListener('seeked', () => {
        clearTimeout(timer);
        try {
          const cw = 128;
          const ch = Math.max(72, Math.round((v.videoHeight / Math.max(1, v.videoWidth)) * cw));
          const c = document.createElement('canvas');
          c.width = cw;
          c.height = ch;
          const g = c.getContext('2d');
          if (g) {
            g.drawImage(v, 0, 0, cw, ch);
            const dataUrl = c.toDataURL('image/jpeg', 0.72);
            if (dataUrl && dataUrl.length > 64) {
              videoThumbCache.set(url, dataUrl);
              if (tileEl.isConnected) {
                const ph = tileEl.querySelector('.lbg-media-vid-ph');
                if (ph) {
                  const img = document.createElement('img');
                  img.src = dataUrl;
                  img.alt = '';
                  ph.replaceWith(img);
                }
              }
            }
          }
        } catch {}
        cleanup();
      }, { once: true });
      v.addEventListener('error', () => { clearTimeout(timer); cleanup(); }, { once: true });
      v.src = url;
    } catch {
      videoThumbPending.delete(url);
    }
  }

  // --- Adaptive Stereo Web Audio Synthesizer (Warm Studio Master Bus) ---
  function getAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function getAudioMaster(ctx) {
    if (!audioMasterNode && ctx) {
      try {
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 4;
        comp.attack.value = 0.004;
        comp.release.value = 0.14;
        const warmth = ctx.createBiquadFilter();
        warmth.type = 'lowpass';
        warmth.frequency.value = 6800;
        warmth.Q.value = 0.6;
        comp.connect(warmth);
        warmth.connect(ctx.destination);
        audioMasterNode = comp;
      } catch {
        audioMasterNode = ctx.destination;
      }
    }
    return audioMasterNode || ctx.destination;
  }

  let audioSharedNoiseBuf = null;
  let audioSharedNoiseCtx = null;
  let audioPannerPool = null;
  let audioPannerPoolCtx = null;
  const AUDIO_PAN_SLOTS = [-0.5, -0.25, 0, 0.25, 0.5];

  function getSharedNoiseBuffer(ctx) {
    if (audioSharedNoiseBuf && audioSharedNoiseCtx === ctx) return audioSharedNoiseBuf;
    const len = Math.max(1, Math.floor(ctx.sampleRate * 0.3));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = Math.random() * 2 - 1;
    }
    audioSharedNoiseBuf = buf;
    audioSharedNoiseCtx = ctx;
    return buf;
  }

  function makePanner(ctx, pan) {
    const dest = getAudioMaster(ctx);
    if (typeof ctx.createStereoPanner === 'function') {
      if (!audioPannerPool || audioPannerPoolCtx !== ctx) {
        audioPannerPool = AUDIO_PAN_SLOTS.map((val) => {
          const p = ctx.createStereoPanner();
          p.pan.value = val;
          p.connect(dest);
          return p;
        });
        audioPannerPoolCtx = ctx;
      }
      const clamped = Math.max(-0.5, Math.min(0.5, Number(pan) || 0));
      let bestIdx = 2;
      let bestDist = Infinity;
      for (let i = 0; i < AUDIO_PAN_SLOTS.length; i++) {
        const dist = Math.abs(AUDIO_PAN_SLOTS[i] - clamped);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return audioPannerPool[bestIdx];
    }
    return dest;
  }

  const LEFT_KEYS = new Set(['q','w','e','r','t','a','s','d','f','g','z','x','c','v','b','1','2','3','4','5','й','ц','у','к','е','ф','ы','в','а','п','я','ч','с','м','и']);
  const RIGHT_KEYS = new Set(['y','u','i','o','p','h','j','k','l','n','m','6','7','8','9','0','н','г','ш','щ','з','х','р','о','л','д','ж','э','т','ь','б','ю']);

  function keyPan(key) {
    const k = (key || '').toLowerCase();
    if (LEFT_KEYS.has(k)) return -0.32 + Math.random() * 0.16;
    if (RIGHT_KEYS.has(k)) return 0.16 + Math.random() * 0.24;
    return (Math.random() - 0.5) * 0.14;
  }

  function playKeySound(kind = 'key', rawKey = '') {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    const pack = cfg.soundPack || 'velvet';
    if (pack === 'off') return;
    const vol = Math.max(0, Math.min(1, Number(cfg.soundVolume ?? 0.34)));
    if (vol <= 0.01) return;

    const nowMs = performance.now();
    if (kind === 'key' && nowMs - lastSoundTime < 22) return;
    if (kind === 'back' && nowMs - lastSoundTime < 28) return;
    lastSoundTime = nowMs;

    if (kind === 'back') {
      eraseStreak = (nowMs - lastEraseTs < 340) ? Math.min(18, eraseStreak + 1) : 0;
      lastEraseTs = nowMs;
      typingCombo = Math.max(0, typingCombo - 1);
    } else if (kind === 'key' || kind === 'space') {
      eraseStreak = 0;
      if (nowMs - lastKeyTs < 680) {
        typingCombo = Math.min(28, typingCombo + 1);
      } else {
        typingCombo = 0;
      }
      lastKeyTs = nowMs;
    }

    const dynEnabled = cfg.dynamicAudio !== false;
    const comboNorm = dynEnabled ? typingCombo / 28 : 0;
    const pitchLift = 1 + comboNorm * 0.14;

    const ctx = getAudioCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const out = makePanner(ctx, dynEnabled ? keyPan(rawKey) : 0);
    const jitter = 0.96 + Math.random() * 0.08;
    const keyHash = rawKey ? (rawKey.charCodeAt(0) % 12) : Math.floor(Math.random() * 12);

    if (kind === 'combo-milestone') {
      const notes = [293.66, 349.23, 440.0, 523.25];
      notes.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        const st = t + i * 0.045;
        osc.frequency.setValueAtTime(f, st);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1600, st);
        lp.frequency.exponentialRampToValueAtTime(420, st + 0.36);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(vol * 0.095, st + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.38);
        osc.connect(lp);
        lp.connect(g);
        g.connect(getAudioMaster(ctx));
        osc.start(st);
        osc.stop(st + 0.4);
      });
      return;
    }

    // Smooth silky dynamic Backspace / Erase across ALL packs (descending reverse-filter brush)
    if (kind === 'back') {
      const glide = Math.max(0.58, 1 - eraseStreak * 0.032);
      const body = ctx.createOscillator();
      const bodyG = ctx.createGain();
      body.type = 'sine';
      body.frequency.setValueAtTime(215 * glide * jitter, t);
      body.frequency.exponentialRampToValueAtTime(84 * glide, t + 0.055);
      bodyG.gain.setValueAtTime(0.0001, t);
      bodyG.gain.linearRampToValueAtTime(vol * 0.24, t + 0.006);
      bodyG.gain.exponentialRampToValueAtTime(0.0001, t + 0.068);
      body.connect(bodyG);
      bodyG.connect(out);
      body.start(t);
      body.stop(t + 0.072);

      // Soft tape-rewind air brush (reuses shared 0.3s noise buffer — zero per-keystroke allocation!)
      const dur = 0.042;
      const n = ctx.createBufferSource();
      n.buffer = getSharedNoiseBuffer(ctx);
      const lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.setValueAtTime(1450 * glide, t);
      lp.frequency.exponentialRampToValueAtTime(480 * glide, t + dur);
      lp.Q.value = 1.9;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(vol * 0.08, t + dur * 0.45);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      n.connect(lp);
      lp.connect(ng);
      ng.connect(out);
      const off = Math.random() * Math.max(0.01, 0.29 - dur);
      n.start(t, off, dur);
      return;
    }

    if (kind === 'ui') {
      if (cfg.uiSounds === false) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420 * jitter, t);
      osc.frequency.exponentialRampToValueAtTime(640 * jitter, t + 0.028);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol * 0.11, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.044);
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.048);
      return;
    }

    if (kind === 'vhs') {
      if (playGameSfx('vhsIn', 0.36, 1.0, 0)) return;
      // Fallback synthesized VHS whir (shared noise buffer)
      const dur = 0.24;
      const noise = ctx.createBufferSource();
      noise.buffer = getSharedNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(520, t);
      bp.frequency.exponentialRampToValueAtTime(2400, t + 0.12);
      bp.frequency.exponentialRampToValueAtTime(680, t + dur);
      bp.Q.value = 3.2;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(vol * 0.14, t + dur * 0.5);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(out);
      noise.start(t, Math.random() * 0.05, dur);
      return;
    }

    if (kind === 'stageclear') {
      if (playGameSfx('floorCleared', 0.42, 1.0, 0)) return;
      // Fallback synthwave floor-clear arpeggio
      const arp = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
      arp.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        const st = t + i * 0.052;
        osc.frequency.setValueAtTime(f, st);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2600, st);
        lp.frequency.exponentialRampToValueAtTime(480, st + 0.42);
        gain.gain.setValueAtTime(0.0001, st);
        gain.gain.linearRampToValueAtTime(vol * 0.14, st + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, st + 0.44);
        osc.connect(lp);
        lp.connect(gain);
        gain.connect(out);
        osc.start(st);
        osc.stop(st + 0.46);
      });
      return;
    }

    if (kind === 'tony-punch') {
      if (playGameSfx('punch', 0.42, 0.95 + Math.random() * 0.1, 0)) return;
      // Fallback sub-bass punch
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(135, t);
      osc.frequency.exponentialRampToValueAtTime(34, t + 0.18);
      gain.gain.setValueAtTime(vol * 0.55, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(gain);
      gain.connect(getAudioMaster(ctx));
      osc.start(t);
      osc.stop(t + 0.24);
      return;
    }

    if (kind === 'send') {
      if (pack === 'hm1' && playGameSfx('menuAccept', 0.44, 1.0, 0)) return;
      if (pack === 'hm2' && playGameSfx('shotgun', 0.34, 1.0, 0)) return;
      const chords = {
        velvet: [261.63, 311.13, 392.0, 466.16, 587.33],
        thock: [220, 329.63, 440, 659.25],
        glass: [523.25, 659.25, 783.99, 1046.5],
        synth: [196, 293.66, 392, 587.33],
        marimba: [392, 493.88, 587.33, 783.99],
        retro: [880, 1318.5],
      };
      const notes = chords[pack] || chords.thock;
      notes.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = pack === 'synth' ? 'triangle' : 'sine';
        const st = t + i * 0.034;
        osc.frequency.setValueAtTime(f, st);
        osc.frequency.exponentialRampToValueAtTime(f * 1.04, st + 0.2);
        gain.gain.setValueAtTime(0.0001, st);
        gain.gain.linearRampToValueAtTime(vol * 0.16, st + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, st + 0.28);
        osc.connect(gain);
        gain.connect(out);
        osc.start(st);
        osc.stop(st + 0.3);
      });
      return;
    }

    if (pack === 'velvet') {
      // Signature Miami Velvet: creamy lubed switch thock + soft minor-9th synth air
      const bodyFreq = kind === 'space' ? 112 : (152 + (keyHash % 5) * 5) * pitchLift;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(bodyFreq * jitter, t);
      osc.frequency.exponentialRampToValueAtTime(kind === 'space' ? 46 : 58, t + (kind === 'space' ? 0.072 : 0.052));
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol * (kind === 'space' ? 0.36 : 0.28), t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'space' ? 0.082 : 0.062));
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.088);

      // Soft warm felt keycap transient (shared noise buffer)
      const dur = kind === 'space' ? 0.016 : 0.011;
      const noise = ctx.createBufferSource();
      noise.buffer = getSharedNoiseBuffer(ctx);
      const lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.value = (kind === 'space' ? 860 : 1380 + comboNorm * 420) * jitter;
      lp.Q.value = 1.4;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(vol * 0.16, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      noise.connect(lp);
      lp.connect(ng);
      ng.connect(out);
      noise.start(t, Math.random() * 0.26, dur);

      // Lush velocity-sensitive minor-9th synth sparkle when flowing
      if (dynEnabled && kind === 'key') {
        const scale = [293.66, 349.23, 440.0, 523.25, 659.25, 783.99, 880.0];
        const f = scale[(keyHash + typingCombo) % scale.length];
        const sOsc = ctx.createOscillator();
        const sLp = ctx.createBiquadFilter();
        const sG = ctx.createGain();
        sOsc.type = 'triangle';
        sOsc.frequency.setValueAtTime(f, t);
        sLp.type = 'lowpass';
        sLp.frequency.setValueAtTime(1100 + comboNorm * 1400, t);
        sLp.frequency.exponentialRampToValueAtTime(380, t + 0.09);
        const amp = vol * (0.025 + comboNorm * 0.055);
        sG.gain.setValueAtTime(0.0001, t);
        sG.gain.linearRampToValueAtTime(amp, t + 0.008);
        sG.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
        sOsc.connect(sLp);
        sLp.connect(sG);
        sG.connect(out);
        sOsc.start(t);
        sOsc.stop(t + 0.12);
      }
      return;
    }

    if (pack === 'hm1') {
      const pan = dynEnabled ? keyPan(rawKey) : 0;
      if (kind === 'space') {
        if (playGameSfx('menuDown', 0.34, 0.90 + Math.random() * 0.08, pan)) return;
      } else {
        if (playGameSfx('letter', 0.36, (0.90 + Math.random() * 0.10) * pitchLift, pan)) return;
      }
    } else if (pack === 'hm2') {
      const pan = dynEnabled ? keyPan(rawKey) : 0;
      if (kind === 'space') {
        if (playGameSfx('punch', 0.34, 0.90 + Math.random() * 0.08, pan)) return;
      } else {
        if (playGameSfx('lock', 0.32, (0.88 + Math.random() * 0.10) * pitchLift, pan)) return;
      }
    }

    if (pack === 'thock') {
      const baseFreq = kind === 'space' ? 108 : kind === 'back' ? 136 : (168 + (keyHash % 5) * 6) * pitchLift;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq * jitter, t);
      osc.frequency.exponentialRampToValueAtTime(kind === 'space' ? 42 : 54, t + (kind === 'space' ? 0.075 : 0.056));
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol * (kind === 'space' ? 0.44 : 0.36), t + 0.0035);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'space' ? 0.088 : 0.068));
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.095);

      const dur = kind === 'space' ? 0.018 : 0.013;
      const noise = ctx.createBufferSource();
      noise.buffer = getSharedNoiseBuffer(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = (kind === 'space' ? 980 : 1750 + comboNorm * 650) * jitter;
      bp.Q.value = 1.7;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(vol * 0.25, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(out);
      noise.start(t, Math.random() * 0.26, dur);

      if (dynEnabled && typingCombo > 4 && kind === 'key') {
        const hOsc = ctx.createOscillator();
        const hGain = ctx.createGain();
        hOsc.type = 'sine';
        hOsc.frequency.setValueAtTime(420 + (typingCombo % 8) * 55, t);
        hGain.gain.setValueAtTime(vol * 0.055 * comboNorm, t);
        hGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        hOsc.connect(hGain);
        hGain.connect(out);
        hOsc.start(t);
        hOsc.stop(t + 0.05);
      }
    } else if (pack === 'glass') {
      const scale = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0, 987.77, 1174.66];
      const idx = dynEnabled ? (typingCombo + keyHash) % scale.length : keyHash % scale.length;
      const f = kind === 'space' ? 329.63 : kind === 'back' ? 392.0 : scale[idx];
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc2.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'back' ? f * 1.15 : f * 0.9, t);
      osc.frequency.exponentialRampToValueAtTime(kind === 'back' ? f * 0.85 : f * 1.08, t + 0.075);
      osc2.frequency.setValueAtTime(f * 2.0, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol * 0.16, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      const g2 = ctx.createGain();
      g2.gain.value = 0.25;
      osc.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc2.start(t);
      osc.stop(t + 0.13);
      osc2.stop(t + 0.13);
    } else if (pack === 'synth') {
      const notes = [196.0, 220.0, 261.63, 293.66, 329.63, 392.0, 440.0];
      const f = kind === 'space' ? 130.81 : kind === 'back' ? 164.81 : notes[(keyHash + typingCombo) % notes.length];
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f * jitter, t);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900 + comboNorm * 2400, t);
      lp.frequency.exponentialRampToValueAtTime(260, t + 0.085);
      lp.Q.value = 3.5;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol * 0.18, t + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.105);
    } else if (pack === 'marimba') {
      const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
      const f = kind === 'space' ? 196.0 : kind === 'back' ? 220.0 : scale[(keyHash + (dynEnabled ? typingCombo : 0)) % scale.length];
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * jitter, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol * 0.24, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + 0.12);
    } else if (pack === 'retro') {
      const dur = 0.016;
      const noise = ctx.createBufferSource();
      noise.buffer = getSharedNoiseBuffer(ctx);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = kind === 'space' ? 1400 : 2800 * jitter;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(vol * 0.34, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);
      noise.connect(hp);
      hp.connect(ng);
      ng.connect(out);
      noise.start(t, Math.random() * 0.26, dur);

      const ping = ctx.createOscillator();
      const pg = ctx.createGain();
      ping.type = 'square';
      ping.frequency.setValueAtTime((kind === 'space' ? 520 : 1480) * jitter, t);
      ping.frequency.exponentialRampToValueAtTime(340, t + 0.014);
      pg.gain.setValueAtTime(vol * 0.1, t);
      pg.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);
      ping.connect(pg);
      pg.connect(out);
      ping.start(t);
      ping.stop(t + 0.02);
    }
  }

  // --- Saturated Non-Blinding Fluid Liquid Swirl Canvas (OffscreenCanvas Web Worker + Seamless 2D Fallback) ---
  const fluidPuffs = [];
  let fluidCanvas = null;
  let fluidCtx = null;
  let fluidRafId = 0;
  let fluidPhase = 0;
  let prevMouse = { x: -1, y: -1 };
  let fluidWorker = null;
  let fluidWorkerReady = false;
  let fluidWorkerAttempted = false;

  const FLUID_SCALE = 0.33;

  const FLUID_WORKER_SRC = `
    let canvas = null;
    let ctx = null;
    const puffs = [];
    let phase = 0;
    let idleFrames = 0;
    let timerId = 0;
    let usingRaf = false;
    let cfg = { animSpeed: 1.0, trailDecay: 0.044, enabled: true, mode: 'fluid', hidden: false };

    const scheduleFrame = (fn) => {
      if (typeof self.requestAnimationFrame === 'function') {
        usingRaf = true;
        return self.requestAnimationFrame(fn);
      }
      usingRaf = false;
      return self.setTimeout(fn, 16);
    };
    const cancelFrame = (id) => {
      if (!id) return;
      if (usingRaf && typeof self.cancelAnimationFrame === 'function') self.cancelAnimationFrame(id);
      else self.clearTimeout(id);
    };

    function step() {
      timerId = 0;
      if (cfg.hidden || !ctx || !canvas) return;
      if (!cfg.enabled || cfg.mode === 'off') {
        if (puffs.length > 0) puffs.length = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      phase += 0.018 * (Number(cfg.animSpeed) || 1.0);
      const baseDecay = Math.max(0.018, Math.min(0.12, Number(cfg.trailDecay) || 0.044));

      if (puffs.length === 0) {
        idleFrames++;
        const idleDecay = Math.min(0.16, baseDecay + (idleFrames > 28 ? (idleFrames - 28) * 0.0016 : 0));
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, ' + idleDecay.toFixed(3) + ')';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        if (idleFrames > 150) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          return;
        }
        timerId = scheduleFrame(step);
        return;
      }
      idleFrames = 0;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, ' + baseDecay.toFixed(3) + ')';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = 'source-over';
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.955;
        p.vy *= 0.955;

        if (p.kind !== 'ripple') {
          const curl = Math.sin(phase * 2 + p.x * 0.015) * 0.24;
          p.vx += Math.cos(p.angle) * 0.07;
          p.vy += Math.sin(p.angle + curl) * 0.07;
          p.angle += p.spin || 0.02;
          p.r += p.grow || 0.55;
          p.alpha *= (1 - baseDecay * 1.12);
        } else {
          p.r += (p.maxR - p.r) * 0.065;
          p.alpha *= (1 - baseDecay * 1.15);
        }

        if (p.alpha < 0.005) {
          puffs.splice(i, 1);
          continue;
        }

        const r = p.col[0], g = p.col[1], b = p.col[2];
        if (p.kind === 'ripple') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(' + r + ', ' + g + ', ' + b + ', ' + p.alpha.toFixed(3) + ')';
          ctx.lineWidth = Math.max(1.5, p.r * 0.08);
          ctx.stroke();
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, 'rgba(' + r + ', ' + g + ', ' + b + ', ' + (p.alpha * 0.78).toFixed(3) + ')');
          grad.addColorStop(0.5, 'rgba(' + r + ', ' + g + ', ' + b + ', ' + (p.alpha * 0.32).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(' + r + ', ' + g + ', ' + b + ', 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      timerId = scheduleFrame(step);
    }

    function wake() {
      idleFrames = 0;
      if (!timerId && ctx && canvas && !cfg.hidden && cfg.enabled && cfg.mode !== 'off') {
        timerId = scheduleFrame(step);
      }
    }

    self.onmessage = (ev) => {
      const m = ev.data;
      if (!m || typeof m !== 'object') return;
      if (m.type === 'init' && m.canvas) {
        canvas = m.canvas;
        canvas.width = Math.max(240, Number(m.width) || 320);
        canvas.height = Math.max(160, Number(m.height) || 200);
        ctx = canvas.getContext('2d');
        if (m.cfg) cfg = { ...cfg, ...m.cfg };
        wake();
      } else if (m.type === 'resize' && canvas) {
        canvas.width = Math.max(240, Number(m.width) || 320);
        canvas.height = Math.max(160, Number(m.height) || 200);
      } else if (m.type === 'config' && m.cfg) {
        const wasEnabled = cfg.enabled && cfg.mode !== 'off';
        cfg = { ...cfg, ...m.cfg };
        if (cfg.hidden) {
          cancelFrame(timerId);
          timerId = 0;
        } else if (!cfg.enabled || cfg.mode === 'off') {
          if (wasEnabled && ctx && canvas) {
            puffs.length = 0;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
          }
          cancelFrame(timerId);
          timerId = 0;
        } else if (puffs.length > 0) {
          wake();
        }
      } else if (m.type === 'splash' && m.puff) {
        puffs.push(m.puff);
        if (puffs.length > 36) puffs.splice(0, puffs.length - 36);
        wake();
      }
    };
    self.postMessage({ type: 'boot-ok' });
  `;

  function buildFluidWorkerConfigPayload() {
    const cfg = currentState && currentState.config;
    return {
      animSpeed: Number((cfg && cfg.animSpeed) ?? 1.0),
      trailDecay: Number((cfg && cfg.trailDecay) ?? 0.044),
      enabled: Boolean(cfg ? cfg.enabled !== false : true),
      mode: String((cfg && cfg.trailMode) || 'fluid'),
      hidden: Boolean(document.hidden),
    };
  }

  function syncFluidWorkerConfig() {
    if (!fluidWorkerReady || !fluidWorker) return;
    try {
      fluidWorker.postMessage({ type: 'config', cfg: buildFluidWorkerConfigPayload() });
    } catch {}
  }

  function tryUpgradeFluidCanvasToWorker() {
    if (fluidWorkerAttempted || fluidWorkerReady) return;
    fluidWorkerAttempted = true;
    if (
      typeof window.Worker !== 'function' ||
      typeof window.Blob !== 'function' ||
      !window.URL ||
      typeof window.URL.createObjectURL !== 'function' ||
      typeof HTMLCanvasElement === 'undefined' ||
      typeof HTMLCanvasElement.prototype.transferControlToOffscreen !== 'function'
    ) {
      return;
    }
    let blobUrl = '';
    try {
      const blob = new Blob([FLUID_WORKER_SRC], { type: 'application/javascript' });
      blobUrl = URL.createObjectURL(blob);
      const worker = new Worker(blobUrl);
      const cleanupUrl = () => {
        if (blobUrl) {
          try { URL.revokeObjectURL(blobUrl); } catch {}
          blobUrl = '';
        }
      };
      const bootTimeout = setTimeout(() => {
        if (!fluidWorkerReady) {
          cleanupUrl();
          try { worker.terminate(); } catch {}
        }
      }, 1500);
      worker.onerror = (ev) => {
        try { if (ev && typeof ev.preventDefault === 'function') ev.preventDefault(); } catch {}
        clearTimeout(bootTimeout);
        cleanupUrl();
        if (!fluidWorkerReady) {
          try { worker.terminate(); } catch {}
        }
      };
      worker.onmessage = (ev) => {
        const msg = ev && ev.data;
        if (!msg || msg.type !== 'boot-ok' || fluidWorkerReady) return;
        clearTimeout(bootTimeout);
        cleanupUrl();
        const oldCanvas = document.getElementById(FLUID_CANVAS_ID);
        if (!(oldCanvas instanceof HTMLCanvasElement) || !oldCanvas.parentElement) {
          try { worker.terminate(); } catch {}
          return;
        }
        try {
          const fresh = document.createElement('canvas');
          fresh.id = FLUID_CANVAS_ID;
          oldCanvas.replaceWith(fresh);
          const w = Math.max(240, Math.floor(window.innerWidth * FLUID_SCALE));
          const h = Math.max(160, Math.floor(window.innerHeight * FLUID_SCALE));
          const offscreen = fresh.transferControlToOffscreen();
          if (fluidRafId) {
            cancelAnimationFrame(fluidRafId);
            fluidRafId = 0;
          }
          fluidCanvas = fresh;
          fluidCtx = null;
          fluidWorker = worker;
          fluidWorkerReady = true;
          worker.postMessage({
            type: 'init',
            canvas: offscreen,
            width: w,
            height: h,
            cfg: buildFluidWorkerConfigPayload(),
          }, [offscreen]);
          while (fluidPuffs.length > 0) {
            const p = fluidPuffs.shift();
            worker.postMessage({ type: 'splash', puff: p });
          }
        } catch {
          fluidWorkerReady = false;
          fluidWorker = null;
          try { worker.terminate(); } catch {}
          const cur = document.getElementById(FLUID_CANVAS_ID);
          if (cur instanceof HTMLCanvasElement) {
            fluidCanvas = cur;
            try { fluidCtx = cur.getContext('2d'); } catch {}
            resizeFluidCanvas();
          }
        }
      };
    } catch {
      if (blobUrl) {
        try { URL.revokeObjectURL(blobUrl); } catch {}
      }
    }
  }

  function resizeFluidCanvas() {
    const w = Math.max(240, Math.floor(window.innerWidth * FLUID_SCALE));
    const h = Math.max(160, Math.floor(window.innerHeight * FLUID_SCALE));
    if (fluidWorkerReady && fluidWorker) {
      try { fluidWorker.postMessage({ type: 'resize', width: w, height: h }); } catch {}
      return;
    }
    if (!fluidCanvas) return;
    fluidCanvas.width = w;
    fluidCanvas.height = h;
  }

  let fluidIdleFrames = 0;

  function wakeFluidCanvas() {
    if (fluidWorkerReady) return;
    fluidIdleFrames = 0;
    if (!fluidRafId && fluidCtx && fluidCanvas) {
      fluidRafId = requestAnimationFrame(stepFluidCanvas);
    }
  }

  function addFluidSplash(x, y, vx, vy, boost = 1) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    const mode = cfg.trailMode || 'fluid';
    if (mode === 'off') return;

    const preset = PRESETS[cfg.preset] || PRESETS['aurora-glass'];
    const pal = preset.palette || [[45, 195, 255], [175, 85, 255], [35, 230, 185]];
    fluidPhase += 0.06;
    const colorIdx = Math.floor((fluidPhase * 1.4 + Math.random() * 0.6) % pal.length);
    const col = pal[colorIdx];
    const sizeBase = Number(cfg.trailSize ?? 85) * FLUID_SCALE;
    const speed = Math.hypot(vx, vy);
    const intensity = Math.max(0.1, Math.min(1.0, Number(cfg.trailIntensity ?? 0.52)));

    let puff;
    if (mode === 'ripples') {
      puff = {
        kind: 'ripple',
        x: x * FLUID_SCALE,
        y: y * FLUID_SCALE,
        vx: vx * 0.025,
        vy: vy * 0.025,
        r: Math.max(8, sizeBase * 0.25),
        maxR: sizeBase * (1.7 + Math.min(1.0, speed * 0.03)) * boost,
        alpha: Math.min(0.5, (0.3 + speed * 0.005) * intensity),
        col,
      };
    } else {
      const angle = Math.atan2(vy, vx) + (Math.random() - 0.5) * 0.8;
      const cvx = Math.max(-2.2, Math.min(2.2, vx * 0.035));
      const cvy = Math.max(-2.2, Math.min(2.2, vy * 0.035));
      puff = {
        kind: mode,
        x: x * FLUID_SCALE + (Math.random() - 0.5) * 6,
        y: y * FLUID_SCALE + (Math.random() - 0.5) * 6,
        vx: cvx + Math.cos(angle + 0.9) * (0.18 + Math.random() * 0.32),
        vy: cvy + Math.sin(angle + 0.9) * (0.18 + Math.random() * 0.32),
        r: sizeBase * (0.68 + Math.random() * 0.4) * boost,
        grow: mode === 'aurora' ? 0.48 : 0.32,
        alpha: Math.min(0.38, (0.20 + Math.min(0.15, speed * 0.004)) * intensity),
        col,
        spin: (Math.random() - 0.5) * 0.03,
        angle: Math.random() * Math.PI * 2,
      };
    }

    if (fluidWorkerReady && fluidWorker) {
      try {
        fluidWorker.postMessage({ type: 'splash', puff });
        return;
      } catch {}
    }

    wakeFluidCanvas();
    fluidPuffs.push(puff);
    if (fluidPuffs.length > 36) {
      fluidPuffs.splice(0, fluidPuffs.length - 36);
    }
  }

  function stepFluidCanvas() {
    fluidRafId = 0;
    if (document.hidden || !fluidCtx || !fluidCanvas) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || (cfg.trailMode || 'fluid') === 'off') {
      if (fluidPuffs.length > 0) fluidPuffs.length = 0;
      fluidCtx.clearRect(0, 0, fluidCanvas.width, fluidCanvas.height);
      return;
    }

    fluidPhase += 0.018 * Number(cfg.animSpeed ?? 1.0);
    const baseDecay = Math.max(0.018, Math.min(0.12, Number(cfg.trailDecay ?? 0.044)));

    if (fluidPuffs.length === 0) {
      fluidIdleFrames++;
      const idleDecay = Math.min(0.16, baseDecay + (fluidIdleFrames > 28 ? (fluidIdleFrames - 28) * 0.0016 : 0));
      fluidCtx.globalCompositeOperation = 'destination-out';
      fluidCtx.fillStyle = `rgba(0, 0, 0, ${idleDecay.toFixed(3)})`;
      fluidCtx.fillRect(0, 0, fluidCanvas.width, fluidCanvas.height);
      if (fluidIdleFrames > 150) {
        fluidCtx.clearRect(0, 0, fluidCanvas.width, fluidCanvas.height);
        return;
      }
      fluidRafId = requestAnimationFrame(stepFluidCanvas);
      return;
    }
    fluidIdleFrames = 0;

    fluidCtx.globalCompositeOperation = 'destination-out';
    fluidCtx.fillStyle = `rgba(0, 0, 0, ${baseDecay.toFixed(3)})`;
    fluidCtx.fillRect(0, 0, fluidCanvas.width, fluidCanvas.height);

    fluidCtx.globalCompositeOperation = 'source-over';
    for (let i = fluidPuffs.length - 1; i >= 0; i--) {
      const p = fluidPuffs[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.955;
      p.vy *= 0.955;

      if (p.kind !== 'ripple') {
        const curl = Math.sin(fluidPhase * 2 + p.x * 0.015) * 0.24;
        p.vx += Math.cos(p.angle) * 0.07;
        p.vy += Math.sin(p.angle + curl) * 0.07;
        p.angle += p.spin || 0.02;
        p.r += p.grow || 0.55;
        p.alpha *= (1 - baseDecay * 1.12);
      } else {
        p.r += (p.maxR - p.r) * 0.065;
        p.alpha *= (1 - baseDecay * 1.15);
      }

      if (p.alpha < 0.005) {
        fluidPuffs.splice(i, 1);
        continue;
      }

      const [r, g, b] = p.col;
      if (p.kind === 'ripple') {
        fluidCtx.beginPath();
        fluidCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        fluidCtx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha.toFixed(3)})`;
        fluidCtx.lineWidth = Math.max(1.5, p.r * 0.08);
        fluidCtx.stroke();
      } else {
        const grad = fluidCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(p.alpha * 0.78).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${(p.alpha * 0.32).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        fluidCtx.fillStyle = grad;
        fluidCtx.beginPath();
        fluidCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        fluidCtx.fill();
      }
    }
    fluidRafId = requestAnimationFrame(stepFluidCanvas);
  }

  // --- Single-Pass WebGL2 / WebGL1 Liquid Caustics & Chromatic Ripple Shader (0.42x Res, Self-Stopping rAF) ---
  let causticsCanvas = null;
  let causticsGl = null;
  let causticsProg = null;
  let causticsUniforms = null;
  let causticsVbo = null;
  let causticsRaf = 0;
  let causticsStartTs = performance.now();
  let causticsWakeUntilTs = 0;
  let causticsBassLevel = 0;
  let causticsCol1 = [1.0, 0.165, 0.522];
  let causticsCol2 = [0.0, 0.96, 1.0];
  let causticsLastRipplePushTs = 0;
  const CAUSTICS_MAX_RIPPLES = 6;
  const causticsRipples = [];
  const causticsRippleUniformBuf = new Float32Array(CAUSTICS_MAX_RIPPLES * 4);

  function hexToRgbNorm(hex, fallback) {
    const m = String(hex || '').trim().match(/^#?([0-9a-f]{6})$/i);
    if (!m) return fallback;
    const n = parseInt(m[1], 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function syncCausticsPalette() {
    const cfg = currentState && currentState.config;
    const maskDef = HOTLINE_MASKS[(cfg && cfg.hmMask) || 'richard'] || HOTLINE_MASKS.richard;
    const preset = PRESETS[(cfg && cfg.preset) || 'aurora-glass'] || PRESETS['aurora-glass'];
    causticsCol1 = hexToRgbNorm(maskDef.sparkA || preset.accent, [1.0, 0.165, 0.522]);
    causticsCol2 = hexToRgbNorm(maskDef.sparkB || '#00f5ff', [0.0, 0.96, 1.0]);
  }

  function isCausticsEnabledNow() {
    const cfg = currentState && currentState.config;
    return Boolean(cfg && cfg.enabled && !cfg.focusMode && cfg.webglCaustics !== false);
  }

  function resizeCausticsCanvas() {
    if (!causticsCanvas) return;
    const w = Math.min(860, Math.max(260, Math.floor((window.innerWidth || 1280) * 0.42)));
    const h = Math.min(540, Math.max(160, Math.floor((window.innerHeight || 800) * 0.42)));
    if (causticsCanvas.width !== w || causticsCanvas.height !== h) {
      causticsCanvas.width = w;
      causticsCanvas.height = h;
      if (causticsGl) causticsGl.viewport(0, 0, w, h);
    }
  }

  function initCausticsWebGL(canvas) {
    if (!(canvas instanceof HTMLCanvasElement)) return false;
    causticsCanvas = canvas;
    if (causticsGl && causticsProg) {
      resizeCausticsCanvas();
      return true;
    }
    const glOpts = {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    };
    let gl = null;
    try {
      gl = canvas.getContext('webgl2', glOpts) || canvas.getContext('webgl', glOpts);
    } catch {}
    if (!gl) return false;

    const vsSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      varying vec2 v_uv;
      uniform vec2 u_res;
      uniform float u_time;
      uniform float u_energy;
      uniform float u_presence;
      uniform vec3 u_c1;
      uniform vec3 u_c2;
      uniform vec4 u_ripples[6];

      float causticField(vec2 p, float t) {
        vec2 i = p;
        float c = 0.0;
        for (int n = 0; n < 2; n++) {
          float fn = float(n + 1);
          float ft = t * (0.62 + 0.24 * fn);
          i = p + vec2(
            cos(ft - i.x * 1.45) + sin(ft + i.y * 1.35),
            sin(ft - i.y * 1.42) + cos(ft + i.x * 1.32)
          ) * 0.68;
          vec2 denom = vec2(
            sin(i.x + ft * 0.85) * 1.85 + 2.35,
            cos(i.y + ft * 0.78) * 1.85 + 2.35
          );
          c += 1.0 / max(0.32, length(p / denom));
        }
        return clamp(pow(c * 0.42, 2.25), 0.0, 1.25);
      }

      void main() {
        float aspect = u_res.x / max(1.0, u_res.y);
        vec2 uv = v_uv;
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 3.1;

        vec2 disp = vec2(0.0);
        float ringGlow = 0.0;
        for (int k = 0; k < 6; k++) {
          vec4 rp = u_ripples[k];
          if (rp.w > 0.001) {
            vec2 d = (uv - rp.xy) * vec2(aspect, 1.0);
            float dist = length(d);
            float radius = rp.z * 0.62;
            float band = exp(-abs(dist - radius) * 17.5);
            float fade = clamp(1.0 - rp.z * 0.46, 0.0, 1.0);
            float wave = sin((dist - radius) * 42.0) * band * fade * rp.w;
            disp += normalize(d + vec2(0.0001)) * wave * 0.075;
            ringGlow += band * fade * fade * rp.w * 0.58;
          }
        }

        float t = u_time * (0.48 + u_energy * 0.55);
        float cA = causticField(p + disp * 2.2, t);
        float cB = causticField(p * 1.04 - disp * 2.6 + vec2(0.18, -0.14), t * 1.06 + 0.7);

        float ambient = (0.16 + u_energy * 0.46) * u_presence;
        vec3 col = u_c2 * (cA * ambient) + u_c1 * (cB * ambient * 0.92);
        col += mix(u_c2, u_c1, 0.48) * ringGlow * 0.78;

        float alpha = clamp((cA + cB) * 0.16 * ambient + ringGlow * 0.44, 0.0, 0.52);
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return false;
    }
    const prog = gl.createProgram();
    if (!prog) return false;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return false;
    }

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    causticsGl = gl;
    causticsProg = prog;
    causticsVbo = vbo;
    causticsUniforms = {
      posLoc,
      res: gl.getUniformLocation(prog, 'u_res'),
      time: gl.getUniformLocation(prog, 'u_time'),
      energy: gl.getUniformLocation(prog, 'u_energy'),
      presence: gl.getUniformLocation(prog, 'u_presence'),
      c1: gl.getUniformLocation(prog, 'u_c1'),
      c2: gl.getUniformLocation(prog, 'u_c2'),
      ripples: gl.getUniformLocation(prog, 'u_ripples[0]'),
    };
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      if (causticsRaf) { cancelAnimationFrame(causticsRaf); causticsRaf = 0; }
      causticsGl = null;
      causticsProg = null;
    }, false);
    canvas.addEventListener('webglcontextrestored', () => {
      initCausticsWebGL(canvas);
      wakeCaustics(1400);
    }, false);

    syncCausticsPalette();
    resizeCausticsCanvas();
    return true;
  }

  function stepCausticsWebGL(nowTs) {
    causticsRaf = 0;
    if (document.hidden || !causticsGl || !causticsProg || !causticsCanvas) return;
    if (!isCausticsEnabledNow()) {
      causticsRipples.length = 0;
      causticsGl.clearColor(0, 0, 0, 0);
      causticsGl.clear(causticsGl.COLOR_BUFFER_BIT);
      return;
    }

    // Prune aged ripples (> 2.15s)
    for (let i = causticsRipples.length - 1; i >= 0; i--) {
      const age = (nowTs - causticsRipples[i].bornTs) * 0.001;
      if (age > 2.15) causticsRipples.splice(i, 1);
    }

    const wakeRemMs = causticsWakeUntilTs - nowTs;
    const isMusicActive = Boolean(ostPlaying);
    const hasActivity = isMusicActive || bpmEnergy > 0.012 || causticsRipples.length > 0 || wakeRemMs > 0;
    if (!hasActivity) {
      causticsGl.clearColor(0, 0, 0, 0);
      causticsGl.clear(causticsGl.COLOR_BUFFER_BIT);
      return;
    }

    const presence = isMusicActive
      ? 1.0
      : Math.min(1.0, Math.max(
          causticsRipples.length > 0 ? 0.85 : 0,
          bpmEnergy * 1.4,
          wakeRemMs > 0 ? Math.min(1.0, wakeRemMs / 900) : 0
        ));
    const cfg = currentState && currentState.config;
    const animSpd = Math.max(0.2, Number((cfg && cfg.animSpeed) ?? 1.0));
    const energy = Math.min(1.2, causticsBassLevel * 0.95 + bpmEnergy * 0.75);

    causticsRippleUniformBuf.fill(0);
    for (let i = 0; i < CAUSTICS_MAX_RIPPLES && i < causticsRipples.length; i++) {
      const rp = causticsRipples[i];
      const base = i * 4;
      causticsRippleUniformBuf[base] = rp.nx;
      causticsRippleUniformBuf[base + 1] = 1.0 - rp.ny;
      causticsRippleUniformBuf[base + 2] = Math.max(0, (nowTs - rp.bornTs) * 0.001);
      causticsRippleUniformBuf[base + 3] = rp.strength;
    }

    const gl = causticsGl;
    gl.useProgram(causticsProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, causticsVbo);
    gl.uniform2f(causticsUniforms.res, causticsCanvas.width, causticsCanvas.height);
    gl.uniform1f(causticsUniforms.time, ((nowTs - causticsStartTs) * 0.001) * animSpd);
    gl.uniform1f(causticsUniforms.energy, energy);
    gl.uniform1f(causticsUniforms.presence, presence);
    gl.uniform3f(causticsUniforms.c1, causticsCol1[0], causticsCol1[1], causticsCol1[2]);
    gl.uniform3f(causticsUniforms.c2, causticsCol2[0], causticsCol2[1], causticsCol2[2]);
    if (causticsUniforms.ripples) {
      gl.uniform4fv(causticsUniforms.ripples, causticsRippleUniformBuf);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    causticsRaf = requestAnimationFrame(stepCausticsWebGL);
  }

  function wakeCaustics(holdMs = 1600) {
    if (document.hidden || !isCausticsEnabledNow()) return;
    if (!causticsGl) {
      const c = document.getElementById(CAUSTICS_CANVAS_ID);
      if (!c || !initCausticsWebGL(c)) return;
    }
    const now = performance.now();
    causticsWakeUntilTs = Math.max(causticsWakeUntilTs, now + Math.max(200, holdMs));
    if (!causticsRaf) {
      causticsRaf = requestAnimationFrame(stepCausticsWebGL);
    }
  }

  function pushCausticsRipple(clientX, clientY, strength = 0.75) {
    if (document.hidden || !isCausticsEnabledNow()) return;
    const now = performance.now();
    if (strength < 0.9 && now - causticsLastRipplePushTs < 75) return;
    causticsLastRipplePushTs = now;
    const vw = Math.max(1, window.innerWidth || 1280);
    const vh = Math.max(1, window.innerHeight || 800);
    causticsRipples.push({
      nx: Math.max(0, Math.min(1, clientX / vw)),
      ny: Math.max(0, Math.min(1, clientY / vh)),
      bornTs: now,
      strength: Math.max(0.2, Math.min(1.4, strength)),
    });
    if (causticsRipples.length > CAUSTICS_MAX_RIPPLES) {
      causticsRipples.splice(0, causticsRipples.length - CAUSTICS_MAX_RIPPLES);
    }
    wakeCaustics(2250);
  }

  // --- WPM / Typing-Velocity Reactive Composer Rim (--lbg-rim-heat 0..1, Self-Stopping rAF, Zero Layout Reads) ---
  let velRimHeat = 0;
  let velRimTarget = 0;
  let velRimLastKeyTs = 0;
  let velRimRaf = 0;

  function stepVelocityRim() {
    velRimRaf = 0;
    const comp = activeComposerEl && activeComposerEl.isConnected ? activeComposerEl : null;
    const cfg = currentState && currentState.config;
    if (document.hidden || !cfg || !cfg.enabled || cfg.focusMode || cfg.velocityRim === false) {
      velRimHeat = 0;
      velRimTarget = 0;
      if (comp) comp.style.removeProperty('--lbg-rim-heat');
      return;
    }
    velRimTarget *= 0.942;
    velRimHeat += (velRimTarget - velRimHeat) * 0.18;
    if (velRimHeat < 0.008 && velRimTarget < 0.008) {
      velRimHeat = 0;
      velRimTarget = 0;
      if (comp) comp.style.removeProperty('--lbg-rim-heat');
      return;
    }
    if (comp) {
      comp.style.setProperty('--lbg-rim-heat', velRimHeat.toFixed(3));
    }
    velRimRaf = requestAnimationFrame(stepVelocityRim);
  }

  function bumpComposerVelocityHeat(isSend = false) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.focusMode || cfg.velocityRim === false || document.hidden) return;
    const now = performance.now();
    if (isSend) {
      velRimTarget = 1.0;
      velRimHeat = Math.max(velRimHeat, 0.72);
    } else {
      const dt = velRimLastKeyTs > 0 ? (now - velRimLastKeyTs) : 280;
      const cadenceBoost = dt < 75 ? 0.17 : dt < 135 ? 0.125 : dt < 240 ? 0.08 : 0.045;
      velRimTarget = Math.min(1.0, velRimTarget + cadenceBoost);
    }
    velRimLastKeyTs = now;
    if (!velRimRaf) {
      velRimRaf = requestAnimationFrame(stepVelocityRim);
    }
  }

  // --- Caret Spark / Continuous Flowing Composer Aura ---
  function getCaretCoords(el) {
    try {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0).cloneRange();
        range.collapse(true);
        const rects = range.getClientRects();
        if (rects && rects.length > 0 && (rects[0].left > 0 || rects[0].top > 0)) {
          return { x: rects[0].left, y: rects[0].top + rects[0].height * 0.5 };
        }
      }
      if (el && el.getBoundingClientRect) {
        const r = el.getBoundingClientRect();
        return { x: r.left + Math.min(r.width - 24, 30 + Math.random() * Math.min(r.width * 0.5, 220)), y: r.top + r.height * 0.5 };
      }
    } catch {}
    return null;
  }

  function findOuterComposerCard(el) {
    let cur = el;
    let best = null;
    for (let depth = 0; depth < 8 && cur && cur !== document.body; depth++) {
      if (cur instanceof HTMLElement) {
        const cs = window.getComputedStyle(cur);
        const rad = parseFloat(cs.borderTopLeftRadius || '0');
        const rect = cur.getBoundingClientRect();
        if (rad >= 10 && rect.width >= 260 && rect.height >= 58 && rect.height <= 520) {
          best = cur;
        }
      }
      cur = cur.parentElement;
    }
    return best;
  }

  function attachComposerFlow(el, typingBoost = false) {
    let composer = (activeComposerEl && activeComposerEl.isConnected && el && activeComposerEl.contains(el))
      ? activeComposerEl
      : findOuterComposerCard(el);
    if (!composer) return;
    if (activeComposerEl && activeComposerEl !== composer) {
      activeComposerEl.classList.remove('ag-lbg-composer-card', 'ag-lbg-composer-focused', 'ag-lbg-composer-typing');
    }
    activeComposerEl = composer;
    if (!composer.classList.contains('ag-lbg-composer-card')) {
      composer.classList.add('ag-lbg-composer-card', 'ag-lbg-composer-focused');
    }
    if (typingBoost) {
      if (!composer.classList.contains('ag-lbg-composer-typing')) {
        composer.classList.add('ag-lbg-composer-typing');
      }
      clearTimeout(typingCoolTimer);
      typingCoolTimer = setTimeout(() => {
        if (activeComposerEl) activeComposerEl.classList.remove('ag-lbg-composer-typing');
      }, 1600);
    }
  }

  function spawnTypingParticles(el, count = 4, big = false) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    attachComposerFlow(el, true);
    if (cfg.typingFx === false) return;
    const fxLayer = document.getElementById(FX_LAYER_ID);
    if (!fxLayer) return;
    const pos = getCaretCoords(el);
    if (!pos) return;

    const maskDef = HOTLINE_MASKS[cfg.hmMask || 'richard'];
    const isHotline = (cfg.textStyle || 'hotline') === 'hotline';
    const preset = PRESETS[cfg.preset] || PRESETS['aurora-glass'];
    const accent = (maskDef && maskDef.sparkA) || (isHotline ? '#ff2a85' : (preset.accent || '#68d4ff'));
    const accent2 = (maskDef && maskDef.sparkB) || (isHotline ? '#00f5ff' : '#ffffff');

    if (fxLayer.childElementCount > 14) return;
    const cappedCount = Math.min(count, 16 - fxLayer.childElementCount);
    for (let i = 0; i < cappedCount; i++) {
      const p = document.createElement('span');
      p.className = 'ag-lbg-spark';
      p.dataset.lbgOwned = '1';
      const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.4;
      const dist = (big ? 30 : 14) + Math.random() * (big ? 36 : 22);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      const size = (big ? 5 : 3) + Math.random() * 3.5;
      p.style.left = `${pos.x}px`;
      p.style.top = `${pos.y}px`;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      p.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      const c = i % 2 === 0 ? accent : accent2;
      p.style.background = c;
      p.style.boxShadow = `0 0 10px ${c}, 0 0 4px #fff`;
      fxLayer.appendChild(p);
      setTimeout(() => p.remove(), 520);
    }

    addFluidSplash(pos.x, pos.y, (Math.random() - 0.5) * 14, -10, big ? 1.35 : 0.6);
  }

  // --- Hotline Miami v5 Interactive FX Engines (zero root style-recalc!) ---
  function setHotBgVar(name, val) {
    const bgRoot = document.getElementById(ROOT_ID);
    if (bgRoot) bgRoot.style.setProperty(name, val);
  }

  function setHotBassVars(bassVal, beatVal) {
    causticsBassLevel = Number(bassVal) || 0;
    const bStr = typeof bassVal === 'number' ? bassVal.toFixed(3) : String(bassVal);
    const bgRoot = document.getElementById(ROOT_ID);
    if (bgRoot) bgRoot.style.setProperty('--lbg-bass', bStr);
    const fab = document.getElementById(FAB_ID);
    if (fab) fab.style.setProperty('--lbg-bass', bStr);
    const mp = document.getElementById(MINI_PLAYER_ID);
    if (mp && mp.classList.contains('visible')) mp.style.setProperty('--lbg-bass', bStr);
    if (beatVal !== undefined) {
      const btStr = typeof beatVal === 'number' ? beatVal.toFixed(3) : String(beatVal);
      const sp = document.getElementById('ag-lbg-scroll-progress');
      if (sp) sp.style.setProperty('--lbg-beat', btStr);
      if (activeComposerEl && activeComposerEl.isConnected) {
        activeComposerEl.style.setProperty('--lbg-beat', btStr);
      }
    }
  }

  function triggerScreenShake(power = 0.6) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.hmShake === false) return;
    const maskDef = HOTLINE_MASKS[cfg.hmMask || 'richard'];
    const mult = maskDef ? maskDef.shake : 0.5;
    const finalPower = power * mult;
    if (finalPower <= 0.05) return;

    // Shake only the backdrop root (GPU composite layer) — never reflow <html> or re-blur 30 glass layers!
    const bgRoot = document.getElementById(ROOT_ID);
    if (!bgRoot) return;
    const px = Math.min(3.2, Math.max(1.0, finalPower * 2.6));
    bgRoot.style.setProperty('--lbg-shake-px', `${px.toFixed(1)}px`);
    bgRoot.classList.remove('ag-lbg-shaking');
    requestAnimationFrame(() => {
      bgRoot.classList.add('ag-lbg-shaking');
      setTimeout(() => bgRoot.classList.remove('ag-lbg-shaking'), 190);
    });
  }

  function boostBpmPulse(amount = 0.22) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.hmBpmPulse === false) return;
    bpmEnergy = Math.min(1, bpmEnergy + amount);
    if (!bpmRaf) {
      const tick = () => {
        if (document.hidden) {
          bpmRaf = 0;
          return;
        }
        bpmEnergy *= 0.92;
        if (bpmEnergy < 0.015) {
          bpmEnergy = 0;
          setHotBgVar('--lbg-bpm-boost', '0');
          const fab = document.getElementById(FAB_ID);
          if (fab) fab.style.setProperty('--lbg-bpm-boost', '0');
          bpmRaf = 0;
          return;
        }
        const v = bpmEnergy.toFixed(3);
        setHotBgVar('--lbg-bpm-boost', v);
        const fab = document.getElementById(FAB_ID);
        if (fab) fab.style.setProperty('--lbg-bpm-boost', v);
        bpmRaf = requestAnimationFrame(tick);
      };
      bpmRaf = requestAnimationFrame(tick);
    }
  }

  const ISLAND_PHASE_META = {
    think: { label: 'THINK', color: '#00f5ff' },
    read: { label: 'READ', color: '#68f0ff' },
    edit: { label: 'EDIT', color: '#ff4fa0' },
    write: { label: 'WRITE', color: '#ffd86b' },
    cmd: { label: 'CMD', color: '#46f5c0' },
    web: { label: 'WEB', color: '#c084fc' },
  };
  let islandLivePhase = '';
  let islandLiveTarget = '';
  let islandLiveOpsCount = 0;
  let islandActiveStep = null;
  let islandLastClearStepSig = '';
  let islandEvtTimer = 0;
  let islandShockTimer = 0;
  let islandErrGlitchTimer = 0;

  function formatIslandShortTarget(rawTarget = '') {
    let s = String(rawTarget || '').replace(/\\/g, '/').trim();
    if (!s) return '';
    if (s.includes('/')) {
      const parts = s.split('/').filter(Boolean);
      s = parts[parts.length - 1] || s;
    }
    s = s.replace(/^['"`]+|['"`]+$/g, '').trim();
    if (s.length > 18) s = `${s.slice(0, 17)}…`;
    return s;
  }

  function triggerIslandErrorGlitch() {
    const fab = document.getElementById(FAB_ID);
    if (!fab || !fab.classList.contains('island-mode')) return;
    triggerIslandEvent('error');
    fab.classList.remove('island-err-glitch');
    void fab.offsetWidth;
    fab.classList.add('island-err-glitch');
    clearTimeout(islandErrGlitchTimer);
    islandErrGlitchTimer = setTimeout(() => {
      fab.classList.remove('island-err-glitch');
    }, 260);
  }

  function setIslandActiveStep(stepInfo) {
    const prev = islandActiveStep;
    const next = stepInfo && stepInfo.total > 0 ? {
      done: Number(stepInfo.done || 0),
      total: Number(stepInfo.total || 0),
      activeNum: Number(stepInfo.activeNum || 0),
      title: String(stepInfo.title || '').trim(),
      isClear: Boolean(stepInfo.isClear),
      sig: `${stepInfo.done}/${stepInfo.total}:${stepInfo.activeNum}:${String(stepInfo.title || '').slice(0, 36)}:${stepInfo.isClear ? 1 : 0}`,
    } : null;
    if ((prev && prev.sig) === (next && next.sig)) return;
    const becameClear = Boolean(next && next.isClear && (!prev || !prev.isClear) && islandLastClearStepSig !== next.sig);
    islandActiveStep = next;
    if (becameClear) {
      islandLastClearStepSig = next.sig;
      triggerIslandEvent('clear');
    } else if (next && prev && !next.isClear && (next.activeNum !== prev.activeNum || next.done !== prev.done)) {
      triggerIslandEvent('launch', '#00f5ff');
    }
    updateMaskVisuals();
    if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
  }

  function setIslandLivePhase(phaseKind, isLiveNow, targetLabel = '', opsCount = 0) {
    const next = isLiveNow ? (ISLAND_PHASE_META[phaseKind] ? phaseKind : 'think') : '';
    const nextTgt = isLiveNow ? formatIslandShortTarget(targetLabel) : '';
    const nextOps = isLiveNow ? Math.max(0, Number(opsCount) || 0) : 0;
    if (next === islandLivePhase && nextTgt === islandLiveTarget && nextOps === islandLiveOpsCount) return;
    islandLivePhase = next;
    islandLiveTarget = nextTgt;
    islandLiveOpsCount = nextOps;
    const fab = document.getElementById(FAB_ID);
    if (fab && fab.classList.contains('island-mode')) {
      const meta = ISLAND_PHASE_META[next];
      if (meta) {
        fab.style.setProperty('--lbg-act-c', meta.color);
      } else {
        fab.style.removeProperty('--lbg-act-c');
      }
      updateMaskVisuals();
      if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
    }
  }

  function triggerIslandEvent(kind, accentColor = '') {
    const fab = document.getElementById(FAB_ID);
    if (!fab || !fab.classList.contains('island-mode')) return;
    const cfg = currentState && currentState.config;
    if (cfg && cfg.focusMode && kind !== 'focus' && kind !== 'error') return;

    const evtClasses = [
      'island-evt-launch', 'island-evt-clear', 'island-evt-error',
      'island-evt-mask', 'island-evt-music', 'island-evt-combo',
      'island-evt-copy', 'island-evt-vhs', 'island-evt-focus',
    ];
    const cls = `island-evt-${kind}`;
    const colorMap = {
      launch: '#00f5ff',
      clear: '#34d399',
      error: '#ff2a85',
      mask: (accentColor || (document.documentElement.style.getPropertyValue('--hm-c1') || '#ff2a85')),
      music: '#c084fc',
      combo: '#ffd86b',
      copy: '#34d399',
      vhs: '#ffbe0b',
      focus: '#38bdf8',
    };
    const col = accentColor || colorMap[kind] || '#00f5ff';
    if (!islandLivePhase) fab.style.setProperty('--lbg-act-c', col);

    fab.classList.remove(...evtClasses);
    void fab.offsetWidth;
    if (evtClasses.includes(cls)) fab.classList.add(cls);
    clearTimeout(islandEvtTimer);
    islandEvtTimer = setTimeout(() => {
      fab.classList.remove(cls);
      if (!islandLivePhase) fab.style.removeProperty('--lbg-act-c');
    }, kind === 'clear' || kind === 'mask' ? 660 : 520);

    if (kind === 'mask' || kind === 'clear' || kind === 'music' || kind === 'combo' || kind === 'launch') {
      fab.classList.remove('island-shock-go');
      void fab.offsetWidth;
      fab.classList.add('island-shock-go');
      clearTimeout(islandShockTimer);
      islandShockTimer = setTimeout(() => fab.classList.remove('island-shock-go'), 580);
    }
  }

  function morphIslandTextNode(el, nextText, dir = 'up') {
    if (!el) return;
    const s = String(nextText || '');
    if (el.textContent === s) return;
    const hadText = Boolean(el.textContent);
    el.textContent = s;
    if (!hadText) return;
    const cls = dir === 'down' ? 'morph-down' : 'morph-up';
    el.classList.remove('morph-up', 'morph-down', 'morph');
    void el.offsetWidth;
    el.classList.add(cls);
    el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
  }

  function updateMaskVisuals() {
    const cfg = currentState && currentState.config;
    const maskKey = (cfg && cfg.hmMask) || 'richard';
    const maskDef = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
    const maskSrc = getHmSprite(`mask_${maskKey}`);
    const showName = !cfg || cfg.showAccountName !== false;
    const accName = (usageData && usageData.account && usageData.account.name) || 'Liquid Glass';
    const isBusy = Boolean(
      (document.getElementById(CHAT_THOUGHTS_ID)?.dataset.live === '1') ||
      document.querySelector('[data-ag-lbg-working="1"]')
    );
    const isFocus = Boolean(cfg && cfg.focusMode);

    const fab = document.getElementById(FAB_ID);
    if (fab) {
      const isIsland = !cfg || cfg.dynamicIsland !== false;
      fab.classList.toggle('island-mode', isIsland);
      const hasIslandPos = Boolean(isIsland && cfg && cfg.islandPos && typeof cfg.islandPos.x === 'number');
      fab.classList.toggle('island-moved', hasIslandPos);
      if (isIsland && !hasIslandPos && !fab.classList.contains('dragging')) {
        fab.style.left = '';
        fab.style.top = '';
        fab.style.right = '';
        fab.style.bottom = '';
        scheduleIslandSmartCenter();
      } else if (hasIslandPos && !fab.classList.contains('dragging')) {
        applySavedPos(fab, cfg.islandPos, true);
      }
      fab.classList.toggle('compact', !isIsland && (!showName || Boolean(cfg && cfg.fabCompact)));
      const subText = isFocus ? 'FOCUS' : (maskDef ? maskDef.label : 'MIAMI');
      const dotCls = isFocus ? 'focus' : (isBusy ? 'busy' : '');

      // Build DOM ONCE so .hm-fab-mask CSS animation NEVER resets/stutters on telemetry polls (locked 144Hz!)
      if (!fab.dataset.built) {
        fab.dataset.built = '1';
        fab.innerHTML = `
          <span class="hm-fab-spot"></span>
          <span class="hm-fab-rim"></span>
          <span class="hm-fab-shock"></span>
          <span class="hm-fab-sheen"></span>
          <span class="hm-fab-mission-rail" aria-hidden="true"><i class="hm-fab-mission-fill"></i></span>
          <span class="hm-fab-avatar">
            <span class="hm-fab-ring"></span>
            <img alt="" class="hm-fab-mask" />
            <span class="hm-fab-dot"></span>
          </span>
          <span class="hm-fab-meta">
            <span class="hm-fab-user"></span>
            <span class="hm-fab-act-badge"></span>
            <span class="hm-fab-sub"></span>
          </span>
          <span class="hm-fab-toast-wrap" aria-live="polite">
            <span class="hm-fab-toast-ico"></span>
            <span class="hm-fab-toast"></span>
          </span>
          <span class="hm-fab-wave" aria-hidden="true">
            <i style="--wi:0;--h:0.32;--c:#38bdf8"></i>
            <i style="--wi:1;--h:0.62;--c:#22d3ee"></i>
            <i style="--wi:2;--h:0.95;--c:#00f5ff"></i>
            <i style="--wi:3;--h:0.74;--c:#60a5fa"></i>
            <i style="--wi:4;--h:0.46;--c:#818cf8"></i>
            <i style="--wi:5;--h:0.36;--c:#a855f7"></i>
            <i style="--wi:6;--h:0.84;--c:#ec4899"></i>
            <i style="--wi:7;--h:0.64;--c:#f472b6"></i>
            <i style="--wi:8;--h:0.34;--c:#ff2a85"></i>
          </span>
          <span class="hm-fab-status-orb"></span>
          <span class="hm-fab-quick">
            <button class="hm-fab-qbtn" data-qact="ost" title="OST Play/Pause"></button>
            <button class="hm-fab-qbtn" data-qact="focus" title="Focus Mode (Ctrl+Shift+H)">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>
            </button>
            <button class="hm-fab-qbtn" data-qact="chaos" title="Random Miami Vibe">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </button>
          </span>
        `;
        fab.querySelectorAll('[data-qact]').forEach((btn) => {
          btn.addEventListener('pointerdown', (e) => e.stopPropagation());
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const act = btn.getAttribute('data-qact');
            if (act === 'ost') ostTogglePlay();
            else if (act === 'focus') toggleFocusMode();
            else if (act === 'chaos') triggerChaosEvent(true);
          });
        });
        // Wheel on Dynamic Island pill: volume control (or Shift+Wheel to switch tracks) + Middle-Click Play/Pause
        let lastIslandWheelTrackTs = 0;
        fab.addEventListener('wheel', (e) => {
          if (!fab.classList.contains('island-mode') || fab.classList.contains('dragging')) return;
          if (!currentState || !currentState.config || !currentState.config.enabled) return;
          e.preventDefault();
          e.stopPropagation();
          const dir = e.deltaY > 0 ? 1 : -1;
          if (e.shiftKey) {
            const now = Date.now();
            if (now - lastIslandWheelTrackTs < 220) return;
            lastIslandWheelTrackTs = now;
            playKeySound('ui');
            ostStepTrack(dir);
            return;
          }
          const curVol = Number(currentState.config.ostVolume ?? 0.25);
          const nextVol = Math.round(Math.max(0, Math.min(1, curVol + (dir < 0 ? 0.05 : -0.05))) * 100) / 100;
          if (nextVol === curVol) return;
          currentState.config.ostVolume = nextVol;
          applyOstAudioParams();
          const volInp = document.querySelector('#ag-lbg-island-menu input[data-key="ostVolume"], #ag-liquid-bg-studio input[data-key="ostVolume"]');
          if (volInp instanceof HTMLInputElement) {
            volInp.value = String(nextVol);
            volInp.style.setProperty('--lbg-fill', `${(nextVol * 100).toFixed(1)}%`);
          }
          const volLbl = document.querySelector('#ag-lbg-island-menu [data-val="ostVolume"], #ag-liquid-bg-studio [data-val="ostVolume"]');
          if (volLbl) volLbl.textContent = String(nextVol);
          void savePatch({ ostVolume: nextVol }, false);
          const pct = Math.round(nextVol * 100);
          showToast(pct === 0 ? 'OST VOL: MUTE' : `OST VOL: ${pct}%`);
        }, { passive: false });
        fab.addEventListener('mousedown', (e) => {
          if (e.button === 1 && fab.classList.contains('island-mode')) {
            e.preventDefault();
            e.stopPropagation();
          }
        });
        fab.addEventListener('auxclick', (e) => {
          if (e.button === 1 && fab.classList.contains('island-mode')) {
            e.preventDefault();
            e.stopPropagation();
            playKeySound('ui');
            ostTogglePlay();
          }
        });
        // Liquid spotlight & subtle magnetic pull on Island hover (self-stopping rAF)
        let spotRaf = 0;
        let spotEv = null;
        fab.addEventListener('pointermove', (ev) => {
          if (!fab.classList.contains('island-mode') || fab.classList.contains('dragging')) return;
          spotEv = ev;
          if (spotRaf) return;
          spotRaf = requestAnimationFrame(() => {
            spotRaf = 0;
            if (!spotEv || !fab.isConnected) return;
            const r = fab.getBoundingClientRect();
            if (!r.width || !r.height) return;
            const x = spotEv.clientX - r.left;
            const y = spotEv.clientY - r.top;
            fab.style.setProperty('--ix', `${x.toFixed(1)}px`);
            fab.style.setProperty('--iy', `${y.toFixed(1)}px`);
            const nx = Math.max(-1, Math.min(1, (x / r.width) * 2 - 1));
            const ny = Math.max(-1, Math.min(1, (y / r.height) * 2 - 1));
            fab.style.setProperty('--lbg-im-pull-x', `${(nx * 2.6).toFixed(1)}px`);
            fab.style.setProperty('--lbg-im-pull-y', `${(ny * 1.4).toFixed(1)}px`);
          });
        }, { passive: true });
        fab.addEventListener('pointerleave', () => {
          fab.style.setProperty('--lbg-im-pull-x', '0px');
          fab.style.setProperty('--lbg-im-pull-y', '0px');
        }, { passive: true });
      }
      const orbEl = fab.querySelector('.hm-fab-status-orb');
      if (orbEl) orbEl.className = `hm-fab-status-orb ${dotCls}`;
      fab.classList.toggle('ost-live', Boolean(ostPlaying));

      const imgEl = fab.querySelector('.hm-fab-mask');
      if (imgEl instanceof HTMLImageElement) {
        if (maskSrc) {
          if (imgEl.getAttribute('data-mask-key') !== maskKey) {
            const hadPrevMask = Boolean(imgEl.getAttribute('data-mask-key'));
            imgEl.src = maskSrc;
            imgEl.alt = maskKey;
            imgEl.setAttribute('data-mask-key', maskKey);
            if (hadPrevMask && isIsland) triggerIslandEvent('mask', maskDef.sparkA || '#ff2a85');
          }
          imgEl.style.display = '';
        } else {
          imgEl.style.display = 'none';
        }
      }
      const dotEl = fab.querySelector('.hm-fab-dot');
      if (dotEl) dotEl.className = `hm-fab-dot ${dotCls}`;
      const userEl = fab.querySelector('.hm-fab-user');
      if (userEl) morphIslandTextNode(userEl, accName, 'up');
      const subEl = fab.querySelector('.hm-fab-sub');
      if (subEl && subEl.textContent !== subText) subEl.textContent = subText;

      // Live Activity Pill Badge + GPU Mission Progress Rail
      const telOn = !cfg || cfg.islandTelemetry !== false;
      const badgeEl = fab.querySelector('.hm-fab-act-badge');
      if (badgeEl) {
        const phaseMeta = isBusy ? (ISLAND_PHASE_META[islandLivePhase] || ISLAND_PHASE_META.think) : null;
        const stepLive = islandActiveStep && !islandActiveStep.isClear && islandActiveStep.total > 0 ? islandActiveStep : null;
        const stepRatio = stepLive ? `${Math.max(stepLive.activeNum || 0, stepLive.done)}/${stepLive.total}` : '';
        const tgtSuffix = (telOn && islandLiveTarget) ? ` ${islandLiveTarget}` : '';
        const pomoLive = Boolean(pomoState && pomoState.running);
        const pomoClockStr = pomoLive ? formatPomoClock(getPomoRemainingSec()) : '';
        let wantBadge = '';
        let wantCol = '';
        if (pomoLive) {
          if (pomoState.phase === 'break') {
            wantBadge = `BREAK ${pomoClockStr}`;
            wantCol = '#34d399';
          } else if (phaseMeta) {
            wantBadge = `${pomoClockStr} · ${phaseMeta.label}`;
            wantCol = phaseMeta.color;
          } else {
            wantBadge = `WORK ${pomoClockStr}`;
            wantCol = isFocus ? '#38bdf8' : '#ffbe0b';
          }
        } else if (isFocus) {
          wantBadge = 'FOCUS';
          wantCol = '#38bdf8';
        } else if (phaseMeta && stepRatio) {
          wantBadge = `${stepRatio} · ${phaseMeta.label}${tgtSuffix}`;
          wantCol = phaseMeta.color;
        } else if (phaseMeta) {
          wantBadge = tgtSuffix ? `${phaseMeta.label} ·${tgtSuffix}` : phaseMeta.label;
          wantCol = phaseMeta.color;
        } else if (stepLive && stepLive.activeNum > 0) {
          wantBadge = `ШАГ ${stepRatio}`;
          wantCol = '#00f5ff';
        }
        if (wantBadge) {
          if (wantCol) fab.style.setProperty('--lbg-act-c', wantCol);
          const changed = badgeEl.textContent !== wantBadge;
          badgeEl.classList.add('show');
          if (changed) {
            badgeEl.textContent = wantBadge;
            badgeEl.classList.remove('morph');
            void badgeEl.offsetWidth;
            badgeEl.classList.add('morph');
          }
        } else {
          badgeEl.classList.remove('show', 'morph');
          badgeEl.textContent = '';
        }
      }

      const railEl = fab.querySelector('.hm-fab-mission-rail');
      const fillEl = fab.querySelector('.hm-fab-mission-fill');
      if (railEl && fillEl instanceof HTMLElement) {
        let railFrac = 0;
        let railClear = false;
        if (telOn && !isFocus) {
          if (islandActiveStep && islandActiveStep.total > 0) {
            if (islandActiveStep.isClear) {
              railFrac = 1;
              railClear = true;
            } else {
              railFrac = Math.max(0.1, Math.min(0.98, (islandActiveStep.done + (isBusy ? 0.38 : 0.1)) / islandActiveStep.total));
            }
          } else if (isBusy) {
            railFrac = Math.min(0.94, 0.18 + islandLiveOpsCount * 0.1);
          }
        }
        const showRail = telOn && !isFocus && (isBusy || (islandActiveStep && islandActiveStep.total > 0 && !islandActiveStep.isClear));
        railEl.classList.toggle('active', Boolean(showRail));
        railEl.classList.toggle('is-clear', railClear);
        if (showRail) {
          fillEl.style.transform = `scaleX(${railFrac.toFixed(3)})`;
        }
      }

      const ostBtn = fab.querySelector('[data-qact="ost"]');
      if (ostBtn) {
        ostBtn.classList.toggle('on', ostPlaying);
        const wantState = ostPlaying ? 'pause' : 'play';
        if (ostBtn.getAttribute('data-icon-state') !== wantState) {
          ostBtn.setAttribute('data-icon-state', wantState);
          ostBtn.innerHTML = ostPlaying
            ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>'
            : '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>';
        }
      }
      const focusBtn = fab.querySelector('[data-qact="focus"]');
      if (focusBtn) focusBtn.classList.toggle('on', isFocus);
    }

    const hudMask = document.getElementById('ag-hm-hud-mask');
    if (hudMask && maskSrc) {
      hudMask.src = maskSrc;
      hudMask.style.display = 'block';
    }
  }

  function ensureHotlineOverlays() {
    const maskKey = (currentState && currentState.config && currentState.config.hmMask) || 'richard';
    const maskSrc = getHmSprite(`mask_${maskKey}`);
    const vcrPlaySrc = getHmSprite('vcr_play');
    const goSrc = getHmSprite('go_arrow');

    if (!document.getElementById('ag-lbg-hm-hud')) {
      const hud = document.createElement('div');
      hud.id = 'ag-lbg-hm-hud';
      hud.innerHTML = `
        <div class="hm-hud-flex">
          <div class="hm-hud-text">
            <div class="hm-combo-row"><span class="hm-x" id="ag-hm-x">x2</span><span class="hm-label" id="ag-hm-lbl">COMBO!</span></div>
            <div class="hm-bar-track"><div class="hm-bar-fill" id="ag-hm-bar"></div></div>
            <div class="hm-score" id="ag-hm-score">0 PTS</div>
            <div class="hm-bonus" id="ag-hm-bonus"></div>
          </div>
          <img id="ag-hm-hud-mask" class="hm-hud-mask" src="${maskSrc}" alt="" style="display:${maskSrc ? 'block' : 'none'};" />
        </div>
      `;
      document.body.appendChild(hud);
    }
    if (!document.getElementById('ag-lbg-hm-vhs')) {
      const vhs = document.createElement('div');
      vhs.id = 'ag-lbg-hm-vhs';
      vhs.innerHTML = `
        <div class="hm-vhs-band"></div>
        <div class="hm-vhs-stamp">
          ${vcrPlaySrc ? `<img src="${vcrPlaySrc}" class="hm-vcr-img" alt="PLAY" />` : `<span class="hm-vhs-play">PLAY &#9654;</span>`}
          <span class="hm-vhs-scene" id="ag-hm-vhs-scene">SCENE 01</span>
          <span class="hm-vhs-rec">REC &#9679;</span>
        </div>
      `;
      document.body.appendChild(vhs);
    }
    if (!document.getElementById('ag-lbg-hm-stage')) {
      const st = document.createElement('div');
      st.id = 'ag-lbg-hm-stage';
      st.innerHTML = `
        <span class="hm-stage-dot"></span>
        <span class="hm-stage-main">STAGE CLEAR</span>
        ${goSrc ? `<img src="${goSrc}" class="hm-go-arrow" alt="GO!" />` : ''}
        <span class="hm-stage-sub" id="ag-hm-stage-sub">A+ &bull; CLEARED</span>
      `;
      document.body.appendChild(st);
    }
    if (!document.getElementById('ag-lbg-hm-scanlines')) {
      const sc = document.createElement('div');
      sc.id = 'ag-lbg-hm-scanlines';
      document.body.appendChild(sc);
    }
  }

  function registerComboHit(isSend = false) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.hmCombo === false) return;
    ensureHotlineOverlays();
    const hud = document.getElementById('ag-lbg-hm-hud');
    const xEl = document.getElementById('ag-hm-x');
    const lblEl = document.getElementById('ag-hm-lbl');
    const barEl = document.getElementById('ag-hm-bar');
    const scoreEl = document.getElementById('ag-hm-score');
    const bonusEl = document.getElementById('ag-hm-bonus');
    if (!hud || !xEl || !lblEl || !barEl || !scoreEl || !bonusEl) return;

    if (isSend) {
      // Only show send bonus if user actually built a real typing streak (>= 10 keys)
      if (hmComboCount < 10) {
        hmComboCount = 0;
        clearTimeout(hmComboTimer);
        hud.classList.remove('visible');
        return;
      }
      const bonus = hmComboCount * 100;
      hmScore += bonus;
      scoreEl.textContent = `${hmScore.toLocaleString('en-US')} PTS`;
      bonusEl.textContent = `+${bonus.toLocaleString('en-US')} SENT!`;
      bonusEl.classList.remove('pop');
      void bonusEl.offsetWidth;
      bonusEl.classList.add('pop');
      hud.classList.add('visible');
      hmComboCount = 0;
      clearTimeout(hmComboTimer);
      clearTimeout(hmHudHideTimer);
      hmHudHideTimer = setTimeout(() => hud.classList.remove('visible'), 1450);
      return;
    }

    hmComboCount++;
    hmScore += 10 + Math.min(60, hmComboCount * 2);

    // Trigger HUD cleanly on genuine streaks (>= 12 keys) with lush harmonic milestone blooms
    if (hmComboCount >= 12) {
      const tier =
        hmComboCount >= 80 ? 'MIAMI GOD!' :
        hmComboCount >= 50 ? 'OVERDRIVE!' :
        hmComboCount >= 28 ? 'IN FLOW!' : 'COMBO';
      xEl.textContent = `x${hmComboCount}`;
      lblEl.textContent = tier;
      scoreEl.textContent = `${hmScore.toLocaleString('en-US')} PTS`;
      bonusEl.textContent = '';

      hud.classList.add('visible');
      if (hmComboCount === 12 || hmComboCount % 10 === 0) {
        hud.classList.remove('bump');
        void hud.offsetWidth;
        hud.classList.add('bump');
      }
      if (hmComboCount === 20 || hmComboCount === 40 || hmComboCount === 75 || hmComboCount === 120) {
        playKeySound('combo-milestone');
        addFluidSplash(window.innerWidth * 0.85, 90, -14, 8, 1.5);
        triggerIslandEvent('combo');
      }

      const nextDrain = barEl.classList.contains('hm-drain-a') ? 'hm-drain-b' : 'hm-drain-a';
      barEl.classList.remove('hm-drain-a', 'hm-drain-b');
      barEl.classList.add(nextDrain);
    }

    clearTimeout(hmComboTimer);
    clearTimeout(hmHudHideTimer);
    hmComboTimer = setTimeout(() => {
      hmComboCount = 0;
      hud.classList.remove('visible');
    }, 1700);
  }

  function triggerVhsSwitch(sceneLabel = '') {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.hmVhs === false) return;
    ensureHotlineOverlays();
    const vhs = document.getElementById('ag-lbg-hm-vhs');
    const scEl = document.getElementById('ag-hm-vhs-scene');
    if (!vhs || !scEl) return;

    hmSceneIndex = (hmSceneIndex % 24) + 1;
    hmLastVhsTs = Date.now();
    hmKnownWorkedCount = -1;
    const clean = (sceneLabel || '').replace(/\s+/g, ' ').trim().slice(0, 26);
    scEl.textContent = clean ? `CH-${String(hmSceneIndex).padStart(2, '0')} // ${clean.toUpperCase()}` : `SCENE ${String(hmSceneIndex).padStart(2, '0')}`;

    playKeySound('vhs');
    triggerIslandEvent('vhs');
    vhs.classList.remove('active');
    void vhs.offsetWidth;
    vhs.classList.add('active');
    clearTimeout(hmVhsTimer);
    hmVhsTimer = setTimeout(() => vhs.classList.remove('active'), 480);
  }

  function triggerStageClear(detail = '') {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    if (cfg.hmStageClear === false) return;
    const now = Date.now();
    if (now - hmLastStageTs < 3500) return;
    hmLastStageTs = now;

    ensureHotlineOverlays();
    const st = document.getElementById('ag-lbg-hm-stage');
    const sub = document.getElementById('ag-hm-stage-sub');
    if (!st || !sub) return;

    const ranks = ['S', 'A+', 'A+', 'S'];
    const rank = ranks[Math.floor(Math.random() * ranks.length)];
    const shortDetail = detail ? detail.replace(/^worked for\s+/i, '').toUpperCase() : 'CLEARED';
    sub.textContent = cfg.hmRankGrade !== false ? `${rank} \u2022 ${shortDetail}` : shortDetail;

    duckOstForAlert(1250, 0.30);
    playKeySound('stageclear');
    triggerIslandEvent('clear');
    st.classList.remove('active');
    void st.offsetWidth;
    st.classList.add('active');
    clearTimeout(hmStageTimer);
    hmStageTimer = setTimeout(() => st.classList.remove('active'), 2350);
  }

  function spawnClickReticle(x, y) {
    const cfg = currentState && currentState.config;
    // Disabled by default (opt-in subtle glass click ripple — ugly crosshair removed!)
    if (!cfg || !cfg.enabled || cfg.hmReticle !== true) return;
    const fxLayer = document.getElementById(FX_LAYER_ID);
    if (!fxLayer) return;

    const maskDef = HOTLINE_MASKS[cfg.hmMask || 'richard'];
    const c1 = (maskDef && maskDef.sparkA) || '#ff2a85';
    const c2 = (maskDef && maskDef.sparkB) || '#00f5ff';
    const ring = document.createElement('span');
    ring.className = 'ag-lbg-reticle-ring';
    ring.dataset.lbgOwned = '1';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    ring.style.setProperty('--ret-c1', c1);
    ring.style.setProperty('--ret-c2', c2);
    fxLayer.appendChild(ring);
    setTimeout(() => ring.remove(), 380);
  }

  // --- OST Radio Player + Profile Slots + Focus Mode (v7) ---
  const SLOT_KEYS = [
    'mode', 'preset', 'mediaFile', 'mediaType', 'mediaBlur', 'mediaOpacity',
    'mediaScale', 'mediaBrightness', 'mediaSaturation', 'glassBlur', 'glassSaturation',
    'surfaceOpacity', 'scrimOpacity', 'iridescence',
    'animSpeed', 'chatFontSize', 'textStyle', 'hotlineSway', 'hotlineUnderline',
    'hmTextJitter', 'heroHudLine', 'analogOptics', 'sidebarGlow', 'minimalSidebar', 'compactMetaRows',
    'typingFx', 'composerAlwaysGlow', 'codeGlassGlint', 'trailMode', 'trailIntensity', 'trailSize',
    'trailDecay', 'soundPack', 'soundVolume', 'dynamicAudio', 'uiSounds',
    'hmMask', 'hmCombo', 'hmVhs', 'hmStageClear', 'hmBpmPulse', 'hmReticle',
    'hmShake', 'hmScanlines', 'hmScorePopups', 'hmPalmParallax', 'hmRankGrade',
    'hawaiiEdges', 'miamiCycle', 'audioReactive', 'beatPulseEnabled',
    'webglCaustics', 'velocityRim', 'islandTelemetry',
    'chaosMode', 'mascotWhispers', 'mascotPersonality', 'afkDriftEnabled', 'thoughtsRainbow',
    'ostLastTrack',
  ];

  const DEFAULT_PROFILES = {
    1: { name: 'Hotline Drive', data: { preset: 'hotline-neon', hmMask: 'richard', textStyle: 'hotline', soundPack: 'hm1', trailMode: 'fluid', hmScanlines: false, scrimOpacity: 0.30 } },
    2: { name: 'Night Focus', data: { preset: 'obsidian-prism', hmMask: 'rasmus', textStyle: 'clean', soundPack: 'thock', trailMode: 'off', hmCombo: false, hmReticle: false, hmShake: false, scrimOpacity: 0.42 } },
    3: { name: 'Biker Cyber', data: { preset: 'ocean-silk', hmMask: 'biker', textStyle: 'hotline', soundPack: 'synth', trailMode: 'aurora', hmScanlines: false, scrimOpacity: 0.28 } },
    4: { name: 'VHS Noir', data: { preset: 'obsidian-prism', hmMask: 'richter', textStyle: 'hotline', soundPack: 'hm2', trailMode: 'ripples', hmScanlines: true, scrimOpacity: 0.38 } },
  };

  const OST_STORAGE_KEY = 'ag_lbg_ost_state_v1';
  const POMO_STORAGE_KEY = 'ag_lbg_pomo_state_v1';
  const POMO_PRESETS = {
    '25/5': { label: '25 / 5', workSec: 25 * 60, breakSec: 5 * 60 },
    '50/10': { label: '50 / 10', workSec: 50 * 60, breakSec: 10 * 60 },
    '15/3': { label: '15 / 3', workSec: 15 * 60, breakSec: 3 * 60 },
  };
  let ostAudioEl = null;
  let ostTrackIdx = 0;
  let ostPlaying = false;
  let ostMuffled = false;
  let ostBlurMuffled = false;
  let ostRepeatOne = false;
  let ostFavOnly = false;
  let ostFavoritesSet = new Set();
  let ostFadingOut = false;
  let ostFadeTimer = 0;
  let ostFadeSeq = 0;
  let ostNotifyUnmuffleUntil = 0;
  let ostNotifyUnmuffleTimer = 0;
  let ostMediaSessionBound = false;
  let lastBgNotifyTs = 0;
  let bgRunSession = null;
  let bgLastNotifiedTurnKey = '';
  const BG_NOTIFY_LOCK_KEY = 'ag_lbg_done_notify_lock_v1';
  let ostSourceNode = null;
  let ostFilterNode = null;
  let ostGainNode = null;
  let ostDuckGainNode = null;
  let ostDecks = [null, null];
  let ostActiveDeckIdx = 0;
  let ostToastTimer = null;
  let ostPendingSeekSec = 0;
  let ostSavedDuration = 0;
  let ostAutoResumePending = false;
  let ostGestureArmed = false;
  let didRestoreOstState = false;
  let ostRestoreTimer = 0;
  let ostRestoreRetries = 0;
  let lastOstLsSaveTs = 0;
  let lastAppliedOstTrackCfg = '';

  let pomoState = {
    preset: '25/5',
    phase: 'work',
    running: false,
    endTs: 0,
    remainingSec: 25 * 60,
    completedCycles: 0,
    autoFocusApplied: false,
  };
  let pomoTickTimer = 0;

  function playAgentDoneChime(tone = 'done') {
    const ctx = getAudioCtx();
    if (!ctx) return;
    duckOstForAlert(1150, 0.32);
    const trigger = () => {
      const t = ctx.currentTime;
      const out = getAudioMaster(ctx);
      const cfgVol = Number((currentState && currentState.config && currentState.config.soundVolume) ?? 0.28);
      const amp = Math.max(0.14, Math.min(0.32, cfgVol * 0.72));
      const notes = tone === 'break'
        ? [523.25, 659.25, 783.99, 1046.5]
        : tone === 'work'
          ? [392.0, 523.25, 659.25]
          : [587.33, 880.0, 1174.66];
      notes.forEach((freq, i) => {
        try {
          const osc = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc2.type = 'triangle';
          const st = t + i * 0.085;
          osc.frequency.setValueAtTime(freq, st);
          osc2.frequency.setValueAtTime(freq * 2, st);
          gain.gain.setValueAtTime(0.0001, st);
          gain.gain.linearRampToValueAtTime(amp * (i === notes.length - 1 ? 0.95 : 0.72), st + 0.016);
          gain.gain.exponentialRampToValueAtTime(0.0001, st + 0.56);
          const subG = ctx.createGain();
          subG.gain.value = 0.16;
          osc.connect(gain);
          osc2.connect(subG);
          subG.connect(gain);
          gain.connect(out);
          osc.start(st);
          osc2.start(st);
          osc.stop(st + 0.6);
          osc2.stop(st + 0.6);
        } catch {}
      });
    };
    if (ctx.state === 'suspended') {
      ctx.resume().then(trigger).catch(() => {});
    } else {
      trigger();
    }
  }

  function sendDesktopNotification(title, body, opts = {}) {
    try {
      if (typeof window.Notification !== 'function') return false;
      const cfg = currentState && currentState.config;
      const maskKey = (cfg && cfg.hmMask) || 'richard';
      const icon = opts.icon || getHmSprite(`mask_${maskKey}`) || undefined;
      const spawn = () => {
        try {
          const n = new window.Notification(String(title || 'Antigravity'), {
            body: String(body || ''),
            icon,
            silent: true,
            tag: opts.tag || 'ag-lbg-alert',
          });
          n.onclick = () => {
            try {
              if (api && typeof api.focusWindow === 'function') void api.focusWindow();
            } catch {}
            try { window.focus(); } catch {}
            try { n.close(); } catch {}
          };
          setTimeout(() => { try { n.close(); } catch {} }, 8500);
        } catch {}
      };
      if (window.Notification.permission === 'granted') {
        spawn();
        return true;
      }
      if (window.Notification.permission === 'default') {
        void window.Notification.requestPermission().then((perm) => {
          if (perm === 'granted') spawn();
        }).catch(() => {});
      }
    } catch {}
    return false;
  }

  function extractWorkedDurationLabel(raw = '') {
    const s = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!s) return '';
    const m = s.match(/worked for\s+([0-9]+(?:\.[0-9]+)?\s*(?:ms|[smhd])(?:\s+[0-9]+\s*(?:ms|[smhd]))?)/i);
    if (m && m[1]) return m[1].trim();
    if (/^[0-9]+(?:\.[0-9]+)?\s*(?:ms|[smhd])(?:\s+[0-9]+\s*(?:ms|[smhd]))?$/i.test(s)) return s;
    if (/^[0-9]+\s+ops$/i.test(s)) return s;
    return '';
  }

  function markBgTurnDoneInFocus(convId = '', turnKey = '') {
    const tKey = String(turnKey || '').trim();
    if (!tKey) return;
    const cId = String(convId || '').trim() || 'default';
    bgLastNotifiedTurnKey = `${cId}:${tKey}`;
    if (bgRunSession && (!bgRunSession.convId || bgRunSession.convId === cId)) {
      bgRunSession = null;
    }
  }

  function claimCrossWindowDoneNotifyLock(doneKey) {
    const now = Date.now();
    try {
      const raw = localStorage.getItem(BG_NOTIFY_LOCK_KEY);
      if (raw) {
        const prev = JSON.parse(raw);
        if (prev && typeof prev === 'object') {
          if (doneKey && prev.key === doneKey && (now - Number(prev.ts || 0)) < 120000) return false;
          if ((now - Number(prev.ts || 0)) < 4500) return false;
        }
      }
      localStorage.setItem(BG_NOTIFY_LOCK_KEY, JSON.stringify({ key: doneKey || '', ts: now }));
    } catch {}
    return true;
  }

  function notifyAgentFinishedInBackground(detail = '', doneKey = '') {
    const cfg = currentState && currentState.config;
    const normKey = String(doneKey || '').trim();
    if (normKey) bgLastNotifiedTurnKey = normKey;
    bgRunSession = null;
    if (!cfg || !cfg.enabled) return;
    const wantChime = cfg.notifyAgentDone !== false;
    const wantToast = cfg.notifyAgentDesktopToast === true;
    if (!wantChime && !wantToast) return;
    const isBg = Boolean(document.hidden || (typeof document.hasFocus === 'function' && !document.hasFocus()));
    if (!isBg) return;
    const now = Date.now();
    if (now - lastBgNotifyTs < 4500) return;
    if (!claimCrossWindowDoneNotifyLock(normKey)) return;
    lastBgNotifyTs = now;

    if (wantChime) {
      playAgentDoneChime('done');
      if (cfg.notifyAgentUnmuffle !== false && ostPlaying && ostBlurMuffled) {
        ostNotifyUnmuffleUntil = now + 2600;
        applyOstAudioParams();
        clearTimeout(ostNotifyUnmuffleTimer);
        ostNotifyUnmuffleTimer = setTimeout(() => {
          ostNotifyUnmuffleUntil = 0;
          applyOstAudioParams();
        }, 2700);
      }
    }
    // Opt-in desktop toast: disabled by default so it never duplicates Antigravity's native OS notification
    if (wantToast) {
      const clean = extractWorkedDurationLabel(detail);
      const body = clean
        ? `Задача готова (${clean}). Кликни, чтобы вернуться в Antigravity.`
        : 'Ответ готов. Кликни, чтобы вернуться в Antigravity.';
      sendDesktopNotification('Antigravity — Агент закончил', body, { tag: 'ag-lbg-agent-done' });
    }
  }

  function getPomoPresetDef(key) {
    return POMO_PRESETS[key] || POMO_PRESETS['25/5'];
  }

  function formatPomoClock(sec) {
    const s = Math.max(0, Math.ceil(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getPomoRemainingSec() {
    if (pomoState.running && pomoState.endTs > 0) {
      return Math.max(0, Math.ceil((pomoState.endTs - Date.now()) / 1000));
    }
    return Math.max(0, Math.round(Number(pomoState.remainingSec || 0)));
  }

  function savePomoState() {
    try {
      localStorage.setItem(POMO_STORAGE_KEY, JSON.stringify({
        ...pomoState,
        remainingSec: getPomoRemainingSec(),
        ts: Date.now(),
      }));
    } catch {}
  }

  function loadPomoState() {
    try {
      const raw = localStorage.getItem(POMO_STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return;
      const preset = POMO_PRESETS[p.preset] ? p.preset : '25/5';
      const def = getPomoPresetDef(preset);
      let phase = p.phase === 'break' ? 'break' : 'work';
      let running = Boolean(p.running);
      let endTs = Number(p.endTs || 0);
      let remainingSec = Math.max(0, Number(p.remainingSec ?? (phase === 'break' ? def.breakSec : def.workSec)));
      let autoFocusApplied = Boolean(p.autoFocusApplied);
      if (running && endTs > 0) {
        const left = Math.ceil((endTs - Date.now()) / 1000);
        if (left <= 0) {
          running = false;
          endTs = 0;
          phase = phase === 'break' ? 'work' : 'break';
          remainingSec = phase === 'break' ? def.breakSec : def.workSec;
          autoFocusApplied = false;
        } else {
          remainingSec = left;
        }
      }
      pomoState = {
        preset,
        phase,
        running,
        endTs,
        remainingSec,
        completedCycles: Math.max(0, Number(p.completedCycles || 0)),
        autoFocusApplied,
      };
    } catch {}
  }

  function syncPomoUiInPlace() {
    const leftSec = getPomoRemainingSec();
    const def = getPomoPresetDef(pomoState.preset);
    const totalSec = pomoState.phase === 'break' ? def.breakSec : def.workSec;
    const pct = totalSec > 0 ? Math.max(0, Math.min(100, ((totalSec - leftSec) / totalSec) * 100)) : 0;
    const clkStr = formatPomoClock(leftSec);

    const clkEl = document.querySelector('#lbg-pomo-clock');
    if (clkEl && clkEl.textContent !== clkStr) clkEl.textContent = clkStr;
    const barEl = document.querySelector('#lbg-pomo-bar');
    if (barEl instanceof HTMLElement) barEl.style.width = `${pct.toFixed(1)}%`;
    updateMaskVisuals();
    if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
  }

  function completePomoPhase() {
    clearInterval(pomoTickTimer);
    pomoTickTimer = 0;
    const cfg = currentState && currentState.config;
    const def = getPomoPresetDef(pomoState.preset);

    if (pomoState.phase === 'work') {
      pomoState.completedCycles = (Number(pomoState.completedCycles) || 0) + 1;
      const shouldUnfocus = Boolean(pomoState.autoFocusApplied && cfg && cfg.focusMode);
      pomoState.autoFocusApplied = false;
      pomoState.phase = 'break';
      pomoState.remainingSec = def.breakSec;
      pomoState.endTs = Date.now() + def.breakSec * 1000;
      pomoState.running = true;
      savePomoState();
      if (shouldUnfocus) toggleFocusMode();
      ostFocusMuffled = false;
      applyOstAudioParams();
      playAgentDoneChime('break');
      setTimeout(() => triggerVhsSwitch('BREAK TIME // ПЕРЕРЫВ'), 120);
      showToast(`Смена #${pomoState.completedCycles} закрыта — перерыв ${Math.round(def.breakSec / 60)}м`);
      if (document.hidden || (typeof document.hasFocus === 'function' && !document.hasFocus())) {
        sendDesktopNotification('Pomodoro — Перерыв!', `Смена #${pomoState.completedCycles} завершена. Отдохни ${Math.round(def.breakSec / 60)} мин.`, { tag: 'ag-lbg-pomo' });
      }
      startPomoTicker();
    } else {
      pomoState.phase = 'work';
      pomoState.running = false;
      pomoState.endTs = 0;
      pomoState.remainingSec = def.workSec;
      pomoState.autoFocusApplied = false;
      savePomoState();
      playAgentDoneChime('work');
      triggerVhsSwitch('BACK TO WORK // СМЕНА');
      showToast('Перерыв окончен — готов к новой смене');
      if (document.hidden || (typeof document.hasFocus === 'function' && !document.hasFocus())) {
        sendDesktopNotification('Pomodoro — Пора в строй', 'Перерыв закончен, можно запускать следующую смену.', { tag: 'ag-lbg-pomo' });
      }
    }
    syncPomoUiInPlace();
    if (isStudioOrHubVisible()) renderStudio();
  }

  function startPomoTicker() {
    clearInterval(pomoTickTimer);
    if (!pomoState.running) return;
    pomoTickTimer = setInterval(() => {
      if (!pomoState.running) {
        clearInterval(pomoTickTimer);
        pomoTickTimer = 0;
        return;
      }
      const left = getPomoRemainingSec();
      if (left <= 0) {
        completePomoPhase();
        return;
      }
      pomoState.remainingSec = left;
      if (!document.hidden) syncPomoUiInPlace();
    }, 1000);
  }

  function togglePomoRunning() {
    const cfg = currentState && currentState.config;
    if (pomoState.running) {
      pomoState.remainingSec = getPomoRemainingSec();
      pomoState.running = false;
      pomoState.endTs = 0;
      clearInterval(pomoTickTimer);
      pomoTickTimer = 0;
      savePomoState();
      showToast(`Таймер на паузе (${formatPomoClock(pomoState.remainingSec)})`);
    } else {
      const def = getPomoPresetDef(pomoState.preset);
      const sec = pomoState.remainingSec > 0 ? pomoState.remainingSec : (pomoState.phase === 'break' ? def.breakSec : def.workSec);
      pomoState.remainingSec = sec;
      pomoState.endTs = Date.now() + sec * 1000;
      pomoState.running = true;
      if (pomoState.phase === 'work' && (!cfg || cfg.pomoAutoFocus !== false) && cfg && !cfg.focusMode) {
        pomoState.autoFocusApplied = true;
        toggleFocusMode();
      }
      savePomoState();
      startPomoTicker();
      triggerIslandEvent(pomoState.phase === 'break' ? 'clear' : 'focus');
      showToast(pomoState.phase === 'break' ? `Перерыв: ${formatPomoClock(sec)}` : `Смена запущена: ${formatPomoClock(sec)}`);
    }
    syncPomoUiInPlace();
    if (isStudioOrHubVisible()) renderStudio();
  }

  function resetPomo() {
    const cfg = currentState && currentState.config;
    const shouldUnfocus = Boolean(pomoState.autoFocusApplied && cfg && cfg.focusMode);
    clearInterval(pomoTickTimer);
    pomoTickTimer = 0;
    const def = getPomoPresetDef(pomoState.preset);
    pomoState.running = false;
    pomoState.phase = 'work';
    pomoState.endTs = 0;
    pomoState.remainingSec = def.workSec;
    pomoState.autoFocusApplied = false;
    savePomoState();
    if (shouldUnfocus) toggleFocusMode();
    showToast('Таймер смены сброшен');
    syncPomoUiInPlace();
    if (isStudioOrHubVisible()) renderStudio();
  }

  function switchPomoPreset(key) {
    if (!POMO_PRESETS[key]) return;
    const cfg = currentState && currentState.config;
    const shouldUnfocus = Boolean(pomoState.autoFocusApplied && cfg && cfg.focusMode);
    clearInterval(pomoTickTimer);
    pomoTickTimer = 0;
    const def = getPomoPresetDef(key);
    pomoState.preset = key;
    pomoState.phase = 'work';
    pomoState.running = false;
    pomoState.endTs = 0;
    pomoState.remainingSec = def.workSec;
    pomoState.autoFocusApplied = false;
    savePomoState();
    if (shouldUnfocus) toggleFocusMode();
    syncPomoUiInPlace();
    if (isStudioOrHubVisible()) renderStudio();
  }

  function skipPomoPhase() {
    const cfg = currentState && currentState.config;
    const def = getPomoPresetDef(pomoState.preset);
    clearInterval(pomoTickTimer);
    pomoTickTimer = 0;
    if (pomoState.phase === 'work') {
      const shouldUnfocus = Boolean(pomoState.autoFocusApplied && cfg && cfg.focusMode);
      pomoState.autoFocusApplied = false;
      pomoState.phase = 'break';
      pomoState.remainingSec = def.breakSec;
      pomoState.running = false;
      pomoState.endTs = 0;
      if (shouldUnfocus) toggleFocusMode();
    } else {
      pomoState.phase = 'work';
      pomoState.remainingSec = def.workSec;
      pomoState.running = false;
      pomoState.endTs = 0;
    }
    savePomoState();
    syncPomoUiInPlace();
    if (isStudioOrHubVisible()) renderStudio();
  }

  function restorePomoTimerOnBoot() {
    loadPomoState();
    if (pomoState.running) {
      startPomoTicker();
      syncPomoUiInPlace();
    }
  }

  let islandToastTimer = 0;
  let islandToastOutTimer = 0;

  const ISLAND_TOAST_ICONS = {
    error: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12.5"/><circle cx="12" cy="16" r="1" fill="currentColor" stroke="none"/></svg>',
    music: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    ok: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    focus: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>',
    bolt: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  };

  function classifyIslandToast(msg) {
    if (/ошибк|не удалось|error|fail|blocked|протух/i.test(msg)) return { kind: 'error', color: '#ff2a85', ico: ISLAND_TOAST_ICONS.error };
    if (/^ost\b|трек|club muffle|shuffle|loop|избранн|привязан|audio/i.test(msg)) return { kind: 'music', color: '#c084fc', ico: ISLAND_TOAST_ICONS.music };
    if (/focus mode|смена|таймер|перерыв/i.test(msg)) return { kind: 'focus', color: '#38bdf8', ico: ISLAND_TOAST_ICONS.focus };
    if (/скопирован|сохран|обновлен|готов|вставлен|saved|loaded|restored|закрепл|возвращ|удалён/i.test(msg)) return { kind: 'ok', color: '#34d399', ico: ISLAND_TOAST_ICONS.ok };
    return { kind: 'info', color: '#00f5ff', ico: ISLAND_TOAST_ICONS.bolt };
  }

  function showToast(text) {
    const msg = String(text || '').trim();
    if (!msg) return;
    const fab = document.getElementById(FAB_ID);
    const toastSlot = fab && fab.classList.contains('island-mode') ? fab.querySelector('.hm-fab-toast') : null;
    if (fab && toastSlot && !fab.classList.contains('hidden')) {
      const legacy = document.getElementById('ag-lbg-toast');
      if (legacy) legacy.classList.remove('show');
      const meta = classifyIslandToast(msg);
      const icoSlot = fab.querySelector('.hm-fab-toast-ico');
      fab.style.setProperty('--lbg-toast-c', meta.color);
      if (icoSlot) icoSlot.innerHTML = meta.ico;
      toastSlot.textContent = msg;
      clearTimeout(islandToastTimer);
      clearTimeout(islandToastOutTimer);
      fab.classList.remove('island-toast', 'island-toast-out');
      void fab.offsetWidth;
      fab.classList.add('island-toast');
      if (meta.kind === 'error') triggerIslandEvent('error');
      else if (meta.kind === 'music') triggerIslandEvent('music');
      else if (meta.kind === 'focus') triggerIslandEvent('focus');
      const dur = msg.length > 36 ? 3200 : 2300;
      islandToastOutTimer = setTimeout(() => {
        fab.classList.add('island-toast-out');
      }, Math.max(400, dur - 220));
      islandToastTimer = setTimeout(() => {
        fab.classList.remove('island-toast', 'island-toast-out');
        scheduleIslandSmartCenter();
      }, dur);
      return;
    }
    let el = document.getElementById('ag-lbg-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ag-lbg-toast';
      el.dataset.lbgOwned = '1';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(ostToastTimer);
    ostToastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function getOstTracks() {
    const pack = getHmPack();
    const list = [];
    const seen = new Set();
    if (pack && Array.isArray(pack.ostTracks)) {
      for (const t of pack.ostTracks) {
        if (t && t.file && !seen.has(t.file)) {
          seen.add(t.file);
          list.push(t);
        }
      }
    }
    if (currentState && Array.isArray(currentState.mediaList)) {
      for (const m of currentState.mediaList) {
        if (m && m.type === 'audio' && m.name && !seen.has(m.name)) {
          seen.add(m.name);
          list.push({ file: m.name, title: m.name.replace(/\.[^.]+$/, '').replace(/_/g, ' '), game: 'LOCAL' });
        }
      }
    }
    return list;
  }

  function resolveOstUrl(filename) {
    if (!currentState || !filename) return '';
    if (currentState.mediaBaseUrl) {
      return `${currentState.mediaBaseUrl}${encodeURIComponent(filename)}`;
    }
    const sampleUrl = currentState.mediaUrl || (currentState.mediaList && currentState.mediaList[0] && currentState.mediaList[0].url) || '';
    const m = sampleUrl.match(/^(http:\/\/127\.0\.0\.1:\d+\/media\/[^/]+\/)/);
    if (m) return `${m[1]}${encodeURIComponent(filename)}`;
    return '';
  }

  function fmtClock(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
  }

  function startAudioVisualizer() {
    if (ostVisRaf || !ostAnalyser || !ostFreqData) return;
    let lastVisFrameTs = 0;
    const step = (nowTs) => {
      ostVisRaf = 0;
      const cfg = currentState && currentState.config;
      const edgeEl = document.getElementById('ag-lbg-audio-edge');
      const rootLayer = document.getElementById(ROOT_ID);
      if (!ostPlaying || !ostAnalyser || document.hidden || !cfg || !cfg.enabled) {
        setHotBassVars(0, 0);
        if (rootLayer) {
          rootLayer.style.setProperty('--lbg-mid', '0');
          rootLayer.style.setProperty('--lbg-high', '0');
          rootLayer.style.setProperty('--lbg-music-hue', '0deg');
          if (!chaosHueTimer) rootLayer.classList.remove('ag-lbg-hue-active');
        }
        if (edgeEl) edgeEl.classList.remove('active');
        return;
      }
      // Cap visualizer DOM/CSS updates to ~30fps so main UI stays locked at 144Hz
      if (nowTs - lastVisFrameTs < 32) {
        ostVisRaf = requestAnimationFrame(step);
        return;
      }
      lastVisFrameTs = nowTs;
      ostAnalyser.getByteFrequencyData(ostFreqData);
      let bassSum = 0;
      let midSum = 0;
      let highSum = 0;
      for (let i = 0; i < 5; i++) bassSum += ostFreqData[i] || 0;
      for (let i = 5; i < 18; i++) midSum += ostFreqData[i] || 0;
      for (let i = 18; i < 36; i++) highSum += ostFreqData[i] || 0;
      const bass = Math.min(1, bassSum / (5 * 220));
      const mid = Math.min(1, midSum / (13 * 195));
      const high = Math.min(1, highSum / (18 * 165));

      if (cfg.audioReactive !== false) {
        const bassNorm = (cfg.beatPulseEnabled !== false && !cfg.focusMode)
          ? Math.min(1, Math.max(0, (bass - 0.12) * 1.45))
          : 0;
        setHotBassVars(bass, bassNorm);
        if (rootLayer) {
          rootLayer.style.setProperty('--lbg-mid', mid.toFixed(3));
          rootLayer.style.setProperty('--lbg-high', high.toFixed(3));
          const hue = ((mid - high) * 28).toFixed(1);
          rootLayer.style.setProperty('--lbg-music-hue', `${hue}deg`);
          rootLayer.classList.add('ag-lbg-hue-active');
        }

        // Organic bass kick bloom on background fluid canvas & WebGL caustics
        if (bass > 0.62 && nowTs - lastBeatSplashTs > 460) {
          lastBeatSplashTs = nowTs;
          const vw = window.innerWidth || 1280;
          const vh = window.innerHeight || 800;
          const rx = vw * (0.2 + Math.random() * 0.6);
          const ry = vh * (0.2 + Math.random() * 0.6);
          if ((cfg.trailMode || 'fluid') !== 'off') {
            addFluidSplash(rx, ry, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 14, 1.25);
          }
          pushCausticsRipple(rx, ry, 0.85);
        }
      }

      // Live 9-bar wave inside Dynamic Island when OST is playing
      const fabWave = document.querySelector('#ag-liquid-bg-fab.island-mode .hm-fab-wave');
      if (fabWave) {
        const wBars = fabWave.children;
        for (let i = 0; i < wBars.length; i++) {
          const bin = Math.min(ostFreqData.length - 1, Math.floor(i * 3.2));
          const val = (ostFreqData[bin] || 0) / 255;
          wBars[i].style.transform = `scaleY(${Math.max(0.24, Math.min(1.15, val * 1.15)).toFixed(2)})`;
        }
      }
      // Live 12-bar spectrum inside floating mini-player + 24-band bottom audio-reactive edge horizon
      const mp = document.getElementById(MINI_PLAYER_ID);
      if (mp && mp.classList.contains('visible')) {
        const bars = mp.querySelectorAll('.lbg-eq-bar');
        bars.forEach((bar, idx) => {
          const bin = Math.min(ostFreqData.length - 1, Math.floor(idx * 2.6));
          const val = (ostFreqData[bin] || 0) / 255;
          bar.style.transform = `scaleY(${Math.max(0.14, val).toFixed(2)})`;
        });
      }
      if (edgeEl) {
        const showEdge = cfg.audioReactive !== false && !cfg.focusMode;
        edgeEl.classList.toggle('active', showEdge);
        if (showEdge) {
          const eBars = edgeEl.children;
          const half = Math.ceil(eBars.length / 2);
          for (let i = 0; i < eBars.length; i++) {
            const distFromCenter = Math.abs(i - half + 0.5);
            const bin = Math.min(ostFreqData.length - 1, Math.floor(distFromCenter * 2.1));
            const val = (ostFreqData[bin] || 0) / 255;
            eBars[i].style.transform = `scaleY(${Math.max(0.08, Math.pow(val, 1.15)).toFixed(2)})`;
          }
        }
      }

      ostVisRaf = requestAnimationFrame(step);
    };
    ostVisRaf = requestAnimationFrame(step);
  }

  let ostScrubbing = false;

  function getOstClockState() {
    const hasMeta = Boolean(ostAudioEl && Number.isFinite(ostAudioEl.duration) && ostAudioEl.duration > 0);
    const dur = hasMeta ? ostAudioEl.duration : (ostSavedDuration > 0 ? ostSavedDuration : 0);
    const rawCur = ostAudioEl && Number.isFinite(ostAudioEl.currentTime) ? ostAudioEl.currentTime : 0;
    const cur = (ostPendingSeekSec > 0 && rawCur < 0.5)
      ? (dur > 0 ? Math.min(ostPendingSeekSec, dur) : ostPendingSeekSec)
      : rawCur;
    const pct = dur > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;
    return { cur, dur, pct };
  }

  function readSavedOstState(cfg) {
    let ls = null;
    try {
      const raw = localStorage.getItem(OST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && typeof parsed.track === 'string' && parsed.track) {
          ls = {
            track: parsed.track,
            time: Math.max(0, Number(parsed.time || 0)),
            duration: Math.max(0, Number(parsed.duration || 0)),
            playing: Boolean(parsed.playing),
            ts: Number(parsed.ts || 0),
          };
        }
      }
    } catch {}

    const cfgTrack = cfg && typeof cfg.ostLastTrack === 'string' ? cfg.ostLastTrack : '';
    const cfgTime = Math.max(0, Number((cfg && cfg.ostLastTime) || 0));
    const cfgPlaying = Boolean(cfg && cfg.ostWasPlaying);
    const cfgTs = Number((cfg && cfg.updatedAt) || 0);

    if (ls && (!cfgTrack || ls.ts >= cfgTs || (ls.track === cfgTrack && Math.abs(ls.time - cfgTime) > 1))) {
      return ls;
    }
    if (cfgTrack) {
      return {
        track: cfgTrack,
        time: cfgTime,
        duration: (ls && ls.track === cfgTrack) ? ls.duration : 0,
        playing: cfgPlaying,
        ts: cfgTs,
      };
    }
    return ls;
  }

  function persistOstStateNow(opts = {}) {
    const tracks = getOstTracks();
    const curTrack = tracks[ostTrackIdx] || null;
    const trackFile = opts.trackFile != null
      ? String(opts.trackFile || '')
      : (curTrack ? curTrack.file : String((currentState && currentState.config && currentState.config.ostLastTrack) || ''));
    if (!trackFile) return;

    const clock = getOstClockState();
    const rawTime = opts.timeSec != null ? Number(opts.timeSec) : clock.cur;
    const safeTime = Number.isFinite(rawTime) && rawTime > 0 ? Math.round(rawTime * 10) / 10 : 0;
    const safeDur = Number.isFinite(clock.dur) && clock.dur > 0 ? Math.round(clock.dur * 10) / 10 : ostSavedDuration;
    const playingFlag = opts.forcePlaying != null
      ? Boolean(opts.forcePlaying)
      : Boolean(ostPlaying || ostAutoResumePending);

    lastOstLsSaveTs = Date.now();
    try {
      localStorage.setItem(OST_STORAGE_KEY, JSON.stringify({
        track: trackFile,
        time: safeTime,
        duration: safeDur,
        playing: playingFlag,
        ts: lastOstLsSaveTs,
      }));
    } catch {}

    if (opts.saveConfig) {
      if (opts.softToggle && typeof studioSoftToggleUntil === 'number') {
        studioSoftToggleUntil = Date.now() + 450;
      }
      lastAppliedOstTrackCfg = trackFile;
      return savePatch({
        ostLastTrack: trackFile,
        ostLastTime: Math.floor(safeTime),
        ostWasPlaying: playingFlag,
      }, Boolean(opts.immediate));
    }
  }

  function armOstAutoResumeOnGesture() {
    if (ostGestureArmed) return;
    ostGestureArmed = true;
    const onGesture = () => {
      ostGestureArmed = false;
      window.removeEventListener('pointerdown', onGesture, true);
      window.removeEventListener('keydown', onGesture, true);
      if (!ostAutoResumePending || ostPlaying) return;
      ostPlayIndex(ostTrackIdx, true, { seekSec: ostPendingSeekSec, silent: true, isAutoRestore: false });
    };
    window.addEventListener('pointerdown', onGesture, true);
    window.addEventListener('keydown', onGesture, true);
  }

  function restoreOstStateIfNeeded(cfg) {
    if (didRestoreOstState || !cfg) return;
    const saved = readSavedOstState(cfg);
    if (!saved || !saved.track) {
      didRestoreOstState = true;
      return;
    }
    const tracks = getOstTracks();
    const idx = tracks.findIndex((t) => t.file === saved.track);
    const url = idx >= 0 ? resolveOstUrl(tracks[idx].file) : '';
    if (idx < 0 || !url) {
      if (ostRestoreRetries < 6) {
        ostRestoreRetries++;
        if (!ostRestoreTimer) {
          ostRestoreTimer = setTimeout(() => {
            ostRestoreTimer = 0;
            if (didRestoreOstState) return;
            void api.getState().then((st) => {
              if (st) applyState(st, false);
            }).catch(() => {});
          }, 480);
        }
      } else {
        didRestoreOstState = true;
      }
      return;
    }

    didRestoreOstState = true;
    clearTimeout(ostRestoreTimer);
    ostRestoreTimer = 0;
    ostTrackIdx = idx;
    lastAppliedOstTrackCfg = tracks[idx].file;
    ostPendingSeekSec = saved.time > 0.5 ? saved.time : 0;
    ostSavedDuration = saved.duration > 0 ? saved.duration : 0;

    if (saved.playing && cfg.enabled !== false) {
      ostPlayIndex(idx, true, { seekSec: ostPendingSeekSec, silent: true, isAutoRestore: true });
    } else {
      ostPlaying = false;
      ostAutoResumePending = false;
      if (ostPendingSeekSec > 0) {
        const audio = ensureOstAudio();
        applyOstAudioParams();
        audio.preload = 'metadata';
        if (audio.src !== url) audio.src = url;
      }
      syncOstSeekBars();
      renderMiniPlayer();
      updateMaskVisuals();
      if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
    }
  }

  function syncOstSeekBars(forcePct = null) {
    if (ostScrubbing && forcePct == null) return;
    const clock = getOstClockState();
    const dur = clock.dur;
    const cur = clock.cur;
    const pct = forcePct != null ? Math.max(0, Math.min(100, forcePct)) : clock.pct;
    const curStr = fmtClock(forcePct != null && dur > 0 ? (pct / 100) * dur : cur);
    const durStr = fmtClock(dur);

    const pairs = [
      ['#lbg-mp-fill', '#lbg-mp-thumb', '#lbg-mp-cur', '#lbg-mp-dur'],
      ['#lbg-ost-fill', '#lbg-ost-thumb', '#lbg-ost-cur', '#lbg-ost-dur'],
    ];
    for (const [fSel, tSel, cSel, dSel] of pairs) {
      const f = document.querySelector(fSel);
      const t = document.querySelector(tSel);
      const c = document.querySelector(cSel);
      const d = document.querySelector(dSel);
      if (f) f.style.width = `${pct.toFixed(2)}%`;
      if (t) t.style.left = `${pct.toFixed(2)}%`;
      if (c) c.textContent = curStr;
      if (d) d.textContent = durStr;
    }
  }

  function bindHotlineSeek(trackEl) {
    if (!trackEl) return;
    const ratioFromEv = (ev) => {
      const r = trackEl.getBoundingClientRect();
      return r.width > 0 ? Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) : 0;
    };
    let activeId = null;
    const applyRatio = (ratio, commit) => {
      syncOstSeekBars(ratio * 100);
      if (commit) {
        if (ostAudioEl && Number.isFinite(ostAudioEl.duration) && ostAudioEl.duration > 0) {
          const nextSec = ratio * ostAudioEl.duration;
          ostPendingSeekSec = 0;
          ostAudioEl.currentTime = nextSec;
          persistOstStateNow({ saveConfig: true, immediate: false, softToggle: true, timeSec: nextSec });
        } else if (ostSavedDuration > 0) {
          const nextSec = ratio * ostSavedDuration;
          ostPendingSeekSec = nextSec;
          persistOstStateNow({ saveConfig: true, immediate: false, softToggle: true, timeSec: nextSec });
        }
      }
    };
    trackEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      e.preventDefault();
      activeId = e.pointerId;
      ostScrubbing = true;
      trackEl.classList.add('scrubbing');
      try { trackEl.setPointerCapture(e.pointerId); } catch {}
      applyRatio(ratioFromEv(e), false);
    });
    trackEl.addEventListener('pointermove', (e) => {
      if (activeId !== e.pointerId) return;
      e.stopPropagation();
      applyRatio(ratioFromEv(e), false);
    });
    const endScrub = (e) => {
      if (activeId !== e.pointerId) return;
      e.stopPropagation();
      activeId = null;
      ostScrubbing = false;
      trackEl.classList.remove('scrubbing');
      try { trackEl.releasePointerCapture(e.pointerId); } catch {}
      applyRatio(ratioFromEv(e), true);
    };
    trackEl.addEventListener('pointerup', endScrub);
    trackEl.addEventListener('pointercancel', endScrub);
  }

  function createOstDeck(deckIndex) {
    const el = document.createElement('audio');
    el.crossOrigin = 'anonymous';
    el.preload = 'none';
    const deck = {
      idx: deckIndex,
      el,
      source: null,
      gain: null,
      fadeOutTimer: 0,
      earlyCrossfaded: false,
    };

    el.addEventListener('timeupdate', () => {
      if (ostDecks[ostActiveDeckIdx] !== deck) return;
      syncOstSeekBars();
      if (ostPlaying && Date.now() - lastOstLsSaveTs >= 2000) {
        persistOstStateNow({ saveConfig: false });
      }
      const cfg = currentState && currentState.config;
      const useFade = !cfg || cfg.ostCrossfade !== false;
      if (
        ostPlaying &&
        useFade &&
        !ostRepeatOne &&
        !ostScrubbing &&
        !deck.earlyCrossfaded &&
        Number.isFinite(el.duration) &&
        el.duration > 8
      ) {
        const rem = el.duration - el.currentTime;
        if (rem <= 1.35 && rem > 0.15) {
          deck.earlyCrossfaded = true;
          ostStepTrack(1, { fromEarlyCrossfade: true });
        }
      }
    });

    el.addEventListener('loadedmetadata', () => {
      if (ostDecks[ostActiveDeckIdx] !== deck) return;
      if (Number.isFinite(el.duration) && el.duration > 0) {
        ostSavedDuration = el.duration;
        if (ostPendingSeekSec > 0) {
          const targetSec = Math.max(0, Math.min(ostPendingSeekSec, Math.max(0, el.duration - 1.5)));
          ostPendingSeekSec = 0;
          try { el.currentTime = targetSec; } catch {}
        }
      }
      syncOstSeekBars();
      updateOstMediaSession();
    });

    el.addEventListener('ended', () => {
      if (ostDecks[ostActiveDeckIdx] !== deck) {
        try { el.pause(); } catch {}
        return;
      }
      ostPendingSeekSec = 0;
      ostSavedDuration = 0;
      deck.earlyCrossfaded = false;
      if (ostRepeatOne && el.src) {
        try { el.currentTime = 0; } catch {}
        el.play().then(() => {
          ostPlaying = true;
          persistOstStateNow({ saveConfig: false, forcePlaying: true, timeSec: 0 });
          updateOstMediaSession();
        }).catch(() => {});
        return;
      }
      ostStepTrack(1, { fromEnded: true });
    });

    el.addEventListener('error', () => {
      if (ostDecks[ostActiveDeckIdx] !== deck) return;
      ostPlaying = false;
      ostFadingOut = false;
      showToast('Run reapply.ps1 once to enable MP3 streaming');
      updateOstMediaSession();
      renderMiniPlayer();
      if (isStudioOrHubVisible()) renderStudio();
    });

    return deck;
  }

  function wireOstWebAudioGraph() {
    const ctx = getAudioCtx();
    if (!ctx) return false;
    if (!ostFilterNode) {
      try {
        ostFilterNode = ctx.createBiquadFilter();
        ostFilterNode.type = 'lowpass';
        ostFilterNode.frequency.value = ostMuffled ? 520 : 20000;
        ostFilterNode.Q.value = 1.4;
        ostAnalyser = ctx.createAnalyser();
        ostAnalyser.fftSize = 128;
        ostAnalyser.smoothingTimeConstant = 0.82;
        ostFreqData = new Uint8Array(ostAnalyser.frequencyBinCount);
        ostDuckGainNode = ctx.createGain();
        ostDuckGainNode.gain.value = 1.0;
        ostGainNode = ctx.createGain();
        ostGainNode.gain.value = Number((currentState && currentState.config && currentState.config.ostVolume) ?? 0.25);
        ostFilterNode.connect(ostAnalyser);
        ostAnalyser.connect(ostDuckGainNode);
        ostDuckGainNode.connect(ostGainNode);
        ostGainNode.connect(ctx.destination);
      } catch {
        ostFilterNode = null;
        return false;
      }
    }
    for (const deck of ostDecks) {
      if (!deck || deck.source) continue;
      try {
        deck.source = ctx.createMediaElementSource(deck.el);
        deck.gain = ctx.createGain();
        deck.gain.gain.value = deck === ostDecks[ostActiveDeckIdx] ? 1.0 : 0.0001;
        deck.source.connect(deck.gain);
        deck.gain.connect(ostFilterNode);
      } catch {
        deck.el.volume = Number((currentState && currentState.config && currentState.config.ostVolume) ?? 0.25);
      }
    }
    ostSourceNode = ostDecks[ostActiveDeckIdx] && ostDecks[ostActiveDeckIdx].source;
    return true;
  }

  function ensureOstAudio() {
    if (!ostDecks[0]) ostDecks[0] = createOstDeck(0);
    if (!ostDecks[1]) ostDecks[1] = createOstDeck(1);
    ostAudioEl = ostDecks[ostActiveDeckIdx].el;
    initOstMediaSessionHandlers();
    wireOstWebAudioGraph();
    return ostAudioEl;
  }

  function rampDeckMixGain(deck, targetMix, durationSec = 1.15, startMix = null) {
    if (!deck) return;
    const clamped = Math.max(0.0001, Math.min(1.0, Number(targetMix) || 0));
    const ctx = getAudioCtx();
    if (deck.gain && ctx) {
      const now = ctx.currentTime;
      try {
        deck.gain.gain.cancelScheduledValues(now);
        const cur = startMix != null ? Math.max(0.0001, Number(startMix)) : Math.max(0.0001, deck.gain.gain.value);
        deck.gain.gain.setValueAtTime(cur, now);
        deck.gain.gain.linearRampToValueAtTime(clamped, now + Math.max(0.03, durationSec));
      } catch {
        deck.gain.gain.value = clamped;
      }
    } else if (deck.el) {
      const master = getTargetOstVolume();
      deck.el.volume = clamped <= 0.002 ? 0 : Math.min(1, master * clamped);
    }
  }

  function duckOstForAlert(durationMs = 1150, duckLevel = 0.32) {
    if (!ostPlaying) return;
    const ctx = getAudioCtx();
    if (!ctx || !ostDuckGainNode) return;
    const now = ctx.currentTime;
    const totalSec = Math.max(0.35, Number(durationMs || 1150) / 1000);
    const low = Math.max(0.08, Math.min(0.85, Number(duckLevel) || 0.32));
    try {
      ostDuckGainNode.gain.cancelScheduledValues(now);
      ostDuckGainNode.gain.setValueAtTime(Math.max(0.08, ostDuckGainNode.gain.value), now);
      ostDuckGainNode.gain.linearRampToValueAtTime(low, now + 0.065);
      ostDuckGainNode.gain.setValueAtTime(low, now + Math.max(0.14, totalSec * 0.42));
      ostDuckGainNode.gain.linearRampToValueAtTime(1.0, now + totalSec);
    } catch {}
  }

  let ostFocusMuffled = false;

  function getTargetOstVolume() {
    return Math.max(0, Math.min(1, Number((currentState && currentState.config && currentState.config.ostVolume) ?? 0.25)));
  }

  function rampOstGain(targetVol, durationSec = 0.22, startVol = null) {
    const clampedTarget = Math.max(0.0001, Math.min(1, Number(targetVol) || 0));
    const ctx = getAudioCtx();
    if (ostGainNode && ctx) {
      const now = ctx.currentTime;
      try {
        ostGainNode.gain.cancelScheduledValues(now);
        const cur = startVol != null ? Math.max(0.0001, Number(startVol)) : Math.max(0.0001, ostGainNode.gain.value);
        ostGainNode.gain.setValueAtTime(cur, now);
        ostGainNode.gain.linearRampToValueAtTime(clampedTarget, now + Math.max(0.02, durationSec));
      } catch {
        ostGainNode.gain.value = clampedTarget;
      }
    } else if (ostAudioEl) {
      ostAudioEl.volume = targetVol <= 0.001 ? 0 : Math.min(1, targetVol);
    }
  }

  function applyOstAudioParams() {
    const vol = getTargetOstVolume();
    const ctx = getAudioCtx();
    if (!ostFadingOut) {
      if (ostGainNode && ctx) {
        ostGainNode.gain.setTargetAtTime(vol, ctx.currentTime, 0.04);
      } else if (ostAudioEl) {
        ostAudioEl.volume = vol;
      }
    }
    if (ostFilterNode && ctx) {
      const blurMuf = Boolean(ostBlurMuffled && Date.now() >= ostNotifyUnmuffleUntil);
      const effectiveMuffle = Boolean(ostMuffled || blurMuf || ostFocusMuffled);
      ostFilterNode.frequency.setTargetAtTime(effectiveMuffle ? 460 : 20000, ctx.currentTime, 0.14);
    }
  }

  function getPlayableOstIndices(tracks = getOstTracks()) {
    if (!Array.isArray(tracks) || tracks.length === 0) return [];
    if (ostFavOnly && ostFavoritesSet.size > 0) {
      const favIdxs = [];
      for (let i = 0; i < tracks.length; i++) {
        if (tracks[i] && ostFavoritesSet.has(tracks[i].file)) favIdxs.push(i);
      }
      if (favIdxs.length > 0) return favIdxs;
    }
    return tracks.map((_, i) => i);
  }

  function ostStepTrack(dir = 1, opts = {}) {
    const tracks = getOstTracks();
    if (tracks.length === 0) {
      showToast('No OST tracks found');
      return;
    }
    const pool = getPlayableOstIndices(tracks);
    if (pool.length === 0) return;
    let nextIdx = pool[0];
    if (ostShuffle && pool.length > 1) {
      const others = pool.filter((i) => i !== ostTrackIdx);
      nextIdx = others[Math.floor(Math.random() * others.length)] ?? pool[0];
    } else {
      const pos = pool.indexOf(ostTrackIdx);
      if (pos < 0) {
        nextIdx = dir >= 0 ? pool[0] : pool[pool.length - 1];
      } else {
        nextIdx = pool[((pos + (dir >= 0 ? 1 : -1)) % pool.length + pool.length) % pool.length];
      }
    }
    ostPlayIndex(nextIdx, true, opts);
  }

  function updateOstMediaSession() {
    try {
      if (!('mediaSession' in navigator) || !navigator.mediaSession) return;
      const tracks = getOstTracks();
      const track = tracks[ostTrackIdx] || null;
      const cfg = currentState && currentState.config;
      const maskKey = (cfg && cfg.hmMask) || 'richard';
      const maskDef = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
      const maskSrc = getHmSprite(`mask_${maskKey}`);
      if (track && typeof window.MediaMetadata === 'function') {
        const artwork = maskSrc ? [{ src: maskSrc, sizes: '256x256', type: 'image/png' }] : [];
        navigator.mediaSession.metadata = new window.MediaMetadata({
          title: String(track.title || track.file || 'Hotline Miami OST'),
          artist: `${track.game || 'OST'} · ${maskDef ? maskDef.label : 'Miami'}`,
          album: 'Liquid Glass Miami',
          artwork,
        });
      }
      navigator.mediaSession.playbackState = ostPlaying
        ? 'playing'
        : (ostAudioEl && ostAudioEl.src ? 'paused' : 'none');
      if (typeof navigator.mediaSession.setPositionState === 'function') {
        const clock = getOstClockState();
        if (clock.dur > 0 && Number.isFinite(clock.dur) && Number.isFinite(clock.cur)) {
          navigator.mediaSession.setPositionState({
            duration: clock.dur,
            playbackRate: 1,
            position: Math.max(0, Math.min(clock.dur, clock.cur)),
          });
        }
      }
    } catch {}
  }

  function initOstMediaSessionHandlers() {
    if (ostMediaSessionBound) return;
    try {
      if (!('mediaSession' in navigator) || !navigator.mediaSession) return;
      ostMediaSessionBound = true;
      const ms = navigator.mediaSession;
      const safeSet = (action, fn) => {
        try { ms.setActionHandler(action, fn); } catch {}
      };
      safeSet('play', () => { if (!ostPlaying) ostTogglePlay(); });
      safeSet('pause', () => { if (ostPlaying) ostTogglePlay(); });
      safeSet('stop', () => { if (ostPlaying) ostTogglePlay(); });
      safeSet('previoustrack', () => ostStepTrack(-1));
      safeSet('nexttrack', () => ostStepTrack(1));
      safeSet('seekbackward', (details) => {
        if (!ostAudioEl || !Number.isFinite(ostAudioEl.duration)) return;
        const step = Number((details && details.seekOffset) || 10);
        ostAudioEl.currentTime = Math.max(0, ostAudioEl.currentTime - step);
        syncOstSeekBars();
        updateOstMediaSession();
      });
      safeSet('seekforward', (details) => {
        if (!ostAudioEl || !Number.isFinite(ostAudioEl.duration)) return;
        const step = Number((details && details.seekOffset) || 10);
        ostAudioEl.currentTime = Math.min(ostAudioEl.duration, ostAudioEl.currentTime + step);
        syncOstSeekBars();
        updateOstMediaSession();
      });
      safeSet('seekto', (details) => {
        if (!ostAudioEl || !details || !Number.isFinite(details.seekTime)) return;
        ostAudioEl.currentTime = Math.max(0, Math.min(ostAudioEl.duration || details.seekTime, details.seekTime));
        syncOstSeekBars();
        updateOstMediaSession();
      });
    } catch {}
  }

  function isStudioOrHubVisible() {
    if (studioOpen) return true;
    const hub = document.getElementById('ag-lbg-island-menu');
    return Boolean(hub && hub.classList.contains('open'));
  }

  function ostPlayIndex(idx, autoPlay = true, opts = {}) {
    const tracks = getOstTracks();
    if (tracks.length === 0) {
      showToast('No OST tracks found');
      return;
    }
    ostTrackIdx = ((idx % tracks.length) + tracks.length) % tracks.length;
    const track = tracks[ostTrackIdx];
    const url = resolveOstUrl(track.file);
    if (!url) {
      showToast('Media server URL unavailable');
      return;
    }
    const cfg = currentState && currentState.config;
    const useFade = !cfg || cfg.ostCrossfade !== false;
    const hasExplicitSeek = opts && opts.seekSec != null && Number.isFinite(Number(opts.seekSec)) && Number(opts.seekSec) > 0;
    const seekSec = hasExplicitSeek ? Math.max(0, Number(opts.seekSec)) : 0;
    if (hasExplicitSeek) {
      ostPendingSeekSec = seekSec;
    } else {
      ostPendingSeekSec = 0;
      ostSavedDuration = 0;
    }
    ensureOstAudio();
    const curDeck = ostDecks[ostActiveDeckIdx];
    const mySeq = ++ostFadeSeq;
    clearTimeout(ostFadeTimer);

    const canDualCrossfade = Boolean(
      autoPlay &&
      useFade &&
      ostPlaying &&
      curDeck &&
      !curDeck.el.paused &&
      curDeck.el.src &&
      curDeck.el.src !== url &&
      !(opts && opts.isAutoRestore)
    );

    let targetDeck = curDeck;
    if (canDualCrossfade) {
      const oldDeck = curDeck;
      clearTimeout(oldDeck.fadeOutTimer);
      rampDeckMixGain(oldDeck, 0.0001, 1.15);
      oldDeck.fadeOutTimer = setTimeout(() => {
        if (ostDecks[ostActiveDeckIdx] !== oldDeck) {
          try { oldDeck.el.pause(); } catch {}
        }
      }, 1220);

      ostActiveDeckIdx = 1 - ostActiveDeckIdx;
      targetDeck = ostDecks[ostActiveDeckIdx];
      clearTimeout(targetDeck.fadeOutTimer);
      ostAudioEl = targetDeck.el;
      ostSourceNode = targetDeck.source;
    } else {
      const otherDeck = ostDecks[1 - ostActiveDeckIdx];
      if (otherDeck) {
        clearTimeout(otherDeck.fadeOutTimer);
        if (!otherDeck.el.paused) {
          try { otherDeck.el.pause(); } catch {}
        }
        rampDeckMixGain(otherDeck, 0.0001, 0.04);
      }
    }

    const audio = targetDeck.el;
    targetDeck.earlyCrossfaded = false;
    ostFadingOut = false;
    audio.preload = 'auto';
    if (audio.src !== url) {
      audio.src = url;
    } else if (hasExplicitSeek && audio.readyState >= 1 && Number.isFinite(audio.duration) && audio.duration > 1) {
      const targetSec = Math.max(0, Math.min(seekSec, Math.max(0, audio.duration - 1.5)));
      ostPendingSeekSec = 0;
      try { audio.currentTime = targetSec; } catch {}
    } else if (!hasExplicitSeek && audio.readyState >= 1) {
      try { audio.currentTime = 0; } catch {}
    }

    if (!autoPlay) {
      rampDeckMixGain(targetDeck, 1.0, 0.04);
      updateOstMediaSession();
      return;
    }

    const ctx = getAudioCtx();
    if (ctx && ctx.state === 'suspended') void ctx.resume();
    wireOstWebAudioGraph();
    const targetVol = getTargetOstVolume();
    if (canDualCrossfade) {
      applyOstAudioParams();
      rampDeckMixGain(targetDeck, 1.0, 1.15, 0.0001);
    } else {
      rampDeckMixGain(targetDeck, 1.0, 0.04, 1.0);
      if (useFade && targetVol > 0.005) {
        rampOstGain(targetVol, 0.28, 0.0001);
      } else {
        applyOstAudioParams();
      }
    }

    audio.play().then(() => {
      if (mySeq !== ostFadeSeq) return;
      ostPlaying = true;
      ostAutoResumePending = false;
      startAudioVisualizer();
      wakeCaustics(1800);
      updateOstMediaSession();
      void persistOstStateNow({
        trackFile: track.file,
        saveConfig: true,
        immediate: false,
        forcePlaying: true,
      });
      if (opts && opts.silent) {
        showToast(`OST ↻ ${track.title}${seekSec >= 2 ? ` (${fmtClock(seekSec)})` : ''}`);
      } else if (!(opts && opts.fromEarlyCrossfade)) {
        showToast(`OST: ${track.title}`);
      }
      renderMiniPlayer();
      updateMaskVisuals();
      if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
      if (isStudioOrHubVisible()) renderStudio();
    }).catch(() => {
      if (mySeq !== ostFadeSeq) return;
      ostPlaying = false;
      if (opts && opts.isAutoRestore) {
        ostAutoResumePending = true;
        armOstAutoResumeOnGesture();
        persistOstStateNow({ trackFile: track.file, saveConfig: false, forcePlaying: true, timeSec: seekSec });
      } else {
        showToast('Audio playback blocked — click Play again');
      }
      updateOstMediaSession();
      renderMiniPlayer();
      updateMaskVisuals();
      if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
      if (isStudioOrHubVisible()) renderStudio();
    });
  }

  function ostTogglePlay() {
    const tracks = getOstTracks();
    if (tracks.length === 0) return;
    const audio = ensureOstAudio();
    const cfg = currentState && currentState.config;
    const useFade = !cfg || cfg.ostCrossfade !== false;
    if (!audio.src) {
      const saved = readSavedOstState(cfg);
      const savedFile = (saved && saved.track) || (cfg && cfg.ostLastTrack);
      const found = savedFile ? tracks.findIndex((t) => t.file === savedFile) : ostTrackIdx;
      const seekSec = ostPendingSeekSec > 0 ? ostPendingSeekSec : (saved && saved.time > 0.5 ? saved.time : 0);
      ostPlayIndex(found >= 0 ? found : 0, true, seekSec > 0 ? { seekSec } : {});
      return;
    }
    if (ostPlaying && !audio.paused) {
      const mySeq = ++ostFadeSeq;
      clearTimeout(ostFadeTimer);
      ostPlaying = false;
      ostAutoResumePending = false;
      if (Number.isFinite(audio.currentTime) && audio.currentTime > 0) {
        ostPendingSeekSec = audio.currentTime;
      }
      if (useFade) {
        ostFadingOut = true;
        rampOstGain(0.0001, 0.18);
        ostFadeTimer = setTimeout(() => {
          if (mySeq !== ostFadeSeq) return;
          ostFadingOut = false;
          for (const d of ostDecks) {
            if (d && !d.el.paused) try { d.el.pause(); } catch {}
          }
          applyOstAudioParams();
        }, 190);
      } else {
        ostFadingOut = false;
        for (const d of ostDecks) {
          if (d && !d.el.paused) try { d.el.pause(); } catch {}
        }
      }
      updateOstMediaSession();
      void persistOstStateNow({ saveConfig: true, immediate: true, forcePlaying: false });
      renderMiniPlayer();
      updateMaskVisuals();
      if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
      if (isStudioOrHubVisible()) renderStudio();
    } else {
      const mySeq = ++ostFadeSeq;
      clearTimeout(ostFadeTimer);
      ostFadingOut = false;
      const ctx = getAudioCtx();
      if (ctx && ctx.state === 'suspended') void ctx.resume();
      if (ostPendingSeekSec > 0 && audio.readyState >= 1 && Number.isFinite(audio.duration) && audio.duration > 1) {
        const targetSec = Math.max(0, Math.min(ostPendingSeekSec, Math.max(0, audio.duration - 1.5)));
        ostPendingSeekSec = 0;
        try { audio.currentTime = targetSec; } catch {}
      }
      const targetVol = getTargetOstVolume();
      const activeDeck = ostDecks[ostActiveDeckIdx];
      if (activeDeck) rampDeckMixGain(activeDeck, 1.0, 0.04, 1.0);
      if (useFade && targetVol > 0.005) {
        rampOstGain(targetVol, 0.22, 0.0001);
      } else {
        applyOstAudioParams();
      }
      audio.play().then(() => {
        if (mySeq !== ostFadeSeq) return;
        ostPlaying = true;
        ostAutoResumePending = false;
        startAudioVisualizer();
        wakeCaustics(1800);
        triggerIslandEvent('music');
        updateOstMediaSession();
        void persistOstStateNow({ saveConfig: true, immediate: true, forcePlaying: true });
        renderMiniPlayer();
        updateMaskVisuals();
        if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
        if (isStudioOrHubVisible()) renderStudio();
      }).catch(() => {});
    }
  }

  function ostToggleMuffle() {
    ostMuffled = !ostMuffled;
    applyOstAudioParams();
    void savePatch({ ostMuffled }, true);
    showToast(ostMuffled ? 'OST: Club Muffle ON' : 'OST: Full Spectrum');
    renderMiniPlayer();
    if (isStudioOrHubVisible()) renderStudio();
  }

  function ostToggleShuffle() {
    ostShuffle = !ostShuffle;
    void savePatch({ ostShuffle }, true);
    showToast(ostShuffle ? 'OST: Shuffle ON' : 'OST: Sequential');
    renderMiniPlayer();
    if (isStudioOrHubVisible()) renderStudio();
  }

  function ostToggleRepeatOne() {
    ostRepeatOne = !ostRepeatOne;
    void savePatch({ ostRepeatOne }, true);
    showToast(ostRepeatOne ? 'OST: Loop 1 ON' : 'OST: Loop 1 OFF');
    renderMiniPlayer();
    if (isStudioOrHubVisible()) renderStudio();
  }

  function ostToggleFavorite(trackFile) {
    const file = String(trackFile || '').trim();
    if (!file) return;
    if (ostFavoritesSet.has(file)) {
      ostFavoritesSet.delete(file);
    } else {
      ostFavoritesSet.add(file);
    }
    const nextArr = Array.from(ostFavoritesSet);
    const patch = { ostFavorites: nextArr };
    if (ostFavOnly && nextArr.length === 0) {
      ostFavOnly = false;
      patch.ostFavOnly = false;
    }
    void savePatch(patch, true);
    showToast(ostFavoritesSet.has(file) ? 'Трек добавлен в Избранное' : 'Трек убран из Избранного');
    if (isStudioOrHubVisible()) renderStudio();
  }

  function ostToggleFavOnly() {
    if (!ostFavOnly && ostFavoritesSet.size === 0) {
      showToast('Сначала отметь любимые треки звёздочкой');
      return;
    }
    ostFavOnly = !ostFavOnly;
    void savePatch({ ostFavOnly }, true);
    showToast(ostFavOnly ? `OST: Только Избранное (${ostFavoritesSet.size})` : 'OST: Все треки');
    if (isStudioOrHubVisible()) renderStudio();
  }

  function bindCurrentTrackToMask(maskKeyOverride = '') {
    const cfg = currentState && currentState.config;
    if (!cfg) return;
    const maskKey = maskKeyOverride || cfg.hmMask || 'richard';
    const maskDef = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
    const tracks = getOstTracks();
    const curTrack = tracks[ostTrackIdx];
    if (!curTrack || !curTrack.file) {
      showToast('Нет выбранного трека для привязки');
      return;
    }
    const nextMap = { ...(cfg.ostMaskTracks && typeof cfg.ostMaskTracks === 'object' ? cfg.ostMaskTracks : {}) };
    if (nextMap[maskKey] === curTrack.file) {
      delete nextMap[maskKey];
      void savePatch({ ostMaskTracks: nextMap }, true);
      showToast(`Отвязан трек от маски ${maskDef.label}`);
    } else {
      nextMap[maskKey] = curTrack.file;
      void savePatch({ ostMaskTracks: nextMap }, true);
      showToast(`Привязан к ${maskDef.label}: ${curTrack.title}`);
    }
  }

  function applyBoundTrackForMask(maskKey, fallbackFile = '') {
    const cfg = currentState && currentState.config;
    if (!cfg || cfg.ostAutoBindTrack === false) return;
    const map = (cfg.ostMaskTracks && typeof cfg.ostMaskTracks === 'object') ? cfg.ostMaskTracks : {};
    const targetFile = fallbackFile || map[maskKey] || '';
    if (!targetFile) return;
    const tracks = getOstTracks();
    const idx = tracks.findIndex((t) => t.file === targetFile);
    if (idx < 0 || idx === ostTrackIdx) return;
    if (ostPlaying) {
      ostPlayIndex(idx, true);
    } else {
      ostTrackIdx = idx;
      ostPendingSeekSec = 0;
      ostSavedDuration = 0;
      lastAppliedOstTrackCfg = targetFile;
      persistOstStateNow({ trackFile: targetFile, saveConfig: false, forcePlaying: false, timeSec: 0 });
      updateOstMediaSession();
      renderMiniPlayer();
      if (isStudioOrHubVisible()) renderStudio();
    }
  }

  function toggleFocusMode() {
    const cfg = currentState && currentState.config;
    if (!cfg) return;
    const entering = !cfg.focusMode;
    if (entering) {
      const snapshot = {
        textStyle: cfg.textStyle,
        hotlineSway: cfg.hotlineSway,
        hmTextJitter: cfg.hmTextJitter,
        trailMode: cfg.trailMode,
        typingFx: cfg.typingFx,
        hmCombo: cfg.hmCombo,
        hmVhs: cfg.hmVhs,
        hmStageClear: cfg.hmStageClear,
        hmBpmPulse: cfg.hmBpmPulse,
        hmReticle: cfg.hmReticle,
        hmShake: cfg.hmShake,
        hmScanlines: cfg.hmScanlines,
        hmScorePopups: cfg.hmScorePopups,
        hmPalmParallax: cfg.hmPalmParallax,
        webglCaustics: cfg.webglCaustics,
        soundPack: cfg.soundPack,
        uiSounds: cfg.uiSounds,
        ostMuffled: Boolean(cfg.ostMuffled),
      };
      if (ostPlaying) { ostFocusMuffled = true; applyOstAudioParams(); }
      void savePatch({
        focusMode: true,
        focusSnapshot: snapshot,
        textStyle: 'clean',
        hotlineSway: false,
        hmTextJitter: false,
        trailMode: 'off',
        typingFx: false,
        hmCombo: false,
        hmVhs: false,
        hmStageClear: false,
        hmBpmPulse: false,
        hmReticle: false,
        hmShake: false,
        hmScanlines: false,
        hmScorePopups: false,
        hmPalmParallax: false,
        webglCaustics: false,
        soundPack: 'off',
        uiSounds: false,
      }, true);
      showToast('FOCUS MODE ON (Ctrl+Shift+H to exit)');
      triggerIslandEvent('focus');
      if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
    } else {
      const snap = (cfg.focusSnapshot && typeof cfg.focusSnapshot === 'object') ? cfg.focusSnapshot : {
        textStyle: 'hotline', hotlineSway: true, hmTextJitter: true, trailMode: 'fluid', typingFx: true,
        hmCombo: true, hmVhs: true, hmStageClear: true, hmBpmPulse: true,
        hmReticle: false, hmShake: true, hmScanlines: false, hmScorePopups: true, hmPalmParallax: false,
        webglCaustics: true,
        soundPack: 'velvet', uiSounds: true,
        ostMuffled: Boolean(cfg.ostMuffled),
      };
      ostFocusMuffled = false;
      ostMuffled = Boolean(snap.ostMuffled);
      applyOstAudioParams();
      void savePatch({ ...snap, focusMode: false }, true);
      showToast('HOTLINE MODE RESTORED');
      triggerIslandEvent('clear');
      if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
    }
  }

  function saveProfileSlot(slotNum) {
    const cfg = currentState && currentState.config;
    if (!cfg) return;
    const profiles = { ...(cfg.profiles && typeof cfg.profiles === 'object' ? cfg.profiles : {}) };
    const snap = {};
    for (const k of SLOT_KEYS) {
      if (cfg[k] !== undefined) snap[k] = cfg[k];
    }
    const existingName = (profiles[slotNum] && profiles[slotNum].name) || (DEFAULT_PROFILES[slotNum] && DEFAULT_PROFILES[slotNum].name) || `Slot ${slotNum}`;
    profiles[slotNum] = { name: existingName, data: snap, savedAt: Date.now() };
    void savePatch({ profiles, activeSlot: slotNum }, true);
    showToast(`Saved Slot ${slotNum}: ${existingName}`);
  }

  function loadProfileSlot(slotNum) {
    const cfg = currentState && currentState.config;
    if (!cfg) return;
    const profiles = (cfg.profiles && typeof cfg.profiles === 'object') ? cfg.profiles : {};
    const entry = profiles[slotNum] || DEFAULT_PROFILES[slotNum];
    if (!entry || !entry.data) return;
    const slotTrack = entry.data.ostLastTrack || '';
    const slotMask = entry.data.hmMask || cfg.hmMask || 'richard';
    const patchData = { ...entry.data };
    delete patchData.ostLastTrack;
    void savePatch({ ...patchData, activeSlot: slotNum, focusMode: false, enabled: true }, true).then(() => {
      applyBoundTrackForMask(slotMask, slotTrack);
      updateOstMediaSession();
    });
    triggerVhsSwitch(`SLOT ${slotNum}: ${entry.name}`);
    showToast(`Loaded Slot ${slotNum}: ${entry.name}`);
  }

  // --- Slot Spring Wipe Preview ("Before / After" Diagonal Curtain, Zero Disk Writes) ---
  let slotWipeActiveNum = 0;
  let slotWipeRaf = 0;
  let slotWipePendingX = -1;
  let slotWipeCloseTimer = 0;

  function applySlotWipeGeometry(el, clientX) {
    const vw = Math.max(1, window.innerWidth || 1280);
    const pct = Math.max(4, Math.min(96, (clientX / vw) * 100));
    const skewPct = 4.2;
    const topPct = Math.max(0, Math.min(100, pct + skewPct));
    const botPct = Math.max(0, Math.min(100, pct - skewPct));
    el.style.setProperty('--wipe-pct', `${pct.toFixed(2)}%`);
    el.style.setProperty('--wipe-top', `${topPct.toFixed(2)}%`);
    el.style.setProperty('--wipe-bot', `${botPct.toFixed(2)}%`);
  }

  function startSlotWipePreview(slotNum, initialClientX = -1) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    const profiles = (cfg.profiles && typeof cfg.profiles === 'object') ? cfg.profiles : {};
    const entry = profiles[slotNum] || DEFAULT_PROFILES[slotNum];
    if (!entry || !entry.data) return;

    clearTimeout(slotWipeCloseTimer);
    slotWipeActiveNum = slotNum;
    const d = entry.data;
    const presetKey = d.preset || cfg.preset || 'aurora-glass';
    const preset = PRESETS[presetKey] || PRESETS['aurora-glass'];
    const maskKey = d.hmMask || cfg.hmMask || 'richard';
    const maskDef = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
    const maskSrc = getHmSprite(`mask_${maskKey}`);
    const scrim = Number(d.scrimOpacity ?? cfg.scrimOpacity ?? 0.30);
    const c1 = maskDef.sparkA || preset.accent || '#ff2a85';
    const c2 = maskDef.sparkB || '#00f5ff';

    let mediaHtml = '';
    const slotMode = d.mode || cfg.mode || 'hybrid';
    const slotMedia = d.mediaFile || '';
    const slotMediaType = d.mediaType || '';
    if (slotMode !== 'liquid' && slotMedia && slotMediaType !== 'video') {
      const mUrl = resolveOstUrl(slotMedia);
      if (mUrl) {
        const mBlur = Number(d.mediaBlur ?? cfg.mediaBlur ?? 14);
        const mOp = Number(d.mediaOpacity ?? cfg.mediaOpacity ?? 0.78);
        const mBr = Number(d.mediaBrightness ?? cfg.mediaBrightness ?? 0.85);
        const mSat = Number(d.mediaSaturation ?? cfg.mediaSaturation ?? 1.25);
        mediaHtml = `<img class="lbg-wipe-media" src="${escHtml(mUrl)}" alt="" style="opacity:${mOp};filter:blur(${mBlur}px) saturate(${mSat}) brightness(${mBr});" />`;
      }
    }

    let wrap = document.getElementById(SLOT_WIPE_ID);
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = SLOT_WIPE_ID;
      wrap.dataset.lbgOwned = '1';
      document.body.appendChild(wrap);
    }
    wrap.classList.remove('closing');
    wrap.style.setProperty('--wipe-c1', c1);
    wrap.style.setProperty('--wipe-c2', c2);

    wrap.innerHTML = `
      <div class="lbg-wipe-pane">
        <div class="lbg-wipe-base" style="background:${preset.base};"></div>
        ${mediaHtml}
        <div class="lbg-wipe-orb o1" style="background:${preset.orbs[0] || ''};"></div>
        <div class="lbg-wipe-orb o2" style="background:${preset.orbs[1] || ''};"></div>
        <div class="lbg-wipe-orb o3" style="background:${preset.orbs[2] || ''};"></div>
        ${d.hmScanlines ? '<div class="lbg-wipe-scan"></div>' : ''}
        <div class="lbg-wipe-scrim" style="background:rgba(6, 8, 15, ${scrim.toFixed(2)});"></div>
        <div class="lbg-wipe-tint"></div>
        <div class="lbg-wipe-badge">
          ${maskSrc ? `<img src="${maskSrc}" alt="" />` : ''}
          <div class="lbg-wipe-meta">
            <span class="lbg-wipe-slot">PEEK SLOT #${slotNum} &bull; ${escHtml(entry.name || `Slot ${slotNum}`)}</span>
            <span class="lbg-wipe-sub">${escHtml(maskDef.label)} // ${escHtml(preset.label)} // ${escHtml((d.textStyle || 'hotline').toUpperCase())}</span>
          </div>
        </div>
      </div>
      <div class="lbg-wipe-curr-tag">ТЕКУЩИЙ ВИД</div>
      <div class="lbg-wipe-laser"></div>
    `;

    const startX = initialClientX >= 0 ? initialClientX : (prevMouse.x >= 0 ? prevMouse.x : (window.innerWidth || 1280) * 0.48);
    applySlotWipeGeometry(wrap, startX);
    requestAnimationFrame(() => wrap.classList.add('open'));
    playKeySound('ui');
  }

  function updateSlotWipePosition(clientX) {
    if (!slotWipeActiveNum) return;
    slotWipePendingX = clientX;
    if (slotWipeRaf) return;
    slotWipeRaf = requestAnimationFrame(() => {
      slotWipeRaf = 0;
      if (!slotWipeActiveNum || slotWipePendingX < 0) return;
      const wrap = document.getElementById(SLOT_WIPE_ID);
      if (wrap) applySlotWipeGeometry(wrap, slotWipePendingX);
    });
  }

  function stopSlotWipePreview() {
    if (!slotWipeActiveNum) return;
    slotWipeActiveNum = 0;
    slotWipePendingX = -1;
    if (slotWipeRaf) {
      cancelAnimationFrame(slotWipeRaf);
      slotWipeRaf = 0;
    }
    const wrap = document.getElementById(SLOT_WIPE_ID);
    if (!wrap) return;
    wrap.classList.add('closing');
    wrap.style.setProperty('--wipe-pct', '106%');
    wrap.style.setProperty('--wipe-top', '110%');
    wrap.style.setProperty('--wipe-bot', '102%');
    clearTimeout(slotWipeCloseTimer);
    slotWipeCloseTimer = setTimeout(() => {
      const cur = document.getElementById(SLOT_WIPE_ID);
      if (cur && !slotWipeActiveNum) {
        cur.classList.remove('open', 'closing');
        cur.remove();
      }
    }, 280);
  }

  function ensureBaseStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      :root {
        --lbg-media-blur: 14px;
        --lbg-media-opacity: 0.78;
        --lbg-media-scale: 1.06;
        --lbg-media-bright: 0.85;
        --lbg-media-sat: 1.25;
        --lbg-glass-blur: 18px;
        --lbg-glass-sat: 1.55;
        --lbg-surface-opacity: 0.48;
        --lbg-scrim-opacity: 0.30;
        --lbg-iridescence: 0.72;
        --lbg-anim-dur: 20s;
        --lbg-chat-font: 16px;
        --lbg-accent: #68d4ff;
      }

      html.ag-lbg-enabled,
      html.ag-lbg-enabled body {
        background: transparent !important;
        background-color: transparent !important;
      }

      /* Seamless full-bleed chat canvas: kill opaque bottom/top scroll-fade shelves & main body frame seam! */
      html.ag-lbg-enabled [data-main-content-body="true"],
      html.ag-lbg-enabled [data-testid="conversation-view"] {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled [data-main-content-body="true"] .pointer-events-none.bottom-0,
      html.ag-lbg-enabled [data-main-content-body="true"] .pointer-events-none.top-0,
      html.ag-lbg-enabled [data-testid="conversation-view"] .pointer-events-none.bottom-0,
      html.ag-lbg-enabled [data-testid="conversation-view"] .pointer-events-none.top-0 {
        background: transparent !important;
        background-image: none !important;
        opacity: 0 !important;
      }

      html.ag-lbg-enabled [data-ag-lbg-surface="clear"] {
        background-color: transparent !important;
        background-image: none !important;
      }

      /* Left sidebar: frosted Liquid Glass tint WITHOUT per-frame GPU backdrop-filter (wallpaper behind is already blurred -> frees ~60% GPU every frame!) */
      html.ag-lbg-enabled [data-ag-lbg-surface="panel"] {
        background: linear-gradient(180deg, rgba(var(--ag-lbg-rgb, 18, 14, 28), calc(var(--lbg-surface-opacity) + 0.08)) 0%, rgba(var(--ag-lbg-rgb, 14, 12, 24), calc(var(--lbg-surface-opacity) + 0.14)) 100%) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10), inset -1px 0 0 rgba(255, 255, 255, 0.07);
      }
      /* Keep native sidebar sticky headers clean (never solid black!) */
      html.ag-lbg-enabled [data-ag-lbg-surface="sidebar-sticky"] {
        background-color: transparent !important;
        background-image: none !important;
      }

      /* Secondary panes & inner cards: crisp frosted tint with ZERO stacked backdrop-filter = locked 144fps! */
      html.ag-lbg-enabled [data-ag-lbg-surface="subtle"] {
        background-color: rgba(var(--ag-lbg-rgb, 18, 20, 28), calc(var(--lbg-surface-opacity) * 0.62)) !important;
        border: 1px solid rgba(255, 255, 255, 0.08) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
      }

      /* Clean text selection over multi-layer Hotline 3D text-shadow & liquid gradient fills */
      html.ag-lbg-enabled ::selection {
        background: rgba(0, 245, 255, 0.28) !important;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        -webkit-text-stroke: 0 transparent !important;
        text-shadow: none !important;
      }

      /* Isolate chat turns cleanly without scroll-height jumps or broken drag-selection */
      html.ag-lbg-enabled [data-testid="agent-response"] {
        contain: layout style;
      }

      /* REAL Chat & Composer Font Scaling (14px - 26px) + Dynamic Living Readability */
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"],
      html.ag-lbg-enabled [data-testid="agent-response"] p,
      html.ag-lbg-enabled [data-testid="agent-response"] li,
      html.ag-lbg-enabled [data-testid="agent-response"] blockquote,
      html.ag-lbg-enabled [class*="prose"] p,
      html.ag-lbg-enabled [class*="prose"] li,
      html.ag-lbg-enabled [class*="markdown"] p,
      html.ag-lbg-enabled [class*="markdown"] li {
        font-size: var(--lbg-chat-font) !important;
        line-height: 1.62 !important;
        letter-spacing: 0.01em;
        color: rgba(244, 247, 255, 0.96);
        text-shadow: 0 1px 8px rgba(0, 0, 0, 0.82), 0 0 2px rgba(0, 0, 0, 0.9);
      }
      /* Crisp zero-shadow composer typing (avoids per-keystroke blurred glyph re-rasterization!) */
      html.ag-lbg-enabled .ag-lbg-composer-card textarea,
      html.ag-lbg-enabled .ag-lbg-composer-card [contenteditable="true"] {
        font-size: var(--lbg-chat-font) !important;
        line-height: 1.62 !important;
        letter-spacing: 0.01em;
        color: rgba(246, 249, 255, 0.98);
        text-shadow: none !important;
      }

      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"]:hover {
        color: #ffffff;
        text-shadow:
          0 0 14px color-mix(in srgb, var(--lbg-accent) 28%, transparent),
          0 1px 8px rgba(0, 0, 0, 0.88);
      }

      /* Inline code chips inside chat & markdown tables: Liquid Glass neon pills (never split a pill in half across lines!) */
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] code:not(pre code),
      html.ag-lbg-enabled [data-markdown-root] code:not(pre code),
      html.ag-lbg-enabled .agy-md-table code:not(pre code),
      html.ag-lbg-enabled table.md-table-el code:not(pre code),
      html.ag-lbg-enabled table.md-table-modal-el code:not(pre code) {
        display: inline-block !important;
        max-width: 100% !important;
        vertical-align: baseline !important;
        line-height: 1.38 !important;
        overflow-wrap: anywhere !important;
        box-decoration-break: clone !important;
        -webkit-box-decoration-break: clone !important;
        font-size: calc(var(--lbg-chat-font) * 0.88) !important;
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(16, 26, 48, 0.76), rgba(32, 16, 48, 0.72)) !important;
        color: #7ef9ff !important;
        -webkit-text-fill-color: #7ef9ff !important;
        border: 1px solid rgba(104, 212, 255, 0.36) !important;
        border-radius: 7px !important;
        padding: 1px 6px !important;
        --tw-ring-shadow: 0 0 #0000 !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
        text-shadow: 0 0 8px rgba(0, 245, 255, 0.45) !important;
        transition: border-color 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      html.ag-lbg-enabled :is(td, th) code:not(pre code) {
        font-size: 0.88em !important;
        line-height: 1.32 !important;
        padding: 0.5px 5.5px !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] code:not(pre code):hover,
      html.ag-lbg-enabled [data-markdown-root] code:not(pre code):hover,
      html.ag-lbg-enabled .agy-md-table code:not(pre code):hover,
      html.ag-lbg-enabled table.md-table-el code:not(pre code):hover,
      html.ag-lbg-enabled table.md-table-modal-el code:not(pre code):hover {
        border-color: rgba(255, 64, 150, 0.68) !important;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.38), 0 0 10px rgba(255, 42, 133, 0.28) !important;
      }

      /* Inline file links & context mentions inside chat (JS main_hook.js, PY liquid_bg_mcp.py, etc.): Liquid Glass Miami pills */
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill,
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] .inline-pill {
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(30, 16, 52, 0.78) 0%, rgba(14, 28, 52, 0.74) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 38%, rgba(104, 212, 255, 0.44)) !important;
        border-bottom-style: solid !important;
        border-radius: 7px !important;
        padding: 1px 7px 1px 5px !important;
        margin: 0 1px !important;
        box-decoration-break: clone !important;
        -webkit-box-decoration-break: clone !important;
        color: #eef9ff !important;
        -webkit-text-fill-color: #eef9ff !important;
        font-size: calc(var(--lbg-chat-font) * 0.90) !important;
        line-height: 1.38 !important;
        font-weight: 600 !important;
        text-decoration: none !important;
        box-shadow:
          0 2px 10px rgba(0, 0, 0, 0.34),
          inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
        text-shadow: 0 1px 5px rgba(0, 0, 0, 0.76), 0 0 8px rgba(0, 245, 255, 0.26) !important;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, background-image 0.16s ease, color 0.16s ease !important;
      }
      html.ag-lbg-enabled :is(h1, h2, h3, h4, h5, h6) .inline-pill {
        font-size: 0.92em !important;
      }
      html.ag-lbg-enabled :is(td, th) .inline-pill {
        font-size: 0.90em !important;
        line-height: 1.32 !important;
        padding: 0.5px 6px 0.5px 4.5px !important;
      }
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill svg,
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill img,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill svg,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill img {
        filter: drop-shadow(0 0 4px rgba(0, 0, 0, 0.65));
      }
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill .text-muted-foreground,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill .text-muted-foreground {
        color: rgba(126, 249, 255, 0.80) !important;
        -webkit-text-fill-color: rgba(126, 249, 255, 0.80) !important;
      }
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill:hover,
      html.ag-lbg-enabled bdi.context-scope-mention .inline-pill[data-popup-open],
      html.ag-lbg-enabled [data-markdown-root] .inline-pill:hover,
      html.ag-lbg-enabled [data-markdown-root] .inline-pill[data-popup-open],
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] .inline-pill:hover {
        background-image: linear-gradient(135deg, rgba(255, 42, 133, 0.30) 0%, rgba(120, 46, 198, 0.28) 52%, rgba(0, 245, 255, 0.26) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 78%, rgba(255, 42, 133, 0.52)) !important;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        box-shadow:
          0 0 14px rgba(0, 245, 255, 0.36),
          0 0 10px rgba(255, 42, 133, 0.28),
          inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.50) !important;
      }

      /* Markdown Tables (.agy-md-table / .md-table-frame / table.md-table-el): pure-CSS Liquid Glass × Hotline Miami (ZERO backdrop-filter per cell = locked 144fps!) */
      html.ag-lbg-enabled .agy-md-table,
      html.ag-lbg-enabled .md-table-frame {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.065) 0%, rgba(255, 255, 255, 0.01) 24%, transparent 100%),
          linear-gradient(135deg, rgba(11, 16, 34, 0.64) 0%, rgba(26, 12, 42, 0.60) 54%, rgba(10, 24, 40, 0.62) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.16)) !important;
        border-radius: 13px !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.36),
          0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 11%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease;
      }
      html.ag-lbg-enabled .agy-md-table:hover,
      html.ag-lbg-enabled .md-table-frame:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 42, 133, 0.30)) !important;
        box-shadow:
          0 12px 32px rgba(0, 0, 0, 0.42),
          0 0 22px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
      }
      html.ag-lbg-enabled table.md-table-el,
      html.ag-lbg-enabled table.md-table-modal-el,
      html.ag-lbg-enabled [data-markdown-root] table {
        background: transparent !important;
        color: rgba(244, 247, 255, 0.95) !important;
      }
      html.ag-lbg-enabled table.md-table-el > thead > tr > th,
      html.ag-lbg-enabled [data-markdown-root] table > thead > tr > th {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.015) 60%, transparent 100%),
          linear-gradient(115deg, rgba(22, 30, 62, 0.82) 0%, rgba(46, 16, 62, 0.78) 54%, rgba(12, 36, 56, 0.80) 100%) !important;
        color: #f0f9ff !important;
        font-weight: 700 !important;
        font-size: calc(var(--lbg-chat-font) * 0.88) !important;
        line-height: 1.42 !important;
        letter-spacing: 0.015em;
        text-shadow:
          0 1px 6px rgba(0, 0, 0, 0.82),
          0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent) !important;
        border-color: rgba(126, 249, 255, 0.16) !important;
        border-bottom: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 44%, rgba(255, 42, 133, 0.36)) !important;
      }
      html.ag-lbg-enabled table.md-table-modal-el > thead > tr > th {
        background-color: rgba(16, 20, 42, 0.94) !important;
        background-image: linear-gradient(115deg, rgba(22, 30, 62, 0.94) 0%, rgba(44, 16, 60, 0.92) 54%, rgba(12, 34, 54, 0.94) 100%) !important;
        color: #f0f9ff !important;
        font-weight: 700 !important;
        font-size: calc(var(--lbg-chat-font) * 0.90) !important;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.82) !important;
        border-color: rgba(126, 249, 255, 0.18) !important;
        border-bottom: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 42, 133, 0.36)) !important;
      }
      html.ag-lbg-enabled table.md-table-el > tbody > tr > td,
      html.ag-lbg-enabled table.md-table-modal-el > tbody > tr > td,
      html.ag-lbg-enabled [data-markdown-root] table > tbody > tr > td {
        background-color: transparent !important;
        background-image: none !important;
        color: rgba(244, 247, 255, 0.94) !important;
        font-size: calc(var(--lbg-chat-font) * 0.90) !important;
        line-height: 1.54 !important;
        vertical-align: top;
        border-color: rgba(126, 249, 255, 0.13) !important;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.78);
        transition: background-color 0.14s ease, color 0.14s ease;
      }
      html.ag-lbg-enabled table.md-table-el > tbody > tr:nth-child(even) > td,
      html.ag-lbg-enabled table.md-table-modal-el > tbody > tr:nth-child(even) > td,
      html.ag-lbg-enabled [data-markdown-root] table > tbody > tr:nth-child(even) > td {
        background-color: rgba(255, 255, 255, 0.028) !important;
      }
      html.ag-lbg-enabled table.md-table-el > tbody > tr:hover > td,
      html.ag-lbg-enabled table.md-table-modal-el > tbody > tr:hover > td,
      html.ag-lbg-enabled [data-markdown-root] table > tbody > tr:hover > td {
        background-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 10%, rgba(255, 42, 133, 0.07)) !important;
        color: #ffffff !important;
      }
      html.ag-lbg-enabled table.md-table-el strong,
      html.ag-lbg-enabled table.md-table-modal-el strong {
        color: #ffffff !important;
        font-weight: 700;
      }
      html.ag-lbg-enabled .md-table-action-btn {
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(16, 24, 48, 0.86), rgba(36, 14, 52, 0.84)) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, rgba(255, 255, 255, 0.22)) !important;
        border-radius: 7px !important;
        color: #dff6ff !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, color 0.16s ease, background-image 0.16s ease !important;
      }
      html.ag-lbg-enabled .md-table-action-btn:hover {
        background-image: linear-gradient(135deg, rgba(255, 42, 133, 0.34), rgba(0, 245, 255, 0.30)) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 80%, #ffffff) !important;
        color: #ffffff !important;
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      }
      html.ag-lbg-enabled .md-table-scroll::-webkit-scrollbar-thumb,
      html.ag-lbg-enabled .md-table-modal-scroll::-webkit-scrollbar-thumb {
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.56), rgba(0, 245, 255, 0.62)) !important;
      }
      html.ag-lbg-enabled .md-table-scroll::-webkit-scrollbar-thumb:hover,
      html.ag-lbg-enabled .md-table-modal-scroll::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.84), rgba(0, 245, 255, 0.88)) !important;
      }

      /* Floating scroll-to-bottom button (.agy-scroll-bottom) in Liquid Glass Miami style */
      html.ag-lbg-enabled body[data-agy-theme] .agy-scroll-bottom,
      html.ag-lbg-enabled .agy-scroll-bottom {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 50%, transparent 100%),
          linear-gradient(135deg, rgba(16, 22, 46, 0.86), rgba(38, 14, 54, 0.86)) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 52%, rgba(255, 255, 255, 0.24)) !important;
        color: #e8f8ff !important;
        box-shadow:
          0 8px 22px rgba(0, 0, 0, 0.44),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      }
      html.ag-lbg-enabled body[data-agy-theme] .agy-scroll-bottom:hover,
      html.ag-lbg-enabled .agy-scroll-bottom:hover {
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.04) 50%, transparent 100%),
          linear-gradient(135deg, rgba(255, 42, 133, 0.44), rgba(0, 245, 255, 0.38)) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 82%, #ffffff) !important;
        color: #ffffff !important;
        box-shadow:
          0 10px 26px rgba(0, 0, 0, 0.50),
          0 0 22px color-mix(in srgb, var(--hm-c2, #00f5ff) 40%, transparent),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 30%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.44) !important;
      }
      html.ag-lbg-enabled [data-testid="scroll-to-bottom-unread-badge"] {
        background: linear-gradient(135deg, #ff2a85, #c026d3) !important;
        color: #ffffff !important;
        border: 1px solid rgba(255, 255, 255, 0.32) !important;
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.60) !important;
      }

      /* === FIRST-PAINT LIQUID GLASS MIAMI FOR ALL NATIVE ANTIGRAVITY CHAT CARDS === */
      /* 1. Worked-for toggle button, Hook/Tool/Running rows, Tool groups, Step plans — single clean glass card (zero nested double boxes!) */
      html.ag-lbg-enabled [data-testid="worked-for-collapsible"],
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(125deg, rgba(14, 20, 36, 0.50) 0%, rgba(26, 15, 42, 0.48) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, rgba(255, 255, 255, 0.14)) !important;
        border-radius: 11px !important;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
        transition: border-color 0.16s ease, box-shadow 0.16s ease, background-image 0.16s ease !important;
      }
      html.ag-lbg-enabled [data-testid="worked-for-collapsible"]:hover,
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"]:hover {
        background-image: linear-gradient(125deg, rgba(16, 26, 46, 0.68) 0%, rgba(32, 18, 50, 0.66) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 56%, rgba(255, 255, 255, 0.24)) !important;
        box-shadow:
          0 6px 20px rgba(0, 0, 0, 0.34),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"] > *,
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"]:hover > * {
        background-color: transparent !important;
        background-image: none !important;
      }

      /* Hook Json PreInvocation / Running ... / Ran ... / Tool Group cards */
      html.ag-lbg-enabled [data-testid="system-message-row"] > div,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.01) 44%, rgba(0, 0, 0, 0.05) 100%),
          linear-gradient(132deg, rgba(14, 20, 36, 0.46) 0%, rgba(28, 14, 44, 0.44) 54%, rgba(10, 26, 40, 0.46) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 26%, rgba(255, 255, 255, 0.14)) !important;
        border-radius: 13px !important;
        box-shadow:
          0 6px 20px rgba(0, 0, 0, 0.28),
          inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
        overflow: hidden;
        transition: border-color 0.16s ease, box-shadow 0.16s ease !important;
      }
      html.ag-lbg-enabled [data-testid="system-message-row"] > div:hover,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"]:hover {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 48%, rgba(0, 245, 255, 0.36)) !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.36),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      }

      /* Hotline Miami x Liquid Glass Mission Checklist ([data-testid="step-plan"]) */
      @keyframes agLbgStepSweep {
        0% { background-position: 180% 0, 0 0; }
        100% { background-position: -80% 0, 0 0; }
      }
      html.ag-lbg-enabled [data-testid="step-plan"] {
        position: relative !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
        background-color: transparent !important;
        background-image:
          linear-gradient(135deg, transparent 42%, rgba(235, 244, 255, 0.72) 44%, rgba(235, 244, 255, 0.72) 56%, transparent 58%),
          linear-gradient(45deg, transparent 42%, rgba(235, 244, 255, 0.72) 44%, rgba(235, 244, 255, 0.72) 56%, transparent 58%),
          linear-gradient(rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.08)),
          linear-gradient(180deg, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.015) 100%),
          linear-gradient(135deg, rgba(12, 16, 28, 0.64) 0%, rgba(20, 14, 34, 0.58) 54%, rgba(10, 20, 32, 0.62) 100%) !important;
        background-size: 5px 5px, 5px 5px, 100% 1px, 100% 34px, 100% 100% !important;
        background-position: right 16px top 14px, right 12px top 14px, 0 34px, 0 0, 0 0 !important;
        background-repeat: no-repeat !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        border-radius: 13px !important;
        padding: 40px 10px 8px 10px !important;
        margin: 6px 0 !important;
        cursor: pointer !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.30),
          inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
        overflow: hidden !important;
        transition:
          padding 0.24s cubic-bezier(0.22, 1.1, 0.36, 1),
          border-color 0.20s ease,
          box-shadow 0.22s ease,
          transform 0.18s ease !important;
      }
      /* Default collapsed state: ultra-sleek 1-line glass HUD capsule */
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"] {
        width: fit-content !important;
        min-width: min(100%, 240px) !important;
        max-width: 100% !important;
        padding: 0 36px 0 14px !important;
        min-height: 32px !important;
        border-radius: 999px !important;
        background-image:
          linear-gradient(45deg, transparent 42%, rgba(235, 244, 255, 0.72) 44%, rgba(235, 244, 255, 0.72) 56%, transparent 58%),
          linear-gradient(135deg, transparent 42%, rgba(235, 244, 255, 0.72) 44%, rgba(235, 244, 255, 0.72) 56%, transparent 58%),
          linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.015) 48%, rgba(0, 0, 0, 0.06) 100%),
          linear-gradient(135deg, rgba(12, 16, 28, 0.68) 0%, rgba(22, 14, 36, 0.62) 54%, rgba(10, 20, 34, 0.66) 100%) !important;
        background-size: 5px 5px, 5px 5px, 100% 100%, 100% 100% !important;
        background-position: right 16px center, right 12px center, 0 0, 0 0 !important;
        background-repeat: no-repeat !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"]:hover {
        transform: translateY(-1px);
        box-shadow:
          0 10px 26px rgba(0, 0, 0, 0.36),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"] > * {
        max-height: 0 !important;
        opacity: 0 !important;
        margin: 0 !important;
        padding-top: 0 !important;
        padding-bottom: 0 !important;
        border-width: 0 !important;
        overflow: hidden !important;
        pointer-events: none !important;
        transition: max-height 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.14s ease !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"] > * {
        max-height: 520px !important;
        opacity: 1 !important;
        transition: max-height 0.30s cubic-bezier(0.22, 1.05, 0.36, 1), opacity 0.20s ease 0.03s !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"] ul,
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"] ol,
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"] > div:not([data-ag-step-state]) {
        display: flex !important;
        flex-direction: column !important;
        gap: 2px !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      /* Header line via ::before (zero React DOM mutation!) */
      html.ag-lbg-enabled [data-testid="step-plan"]::before {
        content: attr(data-ag-plan-hud);
        position: absolute;
        top: 0;
        left: 0;
        right: 32px;
        height: 34px;
        display: flex;
        align-items: center;
        padding: 0 14px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.05em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        color: color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, #f2f7ff);
        text-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent);
        pointer-events: none;
        z-index: 2;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"]::before {
        height: 32px;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="1"]::before {
        content: attr(data-ag-plan-open-hud);
      }
      /* Progress neon rail: cleanly sits along the header divider when expanded, or inset inside the pill when collapsed */
      html.ag-lbg-enabled [data-testid="step-plan"]::after {
        content: "";
        position: absolute;
        top: 33px;
        bottom: auto;
        left: 0;
        height: 2px;
        width: var(--ag-plan-pct, 0%);
        background: linear-gradient(90deg, var(--hm-c1, #ff2a85) 0%, var(--hm-c2, #00f5ff) 100%);
        box-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, transparent);
        transition: width 0.42s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s ease;
        pointer-events: none;
        z-index: 3;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"]::after {
        top: auto;
        bottom: 0;
        left: 14px;
        width: calc((100% - 28px) * var(--ag-plan-frac, 0));
        border-radius: 999px;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-state="live"] {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, rgba(255, 255, 255, 0.14)) !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.32),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 10%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      html.ag-lbg-enabled.ag-lbg-analog-optics [data-testid="step-plan"][data-ag-plan-state="live"] {
        box-shadow:
          -1px 0 0 rgba(0, 245, 255, 0.22),
          1px 0 0 rgba(255, 42, 133, 0.22),
          0 8px 24px rgba(0, 0, 0, 0.32),
          inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-state="clear"] {
        border-color: rgba(62, 240, 184, 0.26) !important;
        box-shadow:
          0 5px 16px rgba(0, 0, 0, 0.26),
          0 0 12px rgba(62, 240, 184, 0.10),
          inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-state="clear"]::before {
        color: #6ef7cb;
        text-shadow: 0 0 8px rgba(62, 240, 184, 0.38);
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-state="clear"]::after {
        background: linear-gradient(90deg, #3ef0b8 0%, var(--hm-c2, #00f5ff) 100%);
        box-shadow: 0 0 8px rgba(62, 240, 184, 0.45);
      }
      html.ag-lbg-enabled [data-testid="step-plan"]:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, rgba(255, 255, 255, 0.22)) !important;
      }
      /* Expanded timeline list styling (single clean native icon, crisp contrast, zero colliding dots) */
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state] {
        position: relative;
        border-radius: 8px !important;
        padding: 5px 10px 5px 12px !important;
        margin: 0 !important;
        background-color: transparent !important;
        border: 1px solid transparent !important;
        transition: background-color 0.16s ease, color 0.16s ease, opacity 0.16s ease, border-color 0.16s ease !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state] > div,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state] > span {
        background-color: transparent !important;
        background-image: none !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"] {
        opacity: 0.94 !important;
        color: rgba(212, 224, 244, 0.70) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"] span,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"] p {
        color: rgba(212, 224, 244, 0.70) !important;
        opacity: 1 !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"]:hover {
        color: rgba(240, 247, 255, 0.94) !important;
        background-color: rgba(255, 255, 255, 0.04) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"]:hover span,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"]:hover p {
        color: rgba(240, 247, 255, 0.94) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="done"] svg {
        color: #3ef0b8 !important;
        opacity: 0.92 !important;
        filter: drop-shadow(0 0 4px rgba(62, 240, 184, 0.40));
      }
      html.ag-lbg-enabled [data-testid="step-plan"][data-ag-plan-open="0"] [data-ag-step-state="active"] {
        animation-play-state: paused !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"] {
        opacity: 1 !important;
        color: #f6faff !important;
        font-weight: 600 !important;
        background-color: transparent !important;
        background-image:
          linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.065) 50%, transparent 100%),
          linear-gradient(90deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 14%, rgba(255, 255, 255, 0.06)) 0%, color-mix(in srgb, var(--hm-c1, #ff2a85) 8%, rgba(255, 255, 255, 0.025)) 64%, rgba(255, 255, 255, 0.015) 100%) !important;
        background-size: 200% 100%, 100% 100% !important;
        border-color: rgba(255, 255, 255, 0.10) !important;
        animation: agLbgStepSweep 3.2s linear infinite !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;
        text-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"] span,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"] p {
        color: #f6faff !important;
        opacity: 1 !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"]::before {
        content: "";
        position: absolute;
        left: 0;
        top: 5px;
        bottom: 5px;
        width: 2.5px;
        border-radius: 999px;
        background: linear-gradient(180deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85));
        box-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 58%, transparent);
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="active"] svg {
        color: var(--hm-c2, #00f5ff) !important;
        filter: drop-shadow(0 0 5px color-mix(in srgb, var(--hm-c2, #00f5ff) 65%, transparent));
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="pending"] {
        opacity: 0.88 !important;
        color: rgba(196, 210, 232, 0.56) !important;
      }
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="pending"] span,
      html.ag-lbg-enabled [data-testid="step-plan"] [data-ag-step-state="pending"] p {
        color: rgba(196, 210, 232, 0.56) !important;
      }
      /* Wipe nested opaque grey/black boxes inside system/tool rows so expanded "$ ..." command blocks stay translucent glass */
      html.ag-lbg-enabled [data-testid="system-message-row"] > div div,
      html.ag-lbg-enabled [data-testid="system-message-row"] > div button,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] div,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] button {
        background-color: transparent !important;
        background-image: none !important;
      }
      html.ag-lbg-enabled [data-testid="system-message-row"] > div button:hover,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] button:hover {
        background-color: rgba(255, 255, 255, 0.06) !important;
      }
      html.ag-lbg-enabled [data-testid="system-message-row"] pre,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"] pre {
        background: rgba(8, 12, 24, 0.36) !important;
        border: none !important;
        border-top: 1px solid rgba(255, 255, 255, 0.09) !important;
        border-radius: 0 !important;
        box-shadow: none !important;
      }

      /* Compact Apple Liquid Glass pills for collapsed Hook Json, tool-group & Worked-for rows (attribute-driven, zero :not(:has(...)) selector cost!) */
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"],
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"],
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] {
        display: inline-flex !important;
        width: auto !important;
        max-width: 100% !important;
        padding: 3px 11px !important;
        min-height: 24px !important;
        border-radius: 999px !important;
        font-size: 11px !important;
        opacity: 0.90;
        color: rgba(226, 236, 252, 0.84) !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(0, 0, 0, 0.05) 100%),
          linear-gradient(125deg, rgba(12, 18, 32, 0.62) 0%, rgba(24, 15, 38, 0.56) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.15) !important;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"] *,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"] *,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] * {
        color: rgba(226, 236, 252, 0.84) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"]:hover,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"]:hover,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"]:hover {
        opacity: 1;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 255, 255, 0.24)) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"]:hover *,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"]:hover *,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"]:hover * {
        color: #ffffff !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] > button,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] > div {
        padding: 0 !important;
        width: auto !important;
      }
      /* When our live inline thoughts HUD is active in this response, keep duplicate native tool-group pill compact yet clearly legible */
      html.ag-lbg-enabled [data-testid="agent-response"][data-ag-lbg-has-thoughts="1"] [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"] {
        opacity: 0.74 !important;
        min-height: 22px !important;
        padding: 2px 10px !important;
        margin: 2px 0 !important;
        font-size: 10.5px !important;
        border-color: rgba(255, 255, 255, 0.13) !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;
        transition: opacity 0.18s ease, border-color 0.18s ease !important;
      }
      html.ag-lbg-enabled [data-testid="agent-response"][data-ag-lbg-has-thoughts="1"] [data-testid="tool-group-collapsible"][data-ag-lbg-tg-compact="1"]:hover {
        opacity: 1 !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 255, 255, 0.24)) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"] {
        display: inline-flex !important;
        width: auto !important;
        max-width: 100% !important;
        border-radius: 999px !important;
        opacity: 0.78;
        color: rgba(220, 232, 250, 0.80) !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 50%, rgba(0, 0, 0, 0.05) 100%),
          linear-gradient(125deg, rgba(12, 18, 32, 0.58) 0%, rgba(24, 15, 38, 0.54) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 2px 8px rgba(0, 0, 0, 0.18) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"] * {
        color: rgba(220, 232, 250, 0.80) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"]:hover {
        opacity: 1;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"]:hover * {
        color: #ffffff !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div[data-ag-lbg-sys-compact="1"] button {
        padding: 2px 10px !important;
        min-height: 22px !important;
        font-size: 10.5px !important;
      }

      /* 2. User chat message bubbles: clean frosted Liquid Glass natively via data-testid */
      html.ag-lbg-enabled [data-testid="user-message-bubble"],
      html.ag-lbg-enabled [data-ag-lbg-user-bubble="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(125deg, rgba(24, 38, 68, 0.56) 0%, rgba(52, 24, 68, 0.54) 52%, rgba(18, 48, 64, 0.56) 100%) !important;
        border: 1px solid rgba(120, 220, 255, 0.28) !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.34),
          0 0 14px rgba(0, 238, 255, 0.12),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      }

      /* 3. Markdown Code Blocks (.md-code-surface lives INSIDE <pre>!) — instant first-paint Liquid Glass, ZERO black fill & ZERO double border! */
      html.ag-lbg-enabled pre[data-ag-lbg-pre-card="1"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
      }
      html.ag-lbg-enabled .md-code-surface,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.015) 42%, rgba(0, 0, 0, 0.06) 100%),
          linear-gradient(135deg, rgba(14, 20, 36, 0.44) 0%, rgba(30, 14, 46, 0.42) 52%, rgba(10, 26, 40, 0.44) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.16)) !important;
        border-radius: 14px !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.34),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 11%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.25) !important;
        overflow: hidden !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease !important;
      }
      html.ag-lbg-enabled .md-code-surface:hover,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"]:hover {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, rgba(0, 245, 255, 0.42)) !important;
        box-shadow:
          0 12px 32px rgba(0, 0, 0, 0.42),
          0 0 20px color-mix(in srgb, var(--hm-c1, #ff2a85) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
      }
      /* Wipe ALL opaque nested Tailwind dark backgrounds inside .md-code-surface */
      html.ag-lbg-enabled .md-code-surface > div:not(:first-child),
      html.ag-lbg-enabled .md-code-surface .code-block,
      html.ag-lbg-enabled .md-code-surface code,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] div,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] pre,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] pre > code {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled .md-code-surface > div:first-child,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] > div:first-child {
        background-color: transparent !important;
        background-image: linear-gradient(90deg, rgba(255, 42, 133, 0.15), rgba(0, 245, 255, 0.11), rgba(168, 85, 247, 0.11)) !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.11) !important;
      }
      html.ag-lbg-enabled .md-code-surface button:hover,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"] button:hover {
        background-color: rgba(255, 255, 255, 0.14) !important;
        border-radius: 6px !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-code="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(14, 20, 36, 0.46) 0%, rgba(28, 14, 44, 0.46) 50%, rgba(10, 26, 40, 0.46) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, rgba(255, 255, 255, 0.16)) !important;
        border-radius: 14px !important;
        box-shadow:
          0 10px 26px rgba(0, 0, 0, 0.34),
          inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
      }
      html.ag-lbg-enabled .md-code-surface code,
      html.ag-lbg-enabled [data-ag-lbg-code="1"] code {
        font-size: calc(var(--lbg-chat-font) * 0.86) !important;
        line-height: 1.55 !important;
      }

      /* 4. Diff / "N files changed +X -Y | Review" cards — flagship Liquid Glass × Hotline Miami bar + expanded file list */
      html.ag-lbg-enabled [data-testid="changed-files-card"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border: none !important;
        box-shadow: none !important;
        margin: 4px 0 !important;
      }
      html.ag-lbg-enabled .files-changed-header,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"],
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] {
        position: relative;
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 48%, transparent 100%),
          linear-gradient(120deg, rgba(14, 22, 46, 0.74) 0%, rgba(38, 14, 54, 0.70) 52%, rgba(10, 32, 48, 0.74) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, rgba(255, 255, 255, 0.18)) !important;
        border-radius: 13px !important;
        padding: 7px 10px 7px 13px !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.36),
          0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 15%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease, background-image 0.18s ease !important;
      }
      html.ag-lbg-enabled .files-changed-header.rounded-t-xl,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"].rounded-t-xl {
        border-radius: 13px 13px 0 0 !important;
      }
      html.ag-lbg-enabled .files-changed-header:hover,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"]:hover,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"]:hover {
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.03) 48%, transparent 100%),
          linear-gradient(120deg, rgba(18, 28, 56, 0.82) 0%, rgba(46, 16, 62, 0.78) 52%, rgba(12, 38, 56, 0.82) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 58%, rgba(0, 245, 255, 0.56)) !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.44),
          0 0 22px color-mix(in srgb, var(--hm-c1, #ff2a85) 24%, transparent),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 20%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      }
      html.ag-lbg-enabled .files-changed-header > div,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] div,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] a {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled .files-changed-header .text-secondary-foreground,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"] .text-secondary-foreground {
        color: #f2f8ff !important;
        font-weight: 650 !important;
        letter-spacing: 0.01em;
        text-shadow: 0 1px 5px rgba(0, 0, 0, 0.70);
      }
      html.ag-lbg-enabled [data-testid="changed-files-card"] .text-green-500 {
        color: #4ade80 !important;
        font-weight: 700 !important;
        text-shadow: 0 0 10px rgba(74, 222, 128, 0.45);
      }
      html.ag-lbg-enabled [data-testid="changed-files-card"] .text-red-500 {
        color: #fb7185 !important;
        font-weight: 700 !important;
        text-shadow: 0 0 10px rgba(251, 113, 133, 0.45);
      }
      html.ag-lbg-enabled .files-changed-header .text-muted-foreground,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"] .text-muted-foreground {
        color: rgba(126, 249, 255, 0.84) !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"],
      html.ag-lbg-enabled .files-changed-header .review-button,
      html.ag-lbg-enabled .files-changed-header button,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] button {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.02) 55%, transparent 100%),
          linear-gradient(135deg, rgba(255, 42, 133, 0.34) 0%, rgba(148, 56, 214, 0.28) 52%, rgba(0, 245, 255, 0.30) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 56%, rgba(255, 42, 133, 0.46)) !important;
        border-radius: 9px !important;
        padding: 3px 10px !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        letter-spacing: 0.015em;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55), 0 0 8px rgba(0, 245, 255, 0.28) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.36),
          0 3px 12px rgba(0, 0, 0, 0.28),
          0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent) !important;
        transition: background-image 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"] svg,
      html.ag-lbg-enabled .files-changed-header .review-button svg {
        color: #7ef9ff !important;
        opacity: 0.96 !important;
        filter: drop-shadow(0 0 4px rgba(0, 245, 255, 0.55));
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"]:hover,
      html.ag-lbg-enabled .files-changed-header .review-button:hover,
      html.ag-lbg-enabled .files-changed-header button:hover,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] button:hover {
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.04) 55%, transparent 100%),
          linear-gradient(135deg, rgba(255, 42, 133, 0.50) 0%, rgba(168, 85, 247, 0.40) 52%, rgba(0, 245, 255, 0.46) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 82%, #ffffff) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.46),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, transparent),
          0 0 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 32%, transparent) !important;
        transform: translateY(-0.5px);
      }
      /* Expanded file list drawer under changed-files-card-header */
      html.ag-lbg-enabled [data-testid="changed-files-card"] > div:not([data-testid="changed-files-card-header"]) > div {
        background-color: transparent !important;
        background-image: linear-gradient(160deg, rgba(10, 15, 32, 0.72) 0%, rgba(24, 11, 38, 0.68) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.14)) !important;
        border-top: 0 !important;
        border-radius: 0 0 13px 13px !important;
        box-shadow: 0 12px 26px rgba(0, 0, 0, 0.36) !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-file"] {
        border-radius: 8px !important;
        transition: background-color 0.14s ease !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-file"]:hover {
        background-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 12%, rgba(255, 42, 133, 0.08)) !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-file"] [data-testid="file-title-name"] {
        color: #eef7ff !important;
        font-weight: 600 !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-file"] .text-muted-foreground {
        color: rgba(196, 218, 248, 0.62) !important;
      }

      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"][data-ag-lbg-heading="1"] {
        font-size: calc(var(--lbg-chat-font) * 1.42) !important;
        line-height: 1.3 !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"][data-ag-lbg-heading="2"] {
        font-size: calc(var(--lbg-chat-font) * 1.28) !important;
        line-height: 1.35 !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"][data-ag-lbg-heading="3"] {
        font-size: calc(var(--lbg-chat-font) * 1.16) !important;
        line-height: 1.4 !important;
      }

      /* === HOTLINE MIAMI 2: REAL LAYERED 3D TEXT ("THE EDITOR") + STATIONARY LASER UNDERLINE (144FPS COMPOSITED!) === */
      html.ag-lbg-enabled.ag-lbg-txt-hotline ol[data-ag-lbg-list="1"],
      html.ag-lbg-enabled.ag-lbg-txt-hotline ul[data-ag-lbg-list="1"] {
        padding-left: 28px !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline li[data-ag-lbg-chat-text="1"] {
        list-style-position: outside !important;
        padding-left: 8px !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline li[data-ag-lbg-chat-text="1"]::marker {
        color: #7ef9ff;
        font-weight: 700;
      }

      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] {
        color: #f6f8ff !important;
        text-shadow:
          0 1px 0 rgba(20, 6, 36, 0.72),
          0 2px 10px rgba(0, 0, 0, 0.88);
      }

      /* Outer heading keeps a rock-solid neon underline (::after) without killing .ag-lbg-h3d animations! */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading] {
        position: relative !important;
        display: inline-block !important;
        margin: 6px 2px 10px 2px;
        padding: 0 6px 4px 1px;
        background: none !important;
        background-image: none !important;
        perspective: 620px;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading] {
        padding-bottom: 8px;
      }

      /* Stationary dynamic Miami laser underline — 100% toggleable via Neon Underline in Text tab! */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading]::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2.5px;
        border-radius: 99px;
        background: linear-gradient(90deg, #ff2a85 0%, #c026d3 36%, #00f5ff 74%, rgba(0, 245, 255, 0.15) 100%);
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.55), 0 0 16px rgba(0, 245, 255, 0.35);
        pointer-events: none;
        transform: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading]::before {
        content: "";
        position: absolute;
        left: 0;
        bottom: 0;
        width: 42px;
        height: 2.5px;
        border-radius: 99px;
        background: linear-gradient(90deg, transparent, #ffffff, #7ef9ff, transparent);
        box-shadow: 0 0 10px #7ef9ff;
        pointer-events: none;
        z-index: 2;
        will-change: transform, opacity;
        animation: agLbgLaserSweep 3.8s ease-in-out infinite;
      }
      @keyframes agLbgLaserSweep {
        0% { transform: translateX(0) scaleX(0.6); opacity: 0; }
        15% { opacity: 0.95; }
        85% { opacity: 0.95; }
        100% { transform: translateX(240px) scaleX(1.3); opacity: 0; }
      }

      /* True 3D stacked layers inside heading: back extrusion slab (::before) + middle violet bevel (::after) + front face move with parallax depth! */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d {
        position: relative;
        display: inline-block;
        transform-style: preserve-3d;
        color: #fff4ff !important;
        -webkit-text-fill-color: #fff4ff !important;
        font-weight: 900 !important;
        letter-spacing: 0.04em;
        -webkit-text-stroke: 0.6px rgba(22, 4, 38, 0.94);
        text-shadow:
          -1px -1px 0 #7ef9ff,
          1px 1px 0 #e040fb,
          2px 2px 0 #9333ea,
          3px 3px 0 #4c1d95,
          4px 4px 0 #1e0836,
          0 0 14px rgba(255, 42, 133, 0.42);
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d:not(.ag-lbg-h3d-rich)::before,
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d:not(.ag-lbg-h3d-rich)::after {
        content: attr(data-text);
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: none;
        user-select: none;
        white-space: inherit;
        font: inherit;
        letter-spacing: inherit;
        -webkit-text-stroke: 0.6px rgba(18, 4, 34, 0.9);
      }
      /* Deep 3D shadow slab (physically pushed back in Z-space -> real 3D parallax when tilted!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d:not(.ag-lbg-h3d-rich)::before {
        color: #2b0a4d;
        -webkit-text-fill-color: #2b0a4d;
        transform: translate3d(3px, 4px, -16px);
        text-shadow: 2px 3px 0 #120422, 0 8px 16px rgba(0, 0, 0, 0.85);
        z-index: -2;
      }
      /* Mid magenta-violet 3D bevel layer */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d:not(.ag-lbg-h3d-rich)::after {
        color: #c026d3;
        -webkit-text-fill-color: #c026d3;
        transform: translate3d(1.5px, 2px, -8px);
        text-shadow: 1px 1px 0 #7e22ce;
        z-index: -1;
      }
      /* Rich headings (with ANY nested tags like strong/b/a/code/svg): crisp native multi-layer 3D depth with zero pseudo-element ghost misalignment */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d.ag-lbg-h3d-rich {
        text-shadow:
          -1px -1px 0 #7ef9ff,
          1px 1px 0 #e040fb,
          2px 2px 0 #9333ea,
          3.5px 3.5px 0 #4c1d95,
          5px 5px 0 #1e0836,
          0 0 16px rgba(255, 42, 133, 0.48);
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d b {
        display: inline !important;
        animation: none !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      /* Pure GPU-composited 3D perspective float capped to last 3 agent responses + :hover (zero background GPU waste in long chats!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-testid="agent-response"]:nth-last-of-type(-n+3) .ag-lbg-h3d,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway .ag-lbg-h3d:hover {
        will-change: transform;
        animation: agLbgReal3DFloat 5.2s ease-in-out infinite;
      }
      @keyframes agLbgReal3DFloat {
        0%, 100% { transform: rotateX(10deg) rotateY(-9deg) translate3d(0, 0px, 0); }
        50% { transform: rotateX(-6deg) rotateY(9deg) translate3d(0, -2.5px, 8px); }
      }

      /* Start-Screen Hero Greeting & Antigravity Emblem: live 3D float + interactive cursor parallax + React-safe neon HUD status line */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-hero="1"] {
        position: relative !important;
        display: inline-block !important;
        transform-style: preserve-3d;
        transform-origin: 50% 52%;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-hero="1"][data-ag-lbg-hero-plain="1"] {
        color: #fff4ff !important;
        -webkit-text-fill-color: #fff4ff !important;
        font-weight: 880 !important;
        letter-spacing: 0.025em;
        -webkit-text-stroke: 0.55px rgba(22, 4, 38, 0.92);
        text-shadow:
          -1px -1px 0 #7ef9ff,
          1px 1px 0 #e040fb,
          2px 2px 0 #9333ea,
          3.5px 3.5px 0 #4c1d95,
          5px 5px 0 #1e0836,
          0 0 18px rgba(255, 42, 133, 0.46) !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-hero="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-hero="1"] b {
        animation: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-ag-lbg-hero="1"] {
        will-change: transform;
        animation: agLbgHero3DFloat 5.4s ease-in-out infinite !important;
      }
      @keyframes agLbgHero3DFloat {
        0%, 100% {
          transform:
            perspective(780px)
            rotateX(calc(9deg + var(--lbg-hero-rx, 0deg)))
            rotateY(calc(-7.5deg + var(--lbg-hero-ry, 0deg)))
            rotateZ(-0.35deg)
            translate3d(var(--lbg-hero-tx, 0px), var(--lbg-hero-ty, 0px), 0);
        }
        50% {
          transform:
            perspective(780px)
            rotateX(calc(-6.5deg + var(--lbg-hero-rx, 0deg)))
            rotateY(calc(7.5deg + var(--lbg-hero-ry, 0deg)))
            rotateZ(0.35deg)
            translate3d(var(--lbg-hero-tx, 0px), calc(-3.5px + var(--lbg-hero-ty, 0px)), 10px);
        }
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hm-jitter [data-ag-lbg-hero="1"].ag-lbg-hm-shiver {
        animation: agLbgHero3DFloat 5.4s ease-in-out infinite, agLbgHmShiver 0.42s ease-in-out 1 !important;
        filter: drop-shadow(-1.2px 0 0 rgba(0, 245, 255, 0.55)) drop-shadow(1.2px 0 0 rgba(255, 42, 133, 0.55));
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline [data-ag-lbg-hero="1"]::before {
        content: "";
        position: absolute;
        left: 8%;
        right: 8%;
        width: auto;
        bottom: -4px;
        height: 2.5px;
        border-radius: 99px;
        background: linear-gradient(90deg, transparent 0%, #ff2a85 18%, #c026d3 50%, #00f5ff 82%, transparent 100%);
        box-shadow: 0 0 12px rgba(255, 42, 133, 0.55), 0 0 18px rgba(0, 245, 255, 0.36);
        pointer-events: none;
        animation: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-hero-hud [data-ag-lbg-hero="1"][data-ag-lbg-hero-sub]::after {
        content: attr(data-ag-lbg-hero-sub);
        position: absolute;
        left: 50%;
        right: auto;
        bottom: auto;
        top: calc(100% + 11px);
        height: auto;
        transform: translate3d(-50%, 0, 6px) !important;
        padding: 3px 11px;
        border-radius: 999px;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 10.5px;
        font-weight: 800;
        font-style: normal;
        letter-spacing: 0.11em;
        line-height: 1.35;
        white-space: nowrap;
        color: rgba(232, 248, 255, 0.88);
        -webkit-text-fill-color: rgba(232, 248, 255, 0.88);
        -webkit-text-stroke: 0;
        background: linear-gradient(125deg, rgba(14, 20, 38, 0.62), rgba(32, 14, 46, 0.60));
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, rgba(255, 255, 255, 0.16));
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.36), 0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 20%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.85), 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, transparent);
        pointer-events: none;
      }
      html.ag-lbg-enabled:not(.ag-lbg-hero-hud) [data-ag-lbg-hero="1"][data-ag-lbg-heading]::after {
        content: none !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-hero-logo="1"] {
        filter:
          drop-shadow(-1.5px -1px 0 color-mix(in srgb, var(--hm-c2, #00f5ff) 56%, transparent))
          drop-shadow(1.5px 1.5px 0 color-mix(in srgb, var(--hm-c1, #ff2a85) 56%, transparent))
          drop-shadow(0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, transparent));
        transition: filter 0.28s ease;
      }
      html.ag-lbg-enabled.ag-lbg-hotline-sway [data-ag-lbg-hero-logo="1"] {
        will-change: transform;
        animation: agLbgHeroLogoFloat 5.4s ease-in-out -1.35s infinite;
      }
      @keyframes agLbgHeroLogoFloat {
        0%, 100% {
          transform: translate3d(calc(var(--lbg-hero-tx, 0px) * -0.75), calc(1.5px + var(--lbg-hero-ty, 0px) * -0.75), 0) scale(1);
        }
        50% {
          transform: translate3d(calc(var(--lbg-hero-tx, 0px) * -0.75), calc(-4px + var(--lbg-hero-ty, 0px) * -0.75), 0) scale(1.045);
        }
      }
      /* Zero-overlap 3D Hotline Miami arcade sway: pure vertical 3D pitch + subtle italic skew/float -> NEVER expands sideways into neighbor text! */
      @keyframes agLbgChat3DFloat {
        0%, 100% {
          transform: perspective(720px) rotateX(13deg) skewX(-2.4deg) rotateZ(-0.4deg) translate3d(0, 0.5px, 0);
        }
        25% {
          transform: perspective(720px) rotateX(4deg) skewX(0.6deg) rotateZ(0.2deg) translate3d(0, -1.6px, 0);
        }
        50% {
          transform: perspective(720px) rotateX(-11deg) skewX(2.4deg) rotateZ(0.4deg) translate3d(0, -2.2px, 0);
        }
        75% {
          transform: perspective(720px) rotateX(-2deg) skewX(-0.8deg) rotateZ(-0.2deg) translate3d(0, -0.4px, 0);
        }
      }

      /* Authentic Hotline Miami VHS Micro-Shiver using independent CSS translate so it NEVER resets or snaps the running 3D float animation! */
      @keyframes agLbgHmShiver {
        0%, 100% { translate: 0px 0px; }
        18% { translate: -0.9px -0.5px; }
        36% { translate: 0.9px 0.4px; }
        54% { translate: -0.6px 0.6px; }
        72% { translate: 0.6px -0.4px; }
        88% { translate: -0.3px 0.2px; }
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hm-jitter .ag-lbg-h3d.ag-lbg-hm-shiver {
        animation: agLbgReal3DFloat 5.2s ease-in-out infinite, agLbgHmShiver 0.42s ease-in-out 1;
        text-shadow:
          -1.6px -0.6px 0 #00f5ff,
          1.6px 0.8px 0 #ff2a85,
          2.6px 2.4px 0 #7e22ce,
          3.4px 3.8px 0 #1a0630,
          0 0 18px rgba(0, 245, 255, 0.58) !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hm-jitter [data-ag-lbg-chat-text="1"] strong.ag-lbg-hm-shiver,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hm-jitter [data-ag-lbg-chat-text="1"] b.ag-lbg-hm-shiver {
        animation: agLbgChat3DFloat 4.4s ease-in-out infinite, agLbgHmShiver 0.42s ease-in-out 1;
        text-shadow:
          -1.4px -0.6px 0 #00f5ff,
          1.4px 0.8px 0 #ff2a85,
          2.4px 2.2px 0 #7e22ce,
          3.2px 3.4px 0 #1a0630,
          0 0 16px rgba(0, 245, 255, 0.54) !important;
      }

      /* Chat bold phrases & lead-in titles: live 3D Hotline float (inline-block needed for CSS transform; pauses cleanly during drag-selection!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b {
        position: relative;
        display: inline-block;
        max-width: 100%;
        vertical-align: baseline;
        transform-origin: 50% 55%;
        margin: 0 2px 0 1px;
        color: #fff2ff !important;
        -webkit-text-fill-color: #fff2ff !important;
        font-weight: 850 !important;
        letter-spacing: 0.02em;
        background: none !important;
        background-image: none !important;
        padding: 0 1px;
        -webkit-text-stroke: 0.42px rgba(24, 6, 40, 0.90);
        text-shadow:
          -0.8px -0.8px 0 rgba(126, 249, 255, 0.82),
          0.8px 1.1px 0 #e040fb,
          1.6px 2.1px 0 #9333ea,
          2.4px 3.1px 0 #4c1d95,
          3.2px 4.1px 0 #1a0630,
          0 0 14px rgba(255, 42, 133, 0.38);
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong:active,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b:active {
        animation-play-state: paused !important;
        transform: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-testid="agent-response"]:nth-last-of-type(-n+3) [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-testid="agent-response"]:nth-last-of-type(-n+3) [data-ag-lbg-chat-text="1"] b,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-ag-lbg-chat-text="1"]:hover strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-ag-lbg-chat-text="1"]:hover b {
        animation: agLbgChat3DFloat 4.4s ease-in-out infinite;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong:hover,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b:hover {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        text-shadow:
          -1px -1px 0 #7ef9ff,
          1px 1.3px 0 #ff2a85,
          2px 2.6px 0 #9333ea,
          3px 3.9px 0 #4c1d95,
          0 0 18px rgba(0, 245, 255, 0.55);
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway li[data-ag-lbg-chat-text="1"]:nth-child(2n) strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway p[data-ag-lbg-chat-text="1"]:nth-child(2n) strong {
        animation-delay: -1.6s;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway li[data-ag-lbg-chat-text="1"]:nth-child(3n) strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway p[data-ag-lbg-chat-text="1"]:nth-child(3n) strong {
        animation-delay: -3.1s;
      }
      /* Optional neon laser underline under lead-in bold titles in chat when Neon Underline is ON */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline li[data-ag-lbg-chat-text="1"] > strong:first-child,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline p[data-ag-lbg-chat-text="1"] > strong:first-child {
        padding-bottom: 3px;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline li[data-ag-lbg-chat-text="1"] > strong:first-child::after,
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-underline p[data-ag-lbg-chat-text="1"] > strong:first-child::after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2px;
        border-radius: 99px;
        background: linear-gradient(90deg, #ff2a85 0%, #c026d3 42%, #00f5ff 86%, transparent 100%);
        box-shadow: 0 0 8px rgba(255, 42, 133, 0.50), 0 0 12px rgba(0, 245, 255, 0.30);
        pointer-events: none;
      }

      /* Links: sharp cyan 3D bevel + subtle hover glow (skip .inline-pill file chips which have their own glass capsule) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] a:not(.inline-pill) {
        color: #7ef9ff !important;
        -webkit-text-fill-color: #7ef9ff !important;
        background: none !important;
        border-bottom: 1px solid rgba(0, 245, 255, 0.42);
        padding-bottom: 1px;
        text-shadow: 0.8px 1.2px 0 #3b0764, 1.6px 2.4px 0 #160428;
        transition: color 0.16s ease, border-color 0.16s ease;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] a:not(.inline-pill):hover {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        border-bottom-color: #ff2a85;
      }

      /* === LIQUID GLASS SHIMMER TEXT MODE (100% GPU-composited, zero background-position CPU repaints!) === */
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"][data-ag-lbg-heading],
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"] b {
        background: linear-gradient(95deg, #ffffff 0%, #c8f1ff 30%, var(--lbg-accent) 50%, #f5d0ff 72%, #ffffff 100%);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      html.ag-lbg-enabled .ag-lbg-reveal {
        animation: agLbgTextIn 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      @keyframes agLbgTextIn {
        from { opacity: 0; transform: translateY(7px) scale(0.992); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      @keyframes agLbgSoftGlow {
        0%, 100% { opacity: 0.86; }
        50% { opacity: 1; }
      }

      /* Fix top-right native window control buttons */
      html.ag-lbg-enabled [data-ag-lbg-winbtn="1"] {
        background-color: transparent !important;
        background-image: none !important;
        border-radius: 8px !important;
        transition: background-color 0.18s ease, box-shadow 0.18s ease !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-winbtn="1"]:hover {
        background-color: rgba(255, 255, 255, 0.14) !important;
        backdrop-filter: blur(10px) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-winbtn="close"] {
        background-color: transparent !important;
        background-image: none !important;
        border-radius: 8px !important;
        transition: background-color 0.18s ease, box-shadow 0.18s ease !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-winbtn="close"]:hover {
        background-color: rgba(244, 63, 94, 0.58) !important;
        box-shadow: 0 0 14px rgba(244, 63, 94, 0.45) !important;
      }

      /* Zero ugly inner input rectangle */
      html.ag-lbg-enabled textarea,
      html.ag-lbg-enabled [contenteditable="true"],
      html.ag-lbg-enabled textarea:focus,
      html.ag-lbg-enabled [contenteditable="true"]:focus {
        outline: none !important;
        box-shadow: none !important;
        border-color: transparent !important;
        background-color: transparent !important;
      }

      /* 144Hz GPU-composited composer border (rotates via pure GPU transform instead of @property paint!) */
      html.ag-lbg-enabled .ag-lbg-composer-card {
        position: relative !important;
        border-radius: 18px !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        background: rgba(11, 14, 22, 0.72) !important;
        background-image: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        transition: box-shadow 0.28s ease, border-color 0.24s ease !important;
      }
      html.ag-lbg-enabled .ag-lbg-composer-card .surface-composer-card {
        background: transparent !important;
        background-color: transparent !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        border-color: transparent !important;
        box-shadow: none !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: calc(1.3px + var(--lbg-rim-heat, 0) * 0.7px);
        background: linear-gradient(125deg,
          color-mix(in srgb, var(--hm-c2, #00f5ff) calc(78% - var(--lbg-rim-heat, 0) * 42%), #ffe066),
          rgba(255, 255, 255, calc(0.16 + var(--lbg-rim-heat, 0) * 0.34)),
          color-mix(in srgb, var(--hm-c1, #ff2a85) 84%, #ffbe0b),
          rgba(168, 85, 247, calc(0.42 + var(--lbg-rim-heat, 0) * 0.32)),
          color-mix(in srgb, var(--hm-c2, #00f5ff) calc(78% - var(--lbg-rim-heat, 0) * 38%), #ff2a85));
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: exclude;
        pointer-events: none;
        z-index: 2;
        opacity: clamp(0, calc(var(--lbg-beat, 0) * 0.85 + var(--lbg-rim-heat, 0) * 0.95), 1);
        filter: brightness(calc(1 + var(--lbg-beat, 0) * 0.36 + var(--lbg-rim-heat, 0) * 0.48)) hue-rotate(calc(var(--lbg-rim-heat, 0) * -18deg));
        transition: opacity 0.16s ease;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-focused,
      html.ag-lbg-enabled.ag-lbg-composer-always .ag-lbg-composer-card {
        border-color: transparent !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.42),
          0 0 calc(14px + var(--lbg-beat, 0) * 14px + var(--lbg-rim-heat, 0) * 16px) color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent),
          0 0 calc(18px + var(--lbg-beat, 0) * 18px + var(--lbg-rim-heat, 0) * 24px) color-mix(in srgb, var(--hm-c1, #ff2a85) calc(16% + var(--lbg-rim-heat, 0) * 26%), transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.15) !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-focused::before,
      html.ag-lbg-enabled.ag-lbg-composer-always .ag-lbg-composer-card::before {
        opacity: clamp(0.72, calc(0.72 + var(--lbg-beat, 0) * 0.28 + var(--lbg-rim-heat, 0) * 0.28), 1);
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-typing {
        border-color: transparent !important;
        box-shadow:
          0 12px 32px rgba(0, 0, 0, 0.48),
          0 0 calc(20px + var(--lbg-rim-heat, 0) * 18px) color-mix(in srgb, var(--hm-c2, #00f5ff) 30%, transparent),
          0 0 calc(26px + var(--lbg-rim-heat, 0) * 26px) color-mix(in srgb, var(--hm-c1, #ff2a85) calc(24% + var(--lbg-rim-heat, 0) * 28%), rgba(255, 190, 11, 0.18)),
          inset 0 1px 0 rgba(255, 255, 255, calc(0.22 + var(--lbg-rim-heat, 0) * 0.16)) !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-typing::before {
        opacity: 1;
      }

      /* Frosted Liquid Glass tooltips / hover cards / popovers / menus */
      html.ag-lbg-enabled [role="tooltip"],
      html.ag-lbg-enabled [role="menu"],
      html.ag-lbg-enabled [role="listbox"],
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] > [data-side],
      html.ag-lbg-enabled [data-floating-ui-portal] > div,
      html.ag-lbg-enabled [data-ag-lbg-popover="1"] {
        background: linear-gradient(145deg, rgba(16, 20, 38, 0.62) 0%, rgba(30, 14, 48, 0.68) 100%) !important;
        backdrop-filter: blur(calc(var(--lbg-glass-blur) + 8px)) saturate(1.95) !important;
        -webkit-backdrop-filter: blur(calc(var(--lbg-glass-blur) + 8px)) saturate(1.95) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, rgba(255, 255, 255, 0.22)) !important;
        box-shadow:
          0 16px 44px rgba(0, 0, 0, 0.56),
          0 0 24px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
        color: #f4f7ff !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-popover="1"] > *,
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] > [data-side] > *,
      html.ag-lbg-enabled [data-floating-ui-portal] > div > *,
      html.ag-lbg-enabled [role="tooltip"] > * {
        background-color: transparent !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-popover="1"] svg,
      html.ag-lbg-enabled [role="tooltip"] svg,
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] svg,
      html.ag-lbg-enabled [data-floating-ui-portal] svg {
        color: color-mix(in srgb, var(--hm-c2, #00f5ff) 86%, #ffffff) !important;
        filter: drop-shadow(0 0 5px color-mix(in srgb, var(--hm-c2, #00f5ff) 45%, transparent)) !important;
        flex-shrink: 0 !important;
      }

      /* === NATIVE ANTIGRAVITY SIDEBAR — PURE CSS LIQUID GLASS × HOTLINE MIAMI (ZERO DOM INJECTIONS, ZERO SCROLL JANK) === */
      html.ag-lbg-enabled aside [class*="bg-ide-sidebar"],
      html.ag-lbg-enabled nav [class*="bg-ide-sidebar"],
      html.ag-lbg-enabled [class*="bg-ide-sidebar-background"],
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"] .bg-sidebar,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"] .bg-background,
      html.ag-lbg-enabled [data-testid="project-header"],
      html.ag-lbg-enabled [data-testid="project-header-container"] .bg-sidebar,
      html.ag-lbg-enabled [data-testid="project-header-container"] .bg-background,
      html.ag-lbg-enabled [data-testid="section-header"],
      html.ag-lbg-enabled [data-ag-lbg-sidebar-root="1"] .bg-sidebar:not([data-ag-lbg-surface="panel"]),
      html.ag-lbg-enabled [data-ag-lbg-sidebar-root="1"] .bg-background:not([data-ag-lbg-surface="panel"]) {
        background-color: transparent !important;
        background-image: none !important;
      }
      /* Single active sticky section header (e.g. Pinned while scrolled): airy frosted glass blur instead of a solid black bar */
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"] [style*="position: sticky"] {
        background-color: transparent !important;
        background-image: linear-gradient(180deg, rgba(20, 14, 34, 0.36) 0%, rgba(16, 12, 28, 0.18) 100%) !important;
        backdrop-filter: blur(12px) saturate(1.4) !important;
        -webkit-backdrop-filter: blur(12px) saturate(1.4) !important;
      }

      /* Subtle neon glass edge rail along the native sidebar border */
      html.ag-lbg-enabled [data-ag-lbg-sidebar-root="1"] {
        position: relative;
        border-right-color: transparent !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-sidebar-root="1"]::after {
        content: "";
        position: absolute;
        top: 6px;
        bottom: 6px;
        right: 0;
        width: 1.5px;
        pointer-events: none;
        z-index: 12;
        border-radius: 99px;
        background: linear-gradient(
          180deg,
          transparent 0%,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 68%, transparent) 18%,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 64%, transparent) 52%,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 58%, transparent) 84%,
          transparent 100%
        );
        opacity: 0.44;
        box-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent);
        transition: opacity 0.35s ease, box-shadow 0.35s ease, filter 0.35s ease;
      }
      html.ag-lbg-enabled.ag-lbg-agent-live [data-ag-lbg-sidebar-root="1"]::after {
        opacity: 0.92;
        filter: brightness(1.16);
        box-shadow:
          0 0 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 58%, transparent),
          0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, transparent);
      }

      /* Hotline Miami × Liquid Glass "+ New Conversation" CTA button (zero layout shift) */
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] {
        position: relative !important;
        overflow: hidden !important;
        border-radius: 11px !important;
        background:
          linear-gradient(105deg, rgba(255, 42, 133, 0.20) 0%, rgba(18, 16, 36, 0.54) 46%, rgba(0, 245, 255, 0.16) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 52%, rgba(255, 255, 255, 0.22)) !important;
        box-shadow:
          inset 3px 0 0 var(--hm-c1, #ff2a85),
          inset 0 1px 0 rgba(255, 255, 255, 0.26),
          0 6px 16px rgba(0, 0, 0, 0.30),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 18%, transparent) !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        letter-spacing: 0.02em !important;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.72), 0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 26%, transparent) !important;
        transition: border-color 0.2s ease, box-shadow 0.22s ease, background 0.22s ease !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]::after {
        content: "";
        position: absolute;
        top: 0; left: -120%; width: 70%; height: 100%;
        background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.20) 50%, transparent 100%);
        transform: skewX(-20deg);
        pointer-events: none;
        transition: left 0.50s cubic-bezier(0.22, 1, 0.36, 1);
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 70%, rgba(255, 255, 255, 0.34)) !important;
        background:
          linear-gradient(105deg, rgba(255, 42, 133, 0.28) 0%, rgba(22, 18, 44, 0.60) 48%, rgba(0, 245, 255, 0.24) 100%) !important;
        box-shadow:
          inset 3px 0 0 var(--hm-c2, #00f5ff),
          inset 0 1px 0 rgba(255, 255, 255, 0.36),
          0 8px 22px rgba(0, 0, 0, 0.38),
          0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 26%, transparent),
          0 0 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 24%, transparent) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]:hover::after {
        left: 145%;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] > *,
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] span,
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] div {
        background: transparent !important;
        background-color: transparent !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] svg {
        color: var(--hm-c2, #00f5ff) !important;
        filter: drop-shadow(0 0 6px color-mix(in srgb, var(--hm-c2, #00f5ff) 70%, transparent)) !important;
      }

      /* Native sidebar conversation rows: pure CSS styling with zero geometry shifts */
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"] {
        border-radius: 10px !important;
        border: 1px solid transparent !important;
        box-sizing: border-box !important;
        transition: border-color 0.15s ease, box-shadow 0.15s ease, background-image 0.15s ease !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow:not(.ag-lbg-minimal-sidebar) [data-testid="conversation-row-sidebar"]:not(:hover):not([aria-current="page"]):not([data-active="true"]):not([data-selected="true"]) {
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(168, 102, 255, 0.08) 0%, rgba(56, 189, 248, 0.06) 55%, rgba(255, 42, 133, 0.07) 100%) !important;
        border-color: rgba(255, 255, 255, 0.08) !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"]:hover {
        background-color: transparent !important;
        background-image: linear-gradient(
          115deg,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 14%, rgba(255, 255, 255, 0.04)) 0%,
          rgba(26, 20, 48, 0.42) 52%,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 14%, rgba(255, 255, 255, 0.04)) 100%
        ) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 44%, rgba(255, 255, 255, 0.20)) !important;
        box-shadow:
          inset 2.5px 0 0 var(--hm-c2, #00f5ff),
          0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent) !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"][aria-current="page"],
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"][data-active="true"],
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"][data-selected="true"] {
        background-color: transparent !important;
        background-image: linear-gradient(
          115deg,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, rgba(255, 255, 255, 0.04)) 0%,
          rgba(120, 60, 180, 0.18) 55%,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, rgba(255, 255, 255, 0.03)) 100%
        ) !important;
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 56%, rgba(255, 255, 255, 0.22)) !important;
        box-shadow:
          inset 3px 0 0 var(--hm-c1, #ff2a85),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, transparent) !important;
      }

      /* Clean Liquid Glass hover for native sidebar controls (Automations, Plugins, Settings, project folders, top icons) without breaking layout */
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sidebar-root="1"] button:not([data-ag-lbg-newconv="1"]):not([data-testid="conversation-row-sidebar"]):hover,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sidebar-root="1"] a:not([data-ag-lbg-newconv="1"]):not([data-testid="conversation-row-sidebar"]):hover,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sidebar-root="1"] [role="button"]:not([data-ag-lbg-newconv="1"]):not([data-testid="conversation-row-sidebar"]):hover {
        background-color: transparent !important;
        background-image: linear-gradient(
          112deg,
          color-mix(in srgb, var(--hm-c1, #ff2a85) 14%, rgba(255, 255, 255, 0.05)) 0%,
          rgba(22, 18, 42, 0.36) 52%,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 14%, rgba(255, 255, 255, 0.05)) 100%
        ) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.16),
          0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent) !important;
        color: #ffffff !important;
      }

      #ag-liquid-bg-fx {
        position: fixed; inset: 0; z-index: 2147482800; pointer-events: none; overflow: hidden;
      }
      .ag-lbg-spark {
        position: fixed; border-radius: 50%; pointer-events: none;
        transform: translate(-50%, -50%);
        animation: agLbgSparkFly 0.48s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      @keyframes agLbgSparkFly {
        0% { opacity: 0.95; transform: translate(-50%, -50%) scale(1.1); }
        100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.1); }
      }

      #ag-liquid-bg-root {
        position: fixed; inset: 0; z-index: -1; pointer-events: none; overflow: hidden;
        contain: strict;
        opacity: 0; transition: opacity 0.35s ease; background: #0a0c12;
      }
      html.ag-lbg-enabled #ag-liquid-bg-root { opacity: 1; }
      #ag-lbg-base { position: absolute; inset: 0; transition: background 0.5s ease; }
      #ag-lbg-media-wrap {
        position: absolute; inset: 0; overflow: hidden; opacity: var(--lbg-media-opacity);
        transition: opacity 0.3s ease; will-change: transform;
      }
      #ag-lbg-img, #ag-lbg-video, #ag-lbg-media-wrap .lbg-media-staging {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: none;
        /* Static cached GPU filter layer — NEVER moved directly with mouse parallax! */
        filter: blur(var(--lbg-media-blur)) saturate(var(--lbg-media-sat)) brightness(var(--lbg-media-bright));
        transform: scale(var(--lbg-media-scale)) translateZ(0);
      }
      #ag-lbg-media-wrap .lbg-media-staging {
        display: block;
        z-index: 2;
        opacity: 0;
        pointer-events: none;
        will-change: opacity;
        transition: opacity 0.46s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-media-wrap .lbg-media-staging.ready {
        opacity: 1;
      }
      /* Zero fullscreen 46px filter blur AND zero mix-blend-mode framebuffer readback -> locked 144Hz GPU! */
      #ag-lbg-orbs {
        position: absolute; inset: -16%; opacity: calc(var(--lbg-iridescence) * 0.72);
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.055));
        will-change: transform;
        transition: opacity 0.35s ease;
      }
      .ag-lbg-orb { position: absolute; border-radius: 50%; will-change: transform; }
      .ag-lbg-orb-1 { width: 66vmax; height: 66vmax; top: -14%; left: -10%; animation: agLbgDrift1 var(--lbg-anim-dur) ease-in-out infinite alternate; }
      .ag-lbg-orb-2 { width: 62vmax; height: 62vmax; bottom: -18%; right: -12%; animation: agLbgDrift2 calc(var(--lbg-anim-dur) * 1.21) ease-in-out infinite alternate; }
      .ag-lbg-orb-3 { width: 52vmax; height: 52vmax; top: 24%; left: 30%; animation: agLbgDrift3 calc(var(--lbg-anim-dur) * 0.85) ease-in-out infinite alternate; }

      /* Single-pass WebGL2/WebGL1 Liquid Caustics shader canvas (display:none when OFF/Focus -> 0 GPU cost!) */
      #ag-lbg-caustics-canvas {
        display: none;
        position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
        opacity: 0.88;
        transform: translateZ(0);
      }
      html.ag-lbg-enabled.ag-lbg-caustics #ag-lbg-caustics-canvas {
        display: block;
      }

      /* No fullscreen 20px CSS blur or mix-blend-mode on canvas -> 144fps mouse trails! */
      #ag-lbg-fluid-canvas {
        position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
        opacity: 0.78;
        transform: translateZ(0);
      }

      /* === HOTLINE MIAMI 2: HAWAII '85 (BEARD JUNGLE WAR) ANIMATED MAP-EDGE OVERFLOWS (144Hz GPU-ONLY, display:none when OFF!) === */
      #ag-lbg-hawaii-edges {
        display: none;
        position: absolute; inset: 0; pointer-events: none; overflow: hidden;
        opacity: 0; transition: opacity 0.6s ease;
      }
      html.ag-lbg-enabled.ag-lbg-hawaii-edges #ag-lbg-hawaii-edges {
        display: block;
        opacity: clamp(0.45, calc(0.76 + var(--lbg-bass, 0) * 0.24), 1);
      }
      .lbg-hw-edge {
        position: absolute; pointer-events: none; will-change: transform, opacity;
        animation-play-state: paused;
      }
      html.ag-lbg-enabled.ag-lbg-hawaii-edges .lbg-hw-edge {
        animation-play-state: running;
      }
      .lbg-hw-top {
        top: -12%; left: -12%; right: -12%; height: 34vh;
        background:
          radial-gradient(62% 95% at 18% 0%, rgba(255, 118, 44, 0.56) 0%, rgba(255, 42, 133, 0.24) 46%, transparent 78%),
          radial-gradient(58% 95% at 84% 0%, rgba(255, 206, 56, 0.48) 0%, rgba(0, 238, 190, 0.22) 48%, transparent 78%);
        animation: agLbgHwWaveA 11s ease-in-out infinite alternate;
      }
      .lbg-hw-bottom {
        bottom: -12%; left: -12%; right: -12%; height: 36vh;
        background:
          radial-gradient(64% 95% at 20% 100%, rgba(0, 238, 186, 0.54) 0%, rgba(56, 189, 248, 0.22) 48%, transparent 78%),
          radial-gradient(62% 95% at 82% 100%, rgba(255, 42, 133, 0.56) 0%, rgba(255, 136, 48, 0.24) 48%, transparent 78%);
        animation: agLbgHwWaveB 13s ease-in-out infinite alternate;
      }
      .lbg-hw-left {
        top: -10%; bottom: -10%; left: -10%; width: 26vw;
        background:
          radial-gradient(95% 58% at 0% 24%, rgba(255, 72, 138, 0.44) 0%, rgba(255, 160, 56, 0.18) 46%, transparent 76%),
          radial-gradient(95% 58% at 0% 78%, rgba(0, 236, 178, 0.44) 0%, rgba(168, 85, 247, 0.18) 48%, transparent 76%);
        animation: agLbgHwWaveC 14s ease-in-out infinite alternate;
      }
      .lbg-hw-right {
        top: -10%; bottom: -10%; right: -10%; width: 28vw;
        background:
          radial-gradient(95% 56% at 100% 22%, rgba(255, 184, 52, 0.48) 0%, rgba(255, 42, 133, 0.20) 46%, transparent 76%),
          radial-gradient(95% 60% at 100% 78%, rgba(0, 234, 255, 0.46) 0%, rgba(192, 38, 211, 0.22) 48%, transparent 76%);
        animation: agLbgHwWaveD 12s ease-in-out infinite alternate;
      }
      @keyframes agLbgHwWaveA {
        0% { transform: translate3d(-4%, 0%, 0) scale(1); opacity: 0.78; }
        50% { transform: translate3d(3%, 2%, 0) scale(1.06); opacity: 1; }
        100% { transform: translate3d(5%, -1%, 0) scale(0.98); opacity: 0.84; }
      }
      @keyframes agLbgHwWaveB {
        0% { transform: translate3d(4%, 0%, 0) scale(1.02); opacity: 0.84; }
        50% { transform: translate3d(-3%, -2%, 0) scale(1.07); opacity: 1; }
        100% { transform: translate3d(-5%, 1%, 0) scale(0.98); opacity: 0.78; }
      }
      @keyframes agLbgHwWaveC {
        0% { transform: translate3d(0%, -4%, 0) scale(1); opacity: 0.76; }
        100% { transform: translate3d(2%, 5%, 0) scale(1.06); opacity: 0.96; }
      }
      @keyframes agLbgHwWaveD {
        0% { transform: translate3d(0%, 4%, 0) scale(1.02); opacity: 0.94; }
        100% { transform: translate3d(-2%, -5%, 0) scale(1.06); opacity: 0.78; }
      }
      #ag-lbg-scrim {
        position: absolute; inset: 0;
        background: rgba(6, 8, 15, var(--lbg-scrim-opacity));
        transition: background 0.2s ease;
      }
      @keyframes agLbgDrift1 {
        0% { transform: translate3d(0%, 0%, 0) scale(1); }
        50% { transform: translate3d(8%, 6%, 0) scale(1.06); }
        100% { transform: translate3d(3%, 10%, 0) scale(0.98); }
      }
      @keyframes agLbgDrift2 {
        0% { transform: translate3d(0%, 0%, 0) scale(1.02); }
        50% { transform: translate3d(-7%, -6%, 0) scale(0.97); }
        100% { transform: translate3d(-10%, 4%, 0) scale(1.05); }
      }
      @keyframes agLbgDrift3 {
        0% { transform: translate3d(-5%, 3%, 0) scale(0.98); }
        50% { transform: translate3d(6%, -6%, 0) scale(1.06); }
        100% { transform: translate3d(-3%, -8%, 0) scale(1.01); }
      }
      @keyframes agLbgSpin {
        from { transform: rotate(0deg) translateZ(0); }
        to { transform: rotate(360deg) translateZ(0); }
      }

      /* === HOTLINE MIAMI + AUDIO-REACTIVE + POWER-SAVE === */
      html.ag-lbg-enabled {
        --lbg-bpm-boost: 0;
        --lbg-bass: 0;
        --lbg-mid: 0;
        --lbg-high: 0;
        --lbg-music-hue: 0deg;
        --lbg-chaos-hue: 0deg;
        --lbg-shake-px: 1.8px;
      }
      /* Pause ONLY infinite ambient animations when hidden — never freeze one-shot entrances (.lbg-th-act/.lbg-th-item) at opacity:0! */
      html.ag-lbg-paused #ag-liquid-bg-root *,
      html.ag-lbg-paused #ag-lbg-island-menu *,
      html.ag-lbg-paused #ag-lbg-island-menu::before,
      html.ag-lbg-paused .hm-fab-ring,
      html.ag-lbg-paused .hm-fab-mask,
      html.ag-lbg-paused .hm-fab-wave i,
      html.ag-lbg-paused .hm-fab-rim,
      html.ag-lbg-paused .hm-fab-status-orb,
      html.ag-lbg-paused .lbg-iq-val,
      html.ag-lbg-paused .lbg-mp-disc.spinning,
      html.ag-lbg-paused .lbg-th-portrait img,
      html.ag-lbg-paused .lbg-th-phasebar > i,
      html.ag-lbg-paused .lbg-th-title,
      html.ag-lbg-paused .lbg-th-w,
      html.ag-lbg-paused .ag-lbg-h3d,
      html.ag-lbg-paused [data-ag-lbg-hero="1"],
      html.ag-lbg-paused [data-ag-lbg-hero-logo="1"] {
        animation-play-state: paused !important;
      }
      html.ag-lbg-enabled #ag-lbg-orbs {
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.055 + var(--lbg-mid, 0) * 0.025 + var(--lbg-bpm-boost, 0) * 0.025)) rotate(calc(var(--lbg-high, 0) * 2.2deg));
        opacity: clamp(0, calc(var(--lbg-iridescence) + var(--lbg-bass, 0) * 0.18 + var(--lbg-mid, 0) * 0.06), 1);
      }
      html.ag-lbg-enabled #ag-liquid-bg-root.ag-lbg-hue-active #ag-lbg-orbs {
        filter: hue-rotate(calc(var(--lbg-chaos-hue, 0deg) + var(--lbg-music-hue, 0deg)));
      }
      html.ag-lbg-chaos-ripple #ag-lbg-scrim {
        animation: agLbgChaosTape 0.36s ease-out;
      }
      @keyframes agLbgChaosTape {
        0% { box-shadow: inset 0 0 0 transparent; }
        35% { box-shadow: inset 0 60px 90px -50px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent), inset 0 -60px 90px -50px color-mix(in srgb, var(--hm-c2, #00f5ff) 36%, transparent); }
        100% { box-shadow: inset 0 0 0 transparent; }
      }

      #ag-liquid-bg-root.ag-lbg-shaking {
        animation: agLbgScreenShake 0.18s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
      }
      @keyframes agLbgScreenShake {
        0%, 100% { transform: translate3d(0, 0, 0); }
        20% { transform: translate3d(calc(var(--lbg-shake-px) * -1), calc(var(--lbg-shake-px) * 0.6), 0); }
        45% { transform: translate3d(var(--lbg-shake-px), calc(var(--lbg-shake-px) * -0.5), 0); }
        70% { transform: translate3d(calc(var(--lbg-shake-px) * -0.5), calc(var(--lbg-shake-px) * -0.4), 0); }
      }

      .ag-lbg-reticle-ring {
        position: fixed;
        width: 14px;
        height: 14px;
        margin-left: -7px;
        margin-top: -7px;
        border-radius: 50%;
        border: 1.5px solid var(--ret-c1, #ff2a85);
        box-shadow: 0 0 10px var(--ret-c2, #00f5ff);
        pointer-events: none;
        animation: agLbgReticleRing 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      @keyframes agLbgReticleRing {
        0% { opacity: 0.85; transform: scale(0.7); }
        100% { opacity: 0; transform: scale(3.4); }
      }

      .hm-fab-mask {
        width: 28px;
        height: 28px;
        object-fit: contain;
        image-rendering: pixelated;
        will-change: transform;
        filter: drop-shadow(-1px 0 0 var(--hm-c2, #00f5ff)) drop-shadow(1px 1px 0 var(--hm-c1, #ff2a85)) drop-shadow(0 2px 5px rgba(0, 0, 0, 0.85));
        animation: agLbgMaskBob 3.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }
      #ag-liquid-bg-fab .hm-fab-avatar {
        transition: scale 0.36s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
      }
      #ag-liquid-bg-fab:hover .hm-fab-avatar {
        scale: 1.08;
        box-shadow: inset 0 1px 4px rgba(255, 255, 255, 0.35), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, transparent);
      }
      .hm-fab-sheen {
        position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none;
      }
      .hm-fab-sheen::after {
        content: ""; position: absolute; top: -40%; bottom: -40%; left: -60%; width: 48%;
        background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.24) 50%, transparent 100%);
        transform: translateX(0) skewX(-18deg);
        opacity: 0;
        transition: opacity 0.25s ease;
      }
      #ag-liquid-bg-fab:hover .hm-fab-sheen::after {
        transform: translateX(360%) skewX(-18deg);
        opacity: 1;
        transition: transform 0.72s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.18s ease;
      }
      .hm-fab-ring {
        position: absolute; inset: -3px; border-radius: 50%; pointer-events: none;
        border: 1.5px solid transparent;
        border-top-color: var(--hm-c2, #00f5ff);
        border-right-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 70%, transparent);
        opacity: 0.45;
        will-change: transform, opacity;
        animation: agLbgRingOrbit 5.5s linear infinite;
        transition: opacity 0.22s ease;
      }
      #ag-liquid-bg-fab:hover .hm-fab-ring { opacity: 0.95; }
      @keyframes agLbgRingOrbit {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .hm-hud-flex {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
      }
      .hm-hud-mask {
        width: 58px;
        height: 58px;
        object-fit: contain;
        image-rendering: pixelated;
        filter: drop-shadow(-2px 0 0 #00f5ff) drop-shadow(2px 2px 0 #ff2a85) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.75));
      }
      #ag-lbg-hm-hud.visible .hm-hud-mask {
        will-change: transform;
        animation: agLbgMaskBob 3.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
      }
      @keyframes agLbgMaskBob {
        0%, 100% { transform: translate3d(0, 0.8px, 0) rotate(-4.2deg) scale(1); }
        25% { transform: translate3d(0.6px, -1.6px, 0) rotate(0.8deg) scale(1.04); }
        50% { transform: translate3d(0, -2.4px, 0) rotate(4.2deg) scale(1.06); }
        75% { transform: translate3d(-0.6px, -0.8px, 0) rotate(-0.8deg) scale(1.02); }
      }
      @keyframes agLbgMaskExcited {
        0%, 100% { transform: translate3d(0, 0px, 0) rotate(-7deg) scale(1.06); }
        50% { transform: translate3d(0, -3.2px, 0) rotate(7deg) scale(1.14); }
      }
      .hm-vcr-img {
        height: 24px;
        width: auto;
        image-rendering: pixelated;
        filter: drop-shadow(-2px 0 0 rgba(0, 245, 255, 0.9)) drop-shadow(2px 0 0 rgba(255, 42, 133, 0.9));
      }
      .hm-stage-row {
        display: inline-flex;
        align-items: center;
        gap: 14px;
      }
      .hm-go-arrow {
        height: 36px;
        width: auto;
        image-rendering: pixelated;
        filter: drop-shadow(0 0 12px rgba(255, 42, 133, 0.85));
      }
      #ag-lbg-hm-stage.active .hm-go-arrow {
        animation: agLbgGoBlink 0.32s steps(2) infinite;
      }
      .lbg-media-vid-ph {
        width: 100%; height: 100%;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        background: radial-gradient(circle at 30% 25%, rgba(0, 245, 255, 0.20), transparent 60%), linear-gradient(135deg, rgba(16, 18, 36, 0.94), rgba(44, 14, 48, 0.92));
        color: rgba(235, 244, 255, 0.88);
        font-size: 9px; font-weight: 800; letter-spacing: 0.08em;
        padding: 4px; text-align: center;
      }
      .lbg-media-vid-ph .vid-icon {
        width: 22px; height: 22px; border-radius: 50%;
        display: grid; place-items: center;
        background: rgba(255, 42, 133, 0.24);
        border: 1px solid rgba(0, 245, 255, 0.50);
        color: #7ef9ff;
      }
      .lbg-media-vid-ph .vid-name {
        max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 8px; opacity: 0.72; letter-spacing: 0.02em; font-weight: 600;
      }
      @keyframes agLbgGoBlink {
        0% { opacity: 1; transform: translateX(0); }
        50% { opacity: 0.35; transform: translateX(6px); }
        100% { opacity: 1; transform: translateX(0); }
      }
      .lbg-mask-grid {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
        margin-bottom: 10px;
      }
      .lbg-mask-btn {
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 7px 2px;
        border-radius: 11px;
        border: 1px solid rgba(255, 255, 255, 0.13);
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.065), rgba(255, 255, 255, 0.02));
        color: #eef2ff;
        cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10);
        animation: agLbgStaggerIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        animation-delay: calc(var(--i, 0) * 24ms);
        transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.2s ease, background 0.2s ease, box-shadow 0.22s ease;
      }
      .lbg-mask-btn::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(115deg, transparent 22%, rgba(255, 255, 255, 0.22) 50%, transparent 78%);
        transform: translateX(-135%);
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        pointer-events: none;
      }
      .lbg-mask-btn:hover {
        transform: translateY(-3px) scale(1.06);
        background: linear-gradient(155deg, rgba(255, 255, 255, 0.14), rgba(0, 245, 255, 0.08));
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, rgba(255, 255, 255, 0.28));
        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.36), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent);
      }
      .lbg-mask-btn:hover::after { transform: translateX(135%); }
      .lbg-mask-btn:active { transform: translateY(0) scale(0.94); }
      .lbg-mask-btn.active {
        border-color: #ff2a85;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.30), rgba(0, 224, 255, 0.24));
        box-shadow: 0 0 18px rgba(255, 42, 133, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.30);
      }
      .lbg-mask-btn img {
        width: 38px;
        height: 38px;
        object-fit: contain;
        image-rendering: pixelated;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.7));
        transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .lbg-mask-btn:hover img {
        transform: scale(1.16) rotate(-5deg) translateY(-2px);
      }
      .lbg-mask-btn.active img {
        animation: agLbgMaskFloat 2.6s ease-in-out infinite;
      }
      @keyframes agLbgMaskFloat {
        0%, 100% { transform: translateY(0) scale(1.04); }
        50% { transform: translateY(-2.5px) scale(1.08) rotate(2deg); }
      }
      .lbg-mask-btn span {
        font-size: 9.5px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
      }

      /* Combo Counter & Score HUD */
      #ag-lbg-hm-hud {
        position: fixed;
        top: 72px;
        right: 24px;
        z-index: 2147482700;
        pointer-events: none;
        text-align: right;
        font-family: "Impact", "Arial Black", system-ui, sans-serif;
        opacity: 0;
        transform: perspective(420px) rotateY(-10deg) rotateZ(-2.5deg) translateY(-10px) scale(0.92);
        transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-hm-hud.visible {
        opacity: 1;
        transform: perspective(420px) rotateY(-8deg) rotateZ(-2.2deg) translateY(0) scale(1);
      }
      #ag-lbg-hm-hud.bump {
        animation: agLbgHudBump 0.16s ease-out;
      }
      @keyframes agLbgHudBump {
        0% { transform: perspective(420px) rotateY(-12deg) rotateZ(-4deg) scale(1.16); }
        100% { transform: perspective(420px) rotateY(-8deg) rotateZ(-2.2deg) scale(1); }
      }
      .hm-combo-row { display: flex; align-items: baseline; justify-content: flex-end; gap: 7px; }
      .hm-x {
        font-size: 30px;
        line-height: 1;
        color: #ffe600;
        text-shadow: -2px 0 0 #00f5ff, 2px 2px 0 #ff2a85, 4px 4px 0 #4c1d95, 0 0 18px rgba(255, 42, 133, 0.75);
      }
      .hm-label {
        font-size: 20px;
        letter-spacing: 0.06em;
        color: #ffffff;
        text-shadow: -1.5px 0 0 #00f5ff, 2px 2px 0 #ff2a85, 3px 3px 0 #3b0764;
      }
      .hm-bar-track {
        width: 164px;
        height: 4px;
        margin: 4px 0 4px auto;
        background: rgba(255, 255, 255, 0.14);
        border-radius: 99px;
        overflow: hidden;
      }
      .hm-bar-fill {
        width: 100%;
        height: 100%;
        transform-origin: right center;
        background: linear-gradient(90deg, #ff2a85, #ffe600, #00f5ff);
        box-shadow: 0 0 10px #ff2a85;
      }
      .hm-bar-fill.hm-drain-a {
        animation: agLbgHmDrainA 1.85s linear forwards;
      }
      .hm-bar-fill.hm-drain-b {
        animation: agLbgHmDrainB 1.85s linear forwards;
      }
      @keyframes agLbgHmDrainA {
        0% { transform: scaleX(1); }
        100% { transform: scaleX(0); }
      }
      @keyframes agLbgHmDrainB {
        0% { transform: scaleX(1); }
        100% { transform: scaleX(0); }
      }
      .hm-score {
        font-size: 13px;
        letter-spacing: 0.08em;
        color: #9bf8ff;
        text-shadow: 1px 1px 0 #ff2a85, 0 0 10px rgba(0, 245, 255, 0.65);
      }
      .hm-bonus {
        font-size: 16px;
        color: #46f5c0;
        min-height: 18px;
        text-shadow: 1.5px 1.5px 0 #ff2a85, 0 0 12px rgba(70, 245, 192, 0.75);
      }
      .hm-bonus.pop { animation: agLbgBonusPop 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes agLbgBonusPop {
        0% { transform: scale(1.35) translateY(6px); opacity: 0; }
        100% { transform: scale(1) translateY(0); opacity: 1; }
      }

      /* VHS Tape Switch Glitch Overlay */
      #ag-lbg-hm-vhs {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 2147482750;
        pointer-events: none;
        opacity: 0;
        overflow: hidden;
      }
      #ag-lbg-hm-vhs.active {
        display: block;
        animation: agLbgVhsFlash 0.46s ease-out forwards;
      }
      #ag-lbg-hm-vhs.analog-snap {
        display: block;
        animation: agLbgAnalogSnap 0.22s steps(3) forwards;
      }
      #ag-lbg-hm-vhs.analog-snap .hm-vhs-stamp { display: none; }
      #ag-lbg-hm-vhs.analog-snap .hm-vhs-band {
        animation: agLbgVhsTrack 0.22s linear 1;
      }
      @keyframes agLbgAnalogSnap {
        0% { opacity: 0; }
        25% { opacity: 0.92; filter: hue-rotate(16deg); }
        65% { opacity: 0.58; filter: hue-rotate(-14deg); }
        100% { opacity: 0; }
      }
      /* === 12. ANALOG OPTICS (1px chromatic glass rim + static VHS grain) & SHARP HUD LIVE/COOL CONTRAST (v3.3.0) === */
      #ag-lbg-analog-grain {
        display: none;
        position: absolute; inset: 0; pointer-events: none; z-index: 3;
        opacity: 0;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
        background-repeat: repeat;
        mix-blend-mode: overlay;
      }
      html.ag-lbg-enabled.ag-lbg-analog-optics #ag-lbg-analog-grain {
        display: block;
        opacity: 0.055;
      }
      /* 1px cyan/magenta chromatic aberration along liquid-glass edges (pure CSS box-shadow, zero GPU cost!) */
      html.ag-lbg-enabled.ag-lbg-analog-optics #ag-liquid-bg-fab.island-mode,
      html.ag-lbg-enabled.ag-lbg-analog-optics #ag-lbg-island-menu.open,
      html.ag-lbg-enabled.ag-lbg-analog-optics .ag-lbg-composer-card,
      html.ag-lbg-enabled.ag-lbg-analog-optics #ag-liquid-bg-studio.open {
        box-shadow:
          0 10px 30px rgba(0, 0, 0, 0.44),
          inset 1px 0 0 rgba(0, 245, 255, 0.46),
          inset -1px 0 0 rgba(255, 42, 133, 0.46),
          inset 0 1px 0 rgba(255, 255, 255, 0.42),
          inset 0 -1px 0 rgba(255, 255, 255, 0.09) !important;
      }
      html.ag-lbg-enabled.ag-lbg-analog-optics .lbg-th-act {
        box-shadow:
          inset 1px 0 0 rgba(0, 245, 255, 0.36),
          inset -1px 0 0 rgba(255, 42, 133, 0.36),
          inset 0 1px 0 rgba(255, 255, 255, 0.28),
          0 2px 8px rgba(0, 0, 0, 0.22);
      }
      /* Sharp HUD contrast: LIVE neon active rim vs instant COOL dark matte glass on stop */
      html.ag-lbg-enabled.ag-lbg-agent-live #ag-liquid-bg-fab.island-mode {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 85%, #ffffff) !important;
        box-shadow:
          0 6px 24px rgba(0, 0, 0, 0.48),
          0 0 22px color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, transparent),
          0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 40%, transparent),
          inset 1px 0 0 rgba(0, 245, 255, 0.65),
          inset -1px 0 0 rgba(255, 42, 133, 0.65),
          inset 0 1px 0 rgba(255, 255, 255, 0.52) !important;
      }
      html.ag-lbg-enabled.ag-lbg-agent-live .ag-lbg-composer-card {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 70%, rgba(255, 255, 255, 0.24)) !important;
        box-shadow:
          0 10px 32px rgba(0, 0, 0, 0.42),
          0 0 22px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent),
          inset 1px 0 0 color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, transparent),
          inset -1px 0 0 color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
      }
      html.ag-lbg-enabled.ag-lbg-agent-cool #ag-liquid-bg-fab.island-mode {
        border-color: rgba(255, 255, 255, 0.18) !important;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(12, 14, 24, 0.28) 100%),
          linear-gradient(135deg, rgba(14, 16, 26, 0.72), rgba(20, 14, 28, 0.70)) !important;
      }
      /* HM End-of-Level Status Stamp inside thought header on turn stop */
      .lbg-th-stamp {
        display: none;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 9.5px; font-weight: 900; font-style: italic; letter-spacing: 0.1em;
        padding: 1px 7px; border-radius: 5px;
        text-transform: uppercase;
        border: 1px solid rgba(52, 211, 153, 0.56);
        background: rgba(12, 22, 24, 0.72);
        color: #6ee7b7;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.22), inset 1px 0 0 rgba(0, 245, 255, 0.45);
      }
      .lbg-th-stamp.show {
        display: inline-flex; align-items: center;
      }
      .lbg-th-stamp.hit {
        animation: agLbgStampHit 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .lbg-th-stamp.err {
        border-color: rgba(255, 42, 85, 0.72);
        background: rgba(38, 10, 18, 0.78);
        color: #ff6b8b;
        box-shadow: 0 0 12px rgba(255, 42, 85, 0.32);
      }
      .lbg-th-rank {
        display: inline-block; margin-left: 5px; padding: 0 4px; border-radius: 2px;
        font-weight: 900; font-style: italic; letter-spacing: 0.04em;
        background: rgba(255, 255, 255, 0.12);
      }
      .lbg-th-rank.rank-s { color: #ffe066; text-shadow: 0 0 10px rgba(255, 224, 102, 0.85); background: rgba(255, 190, 11, 0.24); }
      .lbg-th-rank.rank-ap { color: #ff66b2; text-shadow: 0 0 10px rgba(255, 42, 133, 0.85); background: rgba(255, 42, 133, 0.22); }
      .lbg-th-rank.rank-a { color: #7ef9ff; text-shadow: 0 0 8px rgba(0, 245, 255, 0.8); background: rgba(0, 245, 255, 0.18); }
      .lbg-th-rank.rank-b { color: #d8b4fe; text-shadow: 0 0 8px rgba(192, 132, 252, 0.75); background: rgba(168, 85, 247, 0.20); }

      /* === v3.5.0 HOTLINE MIAMI AUTHENTIC FX (Palms Parallax, VHS OSD + Tracking, Floating Score Popups) === */
      #ag-lbg-palms {
        display: none;
        position: absolute; inset: 0; pointer-events: none; overflow: hidden;
        opacity: 0;
        transform: translate3d(var(--lbg-px, 0px), var(--lbg-py, 0px), 0) scale(1.04);
      }
      html.ag-lbg-enabled.ag-lbg-palms #ag-lbg-palms {
        display: block;
        opacity: 0.28;
        will-change: transform;
      }
      #ag-lbg-palms svg {
        position: absolute; bottom: -8px; left: 0; width: 100%; height: 42%;
        object-fit: cover; filter: drop-shadow(0 0 18px color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, transparent));
      }
      .ag-lbg-score-pop {
        position: fixed; z-index: 2147482930; pointer-events: none;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 15px; font-weight: 900; font-style: italic; letter-spacing: 0.08em;
        color: #ffe066;
        text-shadow: -1.5px -1px 0 rgba(0, 245, 255, 0.78), 2px 2px 0 rgba(255, 42, 133, 0.9), 0 0 14px rgba(255, 190, 11, 0.7);
        white-space: nowrap;
        will-change: transform, opacity;
        animation: agLbgScorePopFly 0.88s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .ag-lbg-score-pop.tone-cyan {
        color: #7ef9ff;
        text-shadow: -1px -1px 0 rgba(255, 42, 133, 0.72), 2px 2px 0 rgba(99, 102, 241, 0.85), 0 0 12px rgba(0, 245, 255, 0.65);
      }
      .ag-lbg-score-pop.tone-pink {
        color: #ff66b2;
        text-shadow: -1.5px -1px 0 rgba(255, 224, 102, 0.78), 2px 2px 0 rgba(168, 85, 247, 0.85), 0 0 14px rgba(255, 42, 133, 0.7);
      }
      @keyframes agLbgScorePopFly {
        0%   { opacity: 0; transform: translate3d(-50%, 4px, 0) scale(0.72) rotate(-7deg); }
        22%  { opacity: 1; transform: translate3d(-50%, -14px, 0) scale(1.12) rotate(3deg); }
        100% { opacity: 0; transform: translate3d(-50%, -44px, 0) scale(0.92) rotate(-4deg); }
      }
      @keyframes agLbgStampHit {
        0% { opacity: 0; transform: scale(1.38) skewX(-10deg); }
        65% { opacity: 1; transform: scale(0.95) skewX(-4deg); }
        100% { opacity: 1; transform: scale(1) skewX(0deg); }
      }
      /* Quick Mask Preset Strip inside Dynamic Island popover (Smooth Accordion) */
      .lbg-im-masks-wrap {
        margin-top: 9px; padding-top: 7px;
        border-top: 1px solid rgba(255, 255, 255, 0.10);
      }
      .lbg-im-masks-head {
        display: flex; align-items: center; justify-content: space-between; width: 100%;
        padding: 4px 6px; border-radius: 10px; border: 1px solid transparent;
        background: transparent; cursor: pointer;
        font-size: 9.5px; font-weight: 800; letter-spacing: 0.1em;
        color: rgba(214, 228, 255, 0.72);
        transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;
      }
      .lbg-im-masks-head:hover {
        background: rgba(255, 255, 255, 0.07);
        border-color: rgba(255, 255, 255, 0.14);
        color: #fff;
      }
      .lbg-im-masks-body {
        display: grid; grid-template-rows: 1fr; opacity: 1; margin-top: 6px;
        transition: grid-template-rows 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, margin-top 0.26s ease;
      }
      .lbg-im-masks-wrap.collapsed .lbg-im-masks-body {
        grid-template-rows: 0fr; opacity: 0; margin-top: 0; pointer-events: none;
      }
      .lbg-im-masks-inner { overflow: hidden; }
      .lbg-im-masks-left { display: inline-flex; align-items: center; gap: 6px; }
      .lbg-im-masks-left img { width: 15px; height: 15px; object-fit: contain; image-rendering: pixelated; filter: drop-shadow(0 1px 4px rgba(0,0,0,0.7)); }
      .lbg-im-masks-role {
        font-family: "Consolas", monospace; font-size: 9px; font-weight: 700;
        color: var(--hm-c2, #7ef9ff); letter-spacing: 0.03em;
        display: inline-flex; align-items: center; gap: 5px;
      }
      .lbg-im-masks-chev {
        display: inline-flex; align-items: center; justify-content: center;
        color: rgba(214, 228, 255, 0.78);
        transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), color 0.16s ease;
        transform: rotate(180deg);
      }
      .lbg-im-masks-wrap.collapsed .lbg-im-masks-chev { transform: rotate(0deg); }
      .lbg-im-masks-head:hover .lbg-im-masks-chev { color: #fff; }
      .lbg-im-masks {
        display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; padding: 1px 0 2px 0;
      }
      .lbg-im-mbtn {
        display: flex; flex-direction: column; align-items: center; gap: 2px;
        padding: 5px 2px 4px 2px; border-radius: 11px; cursor: pointer;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.11);
        color: rgba(232, 240, 255, 0.78);
        transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
      }
      .lbg-im-mbtn:hover {
        background: rgba(255, 255, 255, 0.12);
        border-color: var(--mc2, #00f5ff);
        transform: translateY(-1px);
      }
      .lbg-im-mbtn.active {
        background: linear-gradient(145deg, color-mix(in srgb, var(--mc1, #ff2a85) 28%, rgba(20,16,36,0.5)), color-mix(in srgb, var(--mc2, #00f5ff) 18%, rgba(16,18,34,0.5)));
        border-color: var(--mc1, #ff2a85);
        box-shadow: 0 0 12px color-mix(in srgb, var(--mc1, #ff2a85) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.28);
        color: #ffffff;
      }
      .lbg-im-mbtn img {
        width: 21px; height: 21px; object-fit: contain; image-rendering: pixelated;
        filter: drop-shadow(0 1px 4px rgba(0,0,0,0.85));
      }
      .lbg-im-mbtn span {
        font-size: 8.5px; font-weight: 800; letter-spacing: 0.02em; line-height: 1;
      }
      .hm-vhs-band {
        position: absolute;
        left: 0; right: 0; top: 0;
        height: 22%;
        background: linear-gradient(180deg, transparent, rgba(0, 245, 255, 0.18), rgba(255, 42, 133, 0.24), transparent);
        filter: blur(2px);
        transform: translate3d(0, -120%, 0);
      }
      #ag-lbg-hm-vhs.active .hm-vhs-band {
        animation: agLbgVhsTrack 0.44s linear infinite;
      }
      .hm-vhs-stamp {
        position: absolute;
        top: 56px;
        left: 290px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: "Consolas", "Courier New", monospace;
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #ffffff;
        text-shadow: -2px 0 0 rgba(0, 245, 255, 0.9), 2px 0 0 rgba(255, 42, 133, 0.9), 0 0 12px rgba(0, 0, 0, 0.9);
      }
      .hm-vhs-rec { color: #ff3b5c; }
      @keyframes agLbgVhsFlash {
        0% { opacity: 0; }
        15% { opacity: 1; }
        78% { opacity: 0.92; }
        100% { opacity: 0; }
      }
      @keyframes agLbgVhsTrack {
        0% { transform: translate3d(0, -120%, 0); }
        100% { transform: translate3d(0, 520%, 0); }
      }

      /* STAGE CLEAR Compact Corner Glass Chip (backdrop-filter ONLY when active -> 0 idle GPU!) */
      #ag-lbg-hm-stage {
        position: fixed;
        top: 46px;
        right: 20px;
        z-index: 2147482760;
        pointer-events: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 13px;
        border-radius: 999px;
        background: linear-gradient(135deg, rgba(16, 20, 40, 0.68), rgba(34, 14, 52, 0.72));
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, rgba(255, 255, 255, 0.25));
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.48), 0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.28);
        opacity: 0;
        transform: translate3d(26px, 0, 0) scale(0.94);
      }
      #ag-lbg-hm-stage.active {
        backdrop-filter: blur(18px) saturate(1.9);
        -webkit-backdrop-filter: blur(18px) saturate(1.9);
        animation: agLbgStageClear 2.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .hm-stage-dot {
        width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
        background: #00f5ff;
        box-shadow: 0 0 10px #00f5ff, 0 0 16px #ff2a85;
      }
      .hm-stage-main {
        font-family: "Consolas", system-ui, sans-serif;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.12em;
        color: #ffffff;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.65), 1px 1px 0 rgba(255, 42, 133, 0.75);
      }
      #ag-lbg-hm-stage .hm-go-arrow {
        height: 15px; width: auto; image-rendering: pixelated;
        filter: drop-shadow(0 0 6px rgba(255, 42, 133, 0.7));
      }
      .hm-stage-sub {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 99px;
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.42), rgba(0, 224, 255, 0.36));
        border: 1px solid rgba(255, 255, 255, 0.25);
        font-family: "Consolas", system-ui, sans-serif;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: #f8fbff;
      }
      @keyframes agLbgStageClear {
        0% { opacity: 0; transform: translate3d(28px, 0, 0) scale(0.92); }
        14% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        84% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        100% { opacity: 0; transform: translate3d(18px, 0, 0) scale(0.96); }
      }

      /* Optional Retro CRT Scanlines */
      #ag-lbg-hm-scanlines {
        display: none;
        position: fixed;
        inset: 0;
        z-index: 2147482600;
        pointer-events: none;
        opacity: 0;
        background: repeating-linear-gradient(
          0deg,
          rgba(0, 0, 0, 0.18) 0px,
          rgba(0, 0, 0, 0.18) 1px,
          transparent 1px,
          transparent 3px
        );
      }
      html.ag-lbg-enabled.ag-lbg-scanlines #ag-lbg-hm-scanlines {
        display: block;
        opacity: 0.65;
      }

      /* Floating Studio Trigger Pill */
      /* Alive Draggable Mascot Bubble — true translucent Liquid Glass capsule + live status + quick-actions on hover */
      #ag-liquid-bg-fab {
        position: fixed; right: 22px; bottom: 20px; z-index: 2147482900;
        height: 46px; min-width: 46px; padding: 5px 12px 5px 6px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 48%, rgba(0, 0, 0, 0.10) 100%),
          linear-gradient(135deg, rgba(14, 18, 32, 0.52), rgba(28, 12, 40, 0.48));
        backdrop-filter: blur(12px) saturate(1.6); -webkit-backdrop-filter: blur(12px) saturate(1.6);
        box-shadow:
          0 10px 30px rgba(0, 0, 0, 0.44),
          0 0 calc(16px + var(--lbg-bass, 0) * 26px) color-mix(in srgb, var(--hm-c1, #ff2a85) 28%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.38),
          inset 0 -1px 0 rgba(255, 255, 255, 0.08);
        cursor: grab; display: inline-flex; align-items: center; gap: 9px;
        color: #f8fbff; opacity: 0.96; overflow: visible;
        transform: scale(calc(1 + var(--lbg-bpm-boost, 0) * 0.07 + var(--lbg-bass, 0) * 0.08));
        translate: var(--lbg-dodge-x, 0px) var(--lbg-dodge-y, 0px);
        transition: box-shadow 0.25s ease, border-color 0.25s ease, opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), padding 0.22s ease, translate 0.72s cubic-bezier(0.16, 1, 0.3, 1), filter 0.4s ease;
        user-select: none; -webkit-app-region: no-drag;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
      }
      #ag-liquid-bg-fab .hm-fab-wave,
      #ag-liquid-bg-fab .hm-fab-status-orb { display: none; }
      #ag-liquid-bg-fab.compact { padding: 5px; width: 46px; justify-content: center; gap: 0; }
      #ag-liquid-bg-fab.dragging { cursor: grabbing; transition: none; translate: 0px 0px !important; opacity: 1 !important; box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65), 0 0 28px color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, transparent); }
      #ag-liquid-bg-fab.lbg-dodge-ghost:not(:hover):not(.dragging),
      #ag-lbg-mini-player.lbg-dodge-ghost:not(:hover):not(.dragging),
      #ag-lbg-answering.lbg-dodge-ghost:not(:hover) {
        opacity: 0.22 !important;
        filter: saturate(0.75);
      }
      #ag-liquid-bg-fab::before {
        content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1.3px;
        background: linear-gradient(135deg, var(--hm-c2, #00f5ff), rgba(255, 255, 255, 0.32), var(--hm-c1, #ff2a85));
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor; mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); mask-composite: exclude;
        pointer-events: none; opacity: 0.88;
      }
      #ag-liquid-bg-fab:hover {
        opacity: 1;
        box-shadow:
          0 12px 34px rgba(0, 0, 0, 0.56),
          0 0 24px color-mix(in srgb, var(--hm-c2, #00f5ff) 40%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.45);
      }
      #ag-liquid-bg-fab .hm-fab-avatar {
        width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; position: relative;
        background: radial-gradient(circle at 35% 28%, color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.1)), rgba(10, 12, 22, 0.62));
        border: 1px solid rgba(255, 255, 255, 0.24); flex-shrink: 0;
        box-shadow: inset 0 1px 3px rgba(255, 255, 255, 0.25);
      }
      #ag-liquid-bg-fab .hm-fab-dot {
        position: absolute; right: -1px; bottom: -1px; width: 9px; height: 9px; border-radius: 50%;
        background: #34d399; border: 1.5px solid rgba(10, 14, 24, 0.92);
        box-shadow: 0 0 8px #34d399;
      }
      #ag-liquid-bg-fab .hm-fab-dot.busy { background: #ff2a85; box-shadow: 0 0 10px #ff2a85; animation: agLbgPulseDot 1.1s ease-in-out infinite; }
      #ag-liquid-bg-fab .hm-fab-dot.focus { background: #38bdf8; box-shadow: 0 0 8px #38bdf8; }
      #ag-liquid-bg-fab .hm-fab-meta { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.18; text-align: left; max-width: 126px; }
      #ag-liquid-bg-fab.compact .hm-fab-meta { display: none; }
      #ag-liquid-bg-fab .hm-fab-user { font-size: 11.5px; font-weight: 700; color: #ffffff; letter-spacing: 0.01em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 124px; }
      #ag-liquid-bg-fab .hm-fab-sub {
        font-size: 9.5px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
        background: linear-gradient(90deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85));
        -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
      }
      #ag-liquid-bg-fab .hm-fab-quick {
        display: inline-flex; align-items: center; gap: 3px;
        max-width: 0; opacity: 0; overflow: hidden; margin-left: 0;
        transition: max-width 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, margin-left 0.22s ease;
      }
      #ag-liquid-bg-fab:hover .hm-fab-quick { max-width: 90px; opacity: 1; margin-left: 2px; }
      #ag-liquid-bg-fab.compact .hm-fab-quick { display: none; }
      .hm-fab-qbtn {
        width: 24px; height: 24px; border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(255, 255, 255, 0.08);
        color: #eef4ff; display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; padding: 0; transition: background-color 0.15s ease, transform 0.12s ease, border-color 0.15s ease;
      }
      .hm-fab-qbtn:hover { background: rgba(255, 255, 255, 0.22); border-color: var(--hm-c2, #00f5ff); color: #fff; }
      .hm-fab-qbtn:active { transform: scale(0.9); }
      .hm-fab-qbtn.on { background: color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent); border-color: var(--hm-c1, #ff2a85); color: #fff; }

      /* Minimalist Borderless Shimmering Liquid Glass 5h / Weekly Strip tucked seamlessly under Gemini Model */
      #ag-lbg-inline-quota {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-left: 8px;
        margin-top: 1px;
        padding: 0 2px;
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.04em;
        user-select: none;
        cursor: pointer;
        flex-shrink: 0;
        opacity: 0.90;
        transition: opacity 0.18s ease, transform 0.16s ease;
      }
      #ag-lbg-inline-quota:hover {
        opacity: 1;
        transform: translateY(-0.5px);
      }
      #ag-lbg-inline-quota * { box-sizing: border-box; }
      .lbg-iq-slot {
        display: inline-flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        white-space: nowrap;
      }
      .lbg-iq-row {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .lbg-iq-bar {
        width: 34px;
        height: 2.5px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.14);
        overflow: hidden;
      }
      .lbg-iq-bar > i {
        display: block;
        height: 100%;
        border-radius: inherit;
        transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .lbg-iq-bar.ok > i { background: linear-gradient(90deg, #38bdf8, #a5f3fc); box-shadow: 0 0 6px rgba(56, 189, 248, 0.65); }
      .lbg-iq-bar.mid > i { background: linear-gradient(90deg, #fbbf24, #fde68a); box-shadow: 0 0 6px rgba(251, 191, 36, 0.65); }
      .lbg-iq-bar.low > i { background: linear-gradient(90deg, #ff2a85, #fda4af); box-shadow: 0 0 6px rgba(255, 42, 133, 0.72); }
      .lbg-iq-lbl {
        font-size: 10px;
        font-weight: 600;
        color: rgba(210, 224, 248, 0.56);
        letter-spacing: 0.05em;
      }
      .lbg-iq-val {
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: agLbgSoftGlow 3.6s ease-in-out infinite;
        text-shadow: none !important;
      }
      .lbg-iq-val.ok {
        background-image: linear-gradient(95deg, #a5f3fc 0%, #38bdf8 35%, #c084fc 70%, #a5f3fc 100%);
      }
      .lbg-iq-val.mid {
        background-image: linear-gradient(95deg, #fde68a 0%, #fbbf24 40%, #f472b6 75%, #fde68a 100%);
      }
      .lbg-iq-val.low {
        background-image: linear-gradient(95deg, #fda4af 0%, #ff2a85 45%, #c084fc 80%, #fda4af 100%);
      }
      .lbg-iq-rst {
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.01em;
        color: rgba(214, 228, 255, 0.58);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .lbg-iq-dot {
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.28);
      }

      /* Integrated Liquid Glass Miami skin over Effort Slider (only when enabled) */
      html.ag-lbg-enabled .ces-section {
        border-radius: 12px !important;
        background: linear-gradient(135deg, rgba(16, 20, 36, 0.54), rgba(26, 14, 40, 0.52)) !important;
        border: 1px solid rgba(255, 255, 255, 0.12) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;
      }
      #ag-liquid-bg-fab.anim-spin .hm-fab-mask { animation: agLbgFabSpin 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
      #ag-liquid-bg-fab.anim-glitch .hm-fab-mask { animation: agLbgFabGlitch 0.42s steps(3); }
      #ag-liquid-bg-fab.anim-pop { animation: agLbgFabPop 0.48s cubic-bezier(0.22, 1, 0.36, 1); }
      @keyframes agLbgFabSpin { 0% { transform: rotate(0deg) scale(1); } 50% { transform: rotate(190deg) scale(1.22); } 100% { transform: rotate(360deg) scale(1); } }
      @keyframes agLbgFabGlitch {
        0%, 100% { transform: translate(0, 0); filter: drop-shadow(-1px 0 0 #00f5ff) drop-shadow(1px 0 0 #ff2a85); }
        33% { transform: translate(-2px, 1px) skewX(8deg); filter: drop-shadow(-3px 0 0 #00f5ff) drop-shadow(3px 0 0 #ff2a85); }
        66% { transform: translate(2px, -1px) skewX(-6deg); filter: drop-shadow(2px 0 0 #ffe600) drop-shadow(-2px 0 0 #ff2a85); }
      }
      @keyframes agLbgFabPop { 0% { transform: scale(1); } 40% { transform: scale(1.16) translateY(-4px); } 100% { transform: scale(1); } }

      #ag-lbg-fab-whisper {
        position: fixed; z-index: 2147482910; pointer-events: none;
        padding: 6px 11px; border-radius: 12px;
        background: linear-gradient(135deg, rgba(14, 18, 32, 0.90), rgba(28, 14, 42, 0.90));
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, rgba(255, 255, 255, 0.22));
        color: #f8fbff;
        font-family: "Consolas", -apple-system, sans-serif; font-size: 10.5px; font-weight: 700; letter-spacing: 0.05em;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.5), 0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent);
        opacity: 0; transform: translateY(8px) scale(0.94); transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        white-space: nowrap;
      }
      #ag-lbg-fab-whisper.show { opacity: 1; transform: translateY(0) scale(1); backdrop-filter: blur(10px); }

      /* Floating Draggable Spotify-Style Glass Mini-Player (backdrop-filter ONLY when visible!) */
      #ag-lbg-mini-player {
        position: fixed; left: 268px; bottom: 20px; z-index: 2147482890;
        width: 224px; border-radius: 18px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: linear-gradient(135deg, rgba(13, 17, 30, 0.84), rgba(24, 14, 38, 0.82));
        box-shadow:
          0 12px 34px rgba(0, 0, 0, 0.52),
          0 0 calc(10px + var(--lbg-bass, 0) * 24px) color-mix(in srgb, var(--hm-c1, #ff2a85) 26%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.24);
        color: #f8fbff; padding: 7px 10px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        opacity: 0; pointer-events: none; transform: translateY(14px) scale(0.94);
        translate: var(--lbg-dodge-x, 0px) var(--lbg-dodge-y, 0px);
        transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), translate 0.72s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, filter 0.4s ease;
        user-select: none; -webkit-app-region: no-drag; cursor: grab; box-sizing: border-box;
      }
      #ag-lbg-mini-player.visible { opacity: 1; pointer-events: auto; transform: translateY(0) scale(1); backdrop-filter: blur(14px) saturate(1.6); -webkit-backdrop-filter: blur(14px) saturate(1.6); }
      #ag-lbg-mini-player.dragging { cursor: grabbing; transition: none; translate: 0px 0px !important; opacity: 1 !important; }
      #ag-lbg-mini-player:hover, #ag-lbg-mini-player.expanded { width: 320px; padding: 10px 12px; }
      #ag-lbg-mini-player * { box-sizing: border-box; text-shadow: none !important; }
      .lbg-mp-top { display: flex; align-items: center; gap: 9px; }
      .lbg-mp-disc {
        width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0; position: relative;
        background: radial-gradient(circle at 50% 50%, #1a1f36 0%, #0b0e18 60%, #ff2a85 100%);
        border: 1.5px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 60%, rgba(255, 255, 255, 0.3));
        display: flex; align-items: center; justify-content: center; overflow: hidden;
        box-shadow: 0 0 calc(8px + var(--lbg-bass, 0) * 16px) color-mix(in srgb, var(--hm-c1, #ff2a85) 45%, transparent);
      }
      .lbg-mp-disc.spinning { animation: agLbgSpin 8s linear infinite; }
      .lbg-mp-disc img { width: 22px; height: 22px; object-fit: contain; image-rendering: pixelated; }
      .lbg-mp-info { flex: 1; min-width: 0; }
      .lbg-mp-title { font-size: 11.5px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .lbg-mp-sub { font-size: 9.5px; color: rgba(216, 228, 255, 0.65); display: flex; align-items: center; gap: 6px; margin-top: 1px; }
      .lbg-mp-eq { display: flex; align-items: flex-end; gap: 2px; height: 14px; flex-shrink: 0; }
      .lbg-eq-bar {
        width: 2.5px; height: 14px; border-radius: 99px; transform-origin: bottom center; transform: scaleY(0.2);
        background: linear-gradient(180deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85));
        transition: transform 0.06s linear;
      }
      .lbg-mp-extra {
        max-height: 0; opacity: 0; overflow: hidden;
        transition: max-height 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, margin-top 0.24s ease;
      }
      #ag-lbg-mini-player:hover .lbg-mp-extra, #ag-lbg-mini-player.expanded .lbg-mp-extra { max-height: 98px; opacity: 1; margin-top: 9px; }

      /* === HOTLINE MIAMI DYNAMIC NEON SEEK / PROGRESS SLIDER (Mini-Player + Studio OST Deck) === */
      .lbg-hm-seek {
        position: relative; width: 100%; height: 18px; display: flex; align-items: center;
        cursor: pointer; user-select: none; touch-action: none;
      }
      .lbg-hm-seek-rail {
        position: relative; width: 100%; height: 6px; border-radius: 999px;
        background:
          repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.09) 0px, rgba(255, 255, 255, 0.09) 1px, transparent 1px, transparent 10px),
          rgba(8, 12, 24, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55);
        overflow: visible;
        transition: height 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.18s ease;
      }
      .lbg-hm-seek:hover .lbg-hm-seek-rail,
      .lbg-hm-seek.scrubbing .lbg-hm-seek-rail {
        height: 8px;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, rgba(255, 255, 255, 0.24));
      }
      .lbg-hm-seek-fill {
        position: absolute; left: 0; top: -1px; bottom: -1px; width: 0%; border-radius: 999px;
        background: linear-gradient(90deg, #ff2a85 0%, #c026d3 42%, #00f5ff 82%, #ffe600 100%);
        box-shadow:
          0 0 calc(8px + var(--lbg-bass, 0) * 14px) rgba(255, 42, 133, 0.55),
          0 0 calc(10px + var(--lbg-bass, 0) * 16px) rgba(0, 245, 255, 0.42);
        pointer-events: none;
      }
      .lbg-hm-seek-thumb {
        position: absolute; top: 50%; left: 0%;
        width: 13px; height: 13px; border-radius: 50%;
        transform: translate(-50%, -50%) scale(calc(0.92 + var(--lbg-bass, 0) * 0.28));
        background: radial-gradient(circle at 35% 30%, #ffffff 0%, #7ef9ff 48%, #ff2a85 100%);
        border: 1.5px solid #ffffff;
        box-shadow: 0 0 12px #00f5ff, 0 0 18px rgba(255, 42, 133, 0.72);
        pointer-events: none;
        transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.15s ease;
      }
      .lbg-hm-seek:hover .lbg-hm-seek-thumb,
      .lbg-hm-seek.scrubbing .lbg-hm-seek-thumb {
        transform: translate(-50%, -50%) scale(1.3);
        box-shadow: 0 0 16px #ffffff, 0 0 22px #ff2a85;
      }
      .lbg-mp-times { display: flex; justify-content: space-between; font-size: 9.5px; color: rgba(220, 232, 255, 0.66); margin: 1px 0 6px; font-variant-numeric: tabular-nums; font-weight: 600; letter-spacing: 0.04em; }
      .lbg-mp-ctrls { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
      .lbg-mp-btn {
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.10), rgba(255, 255, 255, 0.03));
        color: #eef4ff; border-radius: 9px; height: 26px; padding: 0 8px;
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        font-size: 10.5px; font-weight: 600; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
        transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.16s ease;
      }
      .lbg-mp-btn:hover { background: rgba(255, 255, 255, 0.18); border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 52%, rgba(255, 255, 255, 0.3)); transform: translateY(-1px); }
      .lbg-mp-btn:active { transform: scale(0.92); }
      .lbg-mp-btn.on { border-color: var(--hm-c2, #00f5ff); background: linear-gradient(135deg, rgba(0, 245, 255, 0.24), rgba(255, 42, 133, 0.20)); color: #fff; box-shadow: 0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, transparent); }

      /* === NATIVE INLINE IN-CHAT THOUGHTS (Zero separate box/card — flows natively right inside the chat!) === */
      #ag-lbg-chat-thoughts {
        position: relative;
        margin: 6px 0 10px 0;
        padding: 0 4px;
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        overflow: visible;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        color: #f6fbff;
        animation: agLbgDialogueIn 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-chat-thoughts.vhs-out {
        animation: agLbgThoughtVhsOut 0.21s cubic-bezier(0.4, 0, 1, 1) forwards !important;
      }
      @keyframes agLbgThoughtVhsOut {
        0% { opacity: 1; transform: translate3d(0, 0, 0) skewX(0deg); }
        45% { opacity: 0.65; transform: translate3d(-10px, 0, 0) skewX(-6deg); filter: drop-shadow(-3px 0 0 #00f5ff) drop-shadow(3px 0 0 #ff2a85); }
        100% { opacity: 0; transform: translate3d(14px, -3px, 0) skewX(4deg); }
      }
      @keyframes agLbgDialogueIn {
        0% { opacity: 0; transform: translateY(4px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      #ag-lbg-chat-thoughts * { box-sizing: border-box; }
      .lbg-th-head {
        display: inline-flex; align-items: center; gap: 8px;
        padding: 2px 0 5px 0; cursor: pointer; user-select: none;
        opacity: 0.86; transition: opacity 0.16s ease;
      }
      .lbg-th-head:hover { opacity: 1; }
      .lbg-th-left { display: inline-flex; align-items: center; gap: 7px; min-width: 0; }
      .lbg-th-portrait {
        width: 28px; height: 28px; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center;
        background: transparent; border: none; box-shadow: none;
        cursor: pointer; will-change: transform;
      }
      .lbg-th-portrait img {
        width: 27px; height: 27px; object-fit: contain; image-rendering: pixelated;
        filter: drop-shadow(0 0 6px color-mix(in srgb, var(--hm-c1, #ff2a85) 68%, transparent)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.85));
        animation: agLbgMaskIdle 3.2s ease-in-out infinite;
        transform-origin: 50% 78%;
        will-change: transform;
        transition: filter 0.18s ease;
      }
      .lbg-th-portrait:hover img {
        filter: drop-shadow(0 0 9px #00f5ff) drop-shadow(0 0 11px rgba(255, 42, 133, 0.82));
      }
      #ag-lbg-chat-thoughts.is-live .lbg-th-portrait img {
        filter: drop-shadow(0 0 8px #ff2a85) drop-shadow(0 0 10px rgba(0, 245, 255, 0.55));
        animation: agLbgMaskTalk 0.72s cubic-bezier(0.35, 0.05, 0.25, 1) infinite;
      }
      .lbg-th-portrait.glitch img {
        animation: agLbgFabGlitch 0.38s steps(3) both !important;
      }
      .lbg-th-portrait.react-err img {
        animation: agLbgMaskShake 0.72s cubic-bezier(0.36, 0.07, 0.19, 0.97) both !important;
        filter: drop-shadow(0 0 10px #ff1e42) drop-shadow(0 0 14px rgba(255, 30, 66, 0.85)) !important;
      }
      .lbg-th-portrait.react-win img {
        animation: agLbgMaskWin 0.78s cubic-bezier(0.22, 1, 0.36, 1) both !important;
        filter: drop-shadow(0 0 10px #34d399) drop-shadow(0 0 14px rgba(0, 245, 255, 0.8)) !important;
      }
      @keyframes agLbgMaskShake {
        0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
        15% { transform: translate(-4px, -1px) rotate(-14deg) scale(1.16); }
        30% { transform: translate(4px, 1px) rotate(14deg) scale(1.16); }
        45% { transform: translate(-3px, -2px) rotate(-11deg) scale(1.12); }
        60% { transform: translate(3px, 1px) rotate(10deg) scale(1.1); }
        78% { transform: translate(-2px, 0) rotate(-5deg) scale(1.04); }
      }
      @keyframes agLbgMaskWin {
        0% { transform: translateY(0) rotate(0deg) scale(1); }
        30% { transform: translateY(-6px) rotate(-8deg) scale(1.2); }
        58% { transform: translateY(1px) rotate(6deg) scale(0.95); }
        78% { transform: translateY(-2px) rotate(-2deg) scale(1.06); }
        100% { transform: translateY(0) rotate(0deg) scale(1); }
      }
      .lbg-th-timer {
        display: inline-flex; align-items: center;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 10.5px; font-weight: 900; font-style: italic; letter-spacing: 0.08em;
        color: #ffbe0b;
        padding: 1px 7px; border-radius: 3px;
        background: linear-gradient(120deg, rgba(255, 42, 133, 0.20), rgba(255, 190, 11, 0.10));
        border: none;
        border-left: 2px solid #ffbe0b;
        border-bottom: 1px solid rgba(255, 190, 11, 0.34);
        transform: skewX(-8deg);
        text-shadow: 0 0 8px rgba(255, 190, 11, 0.65), 1px 1px 0 rgba(255, 42, 133, 0.7);
        font-variant-numeric: tabular-nums;
      }
      .lbg-th-timer.done {
        color: #7ef9ff;
        background: linear-gradient(120deg, rgba(0, 245, 255, 0.12), transparent);
        border-left-color: #00f5ff;
        border-bottom-color: rgba(0, 245, 255, 0.28);
        text-shadow: 0 0 6px rgba(0, 245, 255, 0.45);
      }
      .lbg-th-timer:empty { display: none; }
      .lbg-th-phasebar {
        position: relative; width: min(320px, 92%); height: 0; border-radius: 999px;
        margin: 0; overflow: hidden;
        background: transparent; border: none; box-shadow: none;
        opacity: 0;
        transition: opacity 0.24s ease, height 0.24s ease, margin 0.24s ease;
      }
      #ag-lbg-chat-thoughts.is-live .lbg-th-phasebar {
        opacity: 1; height: 2px; margin: 2px 0 7px 2px;
        background: rgba(255, 255, 255, 0.08);
      }
      .lbg-th-phasebar > i {
        display: block; position: absolute; top: 0; bottom: 0; left: 0; width: 46%; border-radius: inherit;
        background: linear-gradient(90deg, transparent, #ff2a85 35%, #ffbe0b 65%, #00f5ff 90%, transparent);
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.75);
        transform: translate3d(-110%, 0, 0);
      }
      #ag-lbg-chat-thoughts.is-live .lbg-th-phasebar > i {
        animation: agLbgPhaseSweep 1.25s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
      .lbg-th-phasebar[data-phase="read"] > i {
        background: linear-gradient(90deg, transparent, #00f5ff 40%, #a5f3fc 75%, transparent);
        box-shadow: 0 0 10px rgba(0, 245, 255, 0.8);
      }
      .lbg-th-phasebar[data-phase="edit"] > i,
      .lbg-th-phasebar[data-phase="write"] > i {
        background: linear-gradient(90deg, transparent, #ff2a85 35%, #ffbe0b 75%, transparent);
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.8);
      }
      .lbg-th-phasebar[data-phase="cmd"] > i {
        background: linear-gradient(90deg, transparent, #c084fc 35%, #00f5ff 78%, transparent);
        box-shadow: 0 0 10px rgba(192, 132, 252, 0.8);
      }
      .lbg-th-phasebar.err > i {
        background: linear-gradient(90deg, transparent, #ff1e42 40%, #ff7a8a 75%, transparent) !important;
        box-shadow: 0 0 12px rgba(255, 30, 66, 0.95) !important;
      }
      @keyframes agLbgPhaseSweep {
        0% { transform: translate3d(-110%, 0, 0); }
        100% { transform: translate3d(230%, 0, 0); }
      }
      #ag-lbg-act-tip {
        position: fixed; z-index: 2147483120; pointer-events: none; max-width: 360px;
        padding: 7px 11px; border-radius: 12px;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 45%, rgba(8, 10, 20, 0.18) 100%),
          linear-gradient(145deg, rgba(16, 18, 36, 0.86), rgba(34, 14, 48, 0.88));
        border: 1px solid rgba(255, 255, 255, 0.24);
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.56), 0 0 18px rgba(0, 245, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.36);
        color: #f4f8ff; font-size: 11px; line-height: 1.38;
        opacity: 0; transform: translateY(4px) scale(0.97);
        transition: opacity 0.14s ease, transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-act-tip.open {
        opacity: 1; transform: translateY(0) scale(1);
        backdrop-filter: blur(20px) saturate(2);
        -webkit-backdrop-filter: blur(20px) saturate(2);
      }
      .lbg-at-head {
        font-size: 9.5px; font-weight: 850; letter-spacing: 0.08em; text-transform: uppercase;
        color: #7ef9ff; margin-bottom: 2px;
      }
      .lbg-at-body {
        font-family: "Consolas", "Cascadia Mono", monospace; font-size: 10.5px;
        color: rgba(242, 247, 255, 0.92); word-break: break-all;
      }
      .lbg-at-hint {
        margin-top: 4px; font-size: 9px; color: rgba(210, 224, 248, 0.52);
      }
      @keyframes agLbgMaskIdle {
        0%, 100% { transform: translateY(0) rotate(-3deg) scale(1); }
        50% { transform: translateY(-2px) rotate(3deg) scale(1.05); }
      }
      @keyframes agLbgMaskTalk {
        0%   { transform: translateY(0) rotate(-6deg) scale(1, 1); }
        25%  { transform: translateY(-3.5px) rotate(4deg) scale(1.09, 0.94); }
        50%  { transform: translateY(-1px) rotate(6deg) scale(0.97, 1.07); }
        75%  { transform: translateY(-3px) rotate(-4deg) scale(1.07, 0.96); }
        100% { transform: translateY(0) rotate(-6deg) scale(1, 1); }
      }
      .lbg-th-meta {
        display: inline-flex; align-items: center; gap: 6px;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 10px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase;
        color: rgba(214, 236, 255, 0.78);
        padding: 1px 7px; border-radius: 2px;
        background: linear-gradient(90deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 12%, rgba(12, 16, 28, 0.34)) 0%, transparent 100%);
        border: none;
        border-left: 2px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 72%, rgba(255, 255, 255, 0.25));
        transform: skewX(-8deg);
        text-shadow: 0 1px 5px rgba(0, 0, 0, 0.9);
        white-space: nowrap;
      }
      .lbg-th-meta:empty { display: none; }
      .lbg-th-meta-accent { color: #7ef9ff; font-weight: 900; text-shadow: 0 0 8px rgba(0, 245, 255, 0.45); }
      .lbg-th-meta-sep { color: var(--hm-c1, #ff2a85); opacity: 0.78; font-weight: 900; }
      /* Hotline Miami animated replacement for native grey "Working" status (React-safe: CSS-only, never mutates textContent!) */
      [data-ag-lbg-working="1"] {
        position: relative !important;
        display: inline-flex !important;
        align-items: center !important;
        font-size: 0 !important;
        line-height: 1 !important;
        color: transparent !important;
        min-height: 24px !important;
        padding: 2px 2px 7px 2px !important;
        margin: 2px 0 !important;
        overflow: visible !important;
      }
      [data-ag-lbg-working="1"]::before {
        content: attr(data-hm-label);
        display: inline-block;
        font-size: 13.5px;
        font-weight: 900;
        font-style: italic;
        letter-spacing: 0.11em;
        text-transform: uppercase;
        white-space: nowrap;
        background: linear-gradient(90deg, #ff2a85 0%, #ffbe0b 32%, #00f5ff 68%, #ff2a85 100%);
        background-size: 220% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(-1.5px -1px 0 rgba(0, 245, 255, 0.55)) drop-shadow(2px 2px 0 rgba(217, 70, 239, 0.65)) drop-shadow(0 0 10px rgba(255, 42, 133, 0.55));
        animation: agLbgWorkingFlow 2.1s linear infinite, agLbgWorkingSway 1.7s ease-in-out infinite;
        transform-origin: left center;
      }
      [data-ag-lbg-working="1"]::after {
        content: '';
        position: absolute;
        left: 0; right: 0; bottom: 0;
        height: 2.5px;
        border-radius: 999px;
        background: linear-gradient(90deg, transparent 0%, #ff2a85 28%, #00f5ff 68%, transparent 100%);
        background-size: 200% 100%;
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.7), 0 0 14px rgba(0, 245, 255, 0.45);
        animation: agLbgWorkingScan 1.35s ease-in-out infinite;
      }
      @keyframes agLbgWorkingFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 220% 50%; }
      }
      @keyframes agLbgWorkingSway {
        0%, 100% { transform: skewX(-6deg) translateY(0); }
        50% { transform: skewX(-2deg) translateY(-1.5px); }
      }
      @keyframes agLbgWorkingScan {
        0% { background-position: 0% 50%; opacity: 0.65; transform: scaleX(0.86); transform-origin: left; }
        50% { background-position: 100% 50%; opacity: 1; transform: scaleX(1.04); transform-origin: center; }
        100% { background-position: 200% 50%; opacity: 0.65; transform: scaleX(0.86); transform-origin: right; }
      }
      .lbg-th-idcol { display: inline-flex; align-items: center; gap: 7px; flex-wrap: wrap; }
      .lbg-th-callsign-row { display: inline-flex; align-items: center; gap: 6px; }
      .lbg-th-dot {
        width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
        background: #34d399; box-shadow: 0 0 8px #34d399;
      }
      .lbg-th-dot.live {
        background: #ff2a85; box-shadow: 0 0 12px #ff2a85, 0 0 18px rgba(0, 245, 255, 0.5);
        animation: agLbgPulseDot 0.95s ease-in-out infinite;
      }
      .lbg-th-title {
        font-size: 12.5px; font-weight: 880; letter-spacing: 0.03em;
        white-space: normal; line-height: 1.3;
        color: #fff2ff;
        text-shadow:
          -0.8px -0.8px 0 rgba(0, 245, 255, 0.72),
          1px 1.5px 0 #d946ef,
          2px 3px 0 #3b0764;
      }
      @keyframes agLbgRainbowFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 220% 50%; }
      }
      #ag-lbg-chat-thoughts.rainbow-on .lbg-th-title {
        background: linear-gradient(90deg, #7ef9ff 0%, #ff6ec7 28%, #ffe066 56%, #c084fc 80%, #7ef9ff 100%);
        background-size: 220% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        text-shadow: none;
        filter: drop-shadow(0 1px 6px rgba(0, 245, 255, 0.35)) drop-shadow(1px 2px 0 rgba(48, 8, 72, 0.85));
      }
      #ag-lbg-chat-thoughts.rainbow-on.is-live .lbg-th-title {
        animation: agLbgRainbowFlow 4.8s linear infinite;
      }
      .lbg-th-status {
        font-size: 11px; font-weight: 600; letter-spacing: 0.02em;
        color: rgba(126, 249, 255, 0.78);
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.85);
      }
      .lbg-th-ctrls { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; margin-left: 2px; }
      .lbg-th-lang {
        border: none; background: transparent;
        color: rgba(126, 249, 255, 0.78); padding: 1px 4px; font-size: 10px; font-weight: 800; letter-spacing: 0.06em;
        cursor: pointer; text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
        transition: color 0.15s ease, transform 0.14s ease;
      }
      .lbg-th-lang:hover { color: #ffffff; transform: scale(1.1); }
      .lbg-th-chev {
        color: rgba(230, 240, 255, 0.62); font-size: 11px;
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-chev { transform: rotate(-90deg); }
      .lbg-th-wrap {
        display: grid; grid-template-rows: 1fr;
        background: transparent !important; border: none !important; box-shadow: none !important;
        transition: grid-template-rows 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
        opacity: 1;
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-wrap { grid-template-rows: 0fr; opacity: 0; }
      .lbg-th-content {
        min-height: 0; overflow: hidden;
        background: transparent !important; border: none !important; box-shadow: none !important;
      }
      .lbg-th-body {
        overflow-y: auto; max-height: 220px; padding: 2px 18px 4px 0;
        background: transparent !important; border: none !important; box-shadow: none !important;
        scrollbar-gutter: stable;
        display: flex; flex-direction: column; gap: 7px;
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-body { padding: 0; overflow: hidden; }
      .lbg-th-body::-webkit-scrollbar { width: 4px; }
      .lbg-th-body::-webkit-scrollbar-track { background: transparent; }
      .lbg-th-body::-webkit-scrollbar-thumb { background: linear-gradient(180deg, rgba(126, 249, 255, 0.34), rgba(255, 42, 133, 0.34)); border-radius: 99px; }
      .lbg-th-actions {
        display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 7px 0; padding: 3px 14px 4px 2px;
      }
      .lbg-th-act {
        position: relative; cursor: pointer; overflow: hidden;
        display: inline-flex; align-items: center; gap: 5px;
        padding: 4px 10px 4px 9px; border-radius: 10px;
        --act-c: #68f0ff;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.13) 0%, rgba(18, 16, 36, 0.52) 100%);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 2px 8px rgba(0, 0, 0, 0.22);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 11px; font-weight: 650; letter-spacing: 0.01em;
        color: rgba(246, 250, 255, 0.94);
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);
        animation: agLbgActIn 0.34s cubic-bezier(0.22, 1.24, 0.36, 1) backwards;
        transition: transform 0.18s cubic-bezier(0.22, 1.25, 0.36, 1), border-color 0.18s ease, box-shadow 0.18s ease, opacity 0.22s ease, background 0.22s ease;
      }
      .lbg-th-act::before {
        content: ""; position: absolute; left: 0; top: 4px; bottom: 4px; width: 2.5px; border-radius: 99px;
        background: var(--act-c); box-shadow: 0 0 8px var(--act-c);
      }
      .lbg-th-act::after {
        content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
        background: radial-gradient(120px circle at var(--ax, 50%) var(--ay, 50%), color-mix(in srgb, var(--act-c) 28%, transparent), transparent 70%);
        opacity: 0; transition: opacity 0.18s ease;
      }
      .lbg-th-act:hover::after { opacity: 1; }
      .lbg-th-act:hover {
        transform: translateY(-1.5px) scale(1.02);
        border-color: color-mix(in srgb, var(--act-c) 65%, rgba(255, 255, 255, 0.35));
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.32), 0 0 12px color-mix(in srgb, var(--act-c) 28%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-th-act:active { transform: scale(0.96); }
      .lbg-th-act.is-done-act {
        opacity: 0.74;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(16, 16, 32, 0.44) 100%);
      }
      .lbg-th-act.is-done-act:hover { opacity: 1; }
      .lbg-th-act.is-active-act {
        opacity: 1;
        padding: 4px 11px 4px 10px;
        border-color: color-mix(in srgb, var(--act-c) 78%, #ffffff);
        background: linear-gradient(135deg, color-mix(in srgb, var(--act-c) 24%, rgba(22, 18, 44, 0.66)), rgba(255, 42, 133, 0.16));
        box-shadow: 0 0 16px color-mix(in srgb, var(--act-c) 38%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.42);
        animation: agLbgActIn 0.34s cubic-bezier(0.22, 1.24, 0.36, 1) backwards, agLbgActPulse 1.8s ease-in-out infinite;
      }
      .lbg-th-act-shimmer {
        position: absolute; inset: 0; pointer-events: none; overflow: hidden; border-radius: inherit;
      }
      .lbg-th-act-shimmer::before {
        content: ""; position: absolute; top: 0; bottom: 0; width: 45%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.28), transparent);
        animation: agLbgActSweep 1.65s ease-in-out infinite;
      }
      @keyframes agLbgActIn {
        0% { opacity: 0; transform: translateY(7px) scale(0.90); filter: blur(2px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes agLbgActPulse {
        0%, 100% { box-shadow: 0 0 12px color-mix(in srgb, var(--act-c) 32%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.38); }
        50% { box-shadow: 0 0 20px color-mix(in srgb, var(--act-c) 56%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.56); }
      }
      @keyframes agLbgActSweep {
        0% { transform: translateX(-140%) skewX(-18deg); }
        100% { transform: translateX(300%) skewX(-18deg); }
      }
      @keyframes agLbgActSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes agLbgRailDrop {
        0% { top: 4px; opacity: 0; }
        15% { opacity: 1; }
        85% { opacity: 1; }
        100% { top: calc(100% - 16px); opacity: 0; }
      }
      .lbg-th-act[data-kind="read"] { --act-c: #68f0ff; }
      .lbg-th-act[data-kind="edit"] { --act-c: #ff4fa0; }
      .lbg-th-act[data-kind="write"] { --act-c: #ffd86b; }
      .lbg-th-act[data-kind="cmd"] { --act-c: #46f5c0; }
      .lbg-th-act[data-kind="web"] { --act-c: #c084fc; }
      .lbg-th-act-ico {
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        color: var(--act-c); filter: drop-shadow(0 0 5px color-mix(in srgb, var(--act-c) 65%, transparent));
      }
      .lbg-th-act-spin {
        width: 11px; height: 11px; border-radius: 50%; flex-shrink: 0;
        border: 1.8px solid color-mix(in srgb, var(--act-c) 26%, transparent);
        border-top-color: var(--act-c); border-right-color: #ffffff;
        animation: agLbgActSpin 0.75s linear infinite;
      }
      .lbg-th-act-check {
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        color: #34d399; filter: drop-shadow(0 0 4px rgba(52, 211, 153, 0.55));
      }
      .lbg-th-act-verb { opacity: 0.72; font-weight: 550; }
      .lbg-th-act.is-active-act .lbg-th-act-verb { opacity: 0.96; color: #ffffff; }
      .lbg-th-act-tgt {
        font-family: "Consolas", monospace; font-size: 10.5px; font-weight: 700; color: #ffffff;
        max-width: 210px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .lbg-th-items {
        position: relative;
        display: flex; flex-direction: column; gap: 7px;
        padding-left: 14px;
      }
      .lbg-th-items::before {
        content: "";
        position: absolute; left: 3px; top: 6px; bottom: 6px; width: 2px; border-radius: 99px;
        background: linear-gradient(180deg, rgba(0, 245, 255, 0.80) 0%, rgba(168, 85, 247, 0.62) 52%, rgba(255, 42, 133, 0.80) 100%);
        box-shadow: 0 0 8px rgba(0, 245, 255, 0.36);
        pointer-events: none;
      }
      #ag-lbg-chat-thoughts.is-live .lbg-th-items::after {
        content: "";
        position: absolute; left: 1.5px; top: 4px; width: 5px; height: 14px; border-radius: 99px;
        background: linear-gradient(180deg, transparent, #ffffff 55%, #00f5ff 100%);
        box-shadow: 0 0 10px #00f5ff, 0 0 14px rgba(255, 42, 133, 0.7);
        animation: agLbgRailDrop 1.85s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        pointer-events: none;
      }
      .lbg-th-item {
        display: flex; align-items: baseline; gap: 8px;
        padding: 3px 8px 3px 6px; border-radius: 10px;
        border: 1px solid transparent;
        animation: agLbgDialogueLine 0.42s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        transition: opacity 0.25s ease, background 0.25s ease, border-color 0.25s ease;
      }
      .lbg-th-item.is-past { opacity: 0.72; }
      .lbg-th-item.is-past:hover { opacity: 1; }
      .lbg-th-item.is-latest {
        opacity: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.065) 0%, rgba(0, 245, 255, 0.03) 55%, transparent 100%);
        border-color: rgba(255, 255, 255, 0.08);
      }
      @keyframes agLbgDialogueLine {
        0% { opacity: 0; transform: translateY(8px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      .lbg-th-badge {
        flex-shrink: 0;
        font-family: "Consolas", monospace; font-size: 11px; font-weight: 850; letter-spacing: 0.04em;
        color: #ff66b2;
        text-shadow: 0 0 8px rgba(255, 42, 133, 0.65), 0 1px 4px rgba(0, 0, 0, 0.9);
      }
      .lbg-th-item.is-latest .lbg-th-badge {
        color: #7ef9ff;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.85), 0 1px 4px rgba(0, 0, 0, 0.9);
      }
      .lbg-th-text {
        flex: 1; min-width: 0;
        font-size: calc(var(--lbg-chat-font, 16px) * 0.95);
        font-weight: 600;
        line-height: 1.62;
        letter-spacing: 0.012em;
        color: rgba(242, 239, 255, 0.92);
        white-space: pre-wrap;
        word-break: break-word;
        text-shadow:
          0.8px 1.2px 0 rgba(48, 8, 72, 0.88),
          1.8px 2.6px 0 rgba(12, 4, 24, 0.84),
          0 0 10px rgba(0, 245, 255, 0.12);
      }
      #ag-lbg-chat-thoughts.rainbow-on.is-live .lbg-th-item.is-latest .lbg-th-text {
        background: linear-gradient(90deg, #f0ffff 0%, #ffd8f4 26%, #fff5cc 54%, #dcf2ff 80%, #f0ffff 100%);
        background-size: 240% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        text-shadow: none;
        filter: drop-shadow(0.8px 1.4px 0 rgba(22, 6, 38, 0.92));
        animation: agLbgRainbowFlow 6.5s linear infinite;
      }
      /* Selective inline keyword highlights (underline ONLY key words, never the whole line!) */
      .lbg-th-w {
        position: relative; display: inline; font-weight: 780;
        padding: 0 2px; border-radius: 4px;
        -webkit-text-fill-color: initial;
      }
      .lbg-th-w.file {
        color: #86f9ff;
        font-family: "Consolas", monospace; font-size: 0.91em;
        padding: 0 4px;
        background: rgba(0, 245, 255, 0.10);
        border-bottom: 1.5px solid rgba(0, 245, 255, 0.82);
        text-shadow: 0 0 8px rgba(0, 245, 255, 0.45);
      }
      .lbg-th-w.err {
        color: #ff9cb8;
        background: rgba(255, 42, 133, 0.12);
        border-bottom: 1.5px solid rgba(255, 42, 133, 0.88);
        text-shadow: 0 0 10px rgba(255, 42, 133, 0.52);
      }
      .lbg-th-w.ok {
        color: #7ef7c6;
        background: rgba(52, 211, 153, 0.11);
        border-bottom: 1.5px solid rgba(52, 211, 153, 0.85);
        text-shadow: 0 0 10px rgba(52, 211, 153, 0.48);
      }
      .lbg-th-w.num {
        color: #ffe680;
        background: rgba(255, 196, 46, 0.10);
        border-bottom: 1.5px solid rgba(255, 206, 84, 0.85);
        text-shadow: 0 0 9px rgba(255, 196, 46, 0.45);
      }
      #ag-lbg-chat-thoughts.rainbow-on .lbg-th-w.file,
      #ag-lbg-chat-thoughts.rainbow-on .lbg-th-w.num {
        border-bottom-color: transparent;
        background-image:
          linear-gradient(180deg, transparent calc(100% - 2px), transparent calc(100% - 2px)),
          linear-gradient(90deg, #00f5ff, #ff2a85, #ffbe0b, #c084fc, #00f5ff);
        background-size: 100% 100%, 220% 2px;
        background-position: 0 0, 0% 100%;
        background-repeat: no-repeat;
      }
      #ag-lbg-chat-thoughts.rainbow-on.is-live:not(.collapsed) .lbg-th-w.file,
      #ag-lbg-chat-thoughts.rainbow-on.is-live:not(.collapsed) .lbg-th-w.num {
        animation: agLbgRainbowFlow 3.6s linear infinite;
      }
      #ag-lbg-chat-thoughts.collapsed * {
        animation-play-state: paused !important;
      }
      .lbg-th-code {
        color: #7ef9ff;
        font-family: "Consolas", monospace;
        font-size: 0.90em;
        font-weight: 700;
        padding: 0 4px;
        border-radius: 5px;
        background: rgba(0, 245, 255, 0.10);
        border-bottom: 1.5px solid rgba(0, 245, 255, 0.78);
        text-shadow: 0 0 8px rgba(0, 245, 255, 0.40);
      }
      .lbg-th-cursor {
        display: inline-block; width: 7px; height: 1.02em; vertical-align: -0.14em; margin-left: 4px;
        border-radius: 2px;
        background: linear-gradient(180deg, #7ef9ff, #ff2a85);
        box-shadow: 0 0 10px #00f5ff, 0 0 14px #ff2a85;
        animation: agLbgCursorBlink 0.78s steps(2) infinite;
      }
      @keyframes agLbgCursorBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0.08; } }

      /* Living Chaos Engine autonomous FX: neon VHS scan-beam + rising glass embers + Hawaii edge surge */
      #ag-lbg-scan-beam {
        position: fixed; left: 0; right: 0; top: -6px; height: 3px; z-index: 0; pointer-events: none;
        background: linear-gradient(90deg, transparent 5%, rgba(0, 245, 255, 0.55) 30%, rgba(255, 42, 133, 0.65) 55%, rgba(255, 230, 0, 0.45) 80%, transparent 95%);
        box-shadow: 0 0 18px rgba(0, 245, 255, 0.45), 0 0 28px rgba(255, 42, 133, 0.35);
        opacity: 0;
        will-change: transform, opacity;
      }
      #ag-lbg-scan-beam.sweep {
        animation: agLbgScanSweep 1.65s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
      }
      @keyframes agLbgScanSweep {
        0% { transform: translateY(0); opacity: 0; }
        12% { opacity: 0.72; }
        88% { opacity: 0.55; }
        100% { transform: translateY(104vh); opacity: 0; }
      }
      .ag-lbg-ember {
        position: fixed; bottom: -10px; border-radius: 50%; pointer-events: none; z-index: 0;
        will-change: transform, opacity;
        animation: agLbgEmberRise var(--dur, 4.2s) cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
      }
      @keyframes agLbgEmberRise {
        0% { transform: translate3d(0, 0, 0) scale(0.5); opacity: 0; }
        18% { opacity: 0.85; }
        85% { opacity: 0.65; }
        100% { transform: translate3d(var(--drift, 24px), -48vh, 0) scale(1.15); opacity: 0; }
      }
      .lbg-hw-edge.surge {
        opacity: 1 !important;
        filter: saturate(1.45) brightness(1.22);
        transition: filter 1.2s ease, opacity 1.2s ease;
      }

      /* True Dynamic Liquid Glass Miami Studio Drawer (translucent glass + cursor specular light + crisp fonts!) */
      #ag-liquid-bg-studio {
        position: fixed; right: 22px; bottom: 72px; z-index: 2147483000;
        width: 386px; max-height: calc(100vh - 96px); overflow-y: auto;
        border-radius: 22px;
        border: 1px solid rgba(255, 255, 255, 0.24);
        background:
          radial-gradient(240px circle at var(--lbg-mx, 50%) var(--lbg-my, 18%), color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, rgba(255, 255, 255, 0.12)) 0%, transparent 72%),
          linear-gradient(180deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.03) 26%, rgba(8, 10, 22, 0.12) 100%),
          linear-gradient(148deg, rgba(14, 18, 34, 0.52) 0%, rgba(26, 12, 42, 0.48) 54%, rgba(10, 24, 38, 0.52) 100%);
        box-shadow:
          0 28px 72px rgba(0, 0, 0, 0.56),
          0 0 32px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.40),
          inset 0 -1px 0 rgba(255, 255, 255, 0.10);
        color: #f6f9ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 12.5px !important; padding: 14px; display: none; box-sizing: border-box;
        contain: layout style paint;
        transition: border-color 0.22s ease, box-shadow 0.22s ease;
      }
      #ag-liquid-bg-studio:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, rgba(255, 255, 255, 0.32));
      }
      #ag-liquid-bg-studio.open {
        display: block;
        backdrop-filter: blur(16px) saturate(1.75); -webkit-backdrop-filter: blur(16px) saturate(1.75);
        animation: agLbgDrawerIn 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-liquid-bg-studio.dragging {
        cursor: grabbing !important;
        box-shadow: 0 32px 80px rgba(0, 0, 0, 0.72), 0 0 36px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent);
      }
      @keyframes agLbgDrawerIn {
        0% { opacity: 0; transform: translateY(14px) scale(0.95); }
        70% { opacity: 1; transform: translateY(-2px) scale(1.008); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes agLbgTabReveal {
        0% { opacity: 0; transform: translateY(8px) scale(0.985); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes agLbgStaggerIn {
        0% { opacity: 0; transform: translateY(7px) scale(0.93); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes agLbgRipplePop {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0.65; }
        100% { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
      }
      .lbg-tab-body {
        animation: agLbgTabReveal 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .lbg-ripple {
        position: absolute; border-radius: 50%; pointer-events: none; width: 42px; height: 42px;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.55) 0%, color-mix(in srgb, var(--hm-c2, #00f5ff) 45%, transparent) 55%, transparent 75%);
        animation: agLbgRipplePop 0.44s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        z-index: 4;
      }
      #ag-liquid-bg-studio * { box-sizing: border-box; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.65) !important; }
      #ag-liquid-bg-studio::-webkit-scrollbar { width: 5px; }
      #ag-liquid-bg-studio::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, transparent), color-mix(in srgb, var(--hm-c1, #ff2a85) 55%, transparent));
        border-radius: 99px;
      }
      .lbg-head {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 10px; padding-bottom: 8px; gap: 6px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        cursor: grab; user-select: none;
      }
      .lbg-head:active { cursor: grabbing; }
      .lbg-title {
        display: inline-flex; align-items: center; gap: 6px;
        font-size: 13px; font-weight: 850; letter-spacing: 0.07em; text-transform: uppercase; white-space: nowrap;
        background: linear-gradient(90deg, #ffffff, #7ef9ff, #ff66b2);
        -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        text-shadow: none !important;
      }
      .lbg-drag-dots {
        display: inline-flex; flex-direction: column; gap: 2px; opacity: 0.55;
        transition: opacity 0.18s ease, transform 0.18s ease;
      }
      .lbg-head:hover .lbg-drag-dots { opacity: 1; transform: scale(1.1); }
      .lbg-drag-dots i { display: block; width: 3px; height: 3px; border-radius: 50%; background: #7ef9ff; }
      .lbg-tabs {
        display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px;
        background: rgba(8, 12, 24, 0.34); border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
        padding: 3px; border-radius: 13px; margin-bottom: 11px;
      }
      .lbg-tabs button {
        position: relative; overflow: hidden;
        border: none; background: transparent; color: rgba(236, 242, 255, 0.78);
        padding: 6px 2px; border-radius: 9px; font-size: 10.5px; font-weight: 700; cursor: pointer;
        transition: background-color 0.18s ease, color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
      }
      .lbg-tabs button:hover { color: #fff; background: rgba(255, 255, 255, 0.12); transform: translateY(-1px); }
      .lbg-tabs button:active { transform: scale(0.92); }
      .lbg-tabs button.active {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.44), rgba(0, 224, 255, 0.40));
        color: #fff;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38), 0 3px 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 32%, transparent);
        transform: translateY(0) scale(1.02);
      }
      .lbg-section { font-size: 10.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(220, 234, 255, 0.82); margin: 9px 0 6px; }
      .lbg-seg {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08);
        padding: 3px; border-radius: 11px; margin-bottom: 8px;
      }
      .lbg-seg.cols-4 { grid-template-columns: repeat(4, 1fr); }
      .lbg-seg button {
        position: relative; overflow: hidden;
        border: none; background: transparent; color: rgba(235, 242, 255, 0.72);
        padding: 6px 4px; border-radius: 8px; font-size: 11px; font-weight: 600; cursor: pointer;
        transition: background-color 0.18s ease, color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
      }
      .lbg-seg button:hover { color: #fff; background: rgba(255, 255, 255, 0.08); transform: translateY(-1px); }
      .lbg-seg button:active { transform: scale(0.93); }
      .lbg-seg button.active {
        background: linear-gradient(135deg, rgba(110, 200, 255, 0.32), rgba(192, 132, 252, 0.24));
        color: #fff; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 2px 10px rgba(0, 224, 255, 0.18);
      }
      .lbg-presets, .lbg-toggles { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 9px; }
      .lbg-chip {
        position: relative; overflow: hidden;
        display: inline-flex; align-items: center; gap: 6px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.03) 55%, rgba(0, 0, 0, 0.12) 100%);
        color: rgba(226, 234, 255, 0.84); border-radius: 11px; padding: 6px 11px; font-size: 11px; font-weight: 600; cursor: pointer;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, color 0.16s ease;
      }
      .lbg-chip::before {
        content: ""; width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
        background: rgba(255, 255, 255, 0.24);
        box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.45);
        transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .lbg-chip::after {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.22) 50%, transparent 75%);
        transform: translateX(-130%); transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); pointer-events: none;
      }
      .lbg-chip:hover {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.06) 100%);
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, rgba(255, 255, 255, 0.30));
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.30), 0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.28);
        transform: translateY(-1.5px) scale(1.02); color: #fff;
      }
      .lbg-chip:hover::after { transform: translateX(130%); }
      .lbg-chip:active { transform: translateY(0) scale(0.93); }
      .lbg-chip.active {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 75%, rgba(0, 245, 255, 0.45));
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.02) 48%, rgba(0, 0, 0, 0.10) 100%),
          linear-gradient(135deg, color-mix(in srgb, var(--hm-c1, #ff2a85) 34%, transparent), color-mix(in srgb, var(--hm-c2, #00f5ff) 26%, transparent));
        color: #fff;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.30), 0 0 16px color-mix(in srgb, var(--hm-c1, #ff2a85) 30%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-chip.active::before {
        background: #7ef9ff;
        box-shadow: 0 0 8px #00f5ff, 0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 70%, transparent);
        transform: scale(1.15);
      }
      .lbg-sound-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
      .lbg-sound-card {
        position: relative; overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.045);
        border-radius: 12px; padding: 8px 9px; text-align: left; color: #eef2ff; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09);
        animation: agLbgStaggerIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        animation-delay: calc(var(--i, 0) * 26ms);
        transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
      }
      .lbg-sound-card:hover { background: rgba(255, 255, 255, 0.10); transform: translateY(-2px) scale(1.02); border-color: rgba(255, 255, 255, 0.24); }
      .lbg-sound-card:active { transform: scale(0.95); }
      .lbg-sound-card.active {
        border-color: rgba(0, 238, 255, 0.80);
        background: linear-gradient(135deg, rgba(0, 210, 255, 0.20), rgba(255, 42, 133, 0.16));
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 0 16px rgba(0, 224, 255, 0.24);
      }
      .lbg-sound-card .sn { font-size: 11.5px; font-weight: 700; display: block; }
      .lbg-sound-card .sd { font-size: 10px; color: rgba(226, 234, 255, 0.62); display: block; margin-top: 2px; line-height: 1.3; }
      .lbg-drop {
        border: 1px dashed rgba(255, 255, 255, 0.26); border-radius: 13px; padding: 10px;
        text-align: center; background: rgba(255, 255, 255, 0.04); margin-bottom: 8px; cursor: pointer;
        transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .lbg-drop:hover, .lbg-drop.dragover { border-color: #60c8ff; background: rgba(96, 200, 255, 0.14); transform: scale(1.01); }
      .lbg-slider { margin-bottom: 9px; }
      .lbg-slider label { display: flex; justify-content: space-between; color: rgba(232, 240, 255, 0.84); margin-bottom: 5px; font-size: 11px; font-weight: 500; }
      .lbg-slider input[type="range"] {
        -webkit-appearance: none; appearance: none; width: 100%; height: 5px; border-radius: 99px;
        background: linear-gradient(90deg, var(--hm-c2, #00f5ff) 0%, var(--hm-c1, #ff2a85) var(--lbg-fill, 50%), rgba(255, 255, 255, 0.14) var(--lbg-fill, 50%));
        outline: none; cursor: pointer; transition: filter 0.16s ease;
      }
      .lbg-slider input[type="range"]:hover { filter: brightness(1.15); }
      .lbg-slider input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none; appearance: none; width: 14px; height: 14px; border-radius: 50%;
        background: linear-gradient(135deg, #ffffff, var(--hm-c2, #00f5ff));
        border: 1.5px solid var(--hm-c1, #ff2a85);
        box-shadow: 0 0 10px color-mix(in srgb, var(--hm-c1, #ff2a85) 62%, transparent);
        transition: transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.16s ease;
      }
      .lbg-slider input[type="range"]::-webkit-slider-thumb:hover { transform: scale(1.24); box-shadow: 0 0 14px var(--hm-c2, #00f5ff); }
      .lbg-slider input[type="range"]:active::-webkit-slider-thumb { transform: scale(1.32); }
      .lbg-media-grid {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px;
        max-height: 176px; overflow-y: auto; padding: 2px 2px 4px 2px; margin-bottom: 10px;
      }
      .lbg-media-tile {
        position: relative; aspect-ratio: 16 / 10; border-radius: 11px; overflow: hidden;
        background: rgba(16, 20, 38, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.14);
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.18s ease, box-shadow 0.2s ease;
      }
      .lbg-media-tile:hover {
        transform: translateY(-1.5px);
        border-color: rgba(255, 255, 255, 0.38);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.42), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent);
      }
      .lbg-media-tile.active {
        border-color: var(--hm-c2, #00f5ff);
        box-shadow: 0 0 0 1px var(--hm-c2, #00f5ff), 0 6px 18px rgba(0, 245, 255, 0.28);
      }
      .lbg-media-tile img,
      .lbg-media-tile video {
        width: 100%; height: 100%; object-fit: cover; display: block;
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .lbg-media-tile:hover img,
      .lbg-media-tile:hover video { transform: scale(1.06); }
      .lbg-media-tile-add {
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.03));
        border: 1px dashed rgba(255, 255, 255, 0.28);
        color: rgba(242, 248, 255, 0.86); font-size: 10.5px; font-weight: 700;
      }
      .lbg-media-tile-add.dragover {
        border-color: var(--hm-c2, #00f5ff);
        background: rgba(0, 245, 255, 0.16);
      }
      .lbg-media-tile-add .plus {
        font-size: 18px; line-height: 1; font-weight: 400; color: var(--hm-c2, #00f5ff);
        text-shadow: 0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 60%, transparent);
      }
      .lbg-media-del {
        position: absolute; top: 4px; right: 4px; z-index: 3;
        width: 18px; height: 18px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.28);
        background: rgba(12, 14, 24, 0.72); color: #fff; font-size: 11px; line-height: 1;
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; opacity: 0; transform: scale(0.85);
        transition: opacity 0.15s ease, transform 0.15s ease, background 0.15s ease;
      }
      .lbg-media-tile:hover .lbg-media-del { opacity: 1; transform: scale(1); }
      .lbg-media-del:hover { background: rgba(255, 42, 133, 0.88); border-color: #ff2a85; }
      .lbg-media-badge {
        position: absolute; left: 4px; bottom: 4px; z-index: 2;
        padding: 1px 5px; border-radius: 5px;
        background: rgba(10, 12, 22, 0.72); border: 1px solid rgba(255, 255, 255, 0.18);
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; color: #7ef9ff;
        pointer-events: none;
      }
      .lbg-media-check {
        position: absolute; left: 5px; top: 5px; z-index: 2;
        width: 8px; height: 8px; border-radius: 50%;
        background: #00f5ff; box-shadow: 0 0 8px #00f5ff, 0 0 0 2px rgba(10, 14, 26, 0.75);
        pointer-events: none;
      }
      .lbg-btn-sm {
        position: relative; overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 55%, rgba(0, 0, 0, 0.12) 100%);
        color: #f8fbff; border-radius: 10px; padding: 5px 9px; font-size: 11px; font-weight: 600; cursor: pointer;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.20);
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
      }
      .lbg-btn-sm:hover {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.08) 100%);
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, rgba(255, 255, 255, 0.34));
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.30), 0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.32);
        transform: translateY(-1.5px);
      }
      .lbg-btn-sm:active { transform: scale(0.92); }
      .lbg-btn-sm.active-pill { border-color: #46f5c0; background: linear-gradient(135deg, rgba(70, 245, 192, 0.28), rgba(0, 224, 255, 0.22)); color: #fff; box-shadow: 0 0 14px rgba(70, 245, 192, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.30); }
      .lbg-btn-sm.upd-ready {
        border-color: #ff2a85;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.38), rgba(0, 245, 255, 0.32));
        box-shadow: 0 0 12px rgba(255, 42, 133, 0.42);
        color: #fff;
        font-weight: 600;
      }

      /* Hide duplicate standalone usage-monitor topbar capsule when integrated HUD is enabled */
      html.ag-lbg-enabled.ag-lbg-hide-ext-um #ag-usage-monitor-capsule,
      html.ag-lbg-enabled.ag-lbg-hide-ext-um [data-ag-overlay-host="1"],
      html.ag-lbg-enabled.ag-lbg-hide-ext-um .wm-zone-satellite {
        display: none !important;
      }

      /* Integrated Liquid Glass Usage Monitor Topbar HUD (v8) */
      #ag-lbg-usage-hud {
        position: fixed;
        top: 5px;
        right: 252px;
        z-index: 2147482850;
        display: none;
        align-items: center;
        gap: 8px;
        height: 26px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: linear-gradient(125deg, rgba(14, 20, 36, 0.68), rgba(26, 14, 38, 0.64));
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        color: rgba(236, 244, 255, 0.92);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        user-select: none;
        -webkit-app-region: no-drag;
        transition: border-color 0.2s ease, box-shadow 0.2s ease;
      }
      html.ag-lbg-enabled.ag-lbg-usage-hud #ag-lbg-usage-hud {
        display: inline-flex;
        backdrop-filter: blur(14px) saturate(1.7);
        -webkit-backdrop-filter: blur(14px) saturate(1.7);
      }
      #ag-lbg-usage-hud:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, rgba(255, 255, 255, 0.28));
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.42), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 24%, transparent);
      }
      #ag-lbg-usage-hud * { text-shadow: none !important; box-sizing: border-box; }
      .lbg-uh-item { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
      .lbg-uh-sep { width: 1px; height: 11px; background: rgba(255, 255, 255, 0.16); }
      .lbg-uh-dot { width: 6px; height: 6px; border-radius: 50%; background: #64748b; }
      .lbg-uh-dot.run { background: #34d399; box-shadow: 0 0 8px #34d399; animation: agLbgPulseDot 1.4s ease-in-out infinite; }
      .lbg-uh-dot.wait { background: #fbbf24; box-shadow: 0 0 8px #fbbf24; }
      @keyframes agLbgPulseDot {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.45; transform: scale(0.8); }
      }
      .lbg-uh-upd {
        display: inline-flex; align-items: center; gap: 3px;
        padding: 1px 7px; border-radius: 999px;
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.8), rgba(0, 224, 255, 0.72));
        color: #fff; font-size: 10px; font-weight: 700;
        border: none; cursor: pointer;
      }

      /* Integrated Usage Hover Popover (backdrop-filter ONLY when open!) */
      #ag-lbg-usage-popover {
        position: fixed;
        top: 38px;
        right: 240px;
        z-index: 2147483050;
        width: 392px;
        border-radius: 16px;
        border: 1px solid rgba(110, 220, 255, 0.28);
        background: linear-gradient(135deg, rgba(13, 18, 32, 0.92), rgba(24, 14, 38, 0.94));
        box-shadow: 0 20px 54px rgba(0, 0, 0, 0.62), 0 0 24px rgba(0, 245, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        color: #eef2ff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 11.5px;
        padding: 12px 14px;
        display: none;
        box-sizing: border-box;
      }
      html.ag-lbg-enabled.ag-lbg-usage-hud #ag-lbg-usage-popover.open { display: block; backdrop-filter: blur(16px) saturate(1.65); -webkit-backdrop-filter: blur(16px) saturate(1.65); }
      #ag-lbg-usage-popover * { text-shadow: none !important; box-sizing: border-box; }
      .lbg-up-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 8px; }
      .lbg-up-model { font-size: 12px; font-weight: 700; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-up-badge {
        font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 999px;
        background: rgba(56, 189, 248, 0.18); border: 1px solid rgba(56, 189, 248, 0.35); color: #7ef9ff; white-space: nowrap;
      }
      .lbg-up-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 10px; }
      .lbg-up-tile {
        padding: 7px 6px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .lbg-up-tile .k { font-size: 9.5px; color: rgba(226, 232, 240, 0.62); display: block; }
      .lbg-up-tile .v { font-size: 13px; font-weight: 700; color: #fff; display: block; margin-top: 2px; }
      .lbg-up-bar-wrap { margin-bottom: 9px; }
      .lbg-up-bar-head { display: flex; justify-content: space-between; font-size: 10.5px; color: rgba(238, 242, 255, 0.8); margin-bottom: 3px; }
      .lbg-up-bar { width: 100%; height: 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }
      .lbg-up-bar-fill { height: 100%; border-radius: 999px; transition: width 0.35s ease; }
      .lbg-up-note {
        padding: 6px 8px; border-radius: 9px; font-size: 10.5px; line-height: 1.4;
        background: rgba(251, 191, 36, 0.12); border: 1px solid rgba(251, 191, 36, 0.32); color: #fde68a;
        margin-top: 6px;
      }
      .lbg-upd-box {
        padding: 9px 10px; border-radius: 11px; margin-bottom: 8px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.14);
        font-size: 11px; line-height: 1.45;
      }
      .lbg-ost-deck {
        padding: 9px 10px; border-radius: 13px; margin-bottom: 9px;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.01) 50%, rgba(0, 0, 0, 0.08) 100%),
          linear-gradient(135deg, rgba(255, 42, 133, 0.18), rgba(0, 224, 255, 0.14));
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.18));
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);
      }
      .lbg-ost-bar {
        display: flex; align-items: center; gap: 5px; margin-bottom: 6px; flex-wrap: nowrap;
      }
      .lbg-ost-subbar {
        display: flex; align-items: center; gap: 5px; margin-bottom: 7px; flex-wrap: wrap;
      }
      .lbg-ost-subbar .lbg-btn-sm { font-size: 10px; padding: 3px 7px; }
      .lbg-ost-bind-btn {
        margin-left: auto; max-width: 175px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .lbg-ost-title { flex: 1; min-width: 0; font-size: 11.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-ost-list {
        display: flex; flex-direction: column; gap: 4px; max-height: 210px; overflow-y: auto; margin-bottom: 8px;
      }
      .lbg-ost-row {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 5px 7px; border-radius: 8px; background: rgba(255, 255, 255, 0.04);
        border: 1px solid transparent; cursor: pointer; font-size: 11px;
        transition: background 0.14s ease, border-color 0.14s ease;
      }
      .lbg-ost-row:hover { background: rgba(255, 255, 255, 0.1); }
      .lbg-ost-row.paused { border-color: rgba(0, 245, 255, 0.42); background: rgba(0, 245, 255, 0.10); color: rgba(255, 255, 255, 0.94); }
      .lbg-ost-row.active { border-color: #ff2a85; background: rgba(255, 42, 133, 0.2); color: #fff; }
      .lbg-ost-fav-btn {
        width: 20px; height: 20px; padding: 0; border-radius: 6px; flex-shrink: 0;
        border: 1px solid transparent; background: transparent; cursor: pointer;
        color: rgba(203, 213, 225, 0.42); font-size: 12px; line-height: 1;
        display: inline-flex; align-items: center; justify-content: center;
        transition: color 0.15s ease, transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
      }
      .lbg-ost-fav-btn:hover { color: #fde047; background: rgba(250, 204, 21, 0.14); transform: scale(1.12); }
      .lbg-ost-fav-btn.is-fav {
        color: #facc15; text-shadow: 0 0 8px rgba(250, 204, 21, 0.65);
      }
      .lbg-ost-mask-chip {
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; letter-spacing: 0.04em;
        padding: 1px 5px; border-radius: 999px; flex-shrink: 0; text-transform: uppercase;
        background: rgba(192, 132, 252, 0.18); border: 1px solid rgba(192, 132, 252, 0.48); color: #e9d5ff;
      }
      .lbg-slot-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
      .lbg-slot-card {
        display: flex; flex-direction: column; gap: 5px; padding: 8px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.14);
      }
      .lbg-slot-card.active { border-color: #00f5ff; background: rgba(0, 224, 255, 0.14); }
      .lbg-slot-head { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 11px; }
      .lbg-slot-btns { display: flex; gap: 4px; }
      .lbg-slot-btns button { flex: 1; }
      .lbg-slot-btns .lbg-slot-peek {
        flex: 0 0 auto;
        padding: 0 7px;
        border-color: rgba(0, 245, 255, 0.34);
        color: #9ff8ff;
        cursor: ew-resize;
      }
      .lbg-slot-btns .lbg-slot-peek:hover {
        border-color: #ff2a85;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.28), rgba(0, 245, 255, 0.24));
        color: #ffffff;
      }
      #ag-lbg-toast {
        position: fixed; top: 42px; right: 18px; z-index: 2147483100;
        transform: translateY(-8px) scale(0.96);
        padding: 6px 13px; border-radius: 10px;
        background: rgba(14, 17, 26, 0.88);
        border: 1px solid rgba(255, 42, 133, 0.55);
        color: #fff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 11.5px; font-weight: 650; letter-spacing: 0.02em;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(0, 245, 255, 0.22);
        pointer-events: none; opacity: 0; transition: opacity 0.2s ease, transform 0.2s ease;
      }
      #ag-lbg-toast.show { opacity: 1; transform: translateY(0) scale(1); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }

      /* === 1. DRAG-AND-DROP MAGNETIC GLOW ON BUBBLE, MINI-PLAYER & OST DECK === */
      #ag-liquid-bg-fab.dragover,
      #ag-lbg-mini-player.dragover,
      .lbg-ost-deck.dragover {
        border-color: #00f5ff !important;
        box-shadow:
          0 0 24px rgba(0, 245, 255, 0.58),
          0 0 38px rgba(255, 42, 133, 0.42),
          inset 0 0 16px rgba(0, 245, 255, 0.24) !important;
        transform: scale(1.06) !important;
      }

      /* === 2. LIVING 24-BAND AUDIO-REACTIVE BOTTOM EDGE SPECTRUM (Only visible while OST plays!) === */
      #ag-lbg-audio-edge {
        position: fixed; left: 0; right: 0; bottom: 0; height: 22px; z-index: 2147482790;
        pointer-events: none; display: flex; align-items: flex-end; justify-content: space-between; gap: 3px;
        padding: 0 10px;
        opacity: 0; transition: opacity 0.45s ease;
      }
      #ag-lbg-audio-edge.active { opacity: 0.78; }
      #ag-lbg-audio-edge::before {
        content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
        background: linear-gradient(90deg, transparent, #ff2a85, #c026d3, #00f5ff, #ffe600, transparent);
        box-shadow: 0 0 calc(8px + var(--lbg-bass, 0) * 16px) rgba(0, 245, 255, 0.55);
      }
      .lbg-ae-bar {
        flex: 1; height: 20px; border-radius: 99px 99px 0 0;
        transform-origin: bottom center; transform: scaleY(0.08);
        background: linear-gradient(180deg, rgba(255, 230, 0, 0.85) 0%, rgba(0, 245, 255, 0.78) 45%, rgba(255, 42, 133, 0.72) 100%);
        opacity: 0.55; will-change: transform;
        transition: transform 0.055s linear;
      }

      /* === 3. CODE-COPY NEON GLASS FLASH + ULTRA-THIN CHAT SCROLL PROGRESS LASER === */
      html.ag-lbg-enabled .md-code-surface.ag-lbg-copy-flash,
      html.ag-lbg-enabled [data-ag-lbg-code-card="1"].ag-lbg-copy-flash {
        border-color: #7ef9ff !important;
        box-shadow:
          0 0 26px rgba(0, 245, 255, 0.52),
          0 0 42px rgba(255, 42, 133, 0.34),
          inset 0 0 24px rgba(126, 249, 255, 0.22) !important;
        transition: border-color 0.14s ease, box-shadow 0.14s ease !important;
      }
      #ag-lbg-scroll-progress {
        position: fixed; top: 0; left: 0; width: 0; height: 2px; z-index: 2147482780;
        pointer-events: none; opacity: 0;
        transition: opacity 0.25s ease, left 0.18s ease, width 0.18s ease, top 0.18s ease;
      }
      #ag-lbg-scroll-progress.visible { opacity: 0.92; }
      #ag-lbg-scroll-progress-bar {
        width: 100%; height: 100%;
        transform-origin: left center; transform: scaleX(0);
        background: linear-gradient(90deg, #ff2a85 0%, #c026d3 38%, #00f5ff 80%, #ffe600 100%);
        box-shadow: 0 0 10px rgba(0, 245, 255, 0.65), 0 0 16px rgba(255, 42, 133, 0.45);
        will-change: transform;
      }

      /* === 4. MIAMI CYCLE AUTO TIME-OF-DAY ATMOSPHERE LAYER (Pure GPU radial tint!) === */
      #ag-lbg-cycle-tint {
        display: none;
        position: absolute; inset: 0; pointer-events: none;
        opacity: 0; transition: opacity 1.1s ease, background 1.4s ease;
      }
      html.ag-lbg-enabled.ag-lbg-miami-cycle #ag-lbg-cycle-tint { display: block; opacity: 1; }

      /* === 5. COMPOSER ENTER SEND-PULSE (180ms glass rim wave) === */
      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-send-pulse {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 85%, #fff) !important;
        box-shadow:
          0 0 28px color-mix(in srgb, var(--hm-c2, #00f5ff) 46%, transparent),
          0 0 42px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent),
          inset 0 0 18px color-mix(in srgb, var(--hm-c2, #00f5ff) 20%, transparent) !important;
        transition: box-shadow 0.18s ease, border-color 0.18s ease !important;
      }

      /* === 6. CUSTOM THIN NEON MIAMI SCROLLBARS (Chat, Sidebar & Code Blocks) === */
      html.ag-lbg-enabled [data-testid="autoscroll-viewport"]::-webkit-scrollbar,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"]::-webkit-scrollbar,
      html.ag-lbg-enabled .md-code-surface ::-webkit-scrollbar {
        width: 5px;
        height: 5px;
      }
      html.ag-lbg-enabled [data-testid="autoscroll-viewport"]::-webkit-scrollbar-track,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"]::-webkit-scrollbar-track,
      html.ag-lbg-enabled .md-code-surface ::-webkit-scrollbar-track {
        background: transparent;
      }
      html.ag-lbg-enabled [data-testid="autoscroll-viewport"]::-webkit-scrollbar-thumb,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"]::-webkit-scrollbar-thumb,
      html.ag-lbg-enabled .md-code-surface ::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: linear-gradient(180deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 62%, transparent), color-mix(in srgb, var(--hm-c1, #ff2a85) 62%, transparent));
      }
      html.ag-lbg-enabled [data-testid="autoscroll-viewport"]::-webkit-scrollbar-thumb:hover,
      html.ag-lbg-enabled [data-testid="conversation-list-sidebar"]::-webkit-scrollbar-thumb:hover,
      html.ag-lbg-enabled .md-code-surface ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85));
      }
      html.ag-lbg-enabled [data-testid="overlay-scrollbar-thumb"] {
        background: linear-gradient(180deg, color-mix(in srgb, var(--hm-c2, #00f5ff) 70%, transparent), color-mix(in srgb, var(--hm-c1, #ff2a85) 70%, transparent)) !important;
        box-shadow: 0 0 8px color-mix(in srgb, var(--hm-c2, #00f5ff) 40%, transparent) !important;
      }

      /* === 7. NATIVE SIDEBAR ROW TEXT MASK & ICON TINT (pure CSS, zero extra widgets) === */
      /* Prevent sidebar conversation title text from bleeding underneath right-side hover action icons (archive/unpin/menu) while keeping pure transparent glass! */
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"]:hover .truncate,
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"]:hover [class*="truncate"] {
        -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 76px), transparent calc(100% - 48px));
        mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 76px), transparent calc(100% - 48px));
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"] svg {
        color: color-mix(in srgb, var(--hm-c2, #00f5ff) 82%, #ffffff) !important;
        flex-shrink: 0 !important;
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"]:is(:hover, [aria-current="page"], [data-active="true"], [data-selected="true"]) svg {
        filter: drop-shadow(0 0 4px color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, transparent)) !important;
      }

      /* === 9. AFK NIGHT DRIFT + 50 BLESSINGS ANSWERING MACHINE + CODE GLASS GLINT + BEAT RIM PULSE === */
      html.ag-lbg-enabled.ag-lbg-afk-drift #ag-lbg-base {
        filter: saturate(1.18) brightness(0.88);
        transition: filter 1.2s ease;
      }
      html.ag-lbg-enabled.ag-lbg-afk-drift #ag-liquid-bg-studio:not(:hover),
      html.ag-lbg-enabled.ag-lbg-afk-drift #ag-lbg-mini-player:not(:hover) {
        opacity: 0.72;
        transition: opacity 0.9s ease;
      }
      #ag-liquid-bg-fab.hm-fab-sassy {
        animation: agLbgFabSassy 0.42s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      @keyframes agLbgFabSassy {
        0% { transform: rotate(0deg) scale(1); }
        30% { transform: rotate(-9deg) scale(1.07); }
        65% { transform: rotate(6deg) scale(1.03); }
        100% { transform: rotate(0deg) scale(1); }
      }
      #ag-lbg-answering {
        position: fixed; right: 22px; bottom: 82px; z-index: 2147482755;
        max-width: 310px; padding: 9px 13px; border-radius: 14px;
        background: linear-gradient(140deg, rgba(16, 18, 36, 0.74), rgba(34, 12, 46, 0.78));
        border: 1px solid rgba(255, 42, 133, 0.44);
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.52), 0 0 22px rgba(255, 42, 133, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.24);
        color: #f4f7ff; cursor: pointer;
        opacity: 0; pointer-events: none; transform: translate3d(20px, 8px, 0) scale(0.95);
        transition: opacity 0.28s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-answering.visible {
        opacity: 1; pointer-events: auto; transform: translate3d(0, 0, 0) scale(1);
        backdrop-filter: blur(22px) saturate(1.9);
        -webkit-backdrop-filter: blur(22px) saturate(1.9);
      }
      .lbg-am-head {
        display: flex; align-items: center; gap: 6px; margin-bottom: 4px;
        font-family: "Consolas", monospace; font-size: 9.5px; font-weight: 800; letter-spacing: 0.1em;
        color: #ff66b2;
      }
      .lbg-am-rec {
        width: 7px; height: 7px; border-radius: 50%; background: #ff2a55;
        box-shadow: 0 0 10px #ff2a55;
      }
      #ag-lbg-answering.visible .lbg-am-rec {
        animation: agLbgCursorBlink 1s steps(2) infinite;
      }
      .lbg-am-body {
        font-size: 11.5px; line-height: 1.42; color: rgba(242, 246, 255, 0.92);
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.65);
      }
      /* Code Glass Glint via ::after overlay so frosted glass background-image is NEVER wiped! */
      html.ag-lbg-enabled.ag-lbg-code-glint .md-code-surface,
      html.ag-lbg-enabled.ag-lbg-code-glint [data-ag-lbg-code="1"] {
        position: relative;
      }
      html.ag-lbg-enabled.ag-lbg-code-glint .md-code-surface::after,
      html.ag-lbg-enabled.ag-lbg-code-glint [data-ag-lbg-code="1"]::after,
      html.ag-lbg-enabled.ag-lbg-code-glint .files-changed-header::after,
      html.ag-lbg-enabled.ag-lbg-code-glint [data-testid="changed-files-card-header"]::after {
        content: '';
        position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 1;
        background: radial-gradient(240px circle at var(--lbg-cx, -999px) var(--lbg-cy, -999px), rgba(126, 249, 255, 0.11), rgba(255, 42, 133, 0.04) 45%, transparent 72%);
      }
      html.ag-lbg-enabled #ag-lbg-scroll-progress {
        filter: brightness(calc(1 + var(--lbg-beat, 0) * 0.28));
      }
      /* === 10. v3.2.0 FLAGSHIP OVERRIDES (placed LAST in stylesheet so nothing overrides Dynamic Island, Minimal Sidebar, Crystal Composer & Review!) === */
      html.ag-lbg-enabled.ag-lbg-minimal-sidebar [data-testid="conversation-row-sidebar"]:not(:hover):not([aria-current="page"]):not([data-active="true"]):not([data-selected="true"]) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border-color: transparent !important;
        box-shadow: none !important;
      }
      /* === 10.1 DYNAMIC ISLAND v3.8.0 — SMART COLLISION GLIDE, LIVE ACTIVITIES & KINETIC TEXT MORPH === */
      @keyframes agLbgIslandGlideR {
        0% { transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035)); }
        34% { transform: scaleX(1.085) scaleY(0.925) skewX(-3.2deg); }
        74% { transform: scaleX(0.975) scaleY(1.025) skewX(0.9deg); }
        100% { transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035)); }
      }
      @keyframes agLbgIslandGlideL {
        0% { transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035)); }
        34% { transform: scaleX(1.085) scaleY(0.925) skewX(3.2deg); }
        74% { transform: scaleX(0.975) scaleY(1.025) skewX(-0.9deg); }
        100% { transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035)); }
      }
      @keyframes agLbgIslandGlideV {
        0% { transform: scale(1); }
        35% { transform: scaleX(0.94) scaleY(1.09); }
        75% { transform: scaleX(1.025) scaleY(0.975); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandLaunch {
        0% { transform: scale(1); }
        28% { transform: scaleX(1.09) scaleY(0.90) translateY(1px); }
        62% { transform: scaleX(0.96) scaleY(1.06) translateY(-2.5px); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandClear {
        0% { transform: scale(1); }
        30% { transform: scale(1.075) translateY(-1.5px); }
        68% { transform: scale(0.985) translateY(0.5px); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandError {
        0%, 100% { transform: translateX(0) scale(1); }
        18% { transform: translateX(-6px) scale(1.02); }
        38% { transform: translateX(6px) scale(1.02); }
        58% { transform: translateX(-4px); }
        78% { transform: translateX(3px); }
      }
      @keyframes agLbgIslandMusicBloom {
        0% { transform: scale(1); }
        36% { transform: scale(1.065); }
        72% { transform: scale(0.988); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandComboPop {
        0% { transform: scale(1); }
        35% { transform: scale(1.09) translateY(-2px); }
        70% { transform: scale(0.97); }
        100% { transform: scale(1); }
      }
      @keyframes agLbgIslandVhs {
        0%, 100% { transform: translateX(0) skewX(0deg); filter: none; }
        25% { transform: translateX(-3px) skewX(-6deg); filter: drop-shadow(-2px 0 0 #00f5ff) drop-shadow(2px 0 0 #ff2a85); }
        55% { transform: translateX(3px) skewX(5deg); filter: drop-shadow(2px 0 0 #ffe600) drop-shadow(-2px 0 0 #ff2a85); }
        80% { transform: translateX(-1px) skewX(-2deg); filter: none; }
      }
      @keyframes agLbgIslandCoinFlip {
        0% { transform: perspective(220px) rotateY(0deg) scale(1); }
        45% { transform: perspective(220px) rotateY(190deg) scale(1.22); }
        100% { transform: perspective(220px) rotateY(360deg) scale(1); }
      }
      @keyframes agLbgIslandShock {
        0% { opacity: 0.92; transform: scale(0.88); }
        100% { opacity: 0; transform: scale(1.24, 1.65); }
      }
      @keyframes agLbgIslandRimFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 200% 50%; }
      }
      @keyframes agLbgIslandTextUp {
        0% { opacity: 0; transform: translateY(7px) scale(0.95); filter: blur(3px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes agLbgIslandTextDown {
        0% { opacity: 0; transform: translateY(-7px) scale(0.95); filter: blur(3px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes agLbgIslandSheenSweep {
        0% { transform: translateX(-140%) skewX(-24deg); opacity: 0; }
        25% { opacity: 0.9; }
        100% { transform: translateX(260%) skewX(-24deg); opacity: 0; }
      }
      @keyframes agLbgNeuralWave {
        0%, 100% { transform: scaleY(0.24); opacity: 0.62; }
        50% { transform: scaleY(1.05); opacity: 1; }
      }
      @keyframes agLbgIdleWave {
        0%, 100% { transform: scaleY(0.26); opacity: 0.44; }
        50% { transform: scaleY(0.56); opacity: 0.78; }
      }
      @keyframes agLbgOrbRadar {
        0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--lbg-act-c, #ff2a85) 85%, transparent), 0 0 11px var(--lbg-act-c, #ff2a85); transform: scale(1); }
        60% { box-shadow: 0 0 0 6px transparent, 0 0 15px var(--lbg-act-c, #ff2a85); transform: scale(1.16); }
        100% { box-shadow: 0 0 0 0 transparent, 0 0 10px var(--lbg-act-c, #ff2a85); transform: scale(1); }
      }
      @keyframes agLbgBadgeIn {
        0% { opacity: 0; transform: translateX(-6px) scale(0.84); filter: blur(2px); }
        100% { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
      }
      #ag-liquid-bg-fab.island-mode {
        position: fixed !important;
        top: var(--lbg-island-y, 5px);
        left: var(--lbg-island-cx, 50%);
        right: auto;
        bottom: auto;
        height: 28px !important;
        min-width: 176px !important;
        max-width: min(460px, 82vw);
        width: auto !important;
        padding: 2px 11px 2px 5px !important;
        gap: 8px !important;
        border-radius: 999px !important;
        border: 1px solid rgba(255, 255, 255, 0.28) !important;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.19) 0%, rgba(255, 255, 255, 0.04) 48%, rgba(12, 10, 24, 0.18) 100%),
          linear-gradient(135deg, rgba(22, 15, 38, 0.66), rgba(36, 17, 48, 0.60)) !important;
        backdrop-filter: blur(20px) saturate(1.95) !important;
        -webkit-backdrop-filter: blur(20px) saturate(1.95) !important;
        box-shadow:
          0 6px 20px rgba(0, 0, 0, 0.36),
          0 0 18px rgba(255, 42, 133, 0.15),
          inset 0 1px 0 rgba(255, 255, 255, 0.44),
          inset 0 -1px 0 rgba(255, 255, 255, 0.10) !important;
        /* Independent CSS translate keeps center locked + adds magnetic micro-pull on hover */
        translate: calc(-50% + var(--lbg-im-pull-x, 0px)) var(--lbg-im-pull-y, 0px) !important;
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035));
        transition:
          left 0.56s cubic-bezier(0.22, 1.16, 0.36, 1),
          top 0.46s cubic-bezier(0.22, 1.16, 0.36, 1),
          translate 0.22s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.28s cubic-bezier(0.22, 1.22, 0.36, 1),
          min-width 0.36s cubic-bezier(0.22, 1.15, 0.36, 1),
          padding 0.30s cubic-bezier(0.22, 1, 0.36, 1),
          border-color 0.28s ease,
          box-shadow 0.30s ease,
          background 0.32s ease !important;
        cursor: grab !important;
        -webkit-app-region: no-drag !important;
        z-index: 2147483050 !important;
      }
      #ag-liquid-bg-fab.island-mode:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 64%, rgba(255, 255, 255, 0.36)) !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.46),
          0 0 24px color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, transparent),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.54) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-menu-open {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 78%, #ffffff) !important;
        transform: scale(1.035);
        box-shadow:
          0 10px 30px rgba(0, 0, 0, 0.50),
          0 0 26px color-mix(in srgb, var(--hm-c2, #00f5ff) 36%, transparent),
          0 0 18px color-mix(in srgb, var(--hm-c1, #ff2a85) 30%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.56) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-moved {
        translate: var(--lbg-im-pull-x, 0px) var(--lbg-im-pull-y, 0px) !important;
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035));
      }
      #ag-liquid-bg-fab.island-mode.dragging {
        cursor: grabbing !important;
        translate: 0 0 !important;
        transform: scale(1.04);
        transition: transform 0.12s ease, box-shadow 0.15s ease !important;
      }
      /* Smart Auto-Slim mode when top bar has dense editor tabs */
      #ag-liquid-bg-fab.island-mode.island-slim:not(:hover):not(.island-toast):not(.island-menu-open) {
        min-width: 104px !important;
        padding: 2px 9px 2px 4px !important;
        gap: 6px !important;
      }
      #ag-liquid-bg-fab.island-mode.island-slim:not(:hover):not(.island-toast):not(.island-menu-open) .hm-fab-meta {
        max-width: 54px !important;
      }
      #ag-liquid-bg-fab.island-mode.island-slim:not(:hover):not(.island-toast):not(.island-menu-open) .hm-fab-wave i:nth-child(n+6) {
        display: none;
      }
      /* Smart Sub-Header Floating Dock when top bar is 100% saturated */
      #ag-liquid-bg-fab.island-mode.island-docked-sub {
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 48%, rgba(10, 10, 22, 0.24) 100%),
          linear-gradient(135deg, rgba(16, 14, 34, 0.58), rgba(28, 14, 42, 0.54)) !important;
        box-shadow:
          0 12px 30px rgba(0, 0, 0, 0.44),
          0 0 20px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.44) !important;
      }
      /* Cursor spotlight & directional motion-sheen layers inside Island pill */
      #ag-liquid-bg-fab .hm-fab-spot,
      #ag-liquid-bg-fab .hm-fab-rim,
      #ag-liquid-bg-fab .hm-fab-shock,
      #ag-liquid-bg-fab .hm-fab-mission-rail {
        display: none;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-mission-rail {
        display: block;
        position: absolute;
        left: 13px;
        right: 13px;
        bottom: 1.5px;
        height: 2px;
        border-radius: 99px;
        background: rgba(255, 255, 255, 0.12);
        overflow: hidden;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.24s ease;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-mission-rail.active {
        opacity: 0.96;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-mission-fill {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: inherit;
        transform-origin: left center;
        transform: scaleX(0);
        will-change: transform;
        background: linear-gradient(90deg, var(--hm-c2, #00f5ff) 0%, var(--lbg-act-c, #ff2a85) 65%, #ffe066 100%);
        box-shadow: 0 0 8px var(--lbg-act-c, #00f5ff);
        transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background 0.24s ease;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-mission-rail.is-clear .hm-fab-mission-fill {
        background: linear-gradient(90deg, #10b981, #34d399, #a7f3d0);
        box-shadow: 0 0 10px #34d399;
      }
      #ag-liquid-bg-fab.island-mode.island-err-glitch {
        animation: agLbgIslandVhs 0.24s steps(3) !important;
        border-color: #ff1e42 !important;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.52), -2px 0 14px rgba(0, 245, 255, 0.55), 2px 0 18px rgba(255, 30, 66, 0.72) !important;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-spot {
        display: block;
        position: absolute; inset: 0; border-radius: inherit; pointer-events: none; overflow: hidden;
        background: radial-gradient(110px circle at var(--ix, 50%) var(--iy, 50%), color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, rgba(255, 255, 255, 0.22)), transparent 68%);
        opacity: 0; transition: opacity 0.22s ease;
      }
      #ag-liquid-bg-fab.island-mode:hover .hm-fab-spot { opacity: 1; }
      #ag-liquid-bg-fab.island-mode .hm-fab-rim {
        display: block;
        position: absolute; inset: -1px; border-radius: inherit; padding: 1.4px; pointer-events: none;
        background: linear-gradient(90deg, transparent 8%, var(--lbg-act-c, var(--hm-c2, #00f5ff)) 32%, #ffffff 50%, var(--hm-c1, #ff2a85) 68%, transparent 92%);
        background-size: 220% 100%;
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor; mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); mask-composite: exclude;
        opacity: 0; transition: opacity 0.30s ease;
      }
      html.ag-lbg-agent-live #ag-liquid-bg-fab.island-mode .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.ost-live .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.island-evt-launch .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.island-evt-clear .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.island-evt-music .hm-fab-rim,
      #ag-liquid-bg-fab.island-mode.island-toast .hm-fab-rim {
        opacity: 0.92;
        animation: agLbgIslandRimFlow 3.2s linear infinite;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-shock {
        display: block;
        position: absolute; inset: -2px; border-radius: inherit; pointer-events: none;
        border: 1.5px solid var(--lbg-act-c, var(--hm-c2, #00f5ff));
        box-shadow: 0 0 18px var(--lbg-act-c, var(--hm-c2, #00f5ff));
        opacity: 0;
      }
      #ag-liquid-bg-fab.island-mode.island-shock-go .hm-fab-shock {
        animation: agLbgIslandShock 0.56s cubic-bezier(0.18, 0.9, 0.32, 1) forwards;
      }
      #ag-liquid-bg-fab.island-mode.island-glide-right {
        animation: agLbgIslandGlideR 0.54s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      #ag-liquid-bg-fab.island-mode.island-glide-left {
        animation: agLbgIslandGlideL 0.54s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      #ag-liquid-bg-fab.island-mode.island-glide-v {
        animation: agLbgIslandGlideV 0.48s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      #ag-liquid-bg-fab.island-mode.island-glide-right .hm-fab-sheen::after,
      #ag-liquid-bg-fab.island-mode.island-glide-left .hm-fab-sheen::after,
      #ag-liquid-bg-fab.island-mode.island-evt-clear .hm-fab-sheen::after,
      #ag-liquid-bg-fab.island-mode.island-evt-launch .hm-fab-sheen::after {
        animation: agLbgIslandSheenSweep 0.58s cubic-bezier(0.22, 1, 0.36, 1);
      }
      /* All-occasion Dynamic Island Event States */
      #ag-liquid-bg-fab.island-mode.island-evt-launch {
        animation: agLbgIslandLaunch 0.44s cubic-bezier(0.22, 1.24, 0.36, 1);
        border-color: rgba(0, 245, 255, 0.78) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-clear {
        animation: agLbgIslandClear 0.56s cubic-bezier(0.22, 1.22, 0.36, 1);
        border-color: rgba(52, 211, 153, 0.85) !important;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.46), 0 0 28px rgba(52, 211, 153, 0.45), 0 0 16px rgba(255, 214, 102, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.56) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-error {
        animation: agLbgIslandError 0.44s cubic-bezier(0.36, 0.07, 0.19, 0.97);
        border-color: rgba(255, 42, 133, 0.92) !important;
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.48), 0 0 28px rgba(255, 42, 133, 0.52), inset 0 1px 0 rgba(255, 200, 214, 0.48) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-mask .hm-fab-mask {
        animation: agLbgIslandCoinFlip 0.58s cubic-bezier(0.22, 1.18, 0.36, 1) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-music {
        animation: agLbgIslandMusicBloom 0.50s cubic-bezier(0.22, 1.2, 0.36, 1);
        border-color: rgba(192, 132, 252, 0.80) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-combo {
        animation: agLbgIslandComboPop 0.42s cubic-bezier(0.22, 1.28, 0.36, 1);
        border-color: rgba(255, 214, 102, 0.85) !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.44), 0 0 24px rgba(255, 190, 11, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.54) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-copy {
        border-color: rgba(52, 211, 153, 0.78) !important;
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.42), 0 0 22px rgba(0, 245, 255, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.52) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-evt-vhs {
        animation: agLbgIslandVhs 0.34s steps(3);
      }
      #ag-liquid-bg-fab.island-mode.island-evt-focus {
        border-color: rgba(56, 189, 248, 0.82) !important;
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.44), 0 0 24px rgba(56, 189, 248, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.50) !important;
      }
      #ag-liquid-bg-fab.island-mode::before { opacity: 0.36 !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-avatar {
        width: 22px !important; height: 22px !important;
        transition: transform 0.24s cubic-bezier(0.22, 1.3, 0.36, 1), border-color 0.22s ease;
      }
      #ag-liquid-bg-fab.island-mode:hover .hm-fab-avatar { transform: scale(1.09); }
      #ag-liquid-bg-fab.island-mode .hm-fab-mask { width: 17px !important; height: 17px !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-dot,
      #ag-liquid-bg-fab.island-mode .hm-fab-sub,
      #ag-liquid-bg-fab.island-mode .hm-fab-quick { display: none !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-meta {
        display: flex !important; flex-direction: row !important; align-items: center !important; gap: 6px !important;
        max-width: 220px !important; overflow: hidden;
        transition: max-width 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-user {
        font-size: 12px !important; font-weight: 700 !important; letter-spacing: 0.01em !important;
        color: #f8fbff !important; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55) !important;
        max-width: 112px;
      }
      #ag-liquid-bg-fab .hm-fab-act-badge { display: none; }
      #ag-liquid-bg-fab.island-mode .hm-fab-act-badge.show {
        display: inline-flex; align-items: center; gap: 3px; flex-shrink: 0;
        height: 16px; padding: 0 6px; border-radius: 99px;
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 8.5px; font-weight: 900; letter-spacing: 0.06em; text-transform: uppercase;
        color: #ffffff;
        background: color-mix(in srgb, var(--lbg-act-c, #00f5ff) 28%, rgba(10, 12, 24, 0.65));
        border: 1px solid color-mix(in srgb, var(--lbg-act-c, #00f5ff) 75%, rgba(255, 255, 255, 0.28));
        box-shadow: 0 0 10px color-mix(in srgb, var(--lbg-act-c, #00f5ff) 38%, transparent);
        animation: agLbgBadgeIn 0.24s cubic-bezier(0.22, 1.24, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-act-badge.morph {
        animation: agLbgIslandTextUp 0.24s cubic-bezier(0.22, 1.2, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-user.morph-up {
        animation: agLbgIslandTextUp 0.26s cubic-bezier(0.22, 1.2, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-user.morph-down {
        animation: agLbgIslandTextDown 0.26s cubic-bezier(0.22, 1.2, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-wave {
        display: inline-flex !important; align-items: center; gap: 2px; height: 14px; margin-left: 2px;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-wave i {
        display: block; width: 2px; height: 13px; border-radius: 99px;
        background: var(--c, #00f5ff);
        box-shadow: 0 0 6px var(--c, #00f5ff);
        transform: scaleY(var(--h, 0.5));
        transition: transform 0.08s linear, background 0.25s ease, box-shadow 0.25s ease;
        opacity: 0.90;
      }
      /* Subtle organic idle breath when OST is off and agent is idle */
      #ag-liquid-bg-fab.island-mode:not(.ost-live) .hm-fab-wave i {
        animation: agLbgIdleWave 3.2s ease-in-out infinite;
        animation-delay: calc(var(--wi, 0) * 0.22s);
      }
      /* Energetic neural spectrum while agent is actively working (and OST off) */
      html.ag-lbg-agent-live #ag-liquid-bg-fab.island-mode:not(.ost-live) .hm-fab-wave i {
        background: var(--lbg-act-c, var(--c, #00f5ff));
        box-shadow: 0 0 8px var(--lbg-act-c, var(--c, #00f5ff));
        animation: agLbgNeuralWave 0.72s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        animation-delay: calc(var(--wi, 0) * 0.075s);
      }
      #ag-liquid-bg-fab.island-mode.ost-live .hm-fab-wave i {
        animation: none;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb {
        display: block !important; width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
        background: #34d399;
        box-shadow: 0 0 9px rgba(52, 211, 153, 0.9), inset 0 1px 2px rgba(255, 255, 255, 0.55);
        transition: background 0.24s ease, box-shadow 0.24s ease, transform 0.24s ease;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb.busy {
        background: var(--lbg-act-c, #ff2a85);
        animation: agLbgOrbRadar 1.25s ease-out infinite;
      }
      #ag-liquid-bg-fab .hm-fab-toast-wrap { display: none; }
      #ag-liquid-bg-fab.island-mode.island-toast {
        max-width: min(440px, 76vw) !important;
        border-color: color-mix(in srgb, var(--lbg-toast-c, var(--hm-c2, #00f5ff)) 72%, rgba(255, 255, 255, 0.34)) !important;
        box-shadow:
          0 8px 26px rgba(0, 0, 0, 0.44),
          0 0 24px color-mix(in srgb, var(--lbg-toast-c, var(--hm-c2, #00f5ff)) 38%, transparent),
          0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.48) !important;
      }
      #ag-liquid-bg-fab.island-mode.island-toast .hm-fab-meta,
      #ag-liquid-bg-fab.island-mode.island-toast .hm-fab-wave {
        display: none !important;
      }
      #ag-liquid-bg-fab.island-mode.island-toast .hm-fab-toast-wrap {
        display: inline-flex !important; align-items: center; gap: 6px;
        max-width: min(370px, 64vw); overflow: hidden;
        animation: agLbgIslandToastIn 0.28s cubic-bezier(0.22, 1.2, 0.36, 1) both;
      }
      #ag-liquid-bg-fab.island-mode.island-toast.island-toast-out .hm-fab-toast-wrap {
        animation: agLbgIslandToastOut 0.22s cubic-bezier(0.4, 0, 1, 1) forwards;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-toast-ico {
        display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        width: 14px; height: 14px; border-radius: 50%;
        color: var(--lbg-toast-c, #7ef9ff);
        filter: drop-shadow(0 0 6px var(--lbg-toast-c, #00f5ff));
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-toast {
        display: inline-block !important;
        max-width: min(340px, 58vw);
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        font-size: 11.5px; font-weight: 700; letter-spacing: 0.015em;
        color: #f8fbff;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7), 0 0 10px color-mix(in srgb, var(--lbg-toast-c, var(--hm-c2, #00f5ff)) 40%, transparent);
      }
      @keyframes agLbgIslandToastIn {
        0% { opacity: 0; transform: translateY(6px) scale(0.94); filter: blur(3px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes agLbgIslandToastOut {
        0% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        100% { opacity: 0; transform: translateY(-6px) scale(0.95); filter: blur(3px); }
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb.focus {
        background: #38bdf8;
        box-shadow: 0 0 10px #38bdf8;
      }
      /* === 11. DYNAMIC ISLAND ACCOUNT VAULT POPOVER & KINETIC IN-MENU ANIMATIONS (v3.8.0) === */
      @keyframes lbgImSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes lbgImEdgeFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 200% 50%; }
      }
      @keyframes lbgImCardIn {
        0% { opacity: 0; transform: translateY(8px) scale(0.972); filter: blur(3px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgImMorphUp {
        0% { opacity: 0; transform: translateY(7px) scale(0.94); filter: blur(2.5px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgImMorphDown {
        0% { opacity: 0; transform: translateY(-7px) scale(0.94); filter: blur(2.5px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgImSortFlip {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.18); }
        100% { transform: rotate(360deg) scale(1); }
      }
      @keyframes lbgImMaskPop {
        0% { transform: scale(0.90); }
        55% { transform: scale(1.08) translateY(-2px); }
        100% { transform: scale(1) translateY(0); }
      }
      @keyframes lbgImAliasIn {
        0% { opacity: 0; transform: translateY(-4px) scale(0.96); filter: blur(2px); }
        100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgImArmedPulse {
        0%, 100% { box-shadow: 0 0 10px rgba(244, 63, 94, 0.45); }
        50% { box-shadow: 0 0 18px rgba(255, 42, 133, 0.85), 0 0 0 3px rgba(255, 42, 133, 0.18); }
      }
      @keyframes lbgImRipple {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0.62; }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
      }
      @keyframes lbgImShimmer {
        0% { transform: translateX(-120%); }
        100% { transform: translateX(260%); }
      }
      @keyframes lbgImFoil {
        0%, 62% { transform: translateX(-140%) skewX(-24deg); opacity: 0; }
        72% { opacity: 0.85; }
        100% { transform: translateX(240%) skewX(-24deg); opacity: 0; }
      }
      @keyframes lbgImLiveDot {
        0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.72); }
        55% { transform: scale(1.16); box-shadow: 0 0 0 5px rgba(52, 211, 153, 0); }
      }
      @keyframes lbgImBestGlow {
        0%, 100% { box-shadow: 0 4px 16px rgba(16, 185, 129, 0.14), inset 0 1px 0 rgba(110, 231, 183, 0.24); }
        50% { box-shadow: 0 6px 22px rgba(16, 185, 129, 0.28), 0 0 14px rgba(52, 211, 153, 0.18), inset 0 1px 0 rgba(110, 231, 183, 0.40); }
      }
      @keyframes lbgImUrgent {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.62; text-shadow: 0 0 8px rgba(255, 42, 133, 0.72); }
      }
      @keyframes lbgImScan {
        0% { transform: translateY(-25%); opacity: 0; }
        15% { opacity: 0.95; }
        85% { opacity: 0.95; }
        100% { transform: translateY(440%); opacity: 0; }
      }
      @keyframes lbgImValFlash {
        0% { color: #ffffff; text-shadow: 0 0 12px #00f5ff, 0 0 20px rgba(255, 42, 133, 0.6); }
        100% { text-shadow: none; }
      }
      @keyframes lbgImMaskPulse {
        0% { box-shadow: 0 24px 56px rgba(0, 0, 0, 0.56), 0 0 0 1px var(--pulse-c1, #ff2a85), 0 0 38px var(--pulse-c2, rgba(0, 245, 255, 0.45)), inset 0 1px 0 rgba(255, 255, 255, 0.55); }
        100% { box-shadow: 0 24px 56px rgba(0, 0, 0, 0.56), 0 0 28px rgba(255, 42, 133, 0.16), 0 0 18px rgba(0, 245, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.44); }
      }
      #ag-lbg-island-menu {
        position: fixed; z-index: 2147483060; width: min(374px, calc(100vw - 20px));
        padding: 11px 12px 12px 12px; border-radius: 22px; overflow: hidden;
        transform-origin: top center;
        background:
          radial-gradient(120% 55% at 50% 0%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 55%, transparent 100%),
          linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.02) 42%, rgba(8, 10, 20, 0.18) 100%),
          linear-gradient(145deg, rgba(16, 16, 36, 0.72), rgba(34, 12, 48, 0.76));
        border: 1px solid rgba(255, 255, 255, 0.24);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.56),
          0 0 28px rgba(255, 42, 133, 0.16),
          0 0 18px rgba(0, 245, 255, 0.14),
          inset 0 1px 0 rgba(255, 255, 255, 0.46);
        color: #f6f9ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(-12px) scale(0.93);
        transition:
          width 0.36s cubic-bezier(0.22, 1.16, 0.36, 1),
          opacity 0.20s ease,
          visibility 0s linear 0.22s,
          transform 0.36s cubic-bezier(0.22, 1.24, 0.36, 1),
          box-shadow 0.28s ease;
      }
      #ag-lbg-island-menu:not(.open),
      #ag-lbg-island-menu:not(.open)::before,
      #ag-lbg-island-menu:not(.open)::after,
      #ag-lbg-island-menu:not(.open) *,
      #ag-lbg-island-menu:not(.open) *::before,
      #ag-lbg-island-menu:not(.open) *::after {
        animation-play-state: paused !important;
      }
      #ag-lbg-island-menu.hub-wide {
        width: min(432px, calc(100vw - 20px));
      }
      #ag-lbg-island-menu.tracking {
        transition:
          width 0.36s cubic-bezier(0.22, 1.16, 0.36, 1),
          left 0.48s cubic-bezier(0.22, 1.16, 0.36, 1),
          top 0.42s cubic-bezier(0.22, 1.16, 0.36, 1),
          opacity 0.20s ease,
          transform 0.36s cubic-bezier(0.22, 1.24, 0.36, 1),
          box-shadow 0.28s ease;
      }
      @keyframes lbgHubSlideL {
        0% { opacity: 0; transform: translateX(16px) scale(0.985); filter: blur(3px); }
        100% { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
      }
      @keyframes lbgHubSlideR {
        0% { opacity: 0; transform: translateX(-16px) scale(0.985); filter: blur(3px); }
        100% { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
      }
      .lbg-hub-nav {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        margin-bottom: 8px;
      }
      .lbg-hub-tabs {
        position: relative; display: inline-flex; align-items: center; gap: 2px;
        padding: 3px; border-radius: 999px; flex: 1 1 auto; min-width: 0;
        background: rgba(8, 10, 24, 0.46);
        border: 1px solid rgba(255, 255, 255, 0.13);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.42);
      }
      .lbg-hub-tab-glider {
        position: absolute; top: 3px; bottom: 3px; left: 0; border-radius: 999px;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.42), rgba(0, 245, 255, 0.34));
        border: 1px solid rgba(0, 245, 255, 0.52);
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.36);
        pointer-events: none; z-index: 0;
        transition: transform 0.34s cubic-bezier(0.22, 1.18, 0.36, 1), width 0.34s cubic-bezier(0.22, 1.18, 0.36, 1);
      }
      .lbg-hub-tab {
        position: relative; z-index: 1; flex: 1 1 0; height: 24px; padding: 0 4px;
        border: none; background: transparent; border-radius: 999px; cursor: pointer;
        color: rgba(214, 228, 255, 0.68); font-size: 10px; font-weight: 800; letter-spacing: 0.03em;
        white-space: nowrap;
        display: inline-flex; align-items: center; justify-content: center; gap: 3px;
        transition: color 0.18s ease, transform 0.14s ease;
      }
      .lbg-hub-tab:hover { color: #ffffff; }
      .lbg-hub-tab:active { transform: scale(0.94); }
      .lbg-hub-tab.active {
        color: #ffffff;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.55);
      }
      .lbg-hub-sys {
        display: inline-flex; align-items: center; gap: 3px; flex-shrink: 0;
      }
      .lbg-hub-sbtn {
        height: 24px; min-width: 24px; padding: 0 6px; border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.07);
        color: rgba(232, 242, 255, 0.84); font-size: 9.5px; font-weight: 800; letter-spacing: 0.03em;
        display: inline-flex; align-items: center; justify-content: center; gap: 3px; cursor: pointer;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s cubic-bezier(0.22, 1.25, 0.36, 1), color 0.15s ease, box-shadow 0.16s ease;
      }
      .lbg-hub-sbtn:hover {
        background: rgba(0, 245, 255, 0.18); border-color: rgba(0, 245, 255, 0.62); color: #ffffff; transform: translateY(-1px);
      }
      .lbg-hub-sbtn:active { transform: scale(0.92); }
      .lbg-hub-sbtn.on {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.34), rgba(0, 245, 255, 0.24));
        border-color: rgba(52, 211, 153, 0.78); color: #d1fae5;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.26);
      }
      .lbg-hub-sbtn.focus-on {
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.36), rgba(99, 102, 241, 0.28));
        border-color: rgba(56, 189, 248, 0.82); color: #e0f2fe;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.28);
      }
      .lbg-hub-sbtn.upd-ready {
        background: linear-gradient(135deg, rgba(255, 190, 11, 0.34), rgba(255, 42, 133, 0.30));
        border-color: rgba(255, 214, 102, 0.82); color: #fff8dc;
      }
      .lbg-hub-viewport {
        max-height: min(68vh, 520px); overflow-y: auto; overflow-x: hidden;
        padding-right: 2px;
      }
      .lbg-hub-viewport::-webkit-scrollbar { width: 4px; }
      .lbg-hub-viewport::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.22); border-radius: 99px; }
      .lbg-hub-pane.slide-l { animation: lbgHubSlideL 0.26s cubic-bezier(0.22, 1.15, 0.36, 1) both; }
      .lbg-hub-pane.slide-r { animation: lbgHubSlideR 0.26s cubic-bezier(0.22, 1.15, 0.36, 1) both; }
      /* iOS / VisionOS Grouped Glass Cards & Tactile Toggle Switches inside Unified Island Hub */
      .lbg-ios-card {
        border-radius: 15px; padding: 9px 10px; margin-bottom: 9px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.068) 0%, rgba(255, 255, 255, 0.025) 100%);
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
      }
      .lbg-ios-card:last-child { margin-bottom: 0; }
      .lbg-ios-card-head {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        width: 100%; border: none; background: transparent; padding: 1px 2px 6px 2px;
        color: rgba(186, 230, 253, 0.88); font-size: 9.5px; font-weight: 900;
        letter-spacing: 0.11em; text-transform: uppercase; cursor: pointer; text-align: left;
      }
      .lbg-ios-card-head.static { cursor: default; }
      .lbg-ios-card-head .chev {
        display: inline-flex; opacity: 0.65; transition: transform 0.24s cubic-bezier(0.22, 1.2, 0.36, 1);
      }
      .lbg-ios-card.collapsed .lbg-ios-card-head { padding-bottom: 1px; }
      .lbg-ios-card.collapsed .lbg-ios-card-head .chev { transform: rotate(-90deg); }
      .lbg-ios-card-body {
        display: grid; grid-template-rows: 1fr;
        transition: grid-template-rows 0.26s cubic-bezier(0.22, 1.15, 0.36, 1), opacity 0.20s ease;
      }
      .lbg-ios-card.collapsed .lbg-ios-card-body { grid-template-rows: 0fr; opacity: 0; }
      .lbg-ios-card-inner { overflow: hidden; }
      .lbg-ios-rows { display: flex; flex-direction: column; gap: 2px; }
      .lbg-ios-row {
        width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 6px 7px; border-radius: 10px; border: 1px solid transparent;
        background: transparent; color: #f1f6ff; text-align: left; cursor: pointer;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.14s ease;
      }
      .lbg-ios-row:hover {
        background: rgba(255, 255, 255, 0.065);
        border-color: rgba(255, 255, 255, 0.09);
      }
      .lbg-ios-row:active { transform: scale(0.99); }
      .lbg-ios-meta { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1; }
      .lbg-ios-name { font-size: 11.5px; font-weight: 650; color: #f6f9ff; line-height: 1.2; }
      .lbg-ios-sub {
        font-size: 9.5px; color: rgba(203, 218, 246, 0.56); line-height: 1.2;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .lbg-ios-track {
        position: relative; width: 34px; height: 19px; border-radius: 999px; flex-shrink: 0;
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.16);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.42);
        transition: background 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
      }
      .lbg-ios-knob {
        position: absolute; top: 1.5px; left: 1.5px; width: 14px; height: 14px; border-radius: 999px;
        background: #ffffff;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.45);
        transition: transform 0.26s cubic-bezier(0.22, 1.32, 0.36, 1), width 0.16s ease;
      }
      .lbg-ios-row:active .lbg-ios-knob { width: 17px; }
      .lbg-ios-row.on .lbg-ios-track {
        background: linear-gradient(135deg, #ff2a85, #00e5ff);
        border-color: rgba(0, 245, 255, 0.72);
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-ios-row.on .lbg-ios-knob { transform: translateX(15px); }
      .lbg-ios-row.on:active .lbg-ios-knob { transform: translateX(12px); }
      .lbg-ios-actions-bar {
        display: flex; flex-wrap: wrap; gap: 5px; margin-top: 7px;
      }
      .lbg-ios-pill-btn {
        height: 25px; padding: 0 10px; border-radius: 999px; cursor: pointer;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.10), rgba(0, 245, 255, 0.06));
        color: #e4f7ff; font-size: 10.5px; font-weight: 700;
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s cubic-bezier(0.22, 1.25, 0.36, 1), box-shadow 0.16s ease;
      }
      .lbg-ios-pill-btn:hover {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.26), rgba(0, 245, 255, 0.22));
        border-color: rgba(0, 245, 255, 0.72); color: #ffffff; transform: translateY(-1px);
      }
      .lbg-ios-pill-btn:active { transform: scale(0.94); }
      .lbg-ios-pill-btn.accent {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.34), rgba(0, 245, 255, 0.28));
        border-color: rgba(0, 245, 255, 0.78); color: #ffffff;
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.24);
      }
      #ag-lbg-island-menu .lbg-seg { margin-bottom: 8px; }
      #ag-lbg-island-menu .lbg-slider { margin-bottom: 7px; }
      #ag-lbg-island-menu .lbg-slider:last-child { margin-bottom: 0; }
      #ag-lbg-island-menu .lbg-upd-box {
        font-size: 10.5px; padding: 7px 9px; border-radius: 10px; margin-bottom: 7px;
        background: rgba(8, 12, 26, 0.45); border: 1px solid rgba(255, 255, 255, 0.10);
        color: rgba(226, 238, 255, 0.86); line-height: 1.35;
      }
      #ag-lbg-island-menu::before {
        content: '';
        position: absolute; top: 0; left: 14px; right: 14px; height: 2px; border-radius: 99px;
        background: linear-gradient(90deg, transparent, #ff2a85 18%, #ffbe0b 38%, #00f5ff 58%, #c084fc 78%, transparent);
        background-size: 200% 100%;
        animation: lbgImEdgeFlow 6.5s linear infinite;
        opacity: 0.92; pointer-events: none; z-index: 3;
      }
      #ag-lbg-island-menu::after {
        content: '';
        position: absolute; left: 0; right: 0; top: 0; height: 22%;
        background: linear-gradient(180deg, transparent, rgba(0, 245, 255, 0.18) 45%, rgba(255, 42, 133, 0.18) 55%, transparent);
        opacity: 0; pointer-events: none; z-index: 4;
      }
      #ag-lbg-island-menu.scanning::after {
        animation: lbgImScan 1.15s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
      #ag-lbg-island-menu.mask-pulse {
        animation: lbgImMaskPulse 0.65s ease-out;
      }
      #ag-lbg-island-menu.open {
        opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0) scale(1);
        transition-delay: 0s;
        backdrop-filter: blur(28px) saturate(2.15);
        -webkit-backdrop-filter: blur(28px) saturate(2.15);
      }
      .lbg-im-morph-up { display: inline-block; animation: lbgImMorphUp 0.26s cubic-bezier(0.22, 1.2, 0.36, 1) both; }
      .lbg-im-morph-down { display: inline-block; animation: lbgImMorphDown 0.26s cubic-bezier(0.22, 1.2, 0.36, 1) both; }
      .lbg-im-sort-flip svg { animation: lbgImSortFlip 0.42s cubic-bezier(0.22, 1.2, 0.36, 1); }
      .lbg-im-cipher {
        color: #8af9ff !important;
        text-shadow: 0 0 10px rgba(0, 245, 255, 0.65);
        font-family: "Consolas", monospace;
        letter-spacing: 0.02em;
      }
      .lbg-im-email.copied {
        color: #6ee7b7 !important;
        background: rgba(16, 185, 129, 0.20) !important;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.28);
        font-weight: 700;
      }
      .lbg-im-mbtn.pop-act { animation: lbgImMaskPop 0.34s cubic-bezier(0.22, 1.28, 0.36, 1); }
      .lbg-im-masks-left img.flip { animation: agLbgIslandCoinFlip 0.50s cubic-bezier(0.22, 1.18, 0.36, 1); }
      .lbg-im-quickbar {
        display: flex; align-items: center; gap: 5px;
        margin-top: 9px; padding-top: 8px;
        border-top: 1px solid rgba(255, 255, 255, 0.10);
      }
      .lbg-im-qchip {
        flex: 0 0 auto; height: 26px; padding: 0 9px; border-radius: 99px;
        border: 1px solid rgba(255, 255, 255, 0.15);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03));
        color: rgba(232, 242, 255, 0.86); font-size: 10px; font-weight: 750; letter-spacing: 0.02em;
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        cursor: pointer; min-width: 0; overflow: hidden;
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s cubic-bezier(0.22, 1.25, 0.36, 1), box-shadow 0.18s ease, color 0.16s ease;
      }
      .lbg-im-qchip.grow { flex: 1 1 auto; justify-content: flex-start; padding: 0 9px; }
      .lbg-im-qchip.icon-sq { width: 26px; padding: 0; }
      .lbg-im-qchip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-im-qchip:hover {
        background: linear-gradient(135deg, rgba(0, 245, 255, 0.20), rgba(255, 42, 133, 0.16));
        border-color: rgba(0, 245, 255, 0.62); color: #ffffff; transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), 0 0 12px rgba(0, 245, 255, 0.22);
      }
      .lbg-im-qchip:active { transform: scale(0.93); }
      .lbg-im-qchip.on {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.30), rgba(0, 245, 255, 0.24));
        border-color: rgba(0, 245, 255, 0.78); color: #ffffff;
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-im-qchip.focus-on {
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.32), rgba(99, 102, 241, 0.26));
        border-color: rgba(56, 189, 248, 0.80); color: #e0f2fe;
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.30);
      }
      .lbg-im-status-strip {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        margin: -3px 2px 8px 2px; padding: 4px 8px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(255, 255, 255, 0.08);
        font-family: "Consolas", monospace; font-size: 9.5px; font-weight: 700; letter-spacing: 0.03em;
        color: rgba(216, 232, 255, 0.78);
      }
      .lbg-im-status-left { display: inline-flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
      .lbg-im-status-dot {
        width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
        background: var(--lbg-act-c, #34d399); box-shadow: 0 0 8px var(--lbg-act-c, #34d399);
      }
      .lbg-im-status-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-im-status-right { color: rgba(165, 243, 252, 0.75); flex-shrink: 0; }
      .lbg-im-alias-form { animation: lbgImAliasIn 0.24s cubic-bezier(0.22, 1.2, 0.36, 1) both; }
      .lbg-im-del { transition: opacity 0.14s ease, background 0.18s ease, border-color 0.18s ease, transform 0.18s cubic-bezier(0.22, 1.25, 0.36, 1), padding 0.22s cubic-bezier(0.22, 1.2, 0.36, 1), min-width 0.22s cubic-bezier(0.22, 1.2, 0.36, 1) !important; }
      .lbg-im-del.armed { animation: lbgImArmedPulse 1.2s ease-in-out infinite; }
      .lbg-im-head {
        display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 10px; padding: 0 2px;
      }
      .lbg-im-title {
        font-size: 11px; font-weight: 900; font-style: italic; letter-spacing: 0.13em;
        color: #fff2ff;
        text-shadow: -1px -0.5px 0 rgba(0, 245, 255, 0.65), 1.5px 1.5px 0 rgba(217, 70, 239, 0.72);
      }
      .lbg-im-actions { display: inline-flex; gap: 4px; align-items: center; }
      .lbg-im-save {
        border: 1px solid rgba(255, 255, 255, 0.20);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.11), rgba(0, 245, 255, 0.07));
        color: #b5f8ff; border-radius: 999px; height: 24px; padding: 0 9px; font-size: 10px; font-weight: 700; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24);
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s cubic-bezier(0.22, 1.3, 0.36, 1), box-shadow 0.16s ease, color 0.15s ease;
      }
      .lbg-im-save svg { display: block; flex-shrink: 0; }
      .lbg-im-save.icon-only { padding: 0; width: 25px; }
      .lbg-im-save.active-ctl {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.28), rgba(0, 245, 255, 0.24));
        border-color: rgba(0, 245, 255, 0.74); color: #fff;
        box-shadow: 0 0 10px rgba(0, 245, 255, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.34);
      }
      .lbg-im-save.spinning svg { animation: lbgImSpin 0.8s linear infinite; }
      .lbg-im-save:hover {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.28), rgba(0, 245, 255, 0.24));
        border-color: rgba(0, 245, 255, 0.78); color: #fff; transform: translateY(-1px);
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.38);
      }
      .lbg-im-save:active { transform: scale(0.93); }
      .lbg-im-list {
        display: flex; flex-direction: column; gap: 8px; max-height: 360px; overflow-y: auto; padding: 2px 2px 2px 0;
      }
      .lbg-im-list::-webkit-scrollbar { width: 4px; }
      .lbg-im-list::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.22); border-radius: 99px; }
      .lbg-im-card {
        position: relative; overflow: hidden;
        display: flex; align-items: stretch; gap: 10px;
        padding: 10px 11px; border-radius: 15px;
        --spot-c: rgba(0, 245, 255, 0.20);
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.095), rgba(255, 255, 255, 0.025));
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
        cursor: pointer; will-change: transform;
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.20s cubic-bezier(0.22, 1.2, 0.36, 1), box-shadow 0.20s ease;
      }
      .lbg-im-card.stagger-in {
        animation: lbgImCardIn 0.30s cubic-bezier(0.22, 1.15, 0.36, 1) calc(var(--idx, 0) * 38ms) both;
      }
      .lbg-im-card::before {
        content: '';
        position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 0;
        background: radial-gradient(210px circle at var(--mx, 50%) var(--my, 50%), var(--spot-c), transparent 68%);
        opacity: 0; transition: opacity 0.22s ease;
      }
      .lbg-im-card:hover::before { opacity: 1; }
      .lbg-im-card.tier-ultra { --spot-c: rgba(255, 198, 52, 0.24); }
      .lbg-im-card.tier-pro { --spot-c: rgba(0, 245, 255, 0.22); }
      .lbg-im-card.tier-teams { --spot-c: rgba(167, 139, 250, 0.22); }
      .lbg-im-card.best-pick:not(.active) {
        --spot-c: rgba(52, 211, 153, 0.24);
        border-color: rgba(52, 211, 153, 0.48);
        animation: lbgImBestGlow 3.2s ease-in-out infinite;
      }
      .lbg-im-card.best-pick.stagger-in:not(.active) {
        animation: lbgImCardIn 0.30s cubic-bezier(0.22, 1.15, 0.36, 1) calc(var(--idx, 0) * 38ms) both, lbgImBestGlow 3.2s ease-in-out 0.35s infinite;
      }
      .lbg-im-card:hover {
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.145), rgba(0, 245, 255, 0.08));
        border-color: rgba(0, 245, 255, 0.58);
        transform: perspective(640px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-1.5px);
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32), 0 0 16px rgba(0, 245, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.30);
      }
      .lbg-im-card:not(.active):active {
        transform: perspective(640px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(0.982);
        transition-duration: 0.08s;
      }
      .lbg-im-card.active {
        --spot-c: rgba(255, 42, 133, 0.24);
        padding-left: 13px;
        background: linear-gradient(130deg, rgba(255, 42, 133, 0.22), rgba(140, 40, 255, 0.15) 52%, rgba(0, 245, 255, 0.15));
        border-color: rgba(255, 42, 133, 0.66);
        box-shadow: 0 6px 22px rgba(255, 42, 133, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.32);
        cursor: default;
      }
      .lbg-im-card.active:hover {
        border-color: rgba(255, 42, 133, 0.80);
        transform: perspective(640px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
      }
      .lbg-im-active-rail {
        position: absolute; left: 0; top: 9px; bottom: 9px; width: 3px; border-radius: 0 99px 99px 0;
        background: linear-gradient(180deg, #ff2a85, #ffbe0b 52%, #00f5ff);
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.78);
        pointer-events: none; z-index: 2;
      }
      .lbg-im-ripple {
        position: absolute; border-radius: 50%; pointer-events: none; z-index: 1;
        width: 240px; height: 240px;
        background: radial-gradient(circle, rgba(0, 245, 255, 0.45) 0%, rgba(255, 42, 133, 0.22) 45%, transparent 72%);
        animation: lbgImRipple 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .lbg-im-avatar {
        position: relative; width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0; align-self: flex-start;
        margin-top: 1px; overflow: hidden; z-index: 1;
        display: flex; align-items: center; justify-content: center;
        font-size: 12px; font-weight: 850; letter-spacing: 0.02em; color: #fff;
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.38), rgba(140, 40, 255, 0.44));
        border: 1.5px solid rgba(255, 255, 255, 0.26);
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.36);
        transition: transform 0.22s cubic-bezier(0.22, 1.3, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
      }
      .lbg-im-card:hover .lbg-im-avatar { transform: scale(1.06); }
      .lbg-im-avatar.ultra {
        background: linear-gradient(135deg, rgba(255, 190, 11, 0.52), rgba(255, 42, 133, 0.54));
        border-color: rgba(255, 214, 102, 0.78);
        box-shadow: 0 0 12px rgba(255, 190, 11, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.45);
      }
      .lbg-im-avatar.pro {
        background: linear-gradient(135deg, rgba(0, 245, 255, 0.40), rgba(59, 130, 246, 0.52));
        border-color: rgba(56, 189, 248, 0.70);
      }
      .lbg-im-avatar.teams {
        background: linear-gradient(135deg, rgba(167, 139, 250, 0.46), rgba(217, 70, 239, 0.48));
        border-color: rgba(196, 181, 253, 0.70);
      }
      .lbg-im-avatar-fb { position: relative; z-index: 1; text-shadow: 0 1px 4px rgba(0,0,0,0.6); user-select: none; }
      .lbg-im-avatar img {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 50%;
        z-index: 2; opacity: 0; transition: opacity 0.22s ease;
      }
      .lbg-im-avatar img.loaded { opacity: 1; }
      .lbg-im-body { position: relative; z-index: 1; flex: 1; min-width: 0; }
      .lbg-im-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 2px; }
      .lbg-im-ident { display: flex; align-items: center; gap: 5px; min-width: 0; flex: 1; }
      .lbg-im-name { font-size: 12.5px; font-weight: 780; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-shadow: 0 1px 6px rgba(0,0,0,0.6); }
      .lbg-im-subname { font-size: 9.5px; color: rgba(210, 224, 248, 0.52); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex-shrink: 1; }
      .lbg-im-right { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
      .lbg-im-tier {
        position: relative; overflow: hidden;
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; letter-spacing: 0.05em;
        padding: 1.5px 6px; border-radius: 99px; flex-shrink: 0; line-height: 1.25;
      }
      .lbg-im-tier.ultra {
        background: linear-gradient(135deg, rgba(255, 190, 11, 0.30), rgba(255, 42, 133, 0.30));
        border: 1px solid rgba(255, 210, 92, 0.78); color: #ffeb99;
        box-shadow: 0 0 12px rgba(255, 190, 11, 0.28);
      }
      .lbg-im-tier.ultra::after {
        content: '';
        position: absolute; top: -2px; bottom: -2px; width: 18px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent);
        animation: lbgImFoil 3.8s ease-in-out infinite;
        pointer-events: none;
      }
      .lbg-im-tier.pro {
        background: rgba(0, 245, 255, 0.16); border: 1px solid rgba(56, 189, 248, 0.64); color: #8af9ff;
      }
      .lbg-im-tier.teams {
        background: rgba(167, 139, 250, 0.20); border: 1px solid rgba(167, 139, 250, 0.62); color: #ddd6fe;
      }
      .lbg-im-tier.free {
        background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.22); color: rgba(226, 232, 240, 0.72);
      }
      .lbg-im-tier.dropped {
        background: rgba(244, 63, 94, 0.24); border: 1px solid rgba(251, 113, 133, 0.72); color: #fecdd3;
      }
      .lbg-im-badge {
        display: inline-flex; align-items: center; gap: 4px;
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; padding: 1.5px 6.5px; border-radius: 99px; flex-shrink: 0;
        background: rgba(52, 211, 153, 0.18); border: 1px solid rgba(52, 211, 153, 0.58); color: #6ee7b7;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.24);
      }
      .lbg-im-live-dot {
        width: 5px; height: 5px; border-radius: 50%; background: #34d399; flex-shrink: 0;
        animation: lbgImLiveDot 2.1s ease-out infinite;
      }
      .lbg-im-badge.best {
        background: rgba(16, 185, 129, 0.20); border-color: rgba(52, 211, 153, 0.68); color: #6ee7b7;
      }
      .lbg-im-badge.pending {
        background: rgba(251, 191, 36, 0.16); border-color: rgba(251, 191, 36, 0.48); color: #fde68a;
        box-shadow: none;
      }
      .lbg-im-badge.expired {
        background: rgba(244, 63, 94, 0.22); border-color: rgba(251, 113, 133, 0.68); color: #fda4af;
        box-shadow: none;
      }
      .lbg-im-time { font-size: 9.5px; color: rgba(210, 224, 248, 0.58); flex-shrink: 0; }
      .lbg-im-meta-row {
        display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 7px; min-height: 18px;
      }
      .lbg-im-email {
        font-size: 10.5px; color: rgba(220, 232, 255, 0.70); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        cursor: copy; border-radius: 5px; padding: 0 3px; margin-left: -3px;
        transition: color 0.14s ease, background 0.14s ease;
      }
      .lbg-im-email:hover { color: #9ff8ff; background: rgba(0, 245, 255, 0.12); }
      .lbg-im-card-tools { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
      .lbg-im-go-pill {
        display: inline-flex; align-items: center; gap: 3px;
        height: 18px; padding: 0 7px; border-radius: 99px;
        font-size: 9px; font-weight: 800; letter-spacing: 0.03em; color: #05131a;
        background: linear-gradient(135deg, #67e8f9, #34d399);
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.42);
        opacity: 0; transform: translateX(6px) scale(0.92); pointer-events: none;
        transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.22, 1.25, 0.36, 1);
      }
      .lbg-im-card:not(.active):hover .lbg-im-go-pill { opacity: 1; transform: translateX(0) scale(1); }
      .lbg-im-card.del-armed .lbg-im-go-pill { display: none; }
      .lbg-im-edit {
        height: 18px; width: 18px; padding: 0; border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(14, 16, 28, 0.62);
        color: rgba(220, 232, 255, 0.80); line-height: 1;
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; opacity: 0; transition: opacity 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.14s ease;
      }
      .lbg-im-card:hover .lbg-im-edit, .lbg-im-edit:focus-visible { opacity: 1; }
      .lbg-im-edit:hover { border-color: #00f5ff; color: #fff; transform: scale(1.08); }
      .lbg-im-alias-form {
        display: flex; align-items: center; gap: 4px; margin: 3px 0 6px 0;
      }
      .lbg-im-alias-input {
        flex: 1; min-width: 0; height: 24px; padding: 0 8px; border-radius: 8px;
        border: 1px solid rgba(0, 245, 255, 0.55); background: rgba(8, 12, 24, 0.86);
        color: #fff; font-size: 11px; outline: none;
      }
      .lbg-im-alias-btn {
        height: 24px; padding: 0 8px; border-radius: 8px; font-size: 10px; font-weight: 700; cursor: pointer;
        border: 1px solid rgba(0, 245, 255, 0.55); background: rgba(0, 245, 255, 0.16); color: #9ff8ff;
        display: inline-flex; align-items: center; justify-content: center;
      }
      .lbg-im-alias-btn.cancel {
        border-color: rgba(255, 255, 255, 0.22); background: rgba(255, 255, 255, 0.08); color: #ddd;
      }
      .lbg-im-qgroups { display: flex; flex-direction: column; gap: 6px; }
      .lbg-im-quotas {
        display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 12px; font-size: 10px; font-weight: 700;
      }
      .lbg-im-quotas.with-tag { grid-template-columns: 28px 1fr 1fr; gap: 8px; }
      .lbg-im-qtag {
        font-family: "Consolas", monospace; font-size: 8.5px; font-weight: 800; letter-spacing: 0.04em;
        min-width: 26px; text-align: center; padding: 2px 4px; border-radius: 6px;
        background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.34); color: #9ff8ff;
      }
      .lbg-im-qtag.cla {
        background: rgba(217, 70, 239, 0.16); border-color: rgba(217, 70, 239, 0.38); color: #f5d0fe;
      }
      .lbg-im-q { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
      .lbg-im-qrow { display: flex; align-items: center; justify-content: space-between; gap: 4px; white-space: nowrap; }
      .lbg-im-qlbl { opacity: 0.56; font-weight: 650; font-size: 9.5px; letter-spacing: 0.02em; }
      .lbg-im-qval { font-variant-numeric: tabular-nums; transition: color 0.2s ease; }
      .lbg-im-qval.ok { color: #7ef9ff; }
      .lbg-im-qval.mid { color: #fde68a; }
      .lbg-im-qval.low { color: #fda4af; }
      .lbg-im-qval.ready { color: #6ee7b7; }
      .lbg-im-qval.urgent { animation: lbgImUrgent 2.2s ease-in-out infinite; }
      .lbg-im-qval.flash { animation: lbgImValFlash 0.72s ease-out; }
      .lbg-im-qbar { position: relative; width: 100%; height: 4px; }
      .lbg-im-qtrack {
        position: relative; width: 100%; height: 4px; border-radius: 99px;
        background: rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.42);
        overflow: hidden;
      }
      .lbg-im-qtrack > i {
        position: relative; display: block; height: 100%; border-radius: inherit; overflow: hidden;
        transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .lbg-im-qtrack > i::before {
        content: '';
        position: absolute; inset: 0; width: 42%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.65), transparent);
        animation: lbgImShimmer 2.8s ease-in-out infinite;
      }
      .lbg-im-qbar.ok .lbg-im-qtrack > i { background: linear-gradient(90deg, #0ea5e9, #38bdf8 55%, #a5f3fc); box-shadow: 0 0 8px rgba(56, 189, 248, 0.65); }
      .lbg-im-qbar.mid .lbg-im-qtrack > i { background: linear-gradient(90deg, #f59e0b, #fbbf24 55%, #fef08a); box-shadow: 0 0 8px rgba(251, 191, 36, 0.55); }
      .lbg-im-qbar.low .lbg-im-qtrack > i { background: linear-gradient(90deg, #e11d48, #ff2a85 55%, #fda4af); box-shadow: 0 0 8px rgba(255, 42, 133, 0.65); }
      .lbg-im-qbar.ready .lbg-im-qtrack > i { background: linear-gradient(90deg, #10b981, #34d399 55%, #a7f3d0); box-shadow: 0 0 8px rgba(52, 211, 153, 0.68); }
      .lbg-im-qspark {
        position: absolute; top: 50%; width: 5px; height: 5px; border-radius: 50%;
        transform: translate(-50%, -50%); pointer-events: none;
        background: #ffffff;
      }
      .lbg-im-qbar.ok .lbg-im-qspark { box-shadow: 0 0 6px 1px #7ef9ff; }
      .lbg-im-qbar.mid .lbg-im-qspark { box-shadow: 0 0 6px 1px #fde68a; }
      .lbg-im-qbar.low .lbg-im-qspark { box-shadow: 0 0 6px 1px #ff2a85; }
      .lbg-im-qbar.ready .lbg-im-qspark { box-shadow: 0 0 6px 1px #6ee7b7; }
      .lbg-im-del {
        height: 18px; min-width: 18px; padding: 0 4px; border-radius: 99px;
        border: 1px solid rgba(255, 255, 255, 0.20); background: rgba(14, 16, 28, 0.68);
        color: rgba(255, 255, 255, 0.84); font-size: 9.5px; font-weight: 700; line-height: 1;
        display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; opacity: 0; transition: opacity 0.14s ease, background 0.14s ease, border-color 0.14s ease, transform 0.14s ease;
      }
      .lbg-im-card:not(.active):hover .lbg-im-del, .lbg-im-del.armed { opacity: 1; }
      .lbg-im-del:hover { background: rgba(255, 42, 133, 0.48); border-color: #ff2a85; color: #fff; transform: scale(1.06); }
      .lbg-im-del.armed {
        background: linear-gradient(135deg, #e11d48, #ff2a85); border-color: #fda4af; color: #fff;
        font-size: 8.5px; padding: 0 7px; letter-spacing: 0.03em;
        box-shadow: 0 0 12px rgba(244, 63, 94, 0.52);
      }
      #ag-lbg-blank-guard {
        position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 2147483150;
        padding: 14px 20px; border-radius: 16px; display: flex; align-items: center; gap: 12px;
        background: linear-gradient(140deg, rgba(16, 20, 38, 0.82), rgba(34, 14, 48, 0.84));
        backdrop-filter: blur(20px) saturate(1.8); border: 1px solid rgba(255, 42, 133, 0.45);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.62); color: #fff; font-size: 13px; font-weight: 600;
      }
      #ag-lbg-blank-guard button {
        border: 1px solid #00f5ff; background: linear-gradient(135deg, rgba(255, 42, 133, 0.55), rgba(0, 245, 255, 0.45));
        color: #fff; border-radius: 10px; padding: 6px 12px; font-size: 12px; font-weight: 700; cursor: pointer;
      }
      /* === 9. SHIFT TAB: POMODORO TIMER + PROMPT HISTORY RING === */
      .lbg-pomo-hero {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 10px 12px; border-radius: 13px; margin-bottom: 8px;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.14), rgba(0, 245, 255, 0.12));
        border: 1px solid rgba(255, 255, 255, 0.15);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18);
      }
      .lbg-pomo-hero.is-break {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.18), rgba(0, 245, 255, 0.14));
        border-color: rgba(52, 211, 153, 0.48);
      }
      .lbg-pomo-hero.is-running {
        border-color: rgba(0, 245, 255, 0.56);
        box-shadow: 0 0 16px rgba(0, 245, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.24);
      }
      .lbg-pomo-left { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .lbg-pomo-phase {
        font-family: "Consolas", "Cascadia Mono", monospace; font-size: 9.5px; font-weight: 900;
        letter-spacing: 0.1em; text-transform: uppercase; color: #7ef9ff;
      }
      .lbg-pomo-hero.is-break .lbg-pomo-phase { color: #6ee7b7; }
      .lbg-pomo-clock {
        font-family: "Consolas", "Cascadia Mono", monospace; font-size: 26px; font-weight: 900;
        line-height: 1.05; letter-spacing: 0.04em; color: #ffffff; font-variant-numeric: tabular-nums;
        text-shadow: 0 0 14px rgba(0, 245, 255, 0.35);
      }
      .lbg-pomo-meta { font-size: 10px; color: rgba(214, 228, 255, 0.68); }
      .lbg-pomo-ctrls { display: flex; flex-direction: column; gap: 5px; align-items: flex-end; }
      .lbg-pomo-btn-row { display: flex; gap: 5px; }
      .lbg-pomo-progress {
        width: 100%; height: 4px; border-radius: 99px; background: rgba(255, 255, 255, 0.11);
        overflow: hidden; margin-bottom: 8px;
      }
      .lbg-pomo-progress > i {
        display: block; height: 100%; border-radius: inherit;
        background: linear-gradient(90deg, #ff2a85, #ffbe0b 52%, #00f5ff);
        transition: width 0.5s linear;
      }
      .lbg-pomo-hero.is-break + .lbg-pomo-progress > i {
        background: linear-gradient(90deg, #10b981, #34d399 55%, #67e8f9);
      }
      .lbg-ph-search-row { display: flex; align-items: center; gap: 6px; margin-bottom: 7px; }
      .lbg-ph-search {
        flex: 1; min-width: 0; height: 27px; padding: 0 9px; border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(8, 11, 24, 0.64);
        color: #f4f8ff; font-size: 11px; outline: none;
        transition: border-color 0.16s ease, box-shadow 0.16s ease;
      }
      .lbg-ph-search:focus { border-color: #00f5ff; box-shadow: 0 0 10px rgba(0, 245, 255, 0.24); }
      .lbg-ph-list {
        display: flex; flex-direction: column; gap: 5px; max-height: 250px; overflow-y: auto; padding-right: 2px;
      }
      .lbg-ph-empty {
        padding: 12px 8px; text-align: center; font-size: 11px; color: rgba(214, 228, 255, 0.58);
      }
      .lbg-ph-item {
        display: flex; flex-direction: column; gap: 4px; padding: 7px 9px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(255, 255, 255, 0.10);
        cursor: pointer; transition: background 0.15s ease, border-color 0.15s ease, transform 0.14s ease;
      }
      .lbg-ph-item:hover {
        background: rgba(0, 245, 255, 0.10); border-color: rgba(0, 245, 255, 0.45); transform: translateY(-1px);
      }
      .lbg-ph-item.pinned {
        border-color: rgba(250, 204, 21, 0.45); background: rgba(250, 204, 21, 0.08);
      }
      .lbg-ph-text {
        font-size: 11.2px; line-height: 1.38; color: #f1f5f9;
        display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
        word-break: break-word;
      }
      .lbg-ph-foot {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        font-size: 9.5px; color: rgba(203, 213, 225, 0.58);
      }
      .lbg-ph-tools { display: inline-flex; align-items: center; gap: 4px; }
      .lbg-ph-btn {
        height: 19px; padding: 0 6px; border-radius: 6px; font-size: 9.5px; font-weight: 700;
        border: 1px solid rgba(255, 255, 255, 0.15); background: rgba(14, 18, 34, 0.65);
        color: rgba(226, 238, 255, 0.84); cursor: pointer;
        transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
      }
      .lbg-ph-btn:hover { border-color: #00f5ff; color: #fff; background: rgba(0, 245, 255, 0.18); }
      .lbg-ph-btn.pin.on { border-color: rgba(250, 204, 21, 0.72); color: #fde047; background: rgba(250, 204, 21, 0.16); }
      .lbg-ph-btn.del:hover { border-color: #ff2a85; background: rgba(255, 42, 133, 0.28); color: #fff; }

      /* === 13. v3.8.0 SLOT SPRING WIPE PREVIEW ("Before / After" Diagonal Curtain, Zero Disk I/O) === */
      #ag-lbg-slot-wipe {
        position: fixed;
        inset: 0;
        z-index: 2147483040;
        pointer-events: none;
        overflow: hidden;
        opacity: 0;
        transition: opacity 0.18s ease;
      }
      #ag-lbg-slot-wipe.open {
        opacity: 1;
      }
      #ag-lbg-slot-wipe .lbg-wipe-pane {
        position: absolute;
        inset: 0;
        overflow: hidden;
        clip-path: polygon(var(--wipe-top, 54%) 0%, 100% 0%, 100% 100%, var(--wipe-bot, 46%) 100%);
        will-change: clip-path;
      }
      #ag-lbg-slot-wipe.closing .lbg-wipe-pane {
        transition: clip-path 0.26s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      #ag-lbg-slot-wipe.closing {
        opacity: 0;
        transition: opacity 0.25s ease;
      }
      .lbg-wipe-base {
        position: absolute;
        inset: 0;
      }
      .lbg-wipe-media {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transform: scale(1.06) translateZ(0);
      }
      .lbg-wipe-orb {
        position: absolute;
        border-radius: 50%;
        opacity: 0.66;
      }
      .lbg-wipe-orb.o1 { width: 64vmax; height: 64vmax; top: -14%; left: -8%; }
      .lbg-wipe-orb.o2 { width: 60vmax; height: 60vmax; bottom: -16%; right: -10%; }
      .lbg-wipe-orb.o3 { width: 50vmax; height: 50vmax; top: 22%; left: 32%; }
      .lbg-wipe-scan {
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.22) 0px, rgba(0, 0, 0, 0.22) 1px, transparent 1px, transparent 3px);
      }
      .lbg-wipe-scrim {
        position: absolute;
        inset: 0;
      }
      .lbg-wipe-tint {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(80% 70% at 85% 20%, color-mix(in srgb, var(--wipe-c1, #ff2a85) 26%, transparent), transparent 70%),
          radial-gradient(75% 70% at 35% 85%, color-mix(in srgb, var(--wipe-c2, #00f5ff) 24%, transparent), transparent 70%);
      }
      .lbg-wipe-laser {
        position: absolute;
        top: -8%;
        bottom: -8%;
        left: var(--wipe-pct, 50%);
        width: 2.5px;
        transform: translateX(-50%) rotate(4.6deg);
        background: linear-gradient(180deg, var(--wipe-c2, #00f5ff), #ffffff 50%, var(--wipe-c1, #ff2a85));
        box-shadow:
          0 0 14px var(--wipe-c2, #00f5ff),
          0 0 26px var(--wipe-c1, #ff2a85);
        will-change: left;
      }
      #ag-lbg-slot-wipe.closing .lbg-wipe-laser {
        transition: left 0.26s cubic-bezier(0.22, 1.15, 0.36, 1);
      }
      .lbg-wipe-badge {
        position: absolute;
        right: 26px;
        bottom: 28px;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 9px 14px;
        border-radius: 15px;
        background: linear-gradient(135deg, rgba(14, 18, 36, 0.86), rgba(34, 12, 48, 0.88));
        border: 1px solid color-mix(in srgb, var(--wipe-c1, #ff2a85) 65%, rgba(255, 255, 255, 0.28));
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.56), 0 0 20px color-mix(in srgb, var(--wipe-c2, #00f5ff) 28%, transparent);
        color: #f8fbff;
      }
      .lbg-wipe-badge img {
        width: 32px;
        height: 32px;
        object-fit: contain;
        image-rendering: pixelated;
        filter: drop-shadow(-1px 0 0 var(--wipe-c2, #00f5ff)) drop-shadow(1px 1px 0 var(--wipe-c1, #ff2a85));
      }
      .lbg-wipe-meta {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .lbg-wipe-slot {
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 11px;
        font-weight: 900;
        letter-spacing: 0.08em;
        color: #ffffff;
      }
      .lbg-wipe-sub {
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: #8af9ff;
      }
      .lbg-wipe-curr-tag {
        position: absolute;
        left: 26px;
        bottom: 28px;
        padding: 6px 11px;
        border-radius: 99px;
        background: rgba(12, 16, 28, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.22);
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 9.5px;
        font-weight: 800;
        letter-spacing: 0.1em;
        color: rgba(232, 242, 255, 0.86);
      }
    `;
    document.head.appendChild(style);
  }

  function ensureBackdropRoot() {
    let root = document.getElementById(ROOT_ID);
    if (!root) {
      root = document.createElement('div');
      root.id = ROOT_ID;
      root.innerHTML = `
        <div id="ag-lbg-base"></div>
        <div id="ag-lbg-media-wrap">
          <img id="ag-lbg-img" alt="" decoding="async" />
          <video id="ag-lbg-video" autoplay loop muted playsinline></video>
        </div>
        <div id="ag-lbg-orbs">
          <div class="ag-lbg-orb ag-lbg-orb-1"></div>
          <div class="ag-lbg-orb ag-lbg-orb-2"></div>
          <div class="ag-lbg-orb ag-lbg-orb-3"></div>
        </div>
        <div id="ag-lbg-hawaii-edges">
          <div class="lbg-hw-edge lbg-hw-top"></div>
          <div class="lbg-hw-edge lbg-hw-bottom"></div>
          <div class="lbg-hw-edge lbg-hw-left"></div>
          <div class="lbg-hw-edge lbg-hw-right"></div>
        </div>
        <div id="ag-lbg-cycle-tint"></div>
        <div id="ag-lbg-palms" aria-hidden="true">
          <svg viewBox="0 0 1440 360" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="lbgPalmGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1a0b2e" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#070612" stop-opacity="0.96"/>
              </linearGradient>
              <linearGradient id="lbgHorizonGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#ff2a85" stop-opacity="0"/>
                <stop offset="30%" stop-color="#ff2a85" stop-opacity="0.55"/>
                <stop offset="50%" stop-color="#ffbe0b" stop-opacity="0.7"/>
                <stop offset="70%" stop-color="#00f5ff" stop-opacity="0.55"/>
                <stop offset="100%" stop-color="#00f5ff" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <rect x="0" y="318" width="1440" height="2" fill="url(#lbgHorizonGlow)"/>
            <path d="M56 360 Q72 240 96 154 L106 156 Q86 244 76 360 Z" fill="url(#lbgPalmGrad)"/>
            <path d="M100 156 Q52 132 14 156 Q56 148 96 164 Z M100 156 Q46 102 6 108 Q54 118 96 158 Z M102 154 Q88 94 58 64 Q88 106 104 156 Z M103 155 Q134 102 184 94 Q138 118 104 159 Z M103 158 Q152 138 198 164 Q146 154 100 164 Z" fill="url(#lbgPalmGrad)"/>
            <path d="M1368 360 Q1348 232 1322 142 L1312 145 Q1332 238 1348 360 Z" fill="url(#lbgPalmGrad)"/>
            <path d="M1318 144 Q1368 118 1412 146 Q1366 136 1322 152 Z M1318 144 Q1374 88 1424 96 Q1370 108 1322 146 Z M1316 142 Q1328 80 1362 52 Q1332 96 1314 144 Z M1315 143 Q1280 90 1226 84 Q1276 108 1314 148 Z M1315 146 Q1262 128 1214 158 Q1268 144 1318 152 Z" fill="url(#lbgPalmGrad)"/>
          </svg>
        </div>
        <canvas id="${CAUSTICS_CANVAS_ID}"></canvas>
        <canvas id="${FLUID_CANVAS_ID}"></canvas>
        <div id="ag-lbg-analog-grain"></div>
        <div id="ag-lbg-scrim"></div>
      `;
      document.body.insertBefore(root, document.body.firstChild);
      const cCanvas = document.getElementById(CAUSTICS_CANVAS_ID);
      if (cCanvas) {
        initCausticsWebGL(cCanvas);
      }
      fluidCanvas = document.getElementById(FLUID_CANVAS_ID);
      if (fluidCanvas) {
        fluidCtx = fluidCanvas.getContext('2d');
        resizeFluidCanvas();
        if (!fluidRafId) stepFluidCanvas();
        tryUpgradeFluidCanvasToWorker();
      }
    }
    if (!document.getElementById(FX_LAYER_ID)) {
      const fx = document.createElement('div');
      fx.id = FX_LAYER_ID;
      fx.dataset.lbgOwned = '1';
      document.body.appendChild(fx);
    }
    if (!document.getElementById('ag-lbg-audio-edge')) {
      const ae = document.createElement('div');
      ae.id = 'ag-lbg-audio-edge';
      ae.dataset.lbgOwned = '1';
      ae.innerHTML = Array.from({ length: 24 }, () => '<span class="lbg-ae-bar"></span>').join('');
      document.body.appendChild(ae);
    }
    if (!document.getElementById('ag-lbg-scroll-progress')) {
      const sp = document.createElement('div');
      sp.id = 'ag-lbg-scroll-progress';
      sp.dataset.lbgOwned = '1';
      sp.innerHTML = '<div id="ag-lbg-scroll-progress-bar"></div>';
      document.body.appendChild(sp);
    }
    return root;
  }

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = 1;
  colorCanvas.height = 1;
  const colorCtx = colorCanvas.getContext('2d', { willReadFrequently: true });
  const colorCache = new Map();

  function parseRgba(bg) {
    if (!bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') return null;
    if (colorCache.has(bg)) return colorCache.get(bg);
    if (colorCache.size >= 512) {
      const oldest = colorCache.keys().next().value;
      if (oldest !== undefined) colorCache.delete(oldest);
    }
    const m = bg.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
    if (m) {
      const res = { r: Math.round(Number(m[1])), g: Math.round(Number(m[2])), b: Math.round(Number(m[3])), a: m[4] === undefined ? 1 : Number(m[4]) };
      colorCache.set(bg, res);
      return res;
    }
    if (colorCtx) {
      try {
        colorCtx.clearRect(0, 0, 1, 1);
        colorCtx.fillStyle = 'rgba(0,0,0,0)';
        colorCtx.fillStyle = bg;
        colorCtx.fillRect(0, 0, 1, 1);
        const d = colorCtx.getImageData(0, 0, 1, 1).data;
        const res = { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
        colorCache.set(bg, res);
        return res;
      } catch {}
    }
    colorCache.set(bg, null);
    return null;
  }

  function clearGlassSurfaces() {
    document.querySelectorAll('[data-ag-lbg-surface], [data-ag-lbg-winbtn], [data-ag-lbg-actions], [data-ag-lbg-popover], [data-ag-lbg-chat-text], [data-ag-lbg-heading], [data-ag-lbg-hero], [data-ag-lbg-hero-plain], [data-ag-lbg-hero-sub], [data-ag-lbg-hero-logo], [data-ag-lbg-code], [data-ag-lbg-pre-card], [data-ag-lbg-list], [data-ag-lbg-code-card], [data-ag-lbg-diff-card], [data-ag-lbg-chat-bar], [data-ag-lbg-user-bubble], [data-ag-lbg-pad], [data-ag-lbg-clear-bg]').forEach((el) => {
      el.removeAttribute('data-ag-lbg-surface');
      el.removeAttribute('data-ag-lbg-winbtn');
      el.removeAttribute('data-ag-lbg-actions');
      el.removeAttribute('data-ag-lbg-popover');
      el.removeAttribute('data-ag-lbg-chat-text');
      el.removeAttribute('data-ag-lbg-heading');
      el.removeAttribute('data-ag-lbg-hero');
      el.removeAttribute('data-ag-lbg-hero-plain');
      el.removeAttribute('data-ag-lbg-hero-sub');
      el.removeAttribute('data-ag-lbg-hero-logo');
      el.removeAttribute('data-ag-lbg-code');
      el.removeAttribute('data-ag-lbg-pre-card');
      el.removeAttribute('data-ag-lbg-list');
      el.removeAttribute('data-ag-lbg-code-card');
      el.removeAttribute('data-ag-lbg-diff-card');
      el.removeAttribute('data-ag-lbg-chat-bar');
      el.removeAttribute('data-ag-lbg-user-bubble');
      el.removeAttribute('data-ag-lbg-pad');
      el.removeAttribute('data-ag-lbg-clear-bg');
      el.style.removeProperty('--ag-lbg-rgb');
      el.style.removeProperty('--lbg-hero-rx');
      el.style.removeProperty('--lbg-hero-ry');
      el.style.removeProperty('--lbg-hero-tx');
      el.style.removeProperty('--lbg-hero-ty');
    });
    cachedHeroEl = null;
    cachedHeroLogoEl = null;
    cachedSidebarRoot = null;
    cachedNewConvBtn = null;
    const iq = document.getElementById('ag-lbg-inline-quota');
    if (iq) iq.remove();
    document.querySelectorAll('[data-ag-lbg-sidebar-root], [data-ag-lbg-newconv]').forEach((el) => {
      el.removeAttribute('data-ag-lbg-sidebar-root');
      el.removeAttribute('data-ag-lbg-newconv');
    });
    checkedSurfaceNodes = new WeakSet();
    checkedBubbleNodes = new WeakSet();
    checkedChatTextNodes = new WeakSet();
    pendingSurfaceNodes.clear();
    pendingRevealNodes.clear();
  }

  function ensureHeading3DLayer(el) {
    // NEVER reparent React-owned child nodes (prevents React NotFoundError removeChild blank-screen crashes!)
    if (!(el instanceof HTMLElement)) return;
    if (!el.classList.contains('ag-lbg-h3d')) {
      el.classList.add('ag-lbg-h3d', 'ag-lbg-h3d-rich');
    }
  }

  function buildHeroHudSubtitle(cfg, wantRu) {
    const maskKey = (cfg && cfg.hmMask) || 'richard';
    const maskObj = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const q = usageData && usageData.quotas;
    const activeAcc = Array.isArray(islandMenuAccounts)
      ? (islandMenuAccounts.find((a) => a && a.isActive) || islandMenuAccounts[0] || null)
      : null;
    const vq = activeAcc && activeAcc.quotas ? activeAcc.quotas : null;
    const p5 = (q && q.remaining5hPct != null) ? Math.round(q.remaining5hPct) : (vq && vq.gem5h != null ? Math.round(vq.gem5h) : null);
    const pw = (q && q.remainingWeeklyPct != null) ? Math.round(q.remainingWeeklyPct) : (vq && vq.gemWk != null ? Math.round(vq.gemWk) : null);
    const maskPart = `${wantRu ? 'МАСКА' : 'MASK'}: ${maskObj.label.toUpperCase()}`;
    const quotaPart = (p5 != null || pw != null)
      ? `5H ${p5 != null ? `${p5}%` : '--%'} · WK ${pw != null ? `${pw}%` : '--%'}`
      : `50 BLESSINGS · ${getMiamiCycleInfo().label.toUpperCase()}`;
    return `${maskPart} // ${hh}:${mm} // ${quotaPart}`;
  }

  function scanChatTypography(streamingOnly = false) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;

    const chatRoot =
      document.querySelector('[data-testid="autoscroll-viewport"]') ||
      document.querySelector('[data-testid="conversation-view"]') ||
      document.querySelector('main') ||
      document;

    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const wantRuWork = !(cfg.inlineThoughtsRu === false);
    const allResps = chatRoot.querySelectorAll('[data-testid="agent-response"]');

    if (!streamingOnly) {
      // --- READ PHASE (zero DOM mutations while reading layout/computed styles) ---
      const textWrites = [];
      const listParents = new Set();
      const headingLayers = [];
      const textNodes = chatRoot.querySelectorAll('p, li, blockquote, h1, h2, h3');
      for (const el of textNodes) {
        if (!(el instanceof HTMLElement)) continue;
        const isHeading = el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3';
        if (checkedChatTextNodes.has(el) || el.hasAttribute('data-ag-lbg-chat-text')) {
          if (el.tagName === 'LI' && el.hasAttribute('data-ag-lbg-chat-text')) {
            const pList = el.parentElement;
            if (pList && (pList.tagName === 'UL' || pList.tagName === 'OL') && !pList.hasAttribute('data-ag-lbg-list')) {
              listParents.add(pList);
            }
          }
          if (isHeading && el.hasAttribute('data-ag-lbg-chat-text')) {
            if (!el.hasAttribute('data-ag-lbg-heading')) {
              textWrites.push({ el, heading: el.tagName.slice(1), addChatText: false });
            }
            if (!el.classList.contains('ag-lbg-h3d')) headingLayers.push(el);
          }
          continue;
        }
        if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"], aside, nav, header, button, [role="menu"], [role="listbox"], [role="tooltip"], [role="dialog"], [data-ag-lbg-popover], [data-ag-lbg-sidebar-root="1"], [data-testid="conversation-row-sidebar"]')) {
          checkedChatTextNodes.add(el);
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        checkedChatTextNodes.add(el);
        if (rect.width < 120 || rect.height < 14) continue;
        if (rect.left < 200) continue; // skip left sidebar

        textWrites.push({ el, addChatText: true, heading: isHeading ? el.tagName.slice(1) : '' });
        if (el.tagName === 'LI') {
          const pList = el.parentElement;
          if (pList && (pList.tagName === 'UL' || pList.tagName === 'OL')) listParents.add(pList);
        }
        if (isHeading) headingLayers.push(el);
      }

      // Start-screen Hero greeting & Antigravity emblem detection (READ phase)
      let pickedHeroEl = null;
      let pickedHeroPlain = false;
      let pickedHeroLogoEl = null;
      const staleHeroEls = [];
      const staleHeroLogoEls = [];
      const hasUserBubbleNow = Boolean(chatRoot.querySelector('[data-testid="user-message-bubble"], [data-ag-lbg-user-bubble="1"]'));
      if (allResps.length === 0 && !hasUserBubbleNow) {
        let bestScore = -1;
        let bestRect = null;
        const heroCands = chatRoot.querySelectorAll('h1, h2, h3, p, div');
        for (const el of heroCands) {
          if (!(el instanceof HTMLElement)) continue;
          if (el.tagName === 'DIV') {
            if (el.children.length > 3 || el.querySelector('h1, h2, h3, p, div, textarea, [contenteditable="true"]')) continue;
          }
          const rawTxt = el.textContent;
          if (!rawTxt || rawTxt.length > 160) continue;
          const txt = rawTxt.replace(/\s+/g, ' ').trim();
          if (txt.length < 10 || txt.length > 130) continue;
          const isHead = el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3';
          const matchesGreeting = /welcome back|where should we|pick up|what are we building|how can i help|добро пожаловать|с чего начн/i.test(txt);
          const has3dOrStrong = isHead || el.classList.contains('ag-lbg-h3d') || Boolean(el.querySelector('strong, b'));
          if (!isHead && !matchesGreeting && !has3dOrStrong) continue;
          if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-lbg-island-menu, #ag-lbg-answering, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"], aside, nav, header, button, [role="button"], [role="menu"], [role="listbox"], [role="tooltip"], [role="dialog"], [data-ag-lbg-popover], [data-ag-lbg-sidebar-root="1"], [data-testid="conversation-row-sidebar"], .ag-lbg-composer-card, .surface-composer-card, [contenteditable="true"], textarea, pre, code')) {
            continue;
          }
          const r = el.getBoundingClientRect();
          if (r.width < 150 || r.height < 18 || r.height > 140 || r.left < 160 || r.top < 44 || r.top > vh * 0.74) continue;
          const score = (matchesGreeting ? 50 : 0) + (isHead ? 30 : 0) + (has3dOrStrong ? 15 : 0) - Math.abs((r.left + r.width * 0.5) - vw * 0.56) * 0.02;
          if (score > bestScore) {
            bestScore = score;
            pickedHeroEl = el;
            bestRect = r;
            pickedHeroPlain = !isHead && !el.classList.contains('ag-lbg-h3d') && !el.querySelector('strong, b');
          }
        }
        if (pickedHeroEl && bestRect) {
          const heroCx = bestRect.left + bestRect.width * 0.5;
          const svgs = chatRoot.querySelectorAll('svg');
          let bestLogoDist = Infinity;
          for (const svg of svgs) {
            if (!(svg instanceof SVGElement)) continue;
            if (svg.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, aside, nav, header, button, [role="button"], .ag-lbg-composer-card, .surface-composer-card')) continue;
            const sr = svg.getBoundingClientRect();
            if (sr.width < 22 || sr.width > 160 || sr.height < 22 || sr.height > 160) continue;
            if (sr.bottom > bestRect.top + 28 || sr.top < bestRect.top - 190) continue;
            const dx = Math.abs((sr.left + sr.width * 0.5) - heroCx);
            if (dx <= 180 && dx < bestLogoDist) {
              bestLogoDist = dx;
              pickedHeroLogoEl = svg;
            }
          }
        }
      }
      document.querySelectorAll('[data-ag-lbg-hero="1"]').forEach((el) => {
        if (el !== pickedHeroEl) staleHeroEls.push(el);
      });
      document.querySelectorAll('[data-ag-lbg-hero-logo="1"]').forEach((el) => {
        if (el !== pickedHeroLogoEl) staleHeroLogoEls.push(el);
      });

      const codeWrites = [];
      const preCardWrites = [];
      const codeBlocks = chatRoot.querySelectorAll('pre');
      for (const pre of codeBlocks) {
        if (!(pre instanceof HTMLElement)) continue;
        if (pre.hasAttribute('data-ag-lbg-code') || pre.hasAttribute('data-ag-lbg-pre-card')) continue;
        if (pre.closest('#ag-liquid-bg-studio, aside, nav, [data-testid="system-message-row"], [data-testid="tool-group-collapsible"]')) continue;
        if (pre.querySelector('.md-code-surface')) {
          preCardWrites.push(pre);
          continue;
        }
        const pr = pre.getBoundingClientRect();
        if (pr.width >= 120 && pr.left >= 180) codeWrites.push(pre);
      }

      const staleChatBars = [];
      chatRoot.querySelectorAll('[data-ag-lbg-chat-bar="1"]').forEach((el) => {
        if (!(el instanceof HTMLElement)) return;
        const r = el.getBoundingClientRect();
        if (
          r.height > 60 ||
          el.hasAttribute('data-step-list') ||
          el.getAttribute('data-testid') === 'agent-response' ||
          el.closest('[data-testid="system-message-row"], [data-testid="tool-group-collapsible"], [data-testid="worked-for-collapsible"], [data-testid="changed-files-card"]')
        ) {
          staleChatBars.push(el);
        }
      });

      // Read compact-meta state (replaces expensive CSS :not(:has(pre)):not(:has([aria-expanded="true"])))
      const tgCompactOps = [];
      chatRoot.querySelectorAll('[data-testid="tool-group-collapsible"]').forEach((tg) => {
        if (!(tg instanceof HTMLElement)) return;
        const shouldCompact = !tg.querySelector('pre, [aria-expanded="true"]');
        const cur = tg.getAttribute('data-ag-lbg-tg-compact') === '1';
        if (shouldCompact !== cur) tgCompactOps.push({ el: tg, on: shouldCompact });
      });
      const sysCompactOps = [];
      chatRoot.querySelectorAll('[data-testid="system-message-row"] > div').forEach((rowDiv) => {
        if (!(rowDiv instanceof HTMLElement)) return;
        const shouldCompact = !rowDiv.querySelector('pre');
        const cur = rowDiv.getAttribute('data-ag-lbg-sys-compact') === '1';
        if (shouldCompact !== cur) sysCompactOps.push({ el: rowDiv, on: shouldCompact });
      });
      const respThoughtsOps = [];
      const liveThEl = document.getElementById(CHAT_THOUGHTS_ID);
      const liveThResp = liveThEl ? liveThEl.closest('[data-testid="agent-response"]') : null;
      allResps.forEach((resp) => {
        if (!(resp instanceof HTMLElement)) return;
        const hasTh = resp === liveThResp;
        const cur = resp.getAttribute('data-ag-lbg-has-thoughts') === '1';
        if (hasTh !== cur) respThoughtsOps.push({ el: resp, on: hasTh });
      });

      // Fallback user message bubble detection (READ phase)
      const userBubbleWrites = [];
      if (!chatRoot.querySelector('[data-testid="user-message-bubble"]')) {
        const bubbleCandidates = chatRoot.querySelectorAll('div');
        for (const el of bubbleCandidates) {
          if (!(el instanceof HTMLElement)) continue;
          if (checkedBubbleNodes.has(el)) continue;
          if (el.hasAttribute('data-ag-lbg-user-bubble') || el.hasAttribute('data-ag-lbg-chat-bar')) {
            checkedBubbleNodes.add(el);
            continue;
          }
          if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, aside, nav, header, [role="menu"], [role="dialog"], [data-ag-lbg-popover], [data-ag-lbg-sidebar-root="1"], [data-testid="conversation-row-sidebar"], pre, .ag-lbg-composer-card')) {
            checkedBubbleNodes.add(el);
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          checkedBubbleNodes.add(el);
          if (rect.left < vw * 0.32 || rect.right < vw * 0.65) continue;
          if (rect.width < 60 || rect.width > vw * 0.65 || rect.height < 28 || rect.height > 420) continue;
          const cs = window.getComputedStyle(el);
          const rad = parseFloat(cs.borderTopLeftRadius || '0');
          if (rad < 14) continue;
          const parsed = parseRgba(cs.backgroundColor);
          if (!parsed || parsed.a < 0.25) continue;
          const lum = parsed.r * 0.299 + parsed.g * 0.587 + parsed.b * 0.114;
          if (lum > 110) continue;
          if (el.parentElement && el.parentElement.closest('[data-ag-lbg-user-bubble]')) continue;
          userBubbleWrites.push(el);
        }
      }

      // --- WRITE PHASE (single batch, zero interleaved reflow!) ---
      for (const w of textWrites) {
        if (w.addChatText) w.el.setAttribute('data-ag-lbg-chat-text', '1');
        if (w.heading) w.el.setAttribute('data-ag-lbg-heading', w.heading);
      }
      for (const pList of listParents) pList.setAttribute('data-ag-lbg-list', '1');
      for (const hEl of headingLayers) ensureHeading3DLayer(hEl);
      for (const el of staleHeroEls) {
        el.removeAttribute('data-ag-lbg-hero');
        el.removeAttribute('data-ag-lbg-hero-plain');
        el.removeAttribute('data-ag-lbg-hero-sub');
        if (el instanceof HTMLElement) {
          el.style.removeProperty('--lbg-hero-rx');
          el.style.removeProperty('--lbg-hero-ry');
          el.style.removeProperty('--lbg-hero-tx');
          el.style.removeProperty('--lbg-hero-ty');
        }
      }
      for (const el of staleHeroLogoEls) {
        el.removeAttribute('data-ag-lbg-hero-logo');
        if (el instanceof SVGElement || el instanceof HTMLElement) {
          el.style.removeProperty('--lbg-hero-tx');
          el.style.removeProperty('--lbg-hero-ty');
        }
      }
      if (pickedHeroEl) {
        if (pickedHeroEl.getAttribute('data-ag-lbg-hero') !== '1') pickedHeroEl.setAttribute('data-ag-lbg-hero', '1');
        if (!pickedHeroEl.hasAttribute('data-ag-lbg-chat-text')) pickedHeroEl.setAttribute('data-ag-lbg-chat-text', '1');
        if (pickedHeroPlain) {
          if (pickedHeroEl.getAttribute('data-ag-lbg-hero-plain') !== '1') pickedHeroEl.setAttribute('data-ag-lbg-hero-plain', '1');
        } else if (pickedHeroEl.hasAttribute('data-ag-lbg-hero-plain')) {
          pickedHeroEl.removeAttribute('data-ag-lbg-hero-plain');
        }
        const heroSub = buildHeroHudSubtitle(cfg, wantRuWork);
        if (pickedHeroEl.getAttribute('data-ag-lbg-hero-sub') !== heroSub) {
          pickedHeroEl.setAttribute('data-ag-lbg-hero-sub', heroSub);
        }
      }
      if (pickedHeroLogoEl && pickedHeroLogoEl.getAttribute('data-ag-lbg-hero-logo') !== '1') {
        pickedHeroLogoEl.setAttribute('data-ag-lbg-hero-logo', '1');
      }
      cachedHeroEl = pickedHeroEl;
      cachedHeroLogoEl = pickedHeroLogoEl;

      for (const pre of preCardWrites) pre.setAttribute('data-ag-lbg-pre-card', '1');
      for (const pre of codeWrites) pre.setAttribute('data-ag-lbg-code', '1');
      for (const el of staleChatBars) el.removeAttribute('data-ag-lbg-chat-bar');
      for (const op of tgCompactOps) {
        if (op.on) op.el.setAttribute('data-ag-lbg-tg-compact', '1');
        else op.el.removeAttribute('data-ag-lbg-tg-compact');
      }
      for (const op of sysCompactOps) {
        if (op.on) op.el.setAttribute('data-ag-lbg-sys-compact', '1');
        else op.el.removeAttribute('data-ag-lbg-sys-compact');
      }
      for (const op of respThoughtsOps) {
        if (op.on) op.el.setAttribute('data-ag-lbg-has-thoughts', '1');
        else op.el.removeAttribute('data-ag-lbg-has-thoughts');
      }
      for (const el of userBubbleWrites) el.setAttribute('data-ag-lbg-user-bubble', '1');
    }

    // Style native grey "Working" / "Thinking" status indicator in Hotline Miami style (100% React-safe via data-attr + CSS)
    const HM_WORKING_RU = ['НА ЛИНИИ // 50 BLESSINGS', 'КРУЧУ КОД...', 'В РАБОТЕ...', 'РАЗБИРАЮСЬ...', 'ЧИЩУ ЭТАЖ...'];
    const HM_WORKING_EN = ['ON THE WIRE // 50 BLESSINGS', 'LOCKED IN...', 'DIALING IN...', 'RUNNING CODE...', 'CLEANING FLOOR...'];
    const workPool = wantRuWork ? HM_WORKING_RU : HM_WORKING_EN;
    const workPhrase = workPool[Math.floor(Date.now() / 4200) % workPool.length];
    chatRoot.querySelectorAll('[data-ag-lbg-working="1"]').forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      const t = (el.textContent || '').trim();
      if (!/^(working|thinking|generating)\.{0,3}$/i.test(t) || el.children.length > 0) {
        el.removeAttribute('data-ag-lbg-working');
        el.removeAttribute('data-hm-label');
      } else if (el.getAttribute('data-hm-label') !== workPhrase) {
        el.setAttribute('data-hm-label', workPhrase);
      }
    });
    const workScope = allResps.length > 0 ? allResps[allResps.length - 1] : chatRoot;
    const workCands = workScope.querySelectorAll('span, div, p');
    for (const el of workCands) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.children.length > 0) continue;
      const rawText = el.textContent;
      if (!rawText || rawText.length > 24) continue;
      const t = rawText.trim();
      if (t.length < 7 || t.length > 16) continue;
      if (!/^(working|thinking|generating)\.{0,3}$/i.test(t)) continue;
      if (el.closest('#ag-lbg-chat-thoughts, #ag-liquid-bg-studio, aside, nav, pre, code, button, .ag-lbg-composer-card')) continue;
      el.setAttribute('data-ag-lbg-working', '1');
      el.setAttribute('data-hm-label', workPhrase);
    }

    // Enhance native [data-testid="step-plan"] checklists with Hotline x Liquid Glass progress & step states (100% React-safe via data-attrs)
    enhanceStepPlans(streamingOnly ? workScope : chatRoot, wantRuWork);

    // Count "Worked for ..." reliably via native data-testid (fallback to compact buttons) for STAGE CLEAR banner
    const nativeWorked = chatRoot.querySelectorAll('[data-testid="worked-for-collapsible"]');
    let curWorkedCount = nativeWorked.length;
    let latestWorkedText = '';
    if (curWorkedCount > 0) {
      const lastW = nativeWorked[curWorkedCount - 1];
      const rawW = ((lastW && lastW.textContent) || '').trim().split('\n')[0].slice(0, 48);
      latestWorkedText = extractWorkedDurationLabel(rawW) || rawW.slice(0, 32);
    } else if (!streamingOnly) {
      const workedFallback = chatRoot.querySelectorAll('button, [role="button"]');
      for (const el of workedFallback) {
        if (!(el instanceof HTMLElement)) continue;
        const rawTxt = el.textContent;
        if (!rawTxt || rawTxt.length > 72) continue;
        const txt = rawTxt.trim();
        if (txt.length > 64 || !/^worked for\s+\d+/i.test(txt)) continue;
        if (el.closest('#ag-liquid-bg-studio, aside, nav, header, pre, .ag-lbg-composer-card')) continue;
        curWorkedCount++;
        latestWorkedText = txt.split('\n')[0].slice(0, 32);
        if (!el.hasAttribute('data-ag-lbg-chat-bar')) el.setAttribute('data-ag-lbg-chat-bar', '1');
      }
    }

    // Trigger STAGE CLEAR only when a new "Worked for ..." settles AND the agent is no longer mid-run
    const nowTs = Date.now();
    if (hmKnownWorkedCount < 0 || nowTs - hmBootTs < 3500 || nowTs - hmLastVhsTs < 2500) {
      hmKnownWorkedCount = curWorkedCount;
    } else if (curWorkedCount > hmKnownWorkedCount) {
      hmKnownWorkedCount = curWorkedCount;
      if (typeof isAgentRunningInDom !== 'function' || !isAgentRunningInDom()) {
        triggerStageClear(latestWorkedText || 'FLOOR CLEARED');
      }
      setTimeout(() => { void pollUsageOnce(true); }, 900);
    } else if (curWorkedCount < hmKnownWorkedCount) {
      hmKnownWorkedCount = curWorkedCount;
    }
  }

  function extractCleanStepTitle(row) {
    const parts = [];
    const walk = (node) => {
      if (!node) return;
      if (node.nodeType === 3) {
        const chunk = (node.nodeValue || '').replace(/\s+/g, ' ').trim();
        if (chunk) parts.push(chunk);
        return;
      }
      if (node.nodeType !== 1) return;
      const el = node;
      const tag = String(el.tagName || '').toUpperCase();
      if (tag === 'SVG' || tag === 'STYLE' || tag === 'SCRIPT' || tag === 'NOSCRIPT') return;
      if (el.hidden || el.getAttribute('aria-hidden') === 'true') return;
      const cls = typeof el.className === 'string' ? el.className : '';
      if (/\b(?:sr-only|visually-hidden|screen-reader|cdk-visually-hidden)\b/i.test(cls)) return;
      if (/\bw-px\b/.test(cls) && /\bh-px\b/.test(cls) && /\boverflow-hidden\b/.test(cls)) return;
      const st = el.getAttribute('style') || '';
      if (st && /display\s*:\s*none|visibility\s*:\s*hidden|clip\s*:\s*rect\(\s*0/i.test(st)) return;
      for (let ch = el.firstChild; ch; ch = ch.nextSibling) walk(ch);
    };
    walk(row);
    const statusBadgeRe = /^(?:in\s+progress|completed|complete|done|pending|skipped|failed|running|queued|not\s+started|cancelled|canceled)$/i;
    while (parts.length > 1 && statusBadgeRe.test(parts[parts.length - 1])) {
      parts.pop();
    }
    let joined = parts.join(' ').replace(/\s+/g, ' ').trim();
    if (!joined) {
      joined = (row.textContent || '').replace(/\s+/g, ' ').trim();
    }
    // Strip status suffix accidentally glued without whitespace (e.g. "verificationIn progress")
    joined = joined.replace(/([a-zа-яё0-9.)\]"'])(?:In progress|Completed|Pending|Skipped|Failed|Not started)\.?$/, '$1');
    joined = joined.replace(/\s+(?:In progress|Not started)\.?$/i, '').trim();
    return joined;
  }

  function enhanceStepPlans(chatRoot, wantRu) {
    const plans = chatRoot.querySelectorAll('[data-testid="step-plan"]');
    if (!plans || plans.length === 0) {
      if (typeof setIslandActiveStep === 'function') setIslandActiveStep(null);
      return;
    }
    let latestStepReport = null;
    const planWrites = [];

    // --- PHASE 1: READ (zero DOM writes inside read loop) ---
    for (const plan of plans) {
      if (!(plan instanceof HTMLElement)) continue;
      let rows = Array.from(plan.querySelectorAll('li')).filter((el) => el instanceof HTMLElement && (el.textContent || '').trim().length > 0);
      if (rows.length === 0) {
        const listHost = plan.querySelector('ul, ol') || (plan.children.length === 1 && plan.firstElementChild instanceof HTMLElement ? plan.firstElementChild : plan);
        rows = Array.from(listHost.children).filter((el) => {
          if (!(el instanceof HTMLElement)) return false;
          const txt = (el.textContent || '').trim();
          return txt.length > 0 && el.children.length >= 1;
        });
      }
      if (rows.length === 0) continue;

      const rowMeta = rows.map((row) => {
        const cls = String(row.className || '');
        const ds = String(row.getAttribute('data-status') || row.getAttribute('aria-label') || '').toLowerCase();
        const cs = window.getComputedStyle(row);
        const bg = parseRgba(cs.backgroundColor);
        const opacity = parseFloat(cs.opacity || '1');
        const fw = parseInt(cs.fontWeight || '400', 10) || 400;
        let state = 'pending';

        if (/\b(in_progress|running|active|current)\b/.test(ds)) {
          state = 'active';
        } else if (/\b(done|complete|completed|finished|checked)\b/.test(ds) || /\bline-through\b/.test(cls)) {
          state = 'done';
        } else if (row.querySelector('[class*="animate-spin"], [class*="animate-pulse"], [class*="animate-bounce"], [class*="spinner" i], [role="progressbar"]')) {
          state = 'active';
        } else {
          const firstEl = row.firstElementChild;
          const svg = row.querySelector('svg');
          if (firstEl instanceof HTMLElement && !svg) {
            const dots = firstEl.querySelectorAll('span, div');
            if (dots.length >= 3) state = 'active';
          }
          if (state === 'pending' && svg) {
            const svgCls = String(svg.getAttribute('class') || '').toLowerCase();
            if (/spin|pulse|load/.test(svgCls)) state = 'active';
            else if (/check/.test(svgCls)) state = 'done';
            else {
              const rects = svg.querySelectorAll('rect').length;
              const circles = svg.querySelectorAll('circle').length;
              const paths = svg.querySelectorAll('path, polyline');
              if (rects >= 4 || circles >= 4) {
                state = 'active';
              } else if ((circles >= 1 && paths.length >= 1) || (paths.length >= 2 && circles === 0)) {
                state = 'done';
              } else if (paths.length === 1 && circles === 0) {
                const d = String(paths[0].getAttribute('d') || '');
                const subpaths = (d.match(/[mM]/g) || []).length;
                if (subpaths >= 4) state = 'active';
                else if (/[lL]/.test(d) && !/[aA]/.test(d)) state = 'done';
              }
            }
          }
          // Native Antigravity highlights the current active step row with a visible subtle card fill or bold weight
          if (state === 'pending' && ((bg && bg.a >= 0.04) || fw >= 550 || /\bbg-/.test(cls))) {
            state = 'active';
          }
        }
        return {
          row,
          state,
          opacity,
          text: extractCleanStepTitle(row),
        };
      });

      const activeIdx = rowMeta.findIndex((m) => m.state === 'active');
      let doneCount = 0;
      let activeCount = 0;
      for (let i = 0; i < rowMeta.length; i++) {
        if (rowMeta[i].state === 'pending' && activeIdx > 0 && i < activeIdx && rowMeta[i].opacity < 0.85) {
          rowMeta[i].state = 'done';
        }
        if (rowMeta[i].state === 'done') doneCount++;
        if (rowMeta[i].state === 'active') activeCount++;
      }

      const total = rowMeta.length;
      const isClear = total > 0 && doneCount >= total;
      const planState = isClear ? 'clear' : (activeCount > 0 || doneCount > 0 ? 'live' : 'idle');
      const pct = isClear
        ? 100
        : (doneCount > 0
          ? Math.round(((doneCount + (activeCount > 0 ? 0.35 : 0)) / total) * 100)
          : (activeCount > 0 ? Math.max(12, Math.round((0.45 / total) * 100)) : 0));
      const fracStr = (pct / 100).toFixed(3);

      const focusRow = activeIdx >= 0
        ? rowMeta[activeIdx]
        : (rowMeta.find((m) => m.state === 'pending') || rowMeta[rowMeta.length - 1]);
      const curTitle = focusRow ? focusRow.text.slice(0, 56) : '';
      const activeNum = activeIdx >= 0 ? (activeIdx + 1) : (isClear ? total : Math.min(total, doneCount + 1));

      const label = isClear
        ? (wantRu ? `ГОТОВО // ${doneCount} / ${total}` : `ALL CLEAR // ${doneCount} / ${total}`)
        : (wantRu ? `ЭТАПЫ // ${doneCount} / ${total}` : `STEPS // ${doneCount} / ${total}`);
      const hudLine = isClear
        ? (wantRu ? `ГОТОВО · ${doneCount}/${total} · Все этапы закрыты` : `ALL CLEAR · ${doneCount}/${total} · Completed`)
        : (wantRu
          ? `ЭТАП ${activeNum}/${total} · ${curTitle || 'Выполняется...'} · ${pct}%`
          : `STEP ${activeNum}/${total} · ${curTitle || 'Running...'} · ${pct}%`);
      const openHudLine = isClear
        ? (wantRu ? `ЭТАПЫ · ${doneCount}/${total} · ГОТОВО` : `STEPS · ${doneCount}/${total} · ALL CLEAR`)
        : (wantRu
          ? `ЭТАП ${activeNum}/${total} · ${pct}%`
          : `STEP ${activeNum}/${total} · ${pct}%`);

      planWrites.push({ plan, rowMeta, planState, label, hudLine, openHudLine, pctStr: `${pct}%`, fracStr, isClear });
      latestStepReport = { done: doneCount, total, activeNum: activeIdx >= 0 ? activeIdx + 1 : 0, title: curTitle, isClear };
    }

    // --- PHASE 2: WRITE (single batched DOM pass) ---
    for (const w of planWrites) {
      const { plan, rowMeta, planState, label, hudLine, openHudLine, pctStr, fracStr } = w;
      for (const item of rowMeta) {
        if (item.row.getAttribute('data-ag-step-state') !== item.state) {
          item.row.setAttribute('data-ag-step-state', item.state);
        }
      }
      if (!plan.hasAttribute('data-ag-plan-open')) {
        plan.setAttribute('data-ag-plan-open', '0');
      }
      if (!plan.dataset.agPlanBound) {
        plan.dataset.agPlanBound = '1';
        plan.addEventListener('click', (ev) => {
          const t = ev.target;
          if (t instanceof HTMLElement && t.closest('a, button, input')) return;
          const nextOpen = plan.getAttribute('data-ag-plan-open') === '1' ? '0' : '1';
          plan.setAttribute('data-ag-plan-open', nextOpen);
          if (typeof playKeySound === 'function') playKeySound('ui');
        });
      }
      if (plan.getAttribute('data-ag-plan-state') !== planState) plan.setAttribute('data-ag-plan-state', planState);
      if (plan.getAttribute('data-ag-plan-label') !== label) plan.setAttribute('data-ag-plan-label', label);
      if (plan.getAttribute('data-ag-plan-hud') !== hudLine) plan.setAttribute('data-ag-plan-hud', hudLine);
      if (plan.getAttribute('data-ag-plan-open-hud') !== openHudLine) plan.setAttribute('data-ag-plan-open-hud', openHudLine);
      if (plan.style.getPropertyValue('--ag-plan-pct') !== pctStr) plan.style.setProperty('--ag-plan-pct', pctStr);
      if (plan.style.getPropertyValue('--ag-plan-frac') !== fracStr) plan.style.setProperty('--ag-plan-frac', fracStr);
    }

    if (typeof setIslandActiveStep === 'function') {
      setIslandActiveStep(latestStepReport);
    }
  }

  function isPopoverCandidate(el, vw, vh) {
    if (!(el instanceof HTMLElement)) return false;
    if (el.id && (el.id.startsWith('ag-liquid-bg') || el.id.startsWith('ag-lbg-') || el.id.startsWith('ag-usage-monitor'))) return false;
    if (el.hasAttribute('data-ag-lbg-popover')) return false;
    if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"]')) return false;

    const rect = el.getBoundingClientRect();
    if (rect.width < 80 || rect.height < 28) return false;
    if (rect.width > Math.min(580, vw * 0.55) || rect.height > Math.min(520, vh * 0.72)) return false;

    const cs = window.getComputedStyle(el);
    const z = parseInt(cs.zIndex, 10);
    let isFloating = cs.position === 'fixed' || cs.position === 'absolute' || (!Number.isNaN(z) && z >= 20);
    if (!isFloating) {
      if (el.closest('[data-radix-popper-content-wrapper], [data-floating-ui-portal], [role="tooltip"], [role="menu"], [role="listbox"]')) {
        isFloating = true;
      } else if (el.parentElement && el.parentElement !== document.body) {
        const pcs = window.getComputedStyle(el.parentElement);
        const pz = parseInt(pcs.zIndex, 10);
        if (pcs.position === 'fixed' || pcs.position === 'absolute' || (!Number.isNaN(pz) && pz >= 20)) {
          isFloating = true;
        }
      }
    }
    if (!isFloating) return false;

    const rad = parseFloat(cs.borderTopLeftRadius || '0');
    if (rad < 6) return false;

    const parsed = parseRgba(cs.backgroundColor);
    if (!parsed || parsed.a < 0.35) return false;
    const lum = parsed.r * 0.299 + parsed.g * 0.587 + parsed.b * 0.114;
    if (lum > 115) return false;

    return true;
  }

  function scanPopovers() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;

    // READ phase: collect all matching popovers before mutating attributes
    const toTag = [];
    const seen = new Set();
    const candidates = document.querySelectorAll(
      'body > div, [data-radix-popper-content-wrapper], [data-floating-ui-portal], [role="tooltip"], [role="menu"], [role="listbox"], div[style*="position: fixed"], div[style*="translate3d"], div[style*="translate("]'
    );
    for (const root of candidates) {
      if (!(root instanceof HTMLElement)) continue;
      if (root.id && (root.id.startsWith('ag-liquid-bg') || root.id.startsWith('ag-lbg-'))) continue;
      if (!seen.has(root)) {
        seen.add(root);
        if (isPopoverCandidate(root, vw, vh)) toTag.push(root);
      }
      root.querySelectorAll(':scope > div, :scope > div > div, :scope > div > div > div').forEach((child) => {
        if (!(child instanceof HTMLElement) || seen.has(child)) return;
        seen.add(child);
        if (isPopoverCandidate(child, vw, vh)) toTag.push(child);
      });
    }
    // WRITE phase
    for (const el of toTag) {
      el.setAttribute('data-ag-lbg-popover', '1');
    }
  }

  let didLegacySidebarCleanup = false;

  // Lightweight one-shot native sidebar shell tagger (ZERO DOM injections, ZERO row scanning, ZERO scroll overhead!)
  function scanSidebarShell() {
    const cfg = currentState && currentState.config;
    if (!didLegacySidebarCleanup) {
      didLegacySidebarCleanup = true;
      document.getElementById('ag-lbg-sb-radar')?.remove();
      document.getElementById('ag-lbg-tag-filter')?.remove();
      document.getElementById('ag-lbg-tag-editor')?.remove();
      document.querySelectorAll('.lbg-chat-tag-btn, .lbg-sb-live-pill, .lbg-sb-proj-chip').forEach((n) => n.remove());
      document.querySelectorAll('.lbg-filter-hidden, .lbg-search-hidden').forEach((n) => {
        n.classList.remove('lbg-filter-hidden', 'lbg-search-hidden');
      });
    }
    if (!cfg || !cfg.enabled) {
      if (cachedSidebarRoot && cachedSidebarRoot.isConnected) {
        cachedSidebarRoot.removeAttribute('data-ag-lbg-sidebar-root');
      }
      if (cachedNewConvBtn && cachedNewConvBtn.isConnected) {
        cachedNewConvBtn.removeAttribute('data-ag-lbg-newconv');
      }
      cachedSidebarRoot = null;
      cachedNewConvBtn = null;
      return;
    }

    if (cachedSidebarRoot && cachedSidebarRoot.isConnected && cachedNewConvBtn && cachedNewConvBtn.isConnected) {
      return;
    }

    // --- READ PHASE (strictly bounded to top buttons & ancestor climb, zero row iteration) ---
    const vh = window.innerHeight || 800;
    const writes = [];

    let newConvEl = (cachedNewConvBtn && cachedNewConvBtn.isConnected)
      ? cachedNewConvBtn
      : document.querySelector('[data-ag-lbg-newconv="1"]');
    if (!newConvEl) {
      const ncCandidates = document.querySelectorAll('button, a, [role="button"]');
      for (const b of ncCandidates) {
        if (!(b instanceof HTMLElement)) continue;
        const r = b.getBoundingClientRect();
        if (r.width < 110 || r.width > 340 || r.height < 24 || r.height > 56 || r.left > 240 || r.top > 180) continue;
        const t = (b.textContent || '').replace(/\s+/g, ' ').trim();
        if (/new conversation/i.test(t) && t.length <= 36) {
          writes.push([b, 'data-ag-lbg-newconv', '1']);
          newConvEl = b;
          break;
        }
      }
    }
    cachedNewConvBtn = newConvEl instanceof HTMLElement ? newConvEl : null;

    let sidebarScope = (cachedSidebarRoot && cachedSidebarRoot.isConnected) ? cachedSidebarRoot : null;
    if (!sidebarScope) {
      const seed = newConvEl || document.querySelector('[data-testid="conversation-list-sidebar"], [data-testid="conversation-row-sidebar"], aside, nav');
      let best = null;
      let cur = seed instanceof HTMLElement ? seed : null;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        const r = cur.getBoundingClientRect();
        if (r.left <= 20 && r.width >= 160 && r.width <= 420 && r.height >= vh * 0.72) {
          best = cur;
        }
        cur = cur.parentElement;
      }
      sidebarScope = best;
      cachedSidebarRoot = sidebarScope;
    }
    if (sidebarScope instanceof HTMLElement && sidebarScope.getAttribute('data-ag-lbg-sidebar-root') !== '1') {
      writes.push([sidebarScope, 'data-ag-lbg-sidebar-root', '1']);
    }

    // --- WRITE PHASE ---
    for (const [el, attr, val] of writes) {
      if (el.getAttribute(attr) !== val) el.setAttribute(attr, val);
    }
  }

  function scanWindowControls() {
    const vw = window.innerWidth || 1280;
    const topBtns = document.querySelectorAll('button, [role="button"]');
    let leftMostRightBtn = vw - 148;
    for (const btn of topBtns) {
      if (!(btn instanceof HTMLElement)) continue;
      if (btn.closest('#ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"]')) continue;
      const rect = btn.getBoundingClientRect();
      if (rect.top > 42 || rect.height > 44 || rect.width > 64 || rect.width < 16) continue;
      if (rect.right < vw - 310) continue;

      if (rect.left > vw - 320 && rect.left < leftMostRightBtn) {
        leftMostRightBtn = rect.left;
      }
      if (rect.right >= vw - 180) {
        const label = (btn.getAttribute('aria-label') || btn.getAttribute('title') || '').toLowerCase();
        const isClose = label.includes('close') || rect.right >= vw - 46;
        btn.setAttribute('data-ag-lbg-winbtn', isClose ? 'close' : '1');
      }
    }
    const rightOffset = Math.max(152, Math.min(340, Math.round(vw - leftMostRightBtn + 12)));
    const hud = document.getElementById(USAGE_HUD_ID);
    const pop = document.getElementById(USAGE_POP_ID);
    if (hud) hud.style.right = `${rightOffset}px`;
    if (pop) pop.style.right = `${Math.max(16, rightOffset - 12)}px`;
  }

  function renderInlineQuotaBar() {
    const cfg = currentState && currentState.config;
    const existing = document.getElementById('ag-lbg-inline-quota');
    if (!cfg || !cfg.enabled || cfg.inlineQuotaBar === false) {
      if (existing) existing.remove();
      return;
    }

    const card = activeComposerEl && activeComposerEl.isConnected
      ? activeComposerEl
      : document.querySelector('.ag-lbg-composer-card');

    // Locate the model selector button ("Gemini Neon High v" / "Claude ..." / "No Model Selected")
    let modelBtn = (card && card.querySelector('[data-testid="model-selector-trigger"]'))
      || document.querySelector('[data-testid="model-selector-trigger"]');
    if (!modelBtn && card) {
      const btns = card.querySelectorAll('button, [role="button"]');
      for (const b of btns) {
        if (!(b instanceof HTMLElement)) continue;
        if (b.id === 'ag-lbg-inline-quota') continue;
        const t = (b.textContent || '').trim();
        if (/(gemini|claude|orchestrator|neon|carbon|helium|hydrogen|sonnet|opus|gpt|o3|o4|no model)/i.test(t) && t.length <= 54) {
          modelBtn = b;
          break;
        }
      }
    }
    if (!modelBtn || !modelBtn.parentElement) return;

    let badge = existing;
    if (!badge) {
      badge = document.createElement('span');
      badge.id = 'ag-lbg-inline-quota';
      badge.dataset.lbgOwned = '1';
      badge.title = '5h & Weekly Quotas (click to refresh)';
      badge.addEventListener('click', async (e) => {
        e.stopPropagation();
        playKeySound('ui');
        badge.style.opacity = '0.6';
        await pollUsageOnce(true);
        badge.style.opacity = '';
        const qNow = usageData && usageData.quotas;
        if (qNow && (qNow.remaining5hPct != null || qNow.remainingWeeklyPct != null)) {
          const s5 = qNow.remaining5hPct != null ? `${Math.round(qNow.remaining5hPct)}%` : '--%';
          const sW = qNow.remainingWeeklyPct != null ? `${Math.round(qNow.remainingWeeklyPct)}%` : '--%';
          showToast(`Квоты обновлены: 5h ${s5} · wk ${sW}`);
        } else {
          showToast('Квоты ещё подтягиваются от сервера...');
        }
      });
    }
    if (badge.parentElement !== modelBtn.parentElement || badge.previousElementSibling !== modelBtn) {
      modelBtn.insertAdjacentElement('afterend', badge);
    }

    const q = usageData && usageData.quotas;
    const modelLabel = String((modelBtn && modelBtn.textContent) || '');
    const isClaudeOrGpt = /claude|gpt|sonnet|opus|o3|o4/i.test(modelLabel);
    const grp = (q && q.groups) ? (isClaudeOrGpt ? (q.groups.claude || q.groups.gemini) : (q.groups.gemini || q.groups.claude)) : null;

    // Instant fallback to cached active account quotas from vault while language_server boots
    const activeVaultAcc = Array.isArray(islandMenuAccounts)
      ? (islandMenuAccounts.find((a) => a && a.isActive) || islandMenuAccounts[0] || null)
      : null;
    const vq = activeVaultAcc && activeVaultAcc.quotas ? activeVaultAcc.quotas : null;

    const nowMs = Date.now();
    let pct5h = null;
    let pctWk = null;
    let val5h = '--%';
    let valWk = '--%';
    let rst5hIso = (grp && grp.reset5h) || (q && q.reset5h) || null;
    let rstWkIso = (grp && grp.resetWeekly) || (q && q.resetWeekly) || null;

    if (grp && (grp.remaining5hPct != null || grp.remainingWeeklyPct != null)) {
      if (grp.remaining5hPct != null) pct5h = Math.round(grp.remaining5hPct);
      if (grp.remainingWeeklyPct != null) pctWk = Math.round(grp.remainingWeeklyPct);
    } else if (q) {
      if (q.hasOfficial5h && q.remaining5hPct != null) {
        pct5h = Math.round(q.remaining5hPct);
      } else if (q.hasOfficial5h && q.official5hPct != null) {
        pct5h = Math.round(q.displayMode === 'used' ? (100 - q.official5hPct) : q.official5hPct);
      } else if (q.cycle5h && q.cycle5h.tokens > 0) {
        val5h = fmtTokensShort(q.cycle5h.tokens);
      }

      if (q.hasOfficialWeekly && q.remainingWeeklyPct != null) {
        pctWk = Math.round(q.remainingWeeklyPct);
      } else if (q.hasOfficialWeekly && q.officialWeeklyPct != null) {
        pctWk = Math.round(q.displayMode === 'used' ? (100 - q.officialWeeklyPct) : q.officialWeeklyPct);
      } else if (q.localWeeklyTokenPct != null && q.cycleWeekly && q.cycleWeekly.tokens > 0) {
        pctWk = Math.max(0, Math.min(100, Math.round(100 - q.localWeeklyTokenPct)));
      }
    }

    // Fill missing 5h/wk slots from active vault cache (never show --% if we have a recent snapshot)
    if (vq) {
      if (pct5h == null) {
        const v5 = isClaudeOrGpt ? vq.claude5h : vq.gem5h;
        if (v5 != null) pct5h = Math.round(Number(v5));
        if (!rst5hIso) rst5hIso = (isClaudeOrGpt ? vq.claudeReset5h : vq.reset5h) || null;
      }
      if (pctWk == null) {
        const vW = isClaudeOrGpt ? vq.claudeWk : vq.gemWk;
        if (vW != null) pctWk = Math.round(Number(vW));
        if (!rstWkIso) rstWkIso = (isClaudeOrGpt ? vq.claudeResetWk : vq.resetWk) || null;
      }
    }

    // If reset timestamp already passed, treat bucket as refreshed (100% ready) instead of showing stale pct + "now"
    const r5Passed = Boolean(rst5hIso && Number.isFinite(Date.parse(String(rst5hIso))) && Date.parse(String(rst5hIso)) <= nowMs);
    const rWPassed = Boolean(rstWkIso && Number.isFinite(Date.parse(String(rstWkIso))) && Date.parse(String(rstWkIso)) <= nowMs);
    if (r5Passed) pct5h = 100;
    if (rWPassed) pctWk = 100;
    if (pct5h != null) val5h = `${pct5h}%`;
    if (pctWk != null) valWk = `${pctWk}%`;

    const fmtQuotaResetShort = (iso) => {
      if (!iso) return '';
      const ms = Date.parse(String(iso));
      if (!Number.isFinite(ms)) return '';
      const diff = ms - Date.now();
      if (diff <= 0) return 'готов';
      const totalMin = Math.ceil(diff / 60000);
      if (totalMin < 60) return `${totalMin}m`;
      const totalHrs = Math.floor(totalMin / 60);
      const remMin = totalMin % 60;
      if (totalHrs < 24) return remMin > 0 ? `${totalHrs}h ${remMin}m` : `${totalHrs}h`;
      const days = Math.floor(totalHrs / 24);
      const remHrs = totalHrs % 24;
      return remHrs > 0 ? `${days}d ${remHrs}h` : `${days}d`;
    };
    const fmtQuotaResetLocal = (iso) => {
      if (!iso) return '';
      const ms = Date.parse(String(iso));
      if (!Number.isFinite(ms)) return '';
      const d = new Date(ms);
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const hh = String(d.getHours()).padStart(2, '0');
      const mi = String(d.getMinutes()).padStart(2, '0');
      return `${dd}.${mm} ${hh}:${mi}`;
    };

    const rst5hTxt = fmtQuotaResetShort(rst5hIso);
    const rstWkTxt = fmtQuotaResetShort(rstWkIso);

    const clsFor = (p, passed) => (passed ? 'ok' : (p == null ? 'ok' : (p <= 20 ? 'low' : p <= 45 ? 'mid' : 'ok')));
    const tipParts = [isClaudeOrGpt ? 'Claude / GPT Pool' : 'Gemini Pool'];
    if (rst5hIso) tipParts.push(`Сброс 5h: ${fmtQuotaResetLocal(rst5hIso)} (${rst5hTxt})`);
    if (rstWkIso) tipParts.push(`Сброс wk: ${fmtQuotaResetLocal(rstWkIso)} (${rstWkTxt})`);
    const d5 = (grp && grp.desc5h) || (q && q.desc5h) || '';
    const dW = (grp && grp.descWeekly) || (q && q.descWeekly) || '';
    if (d5) tipParts.push(d5);
    if (dW) tipParts.push(dW);
    if (tipParts.length > 0) badge.title = tipParts.join('\n');

    const c5 = clsFor(pct5h, r5Passed);
    const cW = clsFor(pctWk, rWPassed);
    const quotaSig = `${val5h}|${valWk}|${rst5hTxt}|${rstWkTxt}|${c5}|${cW}|${modelLabel}`;
    if (badge.dataset.qsig === quotaSig) return;
    badge.dataset.qsig = quotaSig;

    const p5Bar = pct5h != null ? Math.max(4, Math.min(100, pct5h)) : 0;
    const pWBar = pctWk != null ? Math.max(4, Math.min(100, pctWk)) : 0;
    badge.innerHTML = `
      <span class="lbg-iq-slot">
        <span class="lbg-iq-row"><span class="lbg-iq-lbl">5h</span><span class="lbg-iq-val ${c5}">${val5h}</span>${rst5hTxt ? `<span class="lbg-iq-rst">&middot; ${rst5hTxt}</span>` : ''}</span>
        <span class="lbg-iq-bar ${c5}"><i style="width:${p5Bar}%;"></i></span>
      </span>
      <span class="lbg-iq-dot"></span>
      <span class="lbg-iq-slot">
        <span class="lbg-iq-row"><span class="lbg-iq-lbl">wk</span><span class="lbg-iq-val ${cW}">${valWk}</span>${rstWkTxt ? `<span class="lbg-iq-rst">&middot; ${rstWkTxt}</span>` : ''}</span>
        <span class="lbg-iq-bar ${cW}"><i style="width:${pWBar}%;"></i></span>
      </span>
    `;
  }

  function scanComposerCard() {
    const input = document.querySelector('textarea:not(#ag-liquid-bg-studio *), [contenteditable="true"]:not(#ag-liquid-bg-studio *)');
    if (input instanceof HTMLElement) {
      const card = findOuterComposerCard(input);
      if (card) {
        card.classList.add('ag-lbg-composer-card');
        if (document.activeElement === input || card.contains(document.activeElement)) {
          card.classList.add('ag-lbg-composer-focused');
          activeComposerEl = card;
        } else if (!activeComposerEl || !activeComposerEl.isConnected) {
          activeComposerEl = card;
        }
        renderInlineQuotaBar();
      }
    }
  }

  let checkedSurfaceNodes = new WeakSet();
  let checkedBubbleNodes = new WeakSet();
  let checkedChatTextNodes = new WeakSet();
  const pendingSurfaceNodes = new Set();
  const pendingRevealNodes = new Set();
  let revealFlushRaf = 0;

  function flushPendingRevealNodes() {
    revealFlushRaf = 0;
    if (pendingRevealNodes.size === 0) return;
    const cfg = currentState && currentState.config;
    const revealEnabled = Boolean(cfg && cfg.enabled && (cfg.textStyle || 'hotline') !== 'clean');
    const batch = Array.from(pendingRevealNodes);
    pendingRevealNodes.clear();
    if (!revealEnabled) return;

    // READ phase
    const hits = [];
    for (const node of batch) {
      if (!(node instanceof HTMLElement) || !node.isConnected) continue;
      if (node.closest('aside, nav, header, [role="menu"], [role="tooltip"], [data-ag-lbg-popover], [data-ag-lbg-sidebar-root="1"], [data-testid="conversation-row-sidebar"]')) continue;
      const r = node.getBoundingClientRect();
      if (r.left >= 200 && r.width > 0 && r.height > 0) hits.push(node);
    }
    // WRITE phase
    for (const node of hits) {
      node.classList.add('ag-lbg-reveal');
      if (node.tagName === 'PRE') {
        if (node.querySelector('.md-code-surface')) {
          node.setAttribute('data-ag-lbg-pre-card', '1');
        } else {
          node.setAttribute('data-ag-lbg-code', '1');
        }
      } else {
        node.setAttribute('data-ag-lbg-chat-text', '1');
        checkedChatTextNodes.add(node);
        if (node.tagName === 'LI') {
          const pList = node.parentElement;
          if (pList && (pList.tagName === 'UL' || pList.tagName === 'OL')) {
            pList.setAttribute('data-ag-lbg-list', '1');
          }
        }
        if (node.tagName === 'H1' || node.tagName === 'H2' || node.tagName === 'H3') {
          node.setAttribute('data-ag-lbg-heading', node.tagName.slice(1));
          ensureHeading3DLayer(node);
        }
      }
    }
  }

  function isAgentStreamingNow() {
    if (usageData && usageData.isRunning) return true;
    return Boolean(document.querySelector('.ag-lbg-composer-card button[aria-label*="Stop" i], .ag-lbg-composer-card button[aria-label*="Cancel" i], [data-testid*="stop" i]'));
  }

  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'LINK', 'META', 'IMG', 'VIDEO', 'AUDIO', 'CANVAS', 'SVG',
    'PATH', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'CODE', 'PRE', 'IFRAME', 'A', 'SPAN',
  ]);

  let didInitialFullSurfaceScan = false;

  function scanSurfaces() {
    scanRaf = 0;
    try {
      if (!currentState || !currentState.config || !currentState.config.enabled) {
        clearGlassSurfaces();
        return;
      }

      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      const streaming = isAgentStreamingNow();

      // During active streaming, skip full document.querySelectorAll — inspect ONLY newly added MutationObserver nodes!
      let nodes;
      if (streaming && didInitialFullSurfaceScan) {
        if (pendingSurfaceNodes.size > 0) {
          nodes = Array.from(pendingSurfaceNodes);
          pendingSurfaceNodes.clear();
        } else {
          nodes = [];
        }
      } else {
        pendingSurfaceNodes.clear();
        nodes = document.querySelectorAll('div, main, aside, nav, header, section, footer');
        didInitialFullSurfaceScan = true;
      }

      // --- READ PHASE (zero DOM writes while reading geometry & computed styles) ---
      const surfaceWrites = [];
      const popoverWrites = [];

      for (const el of nodes) {
        if (!(el instanceof HTMLElement) || !el.isConnected) continue;
        if (checkedSurfaceNodes.has(el)) continue;
        if (SKIP_TAGS.has(el.tagName)) { checkedSurfaceNodes.add(el); continue; }
        if (el.id && (el.id.startsWith('ag-liquid-bg') || el.id.startsWith('ag-lbg-') || el.id.startsWith('ag-usage-monitor'))) { checkedSurfaceNodes.add(el); continue; }
        if (el.hasAttribute('data-ag-lbg-surface')) { checkedSurfaceNodes.add(el); continue; }
        if (el.dataset.lbgOwned === '1' || el.closest('[data-lbg-owned="1"], #ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-lbg-slot-wipe, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"], pre, code')) { checkedSurfaceNodes.add(el); continue; }
        if (el.closest('[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="listbox"], [role="tooltip"], [data-radix-popper-content-wrapper], [aria-modal="true"]')) continue;

        const role = el.getAttribute('role');
        if (role === 'dialog' || role === 'alertdialog' || role === 'menu' || role === 'menubar' || role === 'listbox' || role === 'tooltip') continue;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        checkedSurfaceNodes.add(el);
        if (rect.width < 28 || rect.height < 18) continue;

        const cs = window.getComputedStyle(el);
        if (cs.position === 'fixed') {
          if (isPopoverCandidate(el, vw, vh)) popoverWrites.push(el);
          continue;
        }

        if (rect.top <= 46 && rect.height <= 48 && rect.right >= vw - 220) {
          const pTop = parseRgba(cs.backgroundColor);
          if (pTop && pTop.a >= 0.5) {
            surfaceWrites.push({ el, surface: 'clear', rgb: '' });
            continue;
          }
        }

        if (rect.width < 90) continue;

        if (cs.backgroundImage && cs.backgroundImage.includes('gradient') && rect.width > vw * 0.3 && rect.height < 140) {
          if (cs.pointerEvents === 'none' || el.children.length === 0) {
            surfaceWrites.push({ el, surface: 'clear', rgb: '' });
            continue;
          }
        }

        const parsed = parseRgba(cs.backgroundColor);
        if (!parsed || parsed.a < 0.72) continue;

        const spread = Math.max(parsed.r, parsed.g, parsed.b) - Math.min(parsed.r, parsed.g, parsed.b);
        if (spread > 38 && rect.width < vw * 0.4) continue;

        if (el.getAttribute('data-main-content-body') === 'true' || el.classList.contains('md-code-surface') || el.classList.contains('files-changed-header') || el.classList.contains('surface-composer-card') || el.classList.contains('agy-md-table') || el.classList.contains('md-table-frame') || el.id === 'antigravity.agentSidePanelInputBox') {
          continue;
        }
        if (el.closest('[data-testid="system-message-row"], [data-testid="tool-group-collapsible"], [data-testid="worked-for-collapsible"], [data-testid="changed-files-card"], [data-testid="step-plan"], [data-step-list="true"], .md-code-surface, .md-table-host, .agy-md-table, .md-table-frame')) {
          continue;
        }

        const isInLeftSidebar = rect.left < 320 && rect.right <= 440;
        const isStickyHeader = cs.position === 'sticky';
        const isTopTitleBar = rect.top <= 4 && rect.height <= 50;
        const isLargeCanvas = rect.width >= vw * 0.5 && rect.height >= vh * 0.5;
        const isFullRoot = rect.width >= vw * 0.92 && rect.height >= vh * 0.92;
        const isSidebar = isInLeftSidebar && rect.width >= 160 && rect.height >= vh * 0.5;

        const rgbStr = `${parsed.r}, ${parsed.g}, ${parsed.b}`;
        let surfaceKind = '';
        if (isFullRoot || isLargeCanvas || isStickyHeader || isTopTitleBar) {
          surfaceKind = 'clear';
        } else if (isSidebar) {
          surfaceKind = 'panel';
        } else if (isInLeftSidebar && rect.width >= 120) {
          surfaceKind = 'clear';
        } else if (rect.width >= 150 && rect.height >= 36) {
          surfaceKind = 'subtle';
        }
        if (surfaceKind) {
          surfaceWrites.push({ el, surface: surfaceKind, rgb: rgbStr });
        }
      }

      // --- WRITE PHASE (single batch, zero layout thrashing!) ---
      for (const pop of popoverWrites) pop.setAttribute('data-ag-lbg-popover', '1');
      for (const w of surfaceWrites) {
        if (w.rgb) w.el.style.setProperty('--ag-lbg-rgb', w.rgb);
        w.el.setAttribute('data-ag-lbg-surface', w.surface);
      }

      if (!streaming) scanPopovers();
      if (!cachedSidebarRoot || !cachedSidebarRoot.isConnected || !cachedNewConvBtn || !cachedNewConvBtn.isConnected) {
        scanSidebarShell();
      }
      scanChatTypography(streaming);
      if (!streaming || !activeComposerEl || !activeComposerEl.isConnected) {
        scanComposerCard();
      } else {
        renderInlineQuotaBar();
      }
      updateChatScrollProgress();
    } catch (err) {
      console.error('[LiquidBG] scanSurfaces error:', err);
    }
  }

  let lastScanDoneTs = 0;
  function scheduleScan(delayMs = 750) {
    if (scanTimer || scanRaf) return;
    const elapsed = performance.now() - lastScanDoneTs;
    const wait = Math.max(delayMs, elapsed < 750 ? (750 - elapsed) : 0);
    scanTimer = setTimeout(() => {
      scanTimer = null;
      scanRaf = requestAnimationFrame(() => {
        lastScanDoneTs = performance.now();
        scanSurfaces();
      });
    }, wait);
  }

  function applyCssVars(cfg) {
    const docEl = document.documentElement;
    const preset = PRESETS[cfg.preset] || PRESETS['aurora-glass'];
    const maskDef = HOTLINE_MASKS[cfg.hmMask || 'richard'] || HOTLINE_MASKS.richard;
    docEl.style.setProperty('--lbg-accent', preset.accent || '#68d4ff');
    docEl.style.setProperty('--hm-c1', maskDef.sparkA || '#ff2a85');
    docEl.style.setProperty('--hm-c2', maskDef.sparkB || '#00f5ff');
    docEl.style.setProperty('--lbg-media-blur', `${Number(cfg.mediaBlur ?? 14)}px`);
    docEl.style.setProperty('--lbg-media-opacity', String(cfg.mode === 'liquid' ? 0 : Number(cfg.mediaOpacity ?? 0.78)));
    docEl.style.setProperty('--lbg-media-scale', String(Number(cfg.mediaScale ?? 1.06)));
    docEl.style.setProperty('--lbg-media-bright', String(Number(cfg.mediaBrightness ?? 0.85)));
    docEl.style.setProperty('--lbg-media-sat', String(Number(cfg.mediaSaturation ?? 1.25)));
    docEl.style.setProperty('--lbg-glass-blur', `${Number(cfg.glassBlur ?? 18)}px`);
    docEl.style.setProperty('--lbg-glass-sat', String(Number(cfg.glassSaturation ?? 1.55)));
    docEl.style.setProperty('--lbg-surface-opacity', String(Number(cfg.surfaceOpacity ?? 0.48)));
    docEl.style.setProperty('--lbg-scrim-opacity', String(Number(cfg.scrimOpacity ?? 0.30)));
    docEl.style.setProperty('--lbg-chat-font', `${Number(cfg.chatFontSize ?? 16)}px`);

    const irid = cfg.mode === 'media' ? 0 : Number(cfg.iridescence ?? 0.72);
    docEl.style.setProperty('--lbg-iridescence', String(irid));
    const speed = Math.max(0.15, Number(cfg.animSpeed ?? 1.0));
    docEl.style.setProperty('--lbg-anim-dur', `${(20 / speed).toFixed(2)}s`);

    const textStyle = cfg.textStyle || 'hotline';
    docEl.classList.toggle('ag-lbg-txt-hotline', textStyle === 'hotline');
    docEl.classList.toggle('ag-lbg-txt-liquid', textStyle === 'liquid');
    docEl.classList.toggle('ag-lbg-hotline-sway', cfg.hotlineSway !== false);
    docEl.classList.toggle('ag-lbg-hotline-underline', cfg.hotlineUnderline !== false);
    docEl.classList.toggle('ag-lbg-hm-jitter', cfg.hmTextJitter !== false);
    docEl.classList.toggle('ag-lbg-hero-hud', cfg.heroHudLine !== false);
    docEl.classList.toggle('ag-lbg-sidebar-glow', cfg.sidebarGlow !== false);
    docEl.classList.toggle('ag-lbg-minimal-sidebar', cfg.minimalSidebar !== false);
    docEl.classList.toggle('ag-lbg-compact-meta', cfg.compactMetaRows !== false);
    docEl.classList.toggle('ag-lbg-code-glint', cfg.codeGlassGlint !== false);
    docEl.classList.toggle('ag-lbg-composer-always', cfg.composerAlwaysGlow !== false);
    docEl.classList.toggle('ag-lbg-scanlines', Boolean(cfg.hmScanlines));
    docEl.classList.toggle('ag-lbg-analog-optics', cfg.analogOptics !== false);
    const hawaiiOn = cfg.hawaiiEdges === true || (cfg.hawaiiEdges !== false && (cfg.preset === 'hawaii-85' || Boolean(preset.hawaiiEdges)));
    docEl.classList.toggle('ag-lbg-hawaii-edges', hawaiiOn);
    docEl.classList.toggle('ag-lbg-miami-cycle', cfg.miamiCycle === true);
    applyMiamiCycleAtmosphere(cfg);
    const hudOn = cfg.usageHud === true && typeof api.getUsage === 'function';
    docEl.classList.toggle('ag-lbg-usage-hud', hudOn);
    docEl.classList.toggle('ag-lbg-hide-ext-um', cfg.hideExternalUsageBar !== false);
    docEl.classList.toggle('ag-lbg-palms', cfg.hmPalmParallax === true);
    const causticsOn = cfg.webglCaustics !== false && !cfg.focusMode;
    docEl.classList.toggle('ag-lbg-caustics', causticsOn);
    syncCausticsPalette();
    syncFluidWorkerConfig();
    if (causticsOn) wakeCaustics(1200);
    if (cfg.velocityRim === false && activeComposerEl && activeComposerEl.isConnected) {
      activeComposerEl.style.removeProperty('--lbg-rim-heat');
    }
  }

  // --- Hotline Miami Floating Score Popups ---
  function spawnHmScorePopup(label, x, y, tone = 'gold') {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.hmScorePopups === false || cfg.focusMode || document.hidden) return;
    const host = document.getElementById(FX_LAYER_ID) || document.body;
    const active = host.querySelectorAll('.ag-lbg-score-pop');
    if (active.length >= 5) active[0].remove();
    const el = document.createElement('div');
    el.className = `ag-lbg-score-pop${tone === 'cyan' ? ' tone-cyan' : tone === 'pink' ? ' tone-pink' : ''}`;
    el.dataset.lbgOwned = '1';
    el.textContent = label;
    const px = Math.min(window.innerWidth - 90, Math.max(90, Number(x) || window.innerWidth * 0.5));
    const py = Math.min(window.innerHeight - 60, Math.max(54, Number(y) || window.innerHeight * 0.5));
    el.style.left = `${px}px`;
    el.style.top = `${py}px`;
    host.appendChild(el);
    setTimeout(() => { if (el.isConnected) el.remove(); }, 920);
  }

  let mediaTransitionSeq = 0;
  let mediaStagingCleanupTimer = 0;

  function clearStagingBackdropMedia(wrap) {
    clearTimeout(mediaStagingCleanupTimer);
    if (!wrap) return;
    wrap.querySelectorAll('.lbg-media-staging').forEach((node) => {
      try {
        if (node instanceof HTMLVideoElement) {
          node.pause();
          node.removeAttribute('src');
          node.load();
        }
      } catch {}
      node.remove();
    });
  }

  function transitionBackdropMedia(cfg, mediaUrl, mediaBaseUrl, mediaType) {
    const wrap = document.getElementById('ag-lbg-media-wrap');
    const img = document.getElementById('ag-lbg-img');
    const vid = document.getElementById('ag-lbg-video');
    if (!wrap || !img || !vid) return;

    const wantVideo = cfg.mode !== 'liquid' && Boolean(mediaUrl) && mediaType === 'video';
    const wantImage = cfg.mode !== 'liquid' && Boolean(mediaUrl) && (mediaType === 'image' || mediaType === 'gif');

    if (!wantVideo && !wantImage) {
      ++mediaTransitionSeq;
      clearStagingBackdropMedia(wrap);
      img.style.display = 'none';
      vid.style.display = 'none';
      if (!vid.paused) try { vid.pause(); } catch {}
      return;
    }

    const sourceUnchanged = (lastMediaBaseUrl === mediaBaseUrl && lastMediaType === mediaType);
    const hadPreviousVisibleMedia = Boolean(
      lastMediaBaseUrl &&
      lastMediaType !== 'none' &&
      (img.style.display === 'block' || vid.style.display === 'block')
    );

    if (sourceUnchanged) {
      if (wantVideo) {
        img.style.display = 'none';
        vid.style.display = 'block';
        vid.muted = cfg.videoMuted !== false;
        vid.playbackRate = Number(cfg.videoSpeed ?? 1.0);
        if (vid.paused) vid.play().catch(() => {});
      } else {
        if (!vid.paused) try { vid.pause(); } catch {}
        vid.style.display = 'none';
        img.style.display = 'block';
      }
      return;
    }

    // First boot or switching from pure Liquid mode: assign directly without staging delay
    if (!hadPreviousVisibleMedia || document.hidden) {
      ++mediaTransitionSeq;
      clearStagingBackdropMedia(wrap);
      if (wantVideo) {
        img.style.display = 'none';
        vid.style.display = 'block';
        vid.muted = cfg.videoMuted !== false;
        vid.playbackRate = Number(cfg.videoSpeed ?? 1.0);
        vid.src = mediaUrl;
        vid.load();
        vid.play().catch(() => {});
      } else {
        if (!vid.paused) try { vid.pause(); } catch {}
        vid.style.display = 'none';
        img.style.display = 'block';
        img.src = mediaUrl;
      }
      return;
    }

    // Dual-buffer GPU opacity crossfade: keep current wallpaper visible until incoming wallpaper decodes!
    const mySeq = ++mediaTransitionSeq;
    clearStagingBackdropMedia(wrap);

    if (wantImage) {
      const stImg = document.createElement('img');
      stImg.className = 'lbg-media-staging';
      stImg.alt = '';
      stImg.decoding = 'async';
      wrap.appendChild(stImg);

      let settled = false;
      const commit = () => {
        if (settled || mySeq !== mediaTransitionSeq) return;
        settled = true;
        requestAnimationFrame(() => {
          if (mySeq !== mediaTransitionSeq) return;
          stImg.classList.add('ready');
          mediaStagingCleanupTimer = setTimeout(() => {
            if (mySeq !== mediaTransitionSeq) return;
            img.src = mediaUrl;
            img.style.display = 'block';
            if (!vid.paused) try { vid.pause(); } catch {}
            vid.style.display = 'none';
            clearStagingBackdropMedia(wrap);
          }, 480);
        });
      };
      stImg.addEventListener('load', commit, { once: true });
      stImg.addEventListener('error', () => {
        if (mySeq !== mediaTransitionSeq) return;
        clearStagingBackdropMedia(wrap);
      }, { once: true });
      stImg.src = mediaUrl;
      if (typeof stImg.decode === 'function') {
        stImg.decode().then(commit).catch(() => {});
      }
    } else {
      const stVid = document.createElement('video');
      stVid.className = 'lbg-media-staging';
      stVid.autoplay = true;
      stVid.loop = true;
      stVid.playsInline = true;
      stVid.muted = true;
      stVid.playbackRate = Number(cfg.videoSpeed ?? 1.0);
      wrap.appendChild(stVid);

      let settled = false;
      const commitVid = () => {
        if (settled || mySeq !== mediaTransitionSeq) return;
        settled = true;
        stVid.play().catch(() => {});
        requestAnimationFrame(() => {
          if (mySeq !== mediaTransitionSeq) return;
          stVid.classList.add('ready');
          mediaStagingCleanupTimer = setTimeout(() => {
            if (mySeq !== mediaTransitionSeq) return;
            img.style.display = 'none';
            vid.style.display = 'block';
            vid.muted = cfg.videoMuted !== false;
            vid.playbackRate = Number(cfg.videoSpeed ?? 1.0);
            vid.src = mediaUrl;
            vid.load();
            vid.play().catch(() => {});
            setTimeout(() => {
              if (mySeq === mediaTransitionSeq) clearStagingBackdropMedia(wrap);
            }, 140);
          }, 480);
        });
      };
      stVid.addEventListener('loadeddata', commitVid, { once: true });
      stVid.addEventListener('error', () => {
        if (mySeq !== mediaTransitionSeq) return;
        clearStagingBackdropMedia(wrap);
      }, { once: true });
      stVid.src = mediaUrl;
      stVid.load();
    }
  }

  function applyState(state, shouldRerenderStudio = true) {
    if (!state || !state.config) return;
    const incomingUpdatedAt = Number(state.config.updatedAt || 0);
    const mediaUrl = state.mediaUrl || '';
    const mediaBaseUrl = mediaUrl.split('?')[0];
    if (
      currentState &&
      incomingUpdatedAt > 0 &&
      incomingUpdatedAt === lastAppliedUpdatedAt &&
      mediaBaseUrl === lastMediaBaseUrl &&
      !shouldRerenderStudio
    ) {
      return;
    }
    lastAppliedUpdatedAt = incomingUpdatedAt;
    currentState = state;
    const cfg = state.config;
    ensureBaseStyles();
    ensureBackdropRoot();

    const docEl = document.documentElement;
    if (!cfg.enabled) {
      docEl.classList.remove(
        'ag-lbg-enabled', 'ag-lbg-txt-hotline', 'ag-lbg-txt-liquid',
        'ag-lbg-hotline-sway', 'ag-lbg-hotline-underline', 'ag-lbg-hm-jitter', 'ag-lbg-hero-hud', 'ag-lbg-sidebar-glow', 'ag-lbg-minimal-sidebar', 'ag-lbg-compact-meta', 'ag-lbg-code-glint', 'ag-lbg-composer-always', 'ag-lbg-scanlines',
        'ag-lbg-hawaii-edges', 'ag-lbg-miami-cycle', 'ag-lbg-usage-hud', 'ag-lbg-hide-ext-um', 'ag-lbg-palms', 'ag-lbg-analog-optics', 'ag-lbg-caustics'
      );
      stopSlotWipePreview();
      syncFluidWorkerConfig();
      clearGlassSurfaces();
      const vid = document.getElementById('ag-lbg-video');
      if (vid && !vid.paused) try { vid.pause(); } catch {}
    } else {
      docEl.classList.add('ag-lbg-enabled');
      applyCssVars(cfg);

      const preset = PRESETS[cfg.preset] || PRESETS['aurora-glass'];
      const baseEl = document.getElementById('ag-lbg-base');
      if (baseEl) baseEl.style.background = preset.base;
      const orbEls = document.querySelectorAll('#ag-lbg-orbs .ag-lbg-orb');
      orbEls.forEach((orb, idx) => {
        if (preset.orbs[idx]) orb.style.background = preset.orbs[idx];
      });

      const mediaType = cfg.mediaType || 'none';
      transitionBackdropMedia(cfg, mediaUrl, mediaBaseUrl, mediaType);

      lastMediaBaseUrl = mediaBaseUrl;
      lastMediaType = mediaType;
      scheduleScan();
    }

    // Restore persisted UI states & widget positions across reloads (without clobbering Focus Mode muffle or triggering layout reads on unchanged positions!)
    if (typeof cfg.studioTab === 'string' && cfg.studioTab) {
      activeTab = normalizeHubTab(cfg.studioTab === 'acc' ? 'look' : cfg.studioTab);
    }
    ostShuffle = Boolean(cfg.ostShuffle);
    ostMuffled = Boolean(cfg.ostMuffled);
    ostRepeatOne = Boolean(cfg.ostRepeatOne);
    ostFavOnly = Boolean(cfg.ostFavOnly);
    ostFavoritesSet = new Set(Array.isArray(cfg.ostFavorites) ? cfg.ostFavorites.filter((x) => typeof x === 'string' && x) : []);
    ostFocusMuffled = Boolean(cfg.focusMode);
    applyOstAudioParams();
    updateOstMediaSession();
    miniPlayerPinned = Boolean(cfg.miniPlayerPinned);
    if (didRestoreOstState && !ostPlaying && !ostAutoResumePending && cfg.ostLastTrack && cfg.ostLastTrack !== lastAppliedOstTrackCfg) {
      const tracks = getOstTracks();
      const idx = tracks.findIndex((t) => t.file === cfg.ostLastTrack);
      if (idx >= 0) {
        ostTrackIdx = idx;
        lastAppliedOstTrackCfg = cfg.ostLastTrack;
      }
    }

    const posKeyOf = (p) => (p && typeof p.x === 'number' && typeof p.y === 'number' ? `${p.x},${p.y}` : '');
    const fab = document.getElementById(FAB_ID);
    if (fab) {
      fab.style.display = cfg.showFab === false ? 'none' : 'inline-flex';
      fab.classList.toggle('compact', Boolean(cfg.fabCompact));
      if (cfg.dynamicIsland !== false) {
        const iKey = posKeyOf(cfg.islandPos);
        if (iKey && lastAppliedPosKeys.island !== iKey) {
          lastAppliedPosKeys.island = iKey;
          fab.classList.add('island-moved');
          applySavedPos(fab, cfg.islandPos, true);
        } else if (!iKey && lastAppliedPosKeys.island) {
          lastAppliedPosKeys.island = '';
        }
      } else {
        const fKey = posKeyOf(cfg.fabPos);
        if (fKey && lastAppliedPosKeys.fab !== fKey) {
          lastAppliedPosKeys.fab = fKey;
          applySavedPos(fab, cfg.fabPos);
        }
      }
    }
    const mp = document.getElementById(MINI_PLAYER_ID);
    const pKey = posKeyOf(cfg.playerPos);
    if (mp && pKey && lastAppliedPosKeys.player !== pKey) {
      lastAppliedPosKeys.player = pKey;
      applySavedPos(mp, cfg.playerPos);
    }
    const stEl = document.getElementById(STUDIO_ID);
    const sKey = posKeyOf(cfg.studioPos);
    if (stEl && sKey && lastAppliedPosKeys.studio !== sKey) {
      lastAppliedPosKeys.studio = sKey;
      applySavedPos(stEl, cfg.studioPos);
    }
    const oldAf = document.getElementById('ag-lbg-ai-feed');
    if (oldAf) oldAf.remove();

    if (!didRestoreInitialUi) {
      didRestoreInitialUi = true;
      const savedIsland = typeof readSavedIslandState === 'function' ? readSavedIslandState(cfg) : null;
      if (savedIsland) {
        islandHubTab = savedIsland.lastTab;
        islandLastSettingsTab = savedIsland.lastSettingsTab;
        activeTab = savedIsland.lastSettingsTab;
        if (Array.isArray(savedIsland.collapsedCards)) {
          studioCollapsedCards.clear();
          for (const k of savedIsland.collapsedCards) {
            if (typeof k === 'string' && k) studioCollapsedCards.add(k);
          }
        }
      }
      const shouldReopen = savedIsland ? Boolean(savedIsland.open) : (cfg.studioOpen === true);
      if (shouldReopen) {
        if (cfg.dynamicIsland !== false && typeof openIslandHub === 'function') {
          const tabToOpen = islandHubTab || 'acc';
          setTimeout(() => {
            openIslandHub(tabToOpen, true, { persist: false });
          }, 120);
        } else if (stEl) {
          studioOpen = true;
          if (cfg.studioPos) {
            lastAppliedPosKeys.studio = posKeyOf(cfg.studioPos);
            applySavedPos(stEl, cfg.studioPos);
          } else {
            positionStudioNearFab();
          }
          stEl.classList.add('open');
          renderStudio();
        }
      }
    }

    restoreOstStateIfNeeded(cfg);

    if (state.updateStatus) updateStatus = state.updateStatus;
    if (state.effortUpdateStatus) effortUpdateStatus = state.effortUpdateStatus;
    void syncEffortSliderRuntime(cfg);
    updateMaskVisuals();
    renderUsageHud();
    renderInlineQuotaBar();
    renderMiniPlayer();
    if (!document.hidden) renderInlineChatThoughts();
    if (isStudioOrHubVisible() && shouldRerenderStudio && !isDraggingSlider) renderStudio();
  }

  async function savePatch(patch, immediate = true) {
    const prevCfg = currentState && currentState.config ? { ...currentState.config } : null;
    if (currentState && currentState.config) {
      currentState.config = { ...currentState.config, ...patch };
      applyCssVars(currentState.config);
    }
    pendingPatch = { ...pendingPatch, ...patch };
    if (immediate) {
      clearTimeout(saveDebounce);
      const toSend = pendingPatch;
      pendingPatch = {};
      try {
        const next = await api.saveConfig(toSend);
        if (next && next.config) { applyState(next, true); return true; }
        return false;
      } catch (err) {
        if (prevCfg && currentState) { currentState.config = prevCfg; applyCssVars(prevCfg); }
        showToast(`Ошибка сохранения: ${String(err && err.message ? err.message : err)}`);
        return false;
      }
    } else {
      clearTimeout(saveDebounce);
      saveDebounce = setTimeout(async () => {
        const toSend = pendingPatch;
        pendingPatch = {};
        try {
          const next = await api.saveConfig(toSend);
          if (next && next.config) applyState(next, false);
        } catch {}
      }, 60);
      return true;
    }
  }

  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // --- Integrated Liquid Glass Usage Monitor HUD & GitHub Auto-Updater (v8) ---
  function fmtTokensShort(n) {
    const num = Number(n || 0);
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(0)}k`;
    return String(Math.round(num));
  }

  function fmtUsd(n) {
    const num = Number(n || 0);
    if (num < 0.01 && num > 0) return `$${num.toFixed(4)}`;
    return `$${num.toFixed(2)}`;
  }

  function makeRingSvg(pct, color) {
    const clamped = Math.max(0, Math.min(100, Number(pct || 0)));
    const r = 5.2;
    const c = 2 * Math.PI * r;
    const off = c * (1 - clamped / 100);
    return `<svg width="14" height="14" viewBox="0 0 14 14" style="display:block;flex-shrink:0;">
      <circle cx="7" cy="7" r="${r}" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
      <circle cx="7" cy="7" r="${r}" fill="none" stroke="${color}" stroke-width="2"
        stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
        stroke-linecap="round" transform="rotate(-90 7 7)"/>
    </svg>`;
  }

  function ensureUsageHudUi() {
    if (!document.getElementById(USAGE_HUD_ID)) {
      const hud = document.createElement('div');
      hud.id = USAGE_HUD_ID;
      hud.title = 'Liquid Glass Usage HUD (Click to configure / hover for details)';
      hud.addEventListener('mouseenter', () => {
        clearTimeout(usageHoverCloseTimer);
        usageHoverOpen = true;
        renderUsagePopover();
      });
      hud.addEventListener('mouseleave', () => {
        usageHoverCloseTimer = setTimeout(() => {
          usageHoverOpen = false;
          const pop = document.getElementById(USAGE_POP_ID);
          if (pop) pop.classList.remove('open');
        }, 220);
      });
      hud.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target instanceof HTMLElement && e.target.closest('#ag-lbg-uh-upd-btn')) {
          void runAutoUpdate(false);
          return;
        }
        playKeySound('ui');
        if (typeof openIslandHub === 'function') {
          openIslandHub('hud', true);
        } else {
          activeTab = 'hud';
          studioOpen = true;
          const st = document.getElementById(STUDIO_ID);
          if (st) {
            const c = currentState && currentState.config;
            if (c && c.studioPos) applySavedPos(st, c.studioPos);
            else positionStudioNearFab();
            st.classList.add('open');
          }
          void savePatch({ studioTab: 'hud', studioOpen: true }, true);
          renderStudio();
        }
      });
      document.body.appendChild(hud);
    }

    if (!document.getElementById(USAGE_POP_ID)) {
      const pop = document.createElement('div');
      pop.id = USAGE_POP_ID;
      pop.addEventListener('mouseenter', () => {
        clearTimeout(usageHoverCloseTimer);
        usageHoverOpen = true;
      });
      pop.addEventListener('mouseleave', () => {
        usageHoverCloseTimer = setTimeout(() => {
          usageHoverOpen = false;
          pop.classList.remove('open');
        }, 220);
      });
      document.body.appendChild(pop);
      pop.dataset.lbgOwned = '1';
    }
  }

  function hasAnyUsageConsumer(cfg) {
    if (!cfg || !cfg.enabled) return false;
    return (
      cfg.usageHud === true ||
      cfg.inlineQuotaBar !== false ||
      cfg.inlineThoughtsEnabled !== false ||
      cfg.showAccountName !== false ||
      Boolean(cfg.autoProjectProfile) ||
      cfg.heroHudLine !== false
    );
  }

  function renderUsageHud() {
    const hud = document.getElementById(USAGE_HUD_ID);
    if (!hud) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.usageHud !== true || typeof api.getUsage !== 'function') {
      if (usageHoverOpen) {
        usageHoverOpen = false;
        document.getElementById(USAGE_POP_ID)?.classList.remove('open');
      }
      return;
    }

    const d = usageData;
    const activeCount = d ? Number(d.activeCount || 0) : 0;
    const dotCls = d && d.hasWaiting ? 'wait' : (activeCount > 0 ? 'run' : '');
    const tpsStr = d && d.tps != null ? `${d.tps.toFixed(1)} t/s` : '-- t/s';
    const tpsCol = d && d.tps != null ? (d.tps >= 55 ? '#34d399' : d.tps >= 25 ? '#68d4ff' : '#fbbf24') : '#94a3b8';
    const ttftStr = d && d.ttft != null ? `${d.ttft.toFixed(1)}s` : '--s';

    const ctxPct = d && d.context ? Math.round(d.context.usedPct) : null;
    const ctxCol = ctxPct == null ? '#64748b' : (ctxPct >= 85 ? '#ff2a85' : ctxPct >= 60 ? '#fbbf24' : '#38bdf8');

    const q = d && d.quotas;
    let q5hHtml = '';
    let qWkHtml = '';
    if (q && q.hasOfficial5h && q.official5hPct != null) {
      const p5 = Math.round(q.official5hPct);
      const c5 = p5 >= 85 ? '#ff2a85' : p5 >= 60 ? '#fbbf24' : '#34d399';
      q5hHtml = `${makeRingSvg(p5, c5)}<span style="color:${c5};">G5h ${p5}%</span>`;
    } else if (q && q.cycle5h) {
      q5hHtml = `<span style="color:#c084fc;">5h ${fmtTokensShort(q.cycle5h.tokens)}</span>`;
    } else {
      q5hHtml = `<span style="color:#94a3b8;">5h --</span>`;
    }

    if (q && q.hasOfficialWeekly && q.officialWeeklyPct != null) {
      const pw = Math.round(q.officialWeeklyPct);
      const cw = pw >= 85 ? '#ff2a85' : pw >= 60 ? '#fbbf24' : '#38bdf8';
      qWkHtml = `${makeRingSvg(pw, cw)}<span style="color:${cw};">Gw ${pw}%</span>`;
    } else if (q) {
      const lw = Math.round(q.localWeeklyTokenPct || 0);
      const cw = lw >= 85 ? '#ff2a85' : lw >= 60 ? '#fbbf24' : '#46f5c0';
      qWkHtml = `${makeRingSvg(lw, cw)}<span style="color:${cw};">Wk ${lw}%</span>`;
    } else {
      qWkHtml = `<span style="color:#94a3b8;">Wk --</span>`;
    }

    const updBtn = updateStatus && updateStatus.updateAvailable
      ? `<span class="lbg-uh-sep"></span><button class="lbg-uh-upd" id="ag-lbg-uh-upd-btn" title="Click to update to v${escHtml(updateStatus.remoteVersion)}">&#8679; v${escHtml(updateStatus.remoteVersion)}</button>`
      : '';

    hud.innerHTML = `
      <span class="lbg-uh-item"><span class="lbg-uh-dot ${dotCls}"></span><span>${activeCount} active</span></span>
      <span class="lbg-uh-sep"></span>
      <span class="lbg-uh-item" style="color:${tpsCol};">${tpsStr}</span>
      <span class="lbg-uh-sep"></span>
      <span class="lbg-uh-item" style="color:#cbd5e1;">${ttftStr}</span>
      <span class="lbg-uh-sep"></span>
      <span class="lbg-uh-item">${makeRingSvg(ctxPct || 0, ctxCol)}<span style="color:${ctxCol};">${ctxPct != null ? `${ctxPct}%` : '--%'}</span></span>
      <span class="lbg-uh-sep"></span>
      <span class="lbg-uh-item">${q5hHtml}</span>
      <span class="lbg-uh-sep"></span>
      <span class="lbg-uh-item">${qWkHtml}</span>
      ${updBtn}
    `;

    if (usageHoverOpen) renderUsagePopover();
  }

  function renderUsagePopover() {
    const pop = document.getElementById(USAGE_POP_ID);
    if (!pop) return;
    if (!usageHoverOpen) {
      pop.classList.remove('open');
      return;
    }
    const d = usageData;
    if (!d) {
      pop.innerHTML = `<div style="opacity:0.75;">Collecting telemetry...</div>`;
      pop.classList.add('open');
      return;
    }

    const modelName = d.activeModel || 'Antigravity Session';
    const tierBadge = (d.account && (d.account.tierName || d.account.planName)) || (d.source === 'sidecar' ? 'Live' : 'Snapshot');
    const ctx = d.context;
    const ctxPct = ctx ? Math.min(100, ctx.usedPct) : 0;
    const ctxColor = ctxPct >= 85 ? 'linear-gradient(90deg,#ff2a85,#ff6b6b)' : ctxPct >= 60 ? 'linear-gradient(90deg,#fbbf24,#f97316)' : 'linear-gradient(90deg,#00f5ff,#46f5c0)';

    const q = d.quotas || {};
    const wkTokPct = Math.min(100, Number(q.localWeeklyTokenPct || 0));
    const wkCostPct = Math.min(100, Number(q.localWeeklyCostPct || 0));
    const c5 = q.cycle5h || { calls: 0, tokens: 0, costUsd: 0 };
    const cw = q.cycleWeekly || { calls: 0, tokens: 0, costUsd: 0 };

    pop.innerHTML = `
      <div class="lbg-up-head">
        <span class="lbg-up-model">${escHtml(modelName)}</span>
        <span class="lbg-up-badge">${escHtml(tierBadge)}</span>
      </div>
      <div class="lbg-up-grid">
        <div class="lbg-up-tile"><span class="k">Speed</span><span class="v" style="color:#68d4ff;">${d.tps != null ? `${d.tps.toFixed(1)} t/s` : '--'}</span></div>
        <div class="lbg-up-tile"><span class="k">TTFT</span><span class="v" style="color:#e2e8f0;">${d.ttft != null ? `${d.ttft.toFixed(1)}s` : '--'}</span></div>
        <div class="lbg-up-tile"><span class="k">Avg t/s</span><span class="v" style="color:#46f5c0;">${d.avgTps != null ? `${d.avgTps.toFixed(1)}` : '--'}</span></div>
        <div class="lbg-up-tile"><span class="k">Step Cost</span><span class="v" style="color:#ffe600;">${d.stepCost != null ? fmtUsd(d.stepCost) : '--'}</span></div>
      </div>

      ${ctx ? `
        <div class="lbg-up-bar-wrap">
          <div class="lbg-up-bar-head">
            <span>Context Window (${fmtTokensShort(ctx.totalTokens)} / ${fmtTokensShort(ctx.limitTokens)})</span>
            <span>${ctx.usedPct.toFixed(1)}%${d.cacheHitPct != null ? ` &bull; Cache ${d.cacheHitPct.toFixed(0)}%` : ''}</span>
          </div>
          <div class="lbg-up-bar"><div class="lbg-up-bar-fill" style="width:${ctxPct.toFixed(1)}%;background:${ctxColor};"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:10px;opacity:0.65;margin-top:3px;">
            <span>Tools ${fmtTokensShort(ctx.toolResultsTokens)}</span>
            <span>Msgs ${fmtTokensShort(ctx.messagesTokens)}</span>
            <span>Sys/MCP/Skills ${fmtTokensShort((ctx.systemToolsTokens || 0) + (ctx.mcpToolsTokens || 0) + (ctx.skillsTokens || 0))}</span>
          </div>
        </div>
      ` : ''}

      <div class="lbg-up-bar-wrap">
        <div class="lbg-up-bar-head">
          <span>5h Cycle (${c5.calls} calls &bull; ${fmtTokensShort(c5.tokens)} tok)</span>
          <span style="color:#c084fc;">${q.hasOfficial5h && q.official5hPct != null ? `Official ${Math.round(q.official5hPct)}%` : fmtUsd(c5.costUsd)}</span>
        </div>
      </div>

      <div class="lbg-up-bar-wrap">
        <div class="lbg-up-bar-head">
          <span>Weekly Tokens (${fmtTokensShort(cw.tokens)} / ${fmtTokensShort(q.weeklyTokenBudget)})</span>
          <span>${q.hasOfficialWeekly && q.officialWeeklyPct != null ? `Official ${Math.round(q.officialWeeklyPct)}%` : `${wkTokPct.toFixed(1)}%`}</span>
        </div>
        <div class="lbg-up-bar"><div class="lbg-up-bar-fill" style="width:${wkTokPct.toFixed(1)}%;background:linear-gradient(90deg,#38bdf8,#a855f7);"></div></div>
      </div>

      <div class="lbg-up-bar-wrap" style="margin-bottom:4px;">
        <div class="lbg-up-bar-head">
          <span>Weekly Cost (${fmtUsd(cw.costUsd)} / ${fmtUsd(q.weeklyCostBudget)}) &bull; Session ${d.sessionCost != null ? fmtUsd(d.sessionCost) : '--'}</span>
          <span>${wkCostPct.toFixed(1)}%</span>
        </div>
        <div class="lbg-up-bar"><div class="lbg-up-bar-fill" style="width:${wkCostPct.toFixed(1)}%;background:linear-gradient(90deg,#ff2a85,#ffe600);"></div></div>
      </div>

      ${q.note ? `<div class="lbg-up-note">${escHtml(q.note)}</div>` : ''}
    `;
    pop.classList.add('open');
  }

  let usageFetching = false;
  let switchNoticeVerified = false;

  async function pollUsageOnce(force = false) {
    if (document.hidden && !force) return;
    if (usageFetching && !force) return;
    const cfg = currentState && currentState.config;
    if (!hasAnyUsageConsumer(cfg)) return;
    if (typeof api.getUsage !== 'function') return;
    usageFetching = true;
    try {
      const res = await api.getUsage(force ? { force: true } : undefined);
      if (res && res.ok) {
        usageData = res;
        // Keep active account quotas in memory in sync with live telemetry
        if (res.quotas && Array.isArray(islandMenuAccounts) && islandMenuAccounts.length > 0) {
          const act = islandMenuAccounts.find((a) => a && a.isActive);
          if (act) {
            const g = (res.quotas.groups && res.quotas.groups.gemini) || null;
            const c = (res.quotas.groups && res.quotas.groups.claude) || null;
            act.quotas = {
              ...(act.quotas || {}),
              ...(g && g.remaining5hPct != null ? { gem5h: Math.round(g.remaining5hPct) } : (res.quotas.remaining5hPct != null ? { gem5h: Math.round(res.quotas.remaining5hPct) } : {})),
              ...(g && g.remainingWeeklyPct != null ? { gemWk: Math.round(g.remainingWeeklyPct) } : (res.quotas.remainingWeeklyPct != null ? { gemWk: Math.round(res.quotas.remainingWeeklyPct) } : {})),
              ...(g && g.reset5h ? { reset5h: g.reset5h } : (res.quotas.reset5h ? { reset5h: res.quotas.reset5h } : {})),
              ...(g && g.resetWeekly ? { resetWk: g.resetWeekly } : (res.quotas.resetWeekly ? { resetWk: res.quotas.resetWeekly } : {})),
              ...(c && c.remaining5hPct != null ? { claude5h: Math.round(c.remaining5hPct) } : {}),
              ...(c && c.remainingWeeklyPct != null ? { claudeWk: Math.round(c.remainingWeeklyPct) } : {}),
              ...(c && c.reset5h ? { claudeReset5h: c.reset5h } : {}),
              ...(c && c.resetWeekly ? { claudeResetWk: c.resetWeekly } : {}),
            };
          }
        }
        updateMaskVisuals();
        if (cfg.usageHud === true) renderUsageHud();
        renderInlineQuotaBar();
        if (cfg.inlineThoughtsEnabled !== false) void pollLiveThoughts(false);
        checkAutoProjectProfile(res.activeTitle || '');
        // Once language_server reports a real logged-in account, verify any pending account switch cleanly
        if (!switchNoticeVerified && res.account && (res.account.email || res.account.name) && typeof api.getAccounts === 'function') {
          switchNoticeVerified = true;
          void api.getAccounts().then((accRes) => {
            if (accRes && accRes.ok) {
              islandMenuAccounts = accRes.accounts || [];
              renderInlineQuotaBar();
              if (accRes.switchNotice && accRes.switchNotice.message) {
                showToast(accRes.switchNotice.message);
              }
            }
          }).catch(() => {});
        }
      }
    } catch {} finally {
      usageFetching = false;
    }
  }

  // --- Integrated Reasoning Effort Slider Runtime (1-click toggle + auto-update) ---
  async function syncEffortSliderRuntime(cfg) {
    if (!cfg) return;
    const wantOn = cfg.enabled !== false && cfg.effortSliderEnabled !== false;
    const wantMotion = cfg.effortMotion || 'full';
    const wantTicks = cfg.effortTicks || 'highlight';

    if (!wantOn) {
      if (window.__agCodexEffortSliderInstance && typeof window.__agCodexEffortSliderInstance.stop === 'function') {
        try { window.__agCodexEffortSliderInstance.stop(); } catch {}
      }
      effortActive = false;
      return;
    }

    if (!window.AntigravityCodexEffortSlider && (typeof api.executeEffortSlider === 'function' || typeof api.loadEffortSlider === 'function')) {
      if (!effortLoaded) {
        effortLoaded = true;
        try {
          window.__agCodexEffortSliderDisableAutoBoot = true;
          if (typeof api.executeEffortSlider === 'function') {
            let execRes = await api.executeEffortSlider();
            if ((!execRes || !execRes.ok) && typeof api.applyEffortUpdate === 'function') {
              await api.applyEffortUpdate({ force: true });
              execRes = await api.executeEffortSlider();
            }
            if (!execRes || !execRes.ok) effortLoaded = false;
          } else {
            let loaded = await api.loadEffortSlider();
            if ((!loaded || !loaded.ok || !loaded.code) && typeof api.applyEffortUpdate === 'function') {
              await api.applyEffortUpdate({ force: true });
              loaded = await api.loadEffortSlider();
            }
            if (loaded && loaded.ok && loaded.code) {
              (0, eval)(loaded.code);
            } else {
              effortLoaded = false;
            }
          }
        } catch (err) {
          effortLoaded = false;
          console.error('[LiquidGlassMiami] Effort Slider load error:', err);
        }
      }
    }

    const mod = window.AntigravityCodexEffortSlider;
    if (!mod) return;
    try {
      if (typeof mod.writeSettings === 'function') {
        const cur = typeof mod.readSettings === 'function' ? mod.readSettings(window) : {};
        if (cur.motion !== wantMotion || cur.ticks !== wantTicks) {
          mod.writeSettings({ motion: wantMotion, ticks: wantTicks }, window, { fromRemote: true });
        }
      }
      if (!window.__agCodexEffortSliderInstance && typeof mod.installCodexEffortSlider === 'function') {
        mod.installCodexEffortSlider({ document, window });
      }
      effortActive = Boolean(window.__agCodexEffortSliderInstance);
    } catch (err) {
      console.error('[LiquidGlassMiami] Effort Slider sync error:', err);
    }
  }

  async function runEffortUpdate(force = false) {
    if (typeof api.applyEffortUpdate !== 'function') {
      showToast('Run reapply.ps1 once to activate integrated Effort Slider');
      return;
    }
    if (effortUpdateBusy) return;
    effortUpdateBusy = true;
    showToast('Checking Effort Slider upstream release...');
    if (studioOpen) renderStudio();
    try {
      const res = await api.applyEffortUpdate({ force });
      if (!res || !res.ok) {
        showToast(`Effort Slider error: ${(res && res.error) || 'network'}`);
        return;
      }
      if (res.alreadyUpToDate && !force) {
        showToast(`Effort Slider up to date (v${res.version})`);
        return;
      }
      // Reload newly downloaded module cleanly in place
      if (window.__agCodexEffortSliderInstance && typeof window.__agCodexEffortSliderInstance.stop === 'function') {
        try { window.__agCodexEffortSliderInstance.stop(); } catch {}
      }
      delete window.AntigravityCodexEffortSlider;
      effortLoaded = false;
      effortActive = false;
      await syncEffortSliderRuntime(currentState && currentState.config);
      if (effortActive) {
        showToast(`Effort Slider updated to v${res.version}`);
      } else {
        showToast(`Effort Slider v${res.version} скачан, но не запустился — проверь консоль`);
      }
    } catch (err) {
      showToast(`Effort Slider error: ${String(err && err.message ? err.message : err)}`);
    } finally {
      effortUpdateBusy = false;
      if (studioOpen) renderStudio();
    }
  }

  let lastUsagePollTs = 0;
  function startUsagePolling() {
    if (usagePollTimer) clearInterval(usagePollTimer);
    void pollUsageOnce(true);
    // Fast bootstrap retries right after startup while language_server & React composer finish mounting
    for (const delayMs of [1200, 2800, 5200]) {
      setTimeout(() => {
        renderInlineQuotaBar();
        const q = usageData && usageData.quotas;
        if (!q || q.remaining5hPct == null || q.remainingWeeklyPct == null) {
          void pollUsageOnce(true);
        }
      }, delayMs);
    }
    lastUsagePollTs = Date.now();
    usagePollTimer = setInterval(() => {
      if (document.hidden) return;
      const cfg = currentState && currentState.config;
      if (!hasAnyUsageConsumer(cfg)) return;
      // Re-attach inline bar immediately if React remounted the composer footer
      if (cfg && cfg.inlineQuotaBar !== false && !document.getElementById('ag-lbg-inline-quota')) {
        renderInlineQuotaBar();
      }
      const q = usageData && usageData.quotas;
      const missingQuota = !q || q.remaining5hPct == null || q.remainingWeeklyPct == null;
      const idleMs = Date.now() - lastUserActivityTs;
      const minGap = missingQuota ? 2500 : (idleMs > 60000 ? 20000 : 4000);
      if (Date.now() - lastUsagePollTs < minGap) return;
      lastUsagePollTs = Date.now();
      void pollUsageOnce(missingQuota);
    }, 2500);
  }

  async function runCheckUpdate(notifyIfLatest = true) {
    if (typeof api.checkUpdate !== 'function') {
      showToast('Run reapply.ps1 once to activate Auto-Updater');
      return;
    }
    if (updateBusy) return;
    updateBusy = true;
    if (studioOpen) renderStudio();
    try {
      const st = await api.checkUpdate();
      updateStatus = st;
      renderUsageHud();
      if (st && st.ok) {
        if (st.updateAvailable) {
          showToast(`Update ready: v${st.remoteVersion} (${st.remoteShortSha})`);
        } else if (notifyIfLatest) {
          showToast(`Up to date (v${st.localVersion})`);
        }
      } else if (notifyIfLatest) {
        showToast(`Update check failed: ${(st && st.error) || 'network error'}`);
      }
    } catch (err) {
      if (notifyIfLatest) showToast(`Update check failed: ${String(err && err.message ? err.message : err)}`);
    } finally {
      updateBusy = false;
      if (studioOpen) renderStudio();
    }
  }

  async function runAutoUpdate(force = false) {
    if (typeof api.applyUpdate !== 'function') {
      showToast('Run reapply.ps1 once to activate Auto-Updater');
      return;
    }
    if (updateBusy) return;
    updateBusy = true;
    showToast('Downloading update from GitHub...');
    if (studioOpen) renderStudio();
    try {
      const res = await api.applyUpdate({ force });
      if (!res || !res.ok) {
        showToast(`Update failed: ${(res && res.error) || 'unknown error'}`);
        return;
      }
      if (res.alreadyUpToDate && !force) {
        showToast(`Already on latest v${res.version}`);
        return;
      }
      if (res.needsAsarPatch && typeof api.relaunchAndPatch === 'function') {
        const rep = await api.relaunchAndPatch();
        if (rep && rep.ok) {
          showToast(`Updated to v${res.version} — patching & restarting...`);
        } else {
          showToast(`Updated files to v${res.version}, but repatch failed: ${(rep && rep.error) || 'error'}`);
        }
      } else {
        showToast(`Updated to v${res.version} — reloading UI...`);
        setTimeout(() => window.location.reload(), 650);
      }
    } catch (err) {
      showToast(`Update failed: ${String(err && err.message ? err.message : err)}`);
    } finally {
      updateBusy = false;
      if (studioOpen) renderStudio();
    }
  }

  // --- Draggable Widget Engine (persists x/y, viewport-safe, supports top-bar Island dock & magnetic snap-back) ---
  function clampWidgetPos(x, y, w, h, allowTopBar = false) {
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const minY = allowTopBar ? 3 : 40;
    return {
      x: Math.max(8, Math.min(Math.max(8, vw - w - 8), Math.round(x))),
      y: Math.max(minY, Math.min(Math.max(minY, vh - h - 8), Math.round(y))),
    };
  }

  function applySavedPos(el, pos, allowTopBar = false) {
    if (!el || !pos || typeof pos.x !== 'number' || typeof pos.y !== 'number') return;
    const rect = el.getBoundingClientRect();
    const w = rect.width || 160;
    const h = rect.height || 36;
    const c = clampWidgetPos(pos.x, pos.y, w, h, allowTopBar);
    el.style.left = `${c.x}px`;
    el.style.top = `${c.y}px`;
    el.style.right = 'auto';
    el.style.bottom = 'auto';
  }

  function makeDraggable(el, posKey, onClick, handleSelector = null) {
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    let dragging = false;
    let moved = false;

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (handleSelector && (!(e.target instanceof HTMLElement) || !e.target.closest(handleSelector))) return;
      if (e.target instanceof HTMLElement && e.target.closest('button, input, .lbg-hm-seek')) {
        if (e.target.closest('button') !== el) return;
      }
      const rect = el.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      dragging = true;
      moved = false;
      try { el.setPointerCapture(e.pointerId); } catch {}
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 5) {
        moved = true;
        el.classList.add('dragging');
        if (el.classList.contains('island-mode')) el.classList.add('island-moved');
      }
      if (!moved) return;
      const rect = el.getBoundingClientRect();
      const allowTop = el.classList.contains('island-mode');
      const c = clampWidgetPos(origLeft + dx, origTop + dy, rect.width, rect.height, allowTop);
      el.style.left = `${c.x}px`;
      el.style.top = `${c.y}px`;
      el.style.right = 'auto';
      el.style.bottom = 'auto';
    });

    const finishDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('dragging');
      try { el.releasePointerCapture(e.pointerId); } catch {}
      if (moved) {
        const rect = el.getBoundingClientRect();
        const isIslandFab = posKey === 'fabPos' && el.classList.contains('island-mode');
        if (isIslandFab) {
          // Magnetic snap back to centered top-bar home if dropped near the top header (y <= 34)
          if (rect.top <= 34) {
            el.classList.remove('island-moved');
            el.style.left = '';
            el.style.top = '';
            el.style.right = '';
            el.style.bottom = '';
            void savePatch({ islandPos: null }, true);
            showToast('Dynamic Island: закреплён в шапке');
            lastIslandSmartCx = -1;
            scheduleIslandSmartCenter();
          } else {
            const pos = { x: Math.round(rect.left), y: Math.round(rect.top) };
            void savePatch({ islandPos: pos }, true);
          }
        } else {
          const pos = { x: Math.round(rect.left), y: Math.round(rect.top) };
          void savePatch({ [posKey]: pos }, true);
          if (studioOpen && posKey === 'fabPos' && !(currentState && currentState.config && currentState.config.studioPos)) {
            positionStudioNearFab();
          }
        }
      } else if (typeof onClick === 'function') {
        onClick(e);
      }
    };

    el.addEventListener('pointerup', finishDrag);
    el.addEventListener('pointercancel', finishDrag);
  }

  function positionStudioNearFab() {
    const st = document.getElementById(STUDIO_ID);
    const fab = document.getElementById(FAB_ID);
    if (!st || !fab) return;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const fr = fab.getBoundingClientRect();
    const sw = 392;
    const left = Math.max(12, Math.min(vw - sw - 12, fr.left + fr.width * 0.5 - sw * 0.5));
    const openAbove = fr.top > vh * 0.48;
    st.style.left = `${Math.round(left)}px`;
    st.style.right = 'auto';
    if (openAbove) {
      st.style.bottom = `${Math.max(16, Math.round(vh - fr.top + 10))}px`;
      st.style.top = 'auto';
    } else {
      st.style.top = `${Math.max(44, Math.round(fr.bottom + 10))}px`;
      st.style.bottom = 'auto';
    }
  }

  // --- Floating Draggable Spotify-Style Mini-Player ---
  function ensureMiniPlayer() {
    if (document.getElementById(MINI_PLAYER_ID)) return;
    const mp = document.createElement('div');
    mp.id = MINI_PLAYER_ID;
    document.body.appendChild(mp);
    makeDraggable(mp, 'playerPos', null);
    bindDropTarget(mp, true);
  }

  const MP_PLAY_SVG = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>';
  const MP_PAUSE_SVG = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>';

  function renderMiniPlayer() {
    const mp = document.getElementById(MINI_PLAYER_ID);
    if (!mp) return;
    const cfg = currentState && currentState.config;
    const show = Boolean(cfg && cfg.enabled && cfg.miniPlayerEnabled !== false && (ostPlaying || miniPlayerPinned));
    mp.classList.toggle('visible', show);
    if (!show) return;

    if (mp.dataset.built !== '1') {
      mp.dataset.built = '1';
      const eqBars = Array.from({ length: 10 }, () => '<span class="lbg-eq-bar"></span>').join('');
      mp.innerHTML = `
        <div class="lbg-mp-top">
          <div class="lbg-mp-disc" id="lbg-mp-disc">
            <img id="lbg-mp-mask" alt="" style="display:none;" />
          </div>
          <div class="lbg-mp-info">
            <div class="lbg-mp-title" id="lbg-mp-title"></div>
            <div class="lbg-mp-sub"><span id="lbg-mp-game">OST</span><span id="lbg-mp-muf-tag" style="color:#ff66b2;display:none;">MUFFLED</span></div>
          </div>
          <div class="lbg-mp-eq">${eqBars}</div>
          <button class="lbg-mp-btn" id="lbg-mp-play" title="Play / Pause">${MP_PLAY_SVG}</button>
        </div>
        <div class="lbg-mp-extra">
          <div class="lbg-hm-seek" id="lbg-mp-scrub" title="Drag or click to seek">
            <div class="lbg-hm-seek-rail">
              <div class="lbg-hm-seek-fill" id="lbg-mp-fill" style="width:0%;"></div>
              <div class="lbg-hm-seek-thumb" id="lbg-mp-thumb" style="left:0%;"></div>
            </div>
          </div>
          <div class="lbg-mp-times"><span id="lbg-mp-cur">0:00</span><span id="lbg-mp-dur">0:00</span></div>
          <div class="lbg-mp-ctrls">
            <button class="lbg-mp-btn" id="lbg-mp-prev" title="Previous"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,20 9,12 19,4"/><rect x="5" y="4" width="2.5" height="16"/></svg></button>
            <button class="lbg-mp-btn" id="lbg-mp-next" title="Next"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16"/></svg></button>
            <button class="lbg-mp-btn" id="lbg-mp-loop" title="Loop 1 Track">1x</button>
            <button class="lbg-mp-btn" id="lbg-mp-shuf" title="Shuffle">Shuf</button>
            <button class="lbg-mp-btn" id="lbg-mp-muf" title="Club Low-Pass">Club</button>
            <button class="lbg-mp-btn" id="lbg-mp-hide" title="Hide Mini-Player">&times;</button>
          </div>
        </div>
      `;
      mp.querySelector('#lbg-mp-play')?.addEventListener('click', (e) => { e.stopPropagation(); ostTogglePlay(); });
      mp.querySelector('#lbg-mp-prev')?.addEventListener('click', (e) => { e.stopPropagation(); ostStepTrack(-1); });
      mp.querySelector('#lbg-mp-next')?.addEventListener('click', (e) => { e.stopPropagation(); ostStepTrack(1); });
      mp.querySelector('#lbg-mp-loop')?.addEventListener('click', (e) => { e.stopPropagation(); ostToggleRepeatOne(); });
      mp.querySelector('#lbg-mp-shuf')?.addEventListener('click', (e) => { e.stopPropagation(); ostToggleShuffle(); });
      mp.querySelector('#lbg-mp-muf')?.addEventListener('click', (e) => { e.stopPropagation(); ostToggleMuffle(); });
      mp.querySelector('#lbg-mp-hide')?.addEventListener('click', (e) => {
        e.stopPropagation();
        miniPlayerPinned = false;
        void savePatch({ miniPlayerPinned: false }, true);
        mp.classList.remove('visible');
      });
      bindHotlineSeek(mp.querySelector('#lbg-mp-scrub'));
    }

    const tracks = getOstTracks();
    const track = tracks[ostTrackIdx] || { title: 'Hotline Miami OST', game: 'OST' };
    const maskKey = (cfg && cfg.hmMask) || 'richard';
    const maskSrc = getHmSprite(`mask_${maskKey}`);
    const ostClock = getOstClockState();
    const curT = fmtClock(ostClock.cur);
    const durT = fmtClock(ostClock.dur);
    const pct = ostClock.pct;
    const isEffMuffled = Boolean(ostMuffled || ostBlurMuffled || ostFocusMuffled);

    const discEl = mp.querySelector('#lbg-mp-disc');
    if (discEl) discEl.classList.toggle('spinning', Boolean(ostPlaying));
    const maskImg = mp.querySelector('#lbg-mp-mask');
    if (maskImg instanceof HTMLImageElement) {
      if (maskSrc) {
        if (maskImg.dataset.mkey !== maskKey) {
          maskImg.dataset.mkey = maskKey;
          maskImg.src = maskSrc;
        }
        maskImg.style.display = '';
      } else {
        maskImg.style.display = 'none';
      }
    }
    const titleEl = mp.querySelector('#lbg-mp-title');
    if (titleEl && titleEl.textContent !== track.title) titleEl.textContent = track.title;
    const gameEl = mp.querySelector('#lbg-mp-game');
    const gameTxt = track.game || 'OST';
    if (gameEl && gameEl.textContent !== gameTxt) gameEl.textContent = gameTxt;
    const mufTag = mp.querySelector('#lbg-mp-muf-tag');
    if (mufTag instanceof HTMLElement) mufTag.style.display = isEffMuffled ? '' : 'none';

    const playBtn = mp.querySelector('#lbg-mp-play');
    if (playBtn) {
      playBtn.classList.toggle('on', Boolean(ostPlaying));
      const wantMode = ostPlaying ? 'pause' : 'play';
      if (playBtn.dataset.icon !== wantMode) {
        playBtn.dataset.icon = wantMode;
        playBtn.innerHTML = ostPlaying ? MP_PAUSE_SVG : MP_PLAY_SVG;
      }
    }
    const loopBtn = mp.querySelector('#lbg-mp-loop');
    if (loopBtn) loopBtn.classList.toggle('on', Boolean(ostRepeatOne));
    const shufBtn = mp.querySelector('#lbg-mp-shuf');
    if (shufBtn) shufBtn.classList.toggle('on', Boolean(ostShuffle));
    const mufBtn = mp.querySelector('#lbg-mp-muf');
    if (mufBtn) mufBtn.classList.toggle('on', Boolean(ostMuffled));

    if (!ostScrubbing) {
      const fill = mp.querySelector('#lbg-mp-fill');
      const thumb = mp.querySelector('#lbg-mp-thumb');
      const curEl = mp.querySelector('#lbg-mp-cur');
      const durEl = mp.querySelector('#lbg-mp-dur');
      if (fill instanceof HTMLElement) fill.style.width = `${pct.toFixed(1)}%`;
      if (thumb instanceof HTMLElement) thumb.style.left = `${pct.toFixed(1)}%`;
      if (curEl && curEl.textContent !== curT) curEl.textContent = curT;
      if (durEl && durEl.textContent !== durT) durEl.textContent = durT;
    }
  }

  // --- Native Frameless Human Thoughts & Live Actions Stream ---
  const HM_LIVE_TITLES = [
    'Думаю...',
    'Разбираюсь...',
    'Ковыряю код...',
    'Смотрю, что к чему...',
    'Прикидываю ход...',
  ];
  const HM_DONE_TITLES = [
    'Ход мыслей',
    'Что делал',
    'Разобрался',
    'Готово',
  ];
  let thoughtTurnCallsignKey = '';
  let thoughtTurnCallsignIdx = 0;
  let thoughtLastRenderedSig = '';
  let thoughtTypeTimer = null;

  function getActiveConvId() {
    const m = String(window.location.pathname || '').match(/\/c\/([a-zA-Z0-9_-]{8,80})/);
    return m ? m[1] : '';
  }

  // Safe clause-level introductory boilerplate cleanup ONLY (zero stem/noun swaps that break Russian case/gender agreement)
  const RU_HUMAN_RULES = [
    [/(?:^|(?<=[.!?]\s+))следует отметить,?\s*что\s+/gi, ''],
    [/(?:^|(?<=[.!?]\s+))важно отметить,?\s*что\s+/gi, ''],
    [/(?:^|(?<=[.!?]\s+))необходимо отметить,?\s*что\s+/gi, ''],
    [/(?:^|(?<=[.!?]\s+))стоит отметить,?\s*что\s+/gi, ''],
    [/(?:^|(?<=[.!?]\s+))обратите внимание,?\s*что\s+/gi, ''],
    [/\bв настоящее время\b/gi, 'сейчас'],
    [/\bна данный момент\b/gi, 'сейчас'],
    [/\bс целью обеспечения\b/gi, 'чтобы обеспечить'],
    [/\bдля обеспечения\b/gi, 'чтобы обеспечить'],
    [/\bс целью\b/gi, 'чтобы'],
    [/\bв результате чего\b/gi, 'из-за чего'],
  ];

  const TH_ACT_SVG = {
    read: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    edit: '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
    write: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>',
    cmd: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    web: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    check: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  };

  function humanizeActionPill(act, wantRu = true) {
    const kind = (act && act.kind) || 'read';
    let verb = String((act && act.verb) || '');
    let target = String((act && act.target) || '').trim();
    if (!wantRu) {
      return { verb: String((act && (act.rawVerb || act.verb)) || ''), target: String((act && (act.rawTarget || act.target)) || '').trim() };
    }
    if (kind === 'cmd') {
      const rawLow = String((act && (act.rawTarget || act.target)) || '').toLowerCase();
      if (/node --check|py_compile|parsefile/.test(rawLow)) return { verb: 'Проверяю', target: 'синтаксис кода' };
      if (/repatch|reapply|asar/.test(rawLow)) return { verb: 'Патчу', target: 'app.asar' };

      // If main_hook already extracted a 1st-person Russian verb (e.g. "Синхронизирую"), trust it and never double-prepend "Выполняю"
      if (verb && verb !== 'Запуск' && verb !== 'Команда') {
        return { verb, target };
      }

      // Fallback: if target starts with a Russian verb/imperative, split cleanly instead of doubling verbs
      const ruLead = target.match(/^(Провер(?:яю|ить|ьте|ка)|Ищу|Найти|Найдите|Поиск|Смотрю|Показать|Покажите|Читаю|Прочитать|Запускаю|Запустить|Запустите|Выполн(?:яю|ить|ите)|Сравни(?:ваю|ть)|Обнов(?:ляю|ить)|Удаляю|Удалить|Патчу)\s+(.+)$/i);
      const ruFirstPerson = !ruLead ? target.match(/^([А-ЯЁа-яё]{3,22}(?:ю|у|юсь|усь))\s+(.+)$/i) : null;
      if (ruLead) {
        const w = ruLead[1].toLowerCase();
        if (/^провер/.test(w)) verb = 'Проверяю';
        else if (/^(ищу|найт|найд|поиск)/.test(w)) verb = 'Ищу';
        else if (/^(смотр|показ|чита|прочит)/.test(w)) verb = 'Смотрю';
        else if (/^(запуск|запуст)/.test(w)) verb = 'Запускаю';
        else if (/^обнов/.test(w)) verb = 'Обновляю';
        else if (/^удал/.test(w)) verb = 'Удаляю';
        else if (/^патч/.test(w)) verb = 'Патчу';
        else verb = 'Выполняю';
        target = ruLead[2].trim();
      } else if (ruFirstPerson) {
        const w = ruFirstPerson[1];
        verb = w[0].toUpperCase() + w.slice(1).toLowerCase();
        target = ruFirstPerson[2].trim();
      } else if (/^(locate|find|search)\b/i.test(target)) {
        verb = 'Ищу';
        target = target.replace(/^(locate|find|search)\s+/i, '');
      } else if (/^(verify|check|inspect|probe|test)\b/i.test(target)) {
        verb = 'Проверяю';
        target = target.replace(/^(verify|check|inspect|probe|test)\s+/i, '');
      } else if (/^(read|list|show)\b/i.test(target)) {
        verb = 'Смотрю';
        target = target.replace(/^(read|list|show)\s+/i, '');
      } else if (/^(schedule|run|execute|launch)\b/i.test(target)) {
        verb = 'Запускаю';
        target = target.replace(/^(schedule|run|execute|launch)\s+/i, '');
      } else if (verb === 'Запуск' || verb === 'Команда') {
        verb = 'Выполняю';
      }
    }
    return { verb, target };
  }

  function sentenceWordSet(s) {
    return new Set(
      String(s || '')
        .toLowerCase()
        .replace(/[^a-zа-яё0-9]+/gi, ' ')
        .trim()
        .split(/\s+/)
        .filter((w) => w.length >= 4)
    );
  }

  function isNearDupSentence(aSet, bSet) {
    if (aSet.size < 3 || bSet.size < 3) return false;
    let inter = 0;
    for (const w of aSet) {
      if (bSet.has(w)) inter++;
    }
    const union = aSet.size + bSet.size - inter;
    return union > 0 && (inter / union) >= 0.44;
  }

  function humanizeDialogueText(raw, isRu = true) {
    let s = String(raw || '')
      .replace(/\r\n/g, '\n')
      .replace(/\n{2,}/g, '\n')
      .replace(/\s+/g, ' ')
      .trim();
    if (!s) return '';

    if (isRu) {
      for (const [rx, rep] of RU_HUMAN_RULES) {
        s = s.replace(rx, rep);
      }
      s = s
        .replace(/\s+([,.:;!?])/g, '$1')
        .replace(/\s{2,}/g, ' ')
        .trim()
        .replace(/^Я\s+(?=[а-яё]+(?:ю|ем)\b)/i, '');
      if (s.length > 0) {
        s = s[0].toUpperCase() + s.slice(1);
      }
    }

    // Keep thoughts crisp and plain-human: up to 2 short sentences (max ~170 chars)
    const rawSents = s.split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter((x) => x.length >= 5);
    if (rawSents.length <= 1) {
      return s.length > 175 ? `${s.slice(0, 172).replace(/\s+\S*$/, '')}…` : s;
    }

    const kept = [];
    const keptSets = [];
    let totalLen = 0;
    for (const sent of rawSents) {
      const ws = sentenceWordSet(sent);
      if (keptSets.some((prev) => isNearDupSentence(ws, prev))) continue;
      if (kept.length > 0 && totalLen + sent.length > 175) break;
      kept.push(sent);
      keptSets.push(ws);
      totalLen += sent.length;
      if (kept.length >= 2) break;
    }
    const joined = kept.join(' ');
    return joined.length > 180 ? `${joined.slice(0, 177).replace(/\s+\S*$/, '')}…` : joined;
  }

  function highlightInlineTokens(escapedStr) {
    // Single-pass selective highlighter: underlines ONLY interesting words (files, bugs, fixes, numbers/quotas), never the whole line!
    const RX = new RegExp(
      [
        '(?<file>(?:[a-zA-Z_][\\w-]*\\.(?:js|mjs|py|ps1|json|asar|css|html|ts|exe|log))|Ctrl\\+[A-Z]|reload\\.trigger|app\\.asar)',
        '(?<err>(?:^|(?<=[^а-яёa-z0-9_]))(?:баг[а-яё]*|ошибк[а-яё]*|косяк[а-яё]*|сбо[йяею][а-яё]*|слома[а-яё]*|таймаут[а-яё]*|обрыв[а-яё]*|проблем[а-яё]*|крив[а-яё]*|протух[а-яё]*|отвалил[а-яё]*|зависл[а-яё]*|timeout|error|bug)(?=$|[^а-яёa-z0-9_]))',
        '(?<ok>(?:^|(?<=[^а-яёa-z0-9_]))(?:починил[а-яё]*|исправ[а-яё]*|фикс[а-яё]*|наш[её]л[а-яё]*|готов[а-яё]*|работает|обновил[а-яё]*|добавил[а-яё]*|убрал[а-яё]*|чист[а-яё]*|fixed|ready)(?=$|[^а-яёa-z0-9_]))',
        '(?<num>(?:\\d+(?:\\.\\d+)?%|\\d+(?:\\.\\d+)?(?:ms|мс|сек|мин|px|fps|Hz)|(?:^|(?<=[^а-яёa-z0-9_]))(?:5h|wk|ULTRA|PRO|FREE|TEAMS|HUD|SVG|API|квот[а-яё]*|подписк[а-яё]*|аккаунт[а-яё]*)(?=$|[^а-яёa-z0-9_])))',
      ].join('|'),
      'gi'
    );
    return escapedStr.replace(RX, (match, ...rest) => {
      const groups = rest[rest.length - 1] || {};
      if (groups.file) return `<span class="lbg-th-w file">${match}</span>`;
      if (groups.err) return `<span class="lbg-th-w err">${match}</span>`;
      if (groups.ok) return `<span class="lbg-th-w ok">${match}</span>`;
      if (groups.num) return `<span class="lbg-th-w num">${match}</span>`;
      return match;
    });
  }

  function formatDialogueHtml(humanText, showCursor = false) {
    const clean = String(humanText || '').trim();
    const safe = highlightInlineTokens(escHtml(clean));
    return `${safe}${showCursor ? '<span class="lbg-th-cursor"></span>' : ''}`;
  }

  function animateLatestDialogueText(el, fullText, isLive) {
    clearInterval(thoughtTypeTimer);
    if (!el || !fullText) return;
    if (fullText.length <= 24) {
      el.innerHTML = formatDialogueHtml(fullText, isLive);
      return;
    }
    const words = fullText.split(/(\s+)/);
    let idx = Math.max(1, Math.floor(words.length * 0.25));
    const stepSize = Math.max(2, Math.ceil(words.length / 20));
    const paint = () => {
      if (!el.isConnected) {
        clearInterval(thoughtTypeTimer);
        thoughtTypeTimer = 0;
        return;
      }
      if (document.hidden) return;
      const done = idx >= words.length;
      if (done) {
        clearInterval(thoughtTypeTimer);
        thoughtTypeTimer = 0;
        el.innerHTML = formatDialogueHtml(fullText, isLive);
        return;
      }
      const slice = words.slice(0, idx).join('');
      el.innerHTML = formatDialogueHtml(slice, true);
      idx += stepSize;
    };
    paint();
    thoughtTypeTimer = setInterval(paint, 24);
  }

  let thoughtTimerInterval = 0;

  function stopThoughtTimers() {
    if (thoughtTypeTimer) { clearInterval(thoughtTypeTimer); thoughtTypeTimer = 0; }
    if (thoughtTimerInterval) { clearInterval(thoughtTimerInterval); thoughtTimerInterval = 0; }
  }

  function syncThoughtLiveTimer(box, isLive, startedAtMs, finalDur) {
    const timerEl = box && box.querySelector('#lbg-th-timer');
    if (!timerEl) return;
    if (isLive) {
      timerEl.classList.remove('done');
      const renderTick = () => {
        if (document.hidden) return;
        const b = document.getElementById(CHAT_THOUGHTS_ID);
        if (!b || b.dataset.live !== '1') {
          if (thoughtTimerInterval) { clearInterval(thoughtTimerInterval); thoughtTimerInterval = 0; }
          return;
        }
        const tEl = b.querySelector('#lbg-th-timer');
        if (!tEl) return;
        const stMs = Number(b.dataset.startedAt || 0) || Date.now();
        const sec = Math.max(0.1, (Date.now() - stMs) / 1000);
        tEl.textContent = sec >= 60 ? `${Math.floor(sec / 60)}m ${(sec % 60).toFixed(1)}s` : `${sec.toFixed(1)}s`;
      };
      renderTick();
      if (!thoughtTimerInterval) thoughtTimerInterval = setInterval(renderTick, 100);
    } else {
      if (thoughtTimerInterval) { clearInterval(thoughtTimerInterval); thoughtTimerInterval = 0; }
      timerEl.classList.add('done');
      timerEl.textContent = finalDur || (box.dataset.finalDur || '');
    }
  }

  function playOneShotAnimClass(el, cls, targetImg = null, onDone = null) {
    if (!el) return;
    el.classList.remove('react-err', 'react-win', 'glitch');
    void el.offsetWidth;
    el.classList.add(cls);
    const listenNode = targetImg || el.querySelector('img') || el;
    let finished = false;
    const cleanup = () => {
      if (finished) return;
      finished = true;
      listenNode.removeEventListener('animationend', cleanup);
      el.classList.remove(cls);
      if (typeof onDone === 'function') onDone();
    };
    listenNode.addEventListener('animationend', cleanup, { once: true });
    setTimeout(cleanup, 1200);
  }

  function hideActionTooltip() {
    const tip = document.getElementById('ag-lbg-act-tip');
    if (tip) tip.classList.remove('open');
  }

  function ensureActionTooltip() {
    let tip = document.getElementById('ag-lbg-act-tip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'ag-lbg-act-tip';
      document.body.appendChild(tip);
    }
    return tip;
  }

  function bindActionPillTooltip(pill) {
    pill.addEventListener('mouseenter', () => {
      const tip = ensureActionTooltip();
      const verb = pill.getAttribute('data-act-verb') || 'Действие';
      const detail = pill.getAttribute('data-act-detail') || '';
      if (!detail) return;
      tip.innerHTML = `<div class="lbg-at-head">${escHtml(verb)}</div><div class="lbg-at-body">${escHtml(detail)}</div><div class="lbg-at-hint">Клик — скопировать</div>`;
      const r = pill.getBoundingClientRect();
      const tipH = Math.max(48, tip.offsetHeight || 64);
      const tipW = Math.min(360, Math.max(180, tip.offsetWidth || 280));
      tip.style.left = `${Math.max(10, Math.min(window.innerWidth - tipW - 12, Math.round(r.left)))}px`;
      const topPos = r.top > tipH + 18 ? Math.round(r.top - tipH - 8) : Math.round(r.bottom + 8);
      tip.style.top = `${Math.max(10, Math.min(window.innerHeight - tipH - 10, topPos))}px`;
      tip.classList.add('open');
    });
    pill.addEventListener('pointermove', (ev) => {
      const r = pill.getBoundingClientRect();
      if (!r.width || !r.height) return;
      pill.style.setProperty('--ax', `${(ev.clientX - r.left).toFixed(1)}px`);
      pill.style.setProperty('--ay', `${(ev.clientY - r.top).toFixed(1)}px`);
    });
    pill.addEventListener('mouseleave', hideActionTooltip);
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      const detail = pill.getAttribute('data-act-detail') || '';
      if (detail && navigator.clipboard && navigator.clipboard.writeText) {
        void navigator.clipboard.writeText(detail)
          .then(() => showToast('Скопировано в буфер'))
          .catch(() => showToast('Не удалось скопировать в буфер'));
      }
    });
  }

  function triggerAnalogGlitch() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.analogOptics === false || document.hidden) return;
    const vhs = document.getElementById('ag-lbg-hm-vhs');
    if (!vhs || vhs.classList.contains('active')) return;
    vhs.classList.remove('analog-snap');
    void vhs.offsetWidth;
    vhs.classList.add('analog-snap');
    vhs.addEventListener('animationend', () => vhs.classList.remove('analog-snap'), { once: true });
    setTimeout(() => vhs.classList.remove('analog-snap'), 280);
  }

  function applyMaskPreset(maskKey, opts = {}) {
    const m = HOTLINE_MASKS[maskKey];
    if (!m) return;
    const isRoulette = Boolean(opts && opts.roulette);
    if (!isRoulette) {
      triggerAnalogGlitch();
      if (m.selectSfx) playGameSfx(m.selectSfx, 0.45, 1.0, 0);
      else playKeySound('ui');
    }
    const patch = {
      hmMask: maskKey,
      preset: m.preset,
      trailMode: m.trailMode,
      hmScanlines: Boolean(m.scanlines),
      hotlineSway: m.hotlineSway !== false,
      hmTextJitter: m.hmTextJitter !== false,
      chaosMode: m.chaosMode !== false,
      enabled: true,
    };
    if (m.soundPack) patch.soundPack = m.soundPack;
    void savePatch(patch, true).then((ok) => {
      if (ok) {
        if (typeof syncIslandMenuMaskSelection === 'function') syncIslandMenuMaskSelection(maskKey);
        else if (typeof renderIslandAccountMenu === 'function') renderIslandAccountMenu();
        if (isRoulette) {
          triggerVhsSwitch(`ROULETTE: ${m.label}`);
          if (m.selectSfx) playGameSfx(m.selectSfx, 0.55, 1.0, 0);
          showMascotWhisper(`РУЛЕТКА: ${m.label.toUpperCase()}`, 2600);
          if (ostPlaying) {
            const tracks = getOstTracks();
            if (tracks.length > 1) ostPlayIndex(Math.floor(Math.random() * tracks.length), true);
          }
        } else {
          applyBoundTrackForMask(maskKey);
          showMascotWhisper(`${m.label.toUpperCase()} // ${m.role}`, 2400);
        }
        updateOstMediaSession();
      }
    });
  }

  let thoughtLiveExpiryTimer = 0;

  function renderInlineChatThoughts() {
    if (document.hidden) return;
    const cfg = currentState && currentState.config;
    const existing = document.getElementById(CHAT_THOUGHTS_ID);
    if (!cfg || !cfg.enabled || cfg.inlineThoughtsEnabled === false) {
      stopThoughtTimers();
      hideActionTooltip();
      if (existing) existing.remove();
      return;
    }
    const data = liveThoughtsData;
    if (!data || !data.ok || !Array.isArray(data.thoughts) || data.thoughts.length === 0) {
      stopThoughtTimers();
      hideActionTooltip();
      if (existing) existing.remove();
      return;
    }

    const responses = document.querySelectorAll('[data-testid="agent-response"]');
    const targetResp = responses.length > 0 ? responses[responses.length - 1] : null;
    if (!targetResp) return;

    const stepList = targetResp.querySelector('[data-step-list="true"]') || targetResp;
    const wantRu = cfg.inlineThoughtsRu !== false;
    const workedBtn = targetResp.querySelector('[data-testid="worked-for-collapsible"]');
    const workedTxt = String((workedBtn && workedBtn.textContent) || '').trim();
    const composerRoot = document.querySelector('.ag-lbg-composer-card, .surface-composer-card');
    const hasStopBtn = Boolean(
      composerRoot && composerRoot.querySelector('button[aria-label*="Stop" i], button[aria-label*="Cancel" i], [data-testid*="stop" i]')
    );
    let hasRunningTool = Boolean(targetResp.querySelector('[data-ag-lbg-working="1"]'));
    if (!hasRunningTool) {
      const tgs = targetResp.querySelectorAll('[data-testid="tool-group-collapsible"]');
      for (const tg of tgs) {
        if (/^\s*running\b/i.test((tg.textContent || '').trim())) { hasRunningTool = true; break; }
      }
    }
    // Check ONLY turn-end feedback buttons (exclude code-block Copy buttons that appear mid-stream!)
    const hasTurnFooter = Boolean(
      targetResp.querySelector('button[aria-label*="good" i], button[aria-label*="bad" i], button[aria-label*="thumbs" i]')
    );
    const ageSinceUpdateMs = Date.now() - Number(data.updatedAt || 0);
    const freshTranscript = ageSinceUpdateMs >= 0 && ageSinceUpdateMs < 9000;
    const isFinishedTurn = !hasStopBtn && !hasRunningTool && (
      data.turnDone === true ||
      hasTurnFooter ||
      (/^worked for\s+/i.test(workedTxt) && !freshTranscript)
    );
    const isLive = !isFinishedTurn && Boolean(
      hasStopBtn ||
      hasRunningTool ||
      (data.turnDone !== true && freshTranscript)
    );
    clearTimeout(thoughtLiveExpiryTimer);
    if (isLive && freshTranscript && !hasStopBtn && !hasRunningTool) {
      thoughtLiveExpiryTimer = setTimeout(() => renderInlineChatThoughts(), Math.max(400, 9150 - ageSinceUpdateMs));
    }
    const isCollapsed = thoughtCollapsedTurn === data.turnKey;

    if (thoughtTurnCallsignKey !== data.turnKey) {
      thoughtTurnCallsignKey = data.turnKey;
      thoughtTurnCallsignIdx = Math.floor(Math.random() * HM_LIVE_TITLES.length);
    }

    let box = existing;
    if (!box) {
      box = document.createElement('div');
      box.id = CHAT_THOUGHTS_ID;
      box.dataset.lbgOwned = '1';
    }

    // Mount right below the "Worked for ..." header row inside the latest agent-response
    const anchor = workedBtn ? (workedBtn.closest('div.relative') || workedBtn.parentElement) : null;
    if (anchor && anchor.parentElement === stepList) {
      if (box.previousElementSibling !== anchor) {
        anchor.insertAdjacentElement('afterend', box);
      }
    } else if (box.parentElement !== stepList) {
      stepList.insertBefore(box, stepList.firstChild);
    }

    box.classList.toggle('collapsed', isCollapsed);
    box.classList.toggle('is-live', isLive);
    box.classList.toggle('rainbow-on', cfg.thoughtsRainbow !== false);

    const baseMaskKey = (cfg && cfg.hmMask) || 'richard';
    const rawActs = Array.isArray(data.actions) ? data.actions : [];
    // Derive active phase/mask from the TRUE latest action BEFORE deduplication!
    const trueLastAct = rawActs.length > 0 ? rawActs[rawActs.length - 1] : null;
    const acts = [];
    for (const raw of rawActs) {
      if (!raw) continue;
      const key = `${raw.kind}:${raw.rawTarget || raw.target}`;
      const existingIdx = acts.findIndex((x) => `${x.kind}:${x.rawTarget || x.target}` === key);
      if (existingIdx >= 0) acts.splice(existingIdx, 1);
      acts.push({ ...raw });
    }
    const lastAct = trueLastAct || (acts.length > 0 ? acts[acts.length - 1] : null);
    const ACTION_MASK_MAP = {
      read: 'rasmus',
      edit: 'tony',
      write: 'richard',
      cmd: 'biker',
      web: 'aubrey',
    };
    const maskKey = (isLive && lastAct && ACTION_MASK_MAP[lastAct.kind]) ? ACTION_MASK_MAP[lastAct.kind] : baseMaskKey;
    const maskObj = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
    const maskSrc = getHmSprite(`mask_${maskKey}`) || getHmSprite(`mask_${baseMaskKey}`);
    const callsign = isLive
      ? HM_LIVE_TITLES[thoughtTurnCallsignIdx % HM_LIVE_TITLES.length]
      : HM_DONE_TITLES[thoughtTurnCallsignIdx % HM_DONE_TITLES.length];
    const phaseKind = (lastAct && lastAct.kind) || 'think';
    const curErrCount = Number(data.errorCount || 0);
    const turnStartedAt = Number(data.startedAt || 0) || Date.now();

    const visibleSlice = data.thoughts.slice(-3);
    const startOffset = data.thoughts.length - visibleSlice.length;
    const lastIdx = visibleSlice.length - 1;
    const processed = visibleSlice.map((th) => humanizeDialogueText(wantRu ? (th.ru || th.original) : th.original, wantRu));

    const allTxtSig = processed.join('\x1f');
    const actSig = acts.map((a) => `${a.kind}:${a.verb || ''}:${a.target}:${a.detail || ''}`).join(',');
    const sig = `${data.turnKey}|${data.thoughts.length}|${wantRu ? 'ru' : 'en'}|${isLive ? '1' : '0'}|${maskKey}|${curErrCount}|${actSig}|${allTxtSig}`;

    // Build shell ONCE so updates NEVER flash or reset running CSS animations!
    const isFreshBox = box.dataset.built !== '1';
    if (isFreshBox) {
      box.dataset.built = '1';
      box.innerHTML = `<div class="lbg-th-head" id="lbg-th-toggle"><div class="lbg-th-left"><div class="lbg-th-portrait" id="lbg-th-portrait" title="Клик — глитч маски"></div><div class="lbg-th-idcol"><div class="lbg-th-callsign-row"><span class="lbg-th-dot" id="lbg-th-dot"></span><span class="lbg-th-title" id="lbg-th-title"></span><span class="lbg-th-timer" id="lbg-th-timer"></span><span class="lbg-th-stamp" id="lbg-th-stamp"></span><span class="lbg-th-meta" id="lbg-th-meta"></span></div></div></div><span class="lbg-th-ctrls"><button class="lbg-th-lang" id="lbg-th-lang" title="Переключить RU / EN"></button><span class="lbg-th-chev">&#9662;</span></span></div><div class="lbg-th-phasebar" id="lbg-th-phasebar"><i></i></div><div class="lbg-th-wrap"><div class="lbg-th-content"><div class="lbg-th-actions" id="lbg-th-actions"></div><div class="lbg-th-body" id="lbg-th-body"><div class="lbg-th-items" id="lbg-th-items"></div></div></div></div>`;
      box.querySelector('#lbg-th-portrait')?.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        const p = box.querySelector('#lbg-th-portrait');
        if (p) playOneShotAnimClass(p, 'glitch');
      });
      box.querySelector('#lbg-th-toggle')?.addEventListener('click', (e) => {
        if (e.target instanceof HTMLElement && e.target.closest('#lbg-th-lang, #lbg-th-portrait')) return;
        playKeySound('ui');
        hideActionTooltip();
        const tk = box.dataset.turnKey || '';
        thoughtCollapsedTurn = (thoughtCollapsedTurn === tk) ? null : tk;
        box.classList.toggle('collapsed', thoughtCollapsedTurn === tk);
      });
      box.querySelector('#lbg-th-lang')?.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        const curCfg = currentState && currentState.config;
        const nextRu = curCfg ? curCfg.inlineThoughtsRu === false : true;
        void savePatch({ inlineThoughtsRu: nextRu }, true).then(() => { void pollLiveThoughts(true); });
      });
    }

    // Sharp HUD contrast: LIVE neon contour while working -> instant COOL matte glass on stop
    const wasAgentLive = document.documentElement.classList.contains('ag-lbg-agent-live');
    document.documentElement.classList.toggle('ag-lbg-agent-live', isLive);
    document.documentElement.classList.toggle('ag-lbg-agent-cool', !isLive && isFinishedTurn);
    if (!wasAgentLive && isLive) {
      triggerAnalogGlitch();
      triggerIslandEvent('launch');
    }
    const latestActTarget = lastAct ? (lastAct.target || lastAct.rawTarget || '') : '';
    setIslandLivePhase(phaseKind, isLive, latestActTarget, acts.length);

    // Track live combo stopwatch state BEFORE stamp so durMatchNow is initialized!
    box.dataset.live = isLive ? '1' : '0';
    box.dataset.startedAt = String(turnStartedAt);
    const durMatchNow = workedTxt.match(/worked for\s+([0-9]+(?:\.[0-9]+)?\s*[a-z]+)/i);
    if (durMatchNow) box.dataset.finalDur = durMatchNow[1];
    else if (isLive) delete box.dataset.finalDur;
    const showStamp = !isLive && isFinishedTurn;
    syncThoughtLiveTimer(box, isLive, turnStartedAt, showStamp ? '' : (durMatchNow ? durMatchNow[1] : ''));

    // HM end-of-level stamp on stop ("CLEAR // 54s [S]" or "ERR // N")
    const stampEl = box.querySelector('#lbg-th-stamp');
    if (stampEl) {
      stampEl.classList.toggle('show', showStamp);
      if (showStamp) {
        const isErrStamp = curErrCount > 0;
        stampEl.classList.toggle('err', isErrStamp);
        const durShort = (durMatchNow && durMatchNow[1]) || box.dataset.finalDur || (acts.length > 0 ? `${acts.length} OPS` : 'DONE');
        const baseTxt = isErrStamp ? `ERR // ${curErrCount}` : `CLEAR // ${durShort}`;
        let rankHtml = '';
        if (cfg.hmRankGrade !== false && (acts.length >= 2 || isErrStamp)) {
          let rCode = 'A+';
          let rCls = 'rank-ap';
          if (isErrStamp) {
            rCode = curErrCount >= 2 ? 'B+' : 'A';
            rCls = curErrCount >= 2 ? 'rank-b' : 'rank-a';
          } else if (acts.length >= 3 || (turnStartedAt > 0 && (Date.now() - turnStartedAt) <= 35000)) {
            rCode = 'S';
            rCls = 'rank-s';
          }
          rankHtml = `<span class="lbg-th-rank ${rCls}">${rCode}</span>`;
        }
        const stampSig = `${baseTxt}|${rankHtml}`;
        if (stampEl.dataset.sig !== stampSig) {
          stampEl.dataset.sig = stampSig;
          stampEl.innerHTML = `${escHtml(baseTxt)}${rankHtml}`;
          if (wasAgentLive) {
            stampEl.classList.remove('hit');
            void stampEl.offsetWidth;
            stampEl.classList.add('hit');
            const sr = stampEl.getBoundingClientRect();
            spawnHmScorePopup(isErrStamp ? 'STAGE RETRY' : '+1000 CLEAR!', sr.left + sr.width * 0.5, sr.top, isErrStamp ? 'pink' : 'gold');
            triggerIslandEvent(isErrStamp ? 'error' : 'clear');
            if (typeof markBgTurnDoneInFocus === 'function') {
              markBgTurnDoneInFocus((data && data.convId) || getActiveConvId(), data && data.turnKey);
            }
          }
        }
      }
    }

    // Compare against PER-ELEMENT sig (never skip populating a freshly recreated box!)
    if (!isFreshBox && box.dataset.lastSig === sig && box.querySelector('#lbg-th-portrait img')) return;
    const prevTurn = box.dataset.turnKey || '';
    const turnChanged = prevTurn !== String(data.turnKey);
    const prevLive = box.dataset.prevLive === '1';
    const prevErr = Number(box.dataset.prevErr || 0);
    box.dataset.turnKey = String(data.turnKey);
    box.dataset.prevLive = isLive ? '1' : '0';
    box.dataset.prevErr = String(curErrCount);
    box.dataset.lastSig = sig;
    thoughtLastRenderedSig = sig;

    // Patch header smoothly in-place
    const portraitEl = box.querySelector('#lbg-th-portrait');
    const phaseBarEl = box.querySelector('#lbg-th-phasebar');
    if (phaseBarEl) phaseBarEl.setAttribute('data-phase', phaseKind);
    if (portraitEl) {
      const maskSwitched = Boolean(portraitEl.dataset.mask && portraitEl.dataset.mask !== maskKey);
      if (portraitEl.dataset.mask !== maskKey || !portraitEl.querySelector('img')) {
        portraitEl.dataset.mask = maskKey;
        portraitEl.innerHTML = maskSrc ? `<img src="${maskSrc}" alt="${escHtml(maskObj.label)}" />` : '';
      }
      // React to mask swap, command error, or clean turn completion via animationend (zero timer desync!)
      if (!turnChanged && curErrCount > prevErr) {
        if (phaseBarEl) phaseBarEl.classList.add('err');
        triggerIslandErrorGlitch();
        playOneShotAnimClass(portraitEl, 'react-err', null, () => {
          if (phaseBarEl) phaseBarEl.classList.remove('err');
        });
      } else if (!turnChanged && prevLive && !isLive && isFinishedTurn) {
        triggerIslandEvent('clear');
        playOneShotAnimClass(portraitEl, 'react-win');
      } else if (maskSwitched) {
        playOneShotAnimClass(portraitEl, 'glitch');
      }
    }
    const dotEl = box.querySelector('#lbg-th-dot');
    if (dotEl) dotEl.classList.toggle('live', isLive);
    const titleEl = box.querySelector('#lbg-th-title');
    if (titleEl && titleEl.textContent !== callsign) titleEl.textContent = callsign;
    const metaEl = box.querySelector('#lbg-th-meta');
    if (metaEl) {
      const metaParts = [];
      if (data.thoughts.length > 0) metaParts.push(`${data.thoughts.length} ${wantRu ? 'шаг.' : 'steps'}`);
      if (acts.length > 0) metaParts.push(`${acts.length} ${wantRu ? 'действ.' : 'ops'}`);
      if (acts.length > 0 && isLive && lastAct) {
        const hp = humanizeActionPill(lastAct, wantRu);
        const shortT = String(hp.target || '').slice(0, 22);
        if (shortT) metaParts.push(`<span class="lbg-th-meta-accent">${escHtml((hp.verb || '') + ' ' + shortT)}</span>`);
      }
      metaEl.innerHTML = metaParts.join('<span class="lbg-th-meta-sep">//</span>');
    }
    const langBtn = box.querySelector('#lbg-th-lang');
    if (langBtn) langBtn.textContent = wantRu ? 'RU' : 'EN';

    // Incrementally patch action pills (existing pills stay rock-steady; only new pills smoothly blur-slide in!)
    const actsBox = box.querySelector('#lbg-th-actions');
    if (actsBox) {
      if (turnChanged) {
        hideActionTooltip();
        actsBox.innerHTML = '';
      }
      actsBox.style.display = acts.length > 0 ? 'flex' : 'none';
      const wantKeys = new Set(acts.map((a) => `${a.kind}:${a.rawTarget || a.target}`));
      Array.from(actsBox.children).forEach((ch) => {
        if (!wantKeys.has(ch.getAttribute('data-act-key'))) {
          hideActionTooltip();
          ch.remove();
        }
      });
      const lastActIdx = acts.length - 1;
      acts.forEach((a, aIdx) => {
        const k = `${a.kind}:${a.rawTarget || a.target}`;
        const hp = humanizeActionPill(a, wantRu);
        const isCurrentAct = isLive && aIdx === lastActIdx;
        const isDoneAct = !isCurrentAct;
        const kindIco = TH_ACT_SVG[a.kind] || TH_ACT_SVG.read;
        let pill = actsBox.querySelector(`[data-act-key="${CSS.escape(k)}"]`);
        if (!pill) {
          pill = document.createElement('span');
          pill.className = 'lbg-th-act';
          pill.setAttribute('data-kind', a.kind || 'read');
          pill.setAttribute('data-act-key', k);
          bindActionPillTooltip(pill);
          actsBox.appendChild(pill);
        }
        pill.classList.toggle('is-active-act', isCurrentAct);
        pill.classList.toggle('is-done-act', isDoneAct);
        const stateSig = `${isCurrentAct ? '1' : '0'}|${hp.verb}|${hp.target}`;
        if (pill.dataset.actSig !== stateSig) {
          pill.dataset.actSig = stateSig;
          const leadIcon = isCurrentAct
            ? '<span class="lbg-th-act-spin"></span>'
            : `<span class="lbg-th-act-check">${TH_ACT_SVG.check}</span>`;
          const shimmer = isCurrentAct ? '<span class="lbg-th-act-shimmer"></span>' : '';
          pill.innerHTML = `${shimmer}${leadIcon}<span class="lbg-th-act-ico">${kindIco}</span><span class="lbg-th-act-verb">${escHtml(hp.verb || '')}</span><span class="lbg-th-act-tgt">${escHtml(hp.target || '')}</span>`;
        }
        pill.setAttribute('data-act-verb', hp.verb || '');
        pill.setAttribute('data-act-detail', a.detail || a.target || '');
      });
    }

    // Incrementally patch thought lines (old lines stay steady; only new/updated line slides & types smoothly!)
    const itemsBox = box.querySelector('#lbg-th-items');
    if (itemsBox) {
      if (turnChanged) itemsBox.innerHTML = '';
      const wantSteps = new Set(visibleSlice.map((th, idx) => `${th.stepIndex || (startOffset + idx)}`));
      Array.from(itemsBox.children).forEach((ch) => {
        if (!wantSteps.has(ch.getAttribute('data-step-key'))) ch.remove();
      });
      visibleSlice.forEach((th, idx) => {
        const stepKey = `${th.stepIndex || (startOffset + idx)}`;
        const isLast = idx === lastIdx;
        const num = String(startOffset + idx + 1).padStart(2, '0');
        const bodyTxt = processed[idx] || '';
        let row = itemsBox.querySelector(`[data-step-key="${CSS.escape(stepKey)}"]`);
        if (!row) {
          row = document.createElement('div');
          row.className = 'lbg-th-item';
          row.setAttribute('data-step-key', stepKey);
          row.innerHTML = `<span class="lbg-th-badge">${num}</span><div class="lbg-th-text"></div>`;
          itemsBox.appendChild(row);
        }
        row.classList.toggle('is-latest', isLast);
        row.classList.toggle('is-past', !isLast);
        const badgeEl = row.querySelector('.lbg-th-badge');
        if (badgeEl && badgeEl.textContent !== num) badgeEl.textContent = num;
        const textEl = row.querySelector('.lbg-th-text');
        if (textEl) {
          const prevRaw = textEl.dataset.raw || '';
          const prevLive = textEl.dataset.live === '1';
          if (prevRaw !== bodyTxt || prevLive !== (isLast && isLive)) {
            textEl.dataset.raw = bodyTxt;
            textEl.dataset.live = (isLast && isLive) ? '1' : '0';
            if (isLast && !isCollapsed && prevRaw !== bodyTxt) {
              animateLatestDialogueText(textEl, bodyTxt, isLive);
            } else {
              textEl.innerHTML = formatDialogueHtml(bodyTxt, isLast && isLive);
            }
          }
        }
      });
    }

    if (isLive && !isCollapsed) {
      const bodyEl = box.querySelector('#lbg-th-body');
      if (bodyEl && (bodyEl.scrollHeight - bodyEl.scrollTop - bodyEl.clientHeight < 34)) {
        bodyEl.scrollTop = bodyEl.scrollHeight;
      }
    }
  }

  let thoughtsPushUnsub = null;
  let lastThoughtsPushRxTs = 0;
  let lastFallbackThoughtPollTs = 0;

  function syncActiveConvSwitch(convId) {
    if (!convId || convId === lastKnownConvId) return false;
    const hadPrev = Boolean(lastKnownConvId);
    lastKnownConvId = convId;
    thoughtCollapsedTurn = null;
    liveThoughtsData = null;
    thoughtLastRenderedSig = '';
    stopThoughtTimers();
    hideActionTooltip();
    if (hadPrev) {
      const oldBox = document.getElementById(CHAT_THOUGHTS_ID);
      if (oldBox) {
        oldBox.dataset.lbgOwned = '1';
        oldBox.removeAttribute('id');
        oldBox.classList.add('vhs-out');
        oldBox.addEventListener('animationend', () => oldBox.remove(), { once: true });
        setTimeout(() => { if (oldBox.isConnected) oldBox.remove(); }, 300);
      }
    }
    void checkAutoProjectProfile('');
    return true;
  }

  function ingestLiveThoughtsPayload(res, expectedConvId = '', force = false) {
    if (!res || !res.ok) return;
    const curActiveConv = getActiveConvId();
    if (expectedConvId && curActiveConv && curActiveConv !== expectedConvId) return;
    if (curActiveConv && res.convId && res.convId !== curActiveConv) return;

    const prevActs = liveThoughtsData && Array.isArray(liveThoughtsData.actions) ? liveThoughtsData.actions : [];
    const nextActs = Array.isArray(res.actions) ? res.actions : [];
    let actChanged = prevActs.length !== nextActs.length;
    if (!actChanged) {
      for (let i = 0; i < nextActs.length; i++) {
        const pa = prevActs[i];
        const na = nextActs[i];
        if (!pa || !na || pa.kind !== na.kind || pa.verb !== na.verb || pa.target !== na.target || pa.detail !== na.detail) {
          actChanged = true;
          break;
        }
      }
    }
    const errChanged = (liveThoughtsData ? Number(liveThoughtsData.errorCount || 0) : -1) !== Number(res.errorCount || 0);
    const doneChanged = Boolean(liveThoughtsData && liveThoughtsData.turnDone) !== Boolean(res.turnDone);
    const transChanged = Boolean(liveThoughtsData && liveThoughtsData.translating) !== Boolean(res.translating);
    let ruTextChanged = false;
    if (liveThoughtsData && Array.isArray(liveThoughtsData.thoughts) && Array.isArray(res.thoughts)) {
      if (liveThoughtsData.thoughts.length !== res.thoughts.length) {
        ruTextChanged = true;
      } else {
        for (let i = 0; i < res.thoughts.length; i++) {
          const prevItem = liveThoughtsData.thoughts[i];
          const nextItem = res.thoughts[i];
          const prevRu = prevItem && typeof prevItem === 'object' ? (prevItem.ru || prevItem.text || '') : String(prevItem || '');
          const nextRu = nextItem && typeof nextItem === 'object' ? (nextItem.ru || nextItem.text || '') : String(nextItem || '');
          if (prevRu !== nextRu) {
            ruTextChanged = true;
            break;
          }
        }
      }
    }
    const curBoxLive = document.getElementById(CHAT_THOUGHTS_ID)?.dataset.live === '1';
    const changed = force || curBoxLive || actChanged || errChanged || doneChanged || transChanged || ruTextChanged || !liveThoughtsData || liveThoughtsData.updatedAt !== res.updatedAt || liveThoughtsData.turnKey !== res.turnKey || liveThoughtsData.count !== res.count;
    liveThoughtsData = res;
    if (changed) {
      renderInlineChatThoughts();
      updateMaskVisuals();
    }
  }

  async function pollLiveThoughts(force = false) {
    if (document.hidden || thoughtFetching) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.inlineThoughtsEnabled === false) return;
    if (typeof api.getLiveThoughts !== 'function') return;

    const convId = getActiveConvId();
    if (syncActiveConvSwitch(convId)) {
      force = true;
    }

    thoughtFetching = true;
    lastFallbackThoughtPollTs = Date.now();
    try {
      const res = await api.getLiveThoughts({
        convId,
        translateRu: cfg.inlineThoughtsRu !== false,
      });
      ingestLiveThoughtsPayload(res, convId, force);
    } catch {} finally {
      thoughtFetching = false;
    }
  }

  function startThoughtsPolling() {
    if (!thoughtsPushUnsub && typeof api.onThoughtsPushed === 'function') {
      try {
        thoughtsPushUnsub = api.onThoughtsPushed((payload) => {
          if (!payload || !payload.ok) return;
          lastThoughtsPushRxTs = Date.now();
          if (document.hidden) return;
          const cfg = currentState && currentState.config;
          if (!cfg || !cfg.enabled || cfg.inlineThoughtsEnabled === false) return;
          const curConv = getActiveConvId();
          if (curConv) syncActiveConvSwitch(curConv);
          ingestLiveThoughtsPayload(payload, curConv, false);
        });
      } catch {}
    }
    if (thoughtPollTimer) return;
    void pollLiveThoughts(true);
    thoughtPollTimer = setInterval(() => {
      if (document.hidden) return;
      const cfg = currentState && currentState.config;
      if (!cfg || !cfg.enabled || cfg.inlineThoughtsEnabled === false) return;
      const convSwitched = getActiveConvId() !== lastKnownConvId;
      const pushHealthy = (Date.now() - lastThoughtsPushRxTs) < 15000;
      if (!convSwitched && pushHealthy && (Date.now() - lastFallbackThoughtPollTs) < 3400) {
        return;
      }
      const composerRoot = document.querySelector('.ag-lbg-composer-card, .surface-composer-card');
      const hasStop = Boolean(composerRoot && composerRoot.querySelector('button[aria-label*="Stop" i], button[aria-label*="Cancel" i], [data-testid*="stop" i]'));
      const activeRun = Boolean(
        (usageData && usageData.isRunning) ||
        hasStop ||
        document.querySelector('[data-ag-lbg-working="1"]') ||
        (document.getElementById(CHAT_THOUGHTS_ID)?.dataset.live === '1') ||
        Boolean(liveThoughtsData && liveThoughtsData.translating) ||
        convSwitched
      );
      if (activeRun || !liveThoughtsData) {
        void pollLiveThoughts(false);
      }
    }, 1150);
  }

  // --- Living Miami Chaos Engine (8 Autonomous Non-Intrusive Organic Events, 100% Toggleable) ---
  const MIAMI_WHISPERS = [
    '50 BLESSINGS // ЛИНИЯ ЧИСТА',
    'ТРУБКА НЕ МОЛЧИТ',
    'СЛЕДУЮЩИЙ ЭТАЖ ЖДЁТ',
    'МАЙАМИ НЕ СПИТ',
    'КАССЕТА КРУТИТСЯ',
    'КТО НА ПРОВОДЕ?',
    'DO YOU LIKE WRITING CODE?',
    'СИГНАЛ ПОЙМАН — ИДЁМ ДАЛЬШЕ',
    'НЕ ОГЛЯДЫВАЙСЯ',
    'НОЧНАЯ СМЕНА // ЭФИР',
    'ГАВАЙИ 85 // ДЕРЖИ РИТМ',
    'VHS TRACKING SYNCED',
  ];

  function spawnScanBeam() {
    let beam = document.getElementById('ag-lbg-scan-beam');
    if (!beam) {
      beam = document.createElement('div');
      beam.id = 'ag-lbg-scan-beam';
      beam.dataset.lbgOwned = '1';
      (document.getElementById(FX_LAYER_ID) || document.body).appendChild(beam);
    }
    beam.classList.remove('sweep');
    requestAnimationFrame(() => beam.classList.add('sweep'));
  }

  function spawnAmbientEmbers() {
    const fx = document.getElementById(FX_LAYER_ID);
    if (!fx) return;
    const colors = ['#ff2a85', '#00f5ff', '#ffe600', '#ff8a3d', '#c084fc'];
    const count = 5 + Math.floor(Math.random() * 5);
    if (fx.childElementCount > 14) return;
    const cappedCount = Math.min(count, 16 - fx.childElementCount);
    for (let i = 0; i < cappedCount; i++) {
      setTimeout(() => {
        const em = document.createElement('div');
        em.className = 'ag-lbg-ember';
        em.dataset.lbgOwned = '1';
        const sz = 2.5 + Math.random() * 4;
        const col = colors[Math.floor(Math.random() * colors.length)];
        em.style.left = `${8 + Math.random() * 84}vw`;
        em.style.width = `${sz.toFixed(1)}px`;
        em.style.height = `${sz.toFixed(1)}px`;
        em.style.background = col;
        em.style.boxShadow = `0 0 ${Math.round(sz * 3.5)}px ${col}`;
        em.style.setProperty('--drift', `${Math.round((Math.random() - 0.5) * 90)}px`);
        em.style.setProperty('--dur', `${(3.2 + Math.random() * 2.6).toFixed(2)}s`);
        fx.appendChild(em);
        em.addEventListener('animationend', () => em.remove(), { once: true });
        setTimeout(() => { if (em.isConnected) em.remove(); }, 6500);
      }, i * 140);
    }
  }

  function showMascotWhisper(text, durationMs = 3200) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.focusMode || cfg.mascotWhispers === false) return;
    const fab = document.getElementById(FAB_ID);
    if (!fab || fab.style.display === 'none') return;
    let w = document.getElementById('ag-lbg-fab-whisper');
    if (!w) {
      w = document.createElement('div');
      w.id = 'ag-lbg-fab-whisper';
      w.dataset.lbgOwned = '1';
      document.body.appendChild(w);
    }
    w.textContent = text;
    const fr = fab.getBoundingClientRect();
    const vw = window.innerWidth || 1280;
    const left = Math.max(12, Math.min(vw - 240, fr.left + fr.width * 0.5 - 105));
    w.style.left = `${Math.round(left)}px`;
    w.style.top = `${Math.max(42, Math.round(fr.top - 36))}px`;
    w.classList.add('show');
    clearTimeout(mascotWhisperTimer);
    mascotWhisperTimer = setTimeout(() => w.classList.remove('show'), Math.max(1200, Number(durationMs) || 3200));
  }

  function animateMascot(kind) {
    const fab = document.getElementById(FAB_ID);
    if (!fab) return;
    const cls = `anim-${kind}`;
    fab.classList.remove('anim-spin', 'anim-glitch', 'anim-pop');
    void fab.offsetWidth;
    fab.classList.add(cls);
    const target = kind === 'pop' ? fab : (fab.querySelector('.hm-fab-mask') || fab);
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      target.removeEventListener('animationend', finish);
      fab.classList.remove(cls);
    };
    target.addEventListener('animationend', finish, { once: true });
    clearTimeout(mascotAnimTimer);
    mascotAnimTimer = setTimeout(finish, 800);
  }

  function triggerChaosEvent(manual = false) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.focusMode || document.hidden) return;
    if (!manual && cfg.chaosMode === false) return;

    const roll = Math.floor(Math.random() * 8);
    if (roll === 0) {
      // Mascot playful animation + Hotline radio whisper
      const anims = ['spin', 'glitch', 'pop'];
      animateMascot(anims[Math.floor(Math.random() * anims.length)]);
      const line = MIAMI_WHISPERS[Math.floor(Math.random() * MIAMI_WHISPERS.length)];
      showMascotWhisper(line);
    } else if (roll === 1) {
      // Spontaneous dual-color fluid ink plumes drifting across backdrop
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          addFluidSplash(vw * (0.14 + Math.random() * 0.72), vh * (0.16 + Math.random() * 0.68), (Math.random() - 0.5) * 32, (Math.random() - 0.5) * 24, 1.5);
        }, i * 140);
      }
      if (manual) showMascotWhisper('НЕОНОВЫЙ РАЗВОД');
    } else if (roll === 2) {
      // Temporary smooth neon horizon hue wash (isolated strictly to #ag-liquid-bg-root — zero root style recalc!)
      const deg = (Math.random() > 0.5 ? 1 : -1) * (20 + Math.floor(Math.random() * 34));
      const bgRoot = document.getElementById(ROOT_ID);
      if (bgRoot) {
        bgRoot.style.setProperty('--lbg-chaos-hue', `${deg}deg`);
        bgRoot.classList.add('ag-lbg-hue-active');
      }
      clearTimeout(chaosHueTimer);
      chaosHueTimer = setTimeout(() => {
        chaosHueTimer = null;
        const rNow = document.getElementById(ROOT_ID);
        if (rNow) {
          rNow.style.setProperty('--lbg-chaos-hue', '0deg');
          if (!ostPlaying) rNow.classList.remove('ag-lbg-hue-active');
        }
      }, 7500);
      animateMascot('pop');
      if (manual) showMascotWhisper(`СДВИГ ГОРИЗОНТА ${deg > 0 ? '+' : ''}${deg}deg`);
    } else if (roll === 3) {
      // Luminous VHS neon laser scan-beam sweeping across backdrop
      spawnScanBeam();
      animateMascot('glitch');
      if (manual) showMascotWhisper('СКАН ПЛЁНКИ');
    } else if (roll === 4) {
      // Floating rising neon glass embers
      spawnAmbientEmbers();
      if (manual) showMascotWhisper('ИСКРЫ МАЙАМИ');
    } else if (roll === 5) {
      // Hawaii '85 perimeter aurora edge surge on one random edge
      const edges = Array.from(document.querySelectorAll('#ag-lbg-hawaii-edges .lbg-hw-edge'));
      if (edges.length > 0) {
        const pick = edges[Math.floor(Math.random() * edges.length)];
        pick.classList.add('surge');
        setTimeout(() => pick.classList.remove('surge'), 3800);
      } else {
        spawnAmbientEmbers();
      }
      if (manual) showMascotWhisper('ВОЛНА ГАВАЙИ 85');
    } else if (roll === 6) {
      // Chromatic glitch pulse on active in-chat Hotline dialogue speaker portrait + mascot
      const port = document.getElementById('lbg-th-portrait');
      if (port) {
        port.classList.remove('glitch');
        void port.offsetWidth;
        port.classList.add('glitch');
        setTimeout(() => port.classList.remove('glitch'), 420);
      }
      animateMascot('glitch');
      if (manual) showMascotWhisper('ПОМЕХИ НА ЛИНИИ');
    } else {
      // Subtle VHS edge ripple + fluid splash combo (zero synchronous documentElement reflow!)
      document.documentElement.classList.remove('ag-lbg-chaos-ripple');
      requestAnimationFrame(() => {
        document.documentElement.classList.add('ag-lbg-chaos-ripple');
        setTimeout(() => document.documentElement.classList.remove('ag-lbg-chaos-ripple'), 420);
      });
      animateMascot('spin');
      if (manual) showMascotWhisper('ПЕРЕМОТКА КАССЕТЫ');
    }
  }

  function scheduleNextChaos() {
    clearTimeout(chaosTimer);
    const delayMs = 14000 + Math.floor(Math.random() * 18000);
    chaosTimer = setTimeout(() => {
      triggerChaosEvent(false);
      scheduleNextChaos();
    }, delayMs);
  }

  // --- Auto-Profile Switch by Active Workspace Path (Workspace Radar) + Conversation Title ---
  let autoProjRadarMap = new Map();
  let autoProjRadarByTitle = new Map();
  let autoProjRadarFetchedTs = 0;
  let autoProjRadarPromise = null;

  function normAutoProjTitleKey(s) {
    return String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  async function refreshAutoProjectRadarIfNeeded(convId) {
    if (typeof api.getWorkspaceRadar !== 'function') return;
    const now = Date.now();
    if (autoProjRadarMap.size > 0 && (!convId || autoProjRadarMap.has(convId)) && (now - autoProjRadarFetchedTs) < 45000) {
      return;
    }
    if (autoProjRadarPromise) return autoProjRadarPromise;
    autoProjRadarPromise = api.getWorkspaceRadar()
      .then((res) => {
        autoProjRadarFetchedTs = Date.now();
        if (res && res.ok && res.sessions && typeof res.sessions === 'object') {
          const nextById = new Map();
          const nextByTitle = new Map();
          for (const [cid, rec] of Object.entries(res.sessions)) {
            if (!rec || typeof rec !== 'object') continue;
            const hay = [rec.projectName || '', rec.projectPath || '', rec.title || '']
              .filter(Boolean)
              .join(' ')
              .toLowerCase();
            if (!hay) continue;
            nextById.set(String(cid), hay);
            const tk = normAutoProjTitleKey(rec.title);
            if (tk && !nextByTitle.has(tk)) nextByTitle.set(tk, hay);
          }
          autoProjRadarMap = nextById;
          autoProjRadarByTitle = nextByTitle;
        }
      })
      .catch(() => {})
      .finally(() => {
        autoProjRadarPromise = null;
      });
    return autoProjRadarPromise;
  }

  function matchAndApplyAutoProjectSlot(haystack) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || !cfg.autoProjectProfile || !haystack) return;
    const norm = String(haystack).trim().toLowerCase();
    if (!norm || norm === lastAutoProjectTitle) return;
    lastAutoProjectTitle = norm;
    const rules = cfg.projectRules || {};
    for (const slot of [1, 2, 3, 4]) {
      const raw = String(rules[slot] || '');
      const words = raw.split(',').map((w) => w.trim().toLowerCase()).filter(Boolean);
      if (words.some((w) => norm.includes(w))) {
        if (Number(cfg.activeSlot) !== slot) {
          loadProfileSlot(slot);
        }
        break;
      }
    }
  }

  function checkAutoProjectProfile(title = '') {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || !cfg.autoProjectProfile) return;
    const convId = getActiveConvId();
    const titleKey = normAutoProjTitleKey(title);
    const cachedWs = (convId && autoProjRadarMap.get(convId)) || (titleKey && autoProjRadarByTitle.get(titleKey)) || '';
    const immediateHay = [cachedWs, String(title || '')].filter(Boolean).join(' ').trim();
    if (immediateHay) {
      matchAndApplyAutoProjectSlot(immediateHay);
    }
    if (typeof api.getWorkspaceRadar === 'function' && (!cachedWs || (Date.now() - autoProjRadarFetchedTs) >= 45000)) {
      void refreshAutoProjectRadarIfNeeded(convId).then(() => {
        const curConv = getActiveConvId() || convId;
        const wsHay = (curConv && autoProjRadarMap.get(curConv)) || (titleKey && autoProjRadarByTitle.get(titleKey)) || '';
        const combined = [wsHay, String(title || '')].filter(Boolean).join(' ').trim();
        if (combined) matchAndApplyAutoProjectSlot(combined);
      });
    }
  }

  // --- Preset JSON Export / Import ---
  function exportPresetJson() {
    const cfg = currentState && currentState.config;
    if (!cfg) return;
    const out = {};
    for (const k of SLOT_KEYS) {
      if (cfg[k] !== undefined) out[k] = cfg[k];
    }
    const jsonStr = JSON.stringify({ format: 'liquid-glass-miami-preset', version: 2, config: out }, null, 2);
    try { void navigator.clipboard.writeText(jsonStr); } catch {}
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'liquid-glass-miami-preset.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast('Preset JSON exported & copied');
  }

  function importPresetJson() {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(String(r.result || ''));
          const patch = parsed && parsed.config && typeof parsed.config === 'object' ? parsed.config : parsed;
          if (!patch || typeof patch !== 'object') throw new Error('Invalid JSON');
          const safe = {};
          for (const k of SLOT_KEYS) {
            if (patch[k] !== undefined) safe[k] = patch[k];
          }
          void savePatch({ ...safe, enabled: true }, true);
          triggerVhsSwitch('PRESET IMPORTED');
          showToast('Preset JSON imported');
        } catch {
          showToast('Invalid preset JSON file');
        }
      };
      r.readAsText(f);
    });
    inp.click();
  }

  function spawnMenuRipple(btn, e) {
    if (!(btn instanceof HTMLElement)) return;
    const r = btn.getBoundingClientRect();
    const x = e && typeof e.clientX === 'number' ? e.clientX - r.left : r.width * 0.5;
    const y = e && typeof e.clientY === 'number' ? e.clientY - r.top : r.height * 0.5;
    const rip = document.createElement('span');
    rip.className = 'lbg-ripple';
    rip.dataset.lbgOwned = '1';
    rip.style.left = `${x}px`;
    rip.style.top = `${y}px`;
    btn.appendChild(rip);
    setTimeout(() => rip.remove(), 460);
  }

  function ensureStudioUi() {
    if (!document.getElementById(FAB_ID)) {
      const fab = document.createElement('div');
      fab.id = FAB_ID;
      fab.dataset.lbgOwned = '1';
      fab.setAttribute('role', 'button');
      fab.setAttribute('tabindex', '0');
      fab.removeAttribute('title');
      document.body.appendChild(fab);
      makeDraggable(fab, 'fabPos', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        if (typeof toggleIslandHub === 'function') {
          toggleIslandHub();
          return;
        }
        studioOpen = !studioOpen;
        const st = document.getElementById(STUDIO_ID);
        if (st) {
          const cfg = currentState && currentState.config;
          if (cfg && cfg.studioPos) applySavedPos(st, cfg.studioPos);
          else positionStudioNearFab();
          st.classList.toggle('open', studioOpen);
        }
        void savePatch({ studioOpen }, true);
        if (studioOpen) renderStudio();
      });
      fab.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        playKeySound('ui');
        if (fab.classList.contains('island-mode')) {
          if (fab.classList.contains('island-moved')) {
            fab.classList.remove('island-moved');
            fab.style.left = '';
            fab.style.top = '';
            fab.style.right = '';
            fab.style.bottom = '';
            void savePatch({ islandPos: null }, true);
            showToast('Dynamic Island: возвращён в шапку');
            lastIslandSmartCx = -1;
            scheduleIslandSmartCenter();
          } else {
            showToast('Потяни Остров куда хочешь • ПКМ вернёт в шапку');
          }
          return;
        }
        const nextCompact = !(currentState && currentState.config && currentState.config.fabCompact);
        fab.classList.toggle('compact', nextCompact);
        void savePatch({ fabCompact: nextCompact }, true);
      });
      fab.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        const c = currentState && currentState.config;
        if (c && c.mascotPersonality !== false) {
          spinMiamiRoulette();
        } else {
          triggerChaosEvent(true);
        }
      });
      bindDropTarget(fab, false);
    }

    if (!document.getElementById(STUDIO_ID)) {
      const panel = document.createElement('div');
      panel.id = STUDIO_ID;
      panel.dataset.lbgOwned = '1';
      document.body.appendChild(panel);
      makeDraggable(panel, 'studioPos', null, '.lbg-head');
      panel.addEventListener('pointerdown', (e) => {
        const btn = e.target instanceof HTMLElement ? e.target.closest('button') : null;
        if (btn && panel.contains(btn)) spawnMenuRipple(btn, e);
      });
      let panelGlintRaf = 0;
      let panelGlintEv = null;
      panel.addEventListener('pointermove', (e) => {
        panelGlintEv = e;
        if (panelGlintRaf) return;
        panelGlintRaf = requestAnimationFrame(() => {
          panelGlintRaf = 0;
          if (!panelGlintEv || !studioOpen) return;
          const r = panel.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            panel.style.setProperty('--lbg-mx', `${Math.round(panelGlintEv.clientX - r.left)}px`);
            panel.style.setProperty('--lbg-my', `${Math.round(panelGlintEv.clientY - r.top)}px`);
          }
        });
      }, { passive: true });
    }
  }

  function getMiamiCycleInfo() {
    const h = new Date().getHours();
    if (h >= 6 && h < 12) {
      return {
        label: 'Dawn Breeze',
        bg: 'radial-gradient(95% 80% at 15% 10%, rgba(56, 224, 255, 0.16) 0%, transparent 65%), radial-gradient(85% 75% at 88% 85%, rgba(94, 252, 212, 0.12) 0%, transparent 65%)',
      };
    }
    if (h >= 12 && h < 17) {
      return {
        label: 'Tropical Day',
        bg: 'radial-gradient(90% 80% at 80% 12%, rgba(255, 206, 86, 0.14) 0%, transparent 64%), radial-gradient(90% 80% at 18% 88%, rgba(0, 220, 255, 0.12) 0%, transparent 65%)',
      };
    }
    if (h >= 17 && h < 22) {
      return {
        label: "Hawaii '85 Sunset",
        bg: 'radial-gradient(95% 85% at 22% 16%, rgba(255, 118, 52, 0.24) 0%, transparent 66%), radial-gradient(95% 85% at 82% 84%, rgba(255, 42, 133, 0.20) 0%, transparent 66%)',
      };
    }
    return {
      label: 'Midnight Miami Noir',
      bg: 'radial-gradient(95% 85% at 20% 18%, rgba(124, 42, 255, 0.24) 0%, transparent 66%), radial-gradient(95% 85% at 84% 82%, rgba(0, 224, 255, 0.16) 0%, transparent 66%)',
    };
  }

  function applyMiamiCycleAtmosphere(cfg) {
    const tint = document.getElementById('ag-lbg-cycle-tint');
    if (!tint) return;
    if (!cfg || cfg.miamiCycle !== true) return;
    tint.style.background = getMiamiCycleInfo().bg;
  }

  function updateChatScrollProgress() {
    const wrap = document.getElementById('ag-lbg-scroll-progress');
    const bar = document.getElementById('ag-lbg-scroll-progress-bar');
    if (!wrap || !bar) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) {
      wrap.classList.remove('visible');
      return;
    }
    const vp = document.querySelector('[data-testid="autoscroll-viewport"]');
    if (!vp) {
      wrap.classList.remove('visible');
      return;
    }
    const r = vp.getBoundingClientRect();
    const maxScroll = vp.scrollHeight - vp.clientHeight;
    // Dynamically hide on loading screens, collapsed views, non-scrollable pages, or top of fresh load
    if (r.width < 240 || r.height < 200 || maxScroll <= 120 || vp.scrollTop <= 4) {
      wrap.classList.remove('visible');
      return;
    }
    wrap.style.left = `${Math.max(0, Math.round(r.left))}px`;
    wrap.style.top = `${Math.max(0, Math.round(r.top))}px`;
    wrap.style.width = `${Math.max(0, Math.round(r.width))}px`;
    wrap.style.right = 'auto';
    const ratio = Math.max(0, Math.min(1, vp.scrollTop / maxScroll));
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    wrap.classList.add('visible');
  }

  // Smart Randomized Hotline Miami Micro-Shiver (ticks 1 visible heading/key phrase every 3.6-7.2s)
  let textShiverTimer = null;
  function triggerSmartTextShiver() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.focusMode || document.hidden || cfg.hmTextJitter === false || (cfg.textStyle || 'hotline') !== 'hotline') {
      return;
    }
    const vh = window.innerHeight || 800;
    // Scope strictly to the latest 2 agent responses + start-screen Hero greeting (never run 400+ getBoundingClientRect across 50 historical turns!)
    const allResps = document.querySelectorAll('[data-testid="agent-response"]');
    const recentResps = Array.from(allResps).slice(-2);
    const pool = [];
    if (allResps.length === 0) {
      const heroEl = (cachedHeroEl && cachedHeroEl.isConnected) ? cachedHeroEl : document.querySelector('[data-ag-lbg-hero="1"]');
      if (heroEl instanceof HTMLElement) {
        const hr = heroEl.getBoundingClientRect();
        if (hr.top >= 36 && hr.bottom <= vh - 64 && hr.width >= 60) pool.push(heroEl);
      }
    }
    for (const resp of recentResps) {
      const nodes = resp.querySelectorAll('.ag-lbg-h3d, [data-ag-lbg-chat-text="1"] strong, [data-ag-lbg-chat-text="1"] b');
      for (const el of nodes) {
        if (!(el instanceof HTMLElement)) continue;
        const r = el.getBoundingClientRect();
        if (r.top >= 48 && r.bottom <= vh - 96 && r.width >= 36) {
          pool.push(el);
          if (pool.length >= 16) break;
        }
      }
      if (pool.length >= 16) break;
    }
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    pick.classList.remove('ag-lbg-hm-shiver');
    requestAnimationFrame(() => {
      pick.classList.add('ag-lbg-hm-shiver');
      setTimeout(() => pick.classList.remove('ag-lbg-hm-shiver'), 460);
    });
  }
  function scheduleNextTextShiver() {
    clearTimeout(textShiverTimer);
    const delayMs = 3600 + Math.floor(Math.random() * 3600);
    textShiverTimer = setTimeout(() => {
      triggerSmartTextShiver();
      scheduleNextTextShiver();
    }, delayMs);
  }

  function isAudioFilename(name, mime = '') {
    return /\.(mp3|ogg|wav|flac)$/i.test(String(name || '')) || String(mime || '').startsWith('audio/');
  }

  function bindDropTarget(el, audioOnly = false) {
    if (!el || el.dataset.lbgDropBound) return;
    el.dataset.lbgDropBound = '1';
    el.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.stopPropagation();
      el.classList.add('dragover');
    });
    el.addEventListener('dragleave', (e) => {
      e.stopPropagation();
      el.classList.remove('dragover');
    });
    el.addEventListener('drop', (e) => {
      e.preventDefault();
      e.stopPropagation();
      el.classList.remove('dragover');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (!file) return;
      if (audioOnly && !isAudioFilename(file.name, file.type)) {
        showToast('Drop MP3 / WAV / OGG / FLAC track here');
        return;
      }
      void importDroppedFile(file);
    });
  }

  async function importDroppedFile(file) {
    if (!file) return;
    const isAud = isAudioFilename(file.name, file.type);
    const finishImport = async (out) => {
      if (!out || !out.ok) {
        showToast(out && out.error ? out.error : 'Unsupported file type');
        return;
      }
      if (out.state) applyState(out.state, true);
      if (isAud) {
        const safeName = out.fileName || file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const tracks = getOstTracks();
        const foundIdx = tracks.findIndex((t) => t.file === safeName || t.file.toLowerCase() === safeName.toLowerCase());
        if (foundIdx >= 0) {
          ostPlayIndex(foundIdx, true);
          showToast(`OST Added: ${tracks[foundIdx].title}`);
        } else {
          showToast(`Audio saved: ${file.name}`);
        }
        animateMascot('spin');
      } else {
        animateMascot('pop');
        showToast(`Wallpaper: ${file.name}`);
      }
    };

    // Fast path: zero-copy disk import via Electron webUtils.getPathForFile (avoids Base64 RAM spikes on large videos!)
    if (typeof api.getPathForFile === 'function' && typeof api.importMediaPath === 'function') {
      const diskPath = api.getPathForFile(file);
      if (diskPath) {
        try {
          const out = await api.importMediaPath(diskPath);
          await finishImport(out);
          return;
        } catch {}
      }
    }

    // Fallback: Base64 transfer if native file path isn't exposed
    const reader = new FileReader();
    reader.onload = async () => {
      const res = String(reader.result || '');
      const idx = res.indexOf(',');
      if (idx < 0) return;
      const base64 = res.slice(idx + 1);
      const out = await api.importMediaBytes({ name: file.name, base64 });
      await finishImport(out);
    };
    reader.readAsDataURL(file);
  }

  const HUB_TAB_ORDER = ['acc', 'look', 'vibe', 'shift', 'hud'];
  const studioCollapsedCards = new Set(['look-slots', 'vibe-hmfx', 'hud-effort']);
  let studioSoftToggleUntil = 0;

  function normalizeHubTab(tab) {
    const t = String(tab || '').toLowerCase();
    if (t === 'acc') return 'acc';
    if (t === 'look' || t === 'backdrop' || t === 'fx' || t === 'ui') return 'look';
    if (t === 'vibe' || t === 'hotline' || t === 'ost' || t === 'sound') return 'vibe';
    if (t === 'shift' || t === 'pomo' || t === 'prompts') return 'shift';
    if (t === 'hud') return 'hud';
    return 'look';
  }

  function buildStudioSectionHtml(rawTab, cfg) {
    const tab = normalizeHubTab(rawTab);
    const mediaList = (currentState && currentState.mediaList || []).filter((m) => m.type !== 'audio');
    const soundPack = cfg.soundPack || 'velvet';
    const trailMode = cfg.trailMode || 'fluid';
    const textStyle = cfg.textStyle || 'hotline';
    const chatFontSize = Number(cfg.chatFontSize ?? 16);
    const soundVolume = Number(cfg.soundVolume ?? 0.38);
    const trailIntensity = Number(cfg.trailIntensity ?? 0.52);
    const trailSize = Number(cfg.trailSize ?? 85);
    const trailDecay = Number(cfg.trailDecay ?? 0.048);

    const chevSvg = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';

    const sliderHtml = (key, label, min, max, step, val, suffix = '') => {
      const pct = Math.max(0, Math.min(100, ((Number(val) - Number(min)) / Math.max(0.0001, Number(max) - Number(min))) * 100));
      return `
      <div class="lbg-slider">
        <label><span>${label}</span><span data-val="${key}">${val}${suffix}</span></label>
        <input type="range" data-key="${key}" data-suf="${suffix}" min="${min}" max="${max}" step="${step}" value="${val}" style="--lbg-fill:${pct.toFixed(1)}%;" />
      </div>
    `;
    };

    const switchRowHtml = (id, title, sub, isOn, tip = '') => `
      <button type="button" class="lbg-ios-row ${isOn ? 'on' : ''}" id="${id}" ${tip ? `title="${escHtml(tip)}"` : ''}>
        <span class="lbg-ios-meta">
          <span class="lbg-ios-name">${title}</span>
          ${sub ? `<span class="lbg-ios-sub">${sub}</span>` : ''}
        </span>
        <span class="lbg-ios-track"><span class="lbg-ios-knob"></span></span>
      </button>
    `;

    const cardHtml = (cardKey, title, innerHtml, collapsible = true) => {
      const isCol = collapsible && studioCollapsedCards.has(cardKey);
      return `
      <div class="lbg-ios-card ${isCol ? 'collapsed' : ''}" data-ios-card="${cardKey}">
        ${collapsible
          ? `<button type="button" class="lbg-ios-card-head" data-ios-toggle="${cardKey}"><span>${title}</span><span class="chev">${chevSvg}</span></button>`
          : `<div class="lbg-ios-card-head static"><span>${title}</span></div>`}
        <div class="lbg-ios-card-body"><div class="lbg-ios-card-inner">${innerHtml}</div></div>
      </div>
    `;
    };

    if (tab === 'look') {
      const bgInner = `
        <div class="lbg-seg">
          <button data-mode="liquid" class="${cfg.mode === 'liquid' ? 'active' : ''}">Liquid</button>
          <button data-mode="hybrid" class="${cfg.mode === 'hybrid' ? 'active' : ''}">Hybrid</button>
          <button data-mode="media" class="${cfg.mode === 'media' ? 'active' : ''}">Media</button>
        </div>
        <div class="lbg-presets">
          ${Object.entries(PRESETS).map(([k, v]) => `
            <button class="lbg-chip ${cfg.preset === k ? 'active' : ''}" data-preset="${k}">${v.label}</button>
          `).join('')}
        </div>
        <div class="lbg-media-grid">
          <div class="lbg-media-tile lbg-media-tile-add" id="lbg-dropzone" title="Добавить фото / GIF / видео (клик или перетащить)">
            <span class="plus">+</span>
            <span>Add</span>
          </div>
          ${mediaList.slice(0, 11).map((m) => {
            const url = currentState && currentState.mediaBaseUrl
              ? `${currentState.mediaBaseUrl}${encodeURIComponent(m.name)}`
              : '';
            const isVid = m.type === 'video';
            const isGif = /\.gif$/i.test(m.name || '');
            const isAct = cfg.mediaFile === m.name;
            const cachedThumb = isVid ? videoThumbCache.get(url) : '';
            const shortName = String(m.name || '').replace(/\.[^.]+$/, '').slice(0, 14);
            return `
              <div class="lbg-media-tile ${isAct ? 'active' : ''}" data-select-media="${escHtml(m.name)}" ${isVid ? `data-vid-url="${escHtml(url)}"` : ''} title="${escHtml(m.name)}">
                ${isVid
                  ? (cachedThumb
                    ? `<img src="${cachedThumb}" alt="" />`
                    : `<div class="lbg-media-vid-ph"><span class="vid-icon"><svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg></span><span class="vid-name">${escHtml(shortName || 'VIDEO')}</span></div>`)
                  : `<img src="${escHtml(url)}" loading="lazy" decoding="async" alt="" />`}
                ${isAct ? '<span class="lbg-media-check"></span>' : ''}
                ${(isVid || isGif) ? `<span class="lbg-media-badge">${isVid ? 'VID' : 'GIF'}</span>` : ''}
                <button type="button" class="lbg-media-del" data-del-media="${escHtml(m.name)}" title="Удалить">&times;</button>
              </div>
            `;
          }).join('')}
        </div>
        ${sliderHtml('mediaBlur', 'Media Blur', 0, 45, 1, cfg.mediaBlur, 'px')}
        ${sliderHtml('mediaOpacity', 'Media Opacity', 0.1, 1.0, 0.02, cfg.mediaOpacity)}
        ${sliderHtml('mediaBrightness', 'Brightness', 0.3, 1.3, 0.05, cfg.mediaBrightness)}
        ${sliderHtml('scrimOpacity', 'Readability Dim', 0, 0.8, 0.02, cfg.scrimOpacity)}
        <div class="lbg-ios-rows" style="margin-top:6px;">
          ${switchRowHtml('lbg-bg-hawaii', "Hawaii '85 Edges", 'Тёплый закатный контур по краям экрана', cfg.hawaiiEdges === true || (cfg.hawaiiEdges !== false && cfg.preset === 'hawaii-85'))}
          ${switchRowHtml('lbg-bg-cycle', 'Miami Cycle', `Авто-настроение по времени (${escHtml(getMiamiCycleInfo().label)})`, cfg.miamiCycle === true)}
        </div>
      `;

      const fxInner = `
        <div class="lbg-seg cols-4">
          ${Object.entries(TRAIL_MODES).map(([k, label]) => `
            <button data-trail="${k}" class="${trailMode === k ? 'active' : ''}">${label.split(' ')[0]}</button>
          `).join('')}
        </div>
        ${sliderHtml('trailIntensity', 'Trail Opacity', 0.1, 1.0, 0.04, trailIntensity)}
        ${sliderHtml('trailSize', 'Swirl Size', 35, 160, 5, trailSize, 'px')}
        ${sliderHtml('trailDecay', 'Fade Speed', 0.02, 0.12, 0.005, trailDecay)}
        ${sliderHtml('iridescence', 'Liquid Aurora', 0, 1.0, 0.02, cfg.iridescence)}
        ${sliderHtml('animSpeed', 'Flow Speed', 0.2, 3.0, 0.1, cfg.animSpeed, 'x')}
        <div class="lbg-ios-rows" style="margin-top:6px;">
          ${switchRowHtml('lbg-fx-caustics', 'WebGL2 Liquid Caustics', 'Живое преломление каустики и волн на GPU (~0.42x)', cfg.webglCaustics !== false)}
          ${switchRowHtml('lbg-fx-velrim', 'Velocity Input Rim', 'Нагрев неоновой рамки поля ввода от темпа печати (WPM)', cfg.velocityRim !== false)}
          ${switchRowHtml('lbg-fx-analog', 'Analog Optics', 'Хроматическая окантовка стекла 1px + глитч-переходы', cfg.analogOptics !== false)}
          ${switchRowHtml('lbg-fx-sidebar', 'Sidebar Prism', 'Неоновая подсветка бокового меню', cfg.sidebarGlow !== false)}
          ${switchRowHtml('lbg-fx-minsidebar', 'Minimal Sidebar', 'Воздушный сайдбар: свечение только на активных и ховере', cfg.minimalSidebar !== false)}
          ${switchRowHtml('lbg-fx-typing', 'Typing Sparks', 'Искры при наборе текста в чате', cfg.typingFx !== false)}
          ${switchRowHtml('lbg-fx-comp-always', 'Glass Input Rim', 'Постоянная световая рамка поля ввода', cfg.composerAlwaysGlow !== false)}
          ${switchRowHtml('lbg-fx-glint', 'Code Glass Glint', 'Блик за курсором на карточках кода', cfg.codeGlassGlint !== false)}
          ${switchRowHtml('lbg-fx-audioreact', 'Music-Reactive', 'Реакция свечения на басы OST', cfg.audioReactive !== false)}
          ${switchRowHtml('lbg-fx-beat', 'Beat Rim Pulse', 'Пульсация границ в такт музыке', cfg.beatPulseEnabled !== false)}
          ${switchRowHtml('lbg-fx-chaos', 'Chaos Engine', 'Случайные события и VHS-вспышки Майами', cfg.chaosMode !== false)}
          ${switchRowHtml('lbg-fx-whispers', 'Mascot Whispers', 'Реплики маскота при действиях', cfg.mascotWhispers !== false)}
          ${switchRowHtml('lbg-fx-afk', 'AFK Night Drift', 'Ночной режим при простое', cfg.afkDriftEnabled !== false)}
          ${switchRowHtml('lbg-fx-ripple', 'Click Ripple', 'Прицел-волна в точке клика', cfg.hmReticle === true)}
        </div>
        <div class="lbg-ios-actions-bar">
          <button type="button" class="lbg-ios-pill-btn accent" id="lbg-fx-surprise" title="Запустить случайный эффект прямо сейчас">Surprise Vibe</button>
        </div>
      `;

      const textInner = `
        <div class="lbg-seg">
          ${Object.entries(TEXT_STYLES).map(([k, label]) => `
            <button data-textstyle="${k}" class="${textStyle === k ? 'active' : ''}">${label}</button>
          `).join('')}
        </div>
        <div class="lbg-ios-rows" style="margin-bottom:8px;">
          ${switchRowHtml('lbg-fx-sway', 'Hotline 3D Float', 'Лёгкое 3D-покачивание заголовков', cfg.hotlineSway !== false)}
          ${switchRowHtml('lbg-fx-jitter', 'HM Text Jitter', 'Периодическая микро-дрожь акцентов', cfg.hmTextJitter !== false)}
          ${switchRowHtml('lbg-fx-underline', 'Neon Underline', 'Неоновое подчёркивание жирных фраз', cfg.hotlineUnderline !== false)}
          ${switchRowHtml('lbg-ui-herohud', 'Hero Status Line', 'Строка маски, смены и квоты под приветствием', cfg.heroHudLine !== false)}
        </div>
        ${sliderHtml('chatFontSize', 'Chat Text Size', 14, 26, 1, chatFontSize, 'px')}
        ${sliderHtml('glassBlur', 'Popover & Menu Blur', 0, 24, 1, cfg.glassBlur, 'px')}
        ${sliderHtml('surfaceOpacity', 'Panel Opacity', 0.12, 0.92, 0.02, cfg.surfaceOpacity)}
      `;

      const slotsInner = `
        <div class="lbg-slot-grid">
          ${[1, 2, 3, 4].map((slotNum) => {
            const profiles = (cfg.profiles && typeof cfg.profiles === 'object') ? cfg.profiles : {};
            const entry = profiles[slotNum] || DEFAULT_PROFILES[slotNum] || { name: `Slot ${slotNum}` };
            const isSlotAct = Number(cfg.activeSlot) === slotNum;
            return `
              <div class="lbg-slot-card ${isSlotAct ? 'active' : ''}">
                <div class="lbg-slot-head"><span>#${slotNum} ${escHtml(entry.name || `Slot ${slotNum}`)}</span></div>
                <div class="lbg-slot-btns">
                  <button type="button" class="lbg-btn-sm" data-slot-load="${slotNum}">Load</button>
                  <button type="button" class="lbg-btn-sm" data-slot-save="${slotNum}">Save</button>
                  <button type="button" class="lbg-btn-sm lbg-slot-peek" data-slot-peek="${slotNum}" title="Зажми и веди мышью для сравнения До/После (Ctrl+Alt+Shift+${slotNum})">Peek</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="lbg-ios-rows" style="margin-top:6px;">
          ${switchRowHtml('lbg-ost-autoproj', 'Auto-Project Slot', 'Авто-выбор слота 1..4 по папке проекта и названию чата', Boolean(cfg.autoProjectProfile))}
        </div>
        <div class="lbg-ios-actions-bar">
          <button type="button" class="lbg-ios-pill-btn" id="lbg-preset-export" title="Скопировать JSON пресета в буфер">Export JSON</button>
          <button type="button" class="lbg-ios-pill-btn" id="lbg-preset-import" title="Импортировать пресет из JSON">Import JSON</button>
        </div>
      `;

      return (
        cardHtml('look-bg', 'Фон и Стекло', bgInner, true) +
        cardHtml('look-text', 'Типографика и Панели', textInner, true) +
        cardHtml('look-fx', 'Шлейф и Эффекты', fxInner, true) +
        cardHtml('look-slots', 'Слоты Профилей (Ctrl+Alt+1..4 · Peek)', slotsInner, true)
      );
    }

    if (tab === 'vibe') {
      const curMask = cfg.hmMask || 'richard';
      const curMaskObj = HOTLINE_MASKS[curMask] || HOTLINE_MASKS.richard;
      const tracks = getOstTracks();
      const curTrack = tracks[ostTrackIdx] || null;
      const ostVol = Number(cfg.ostVolume ?? 0.25);
      const ostClock = getOstClockState();
      const curT = fmtClock(ostClock.cur);
      const durT = fmtClock(ostClock.dur);
      const ostPct = ostClock.pct;

      const masksInner = `
        <div class="lbg-mask-grid">
          ${Object.entries(HOTLINE_MASKS).map(([k, m], idx) => {
            const spr = getHmSprite(`mask_${k}`);
            return `
              <button class="lbg-mask-btn ${curMask === k ? 'active' : ''}" data-mask="${k}" style="--i:${idx};" title="${m.label} - ${m.role}">
                ${spr ? `<img src="${spr}" alt="${m.label}" />` : ''}
                <span>${m.label}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;

      const maskTrackMap = (cfg.ostMaskTracks && typeof cfg.ostMaskTracks === 'object') ? cfg.ostMaskTracks : {};
      const curBoundToMask = Boolean(curTrack && maskTrackMap[curMask] === curTrack.file);
      const trackToMaskLabel = new Map();
      for (const [mk, tf] of Object.entries(maskTrackMap)) {
        if (tf && HOTLINE_MASKS[mk] && !trackToMaskLabel.has(tf)) {
          trackToMaskLabel.set(tf, HOTLINE_MASKS[mk].label);
        }
      }
      const activeFavCount = tracks.reduce((acc, t) => acc + (ostFavoritesSet.has(t.file) ? 1 : 0), 0);
      const visibleTracks = tracks
        .map((t, i) => ({ t, i }))
        .filter(({ t }) => !ostFavOnly || activeFavCount === 0 || ostFavoritesSet.has(t.file));

      const ostInner = `
        <div class="lbg-ost-deck" id="lbg-ost-deck">
          <div class="lbg-ost-bar">
            <button class="lbg-btn-sm" id="lbg-ost-prev" title="Previous"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,20 9,12 19,4"/><rect x="5" y="4" width="2.5" height="16"/></svg></button>
            <button class="lbg-btn-sm ${ostPlaying ? 'active-pill' : ''}" id="lbg-ost-play">${ostPlaying ? 'Pause' : 'Play'}</button>
            <button class="lbg-btn-sm" id="lbg-ost-next" title="Next"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16"/></svg></button>
            <span class="lbg-ost-title">${curTrack ? escHtml(curTrack.title) : 'No tracks'}</span>
          </div>
          <div class="lbg-ost-subbar">
            <button class="lbg-btn-sm ${ostRepeatOne ? 'active-pill' : ''}" id="lbg-ost-loop" title="Повтор одного трека (Loop 1)">Loop 1</button>
            <button class="lbg-btn-sm ${ostShuffle ? 'active-pill' : ''}" id="lbg-ost-shuf" title="Shuffle">Shuf</button>
            <button class="lbg-btn-sm ${ostMuffled ? 'active-pill' : ''}" id="lbg-ost-muffle" title="Club Low-Pass Filter">Club</button>
            <button class="lbg-btn-sm ${ostFavOnly ? 'active-pill' : ''}" id="lbg-ost-fav-only" title="Фильтр: только Избранные треки">&#9733; ${activeFavCount}</button>
            <button class="lbg-btn-sm lbg-ost-bind-btn ${curBoundToMask ? 'active-pill' : ''}" id="lbg-ost-bind-mask" title="Привязать текущий трек к маске ${escHtml(curMaskObj.label)}">${curBoundToMask ? `&#10003; ${escHtml(curMaskObj.label)}` : `К ${escHtml(curMaskObj.label)}`}</button>
          </div>
          <div class="lbg-hm-seek" id="lbg-ost-scrub" title="Drag or click to seek">
            <div class="lbg-hm-seek-rail">
              <div class="lbg-hm-seek-fill" id="lbg-ost-fill" style="width:${ostPct.toFixed(1)}%;"></div>
              <div class="lbg-hm-seek-thumb" id="lbg-ost-thumb" style="left:${ostPct.toFixed(1)}%;"></div>
            </div>
          </div>
          <div class="lbg-mp-times" style="margin-bottom:0;"><span id="lbg-ost-cur">${curT}</span><span id="lbg-ost-dur">${durT}</span></div>
        </div>
        ${sliderHtml('ostVolume', 'Radio Volume', 0, 1.0, 0.02, ostVol)}
        <div class="lbg-ios-rows" style="margin:6px 0;">
          ${switchRowHtml('lbg-ost-mini', 'Floating Mini-Player', 'Отдельный мини-плеер при проигрывании', cfg.miniPlayerEnabled !== false)}
          ${switchRowHtml('lbg-ost-pin-mp', 'Pin Mini-Player', 'Держать мини-плеер видимым всегда', Boolean(miniPlayerPinned))}
          ${switchRowHtml('lbg-ost-blur-muf', 'Auto-Muffle on Blur', 'Приглушать звук за дверью клуба при потере фокуса', cfg.ostAutoMuffleOnBlur !== false)}
          ${switchRowHtml('lbg-ost-xfade', 'Smooth Crossfade', 'Плавный fade-in/fade-out на паузе и смене трека', cfg.ostCrossfade !== false)}
          ${switchRowHtml('lbg-ost-autobind', 'Mask & Slot Track Bind', 'Подхватывать привязанный трек при смене маски или слота', cfg.ostAutoBindTrack !== false)}
        </div>
        <div class="lbg-ost-list">
          ${visibleTracks.map(({ t, i }) => {
            const isFav = ostFavoritesSet.has(t.file);
            const boundMask = trackToMaskLabel.get(t.file) || '';
            return `
            <div class="lbg-ost-row ${i === ostTrackIdx ? (ostPlaying ? 'active' : 'paused') : ''}" data-ost-idx="${i}">
              <button type="button" class="lbg-ost-fav-btn ${isFav ? 'is-fav' : ''}" data-ost-fav="${escHtml(t.file)}" title="${isFav ? 'Убрать из избранного' : 'В избранное'}">${isFav ? '&#9733;' : '&#9734;'}</button>
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${escHtml(t.title)}</span>
              ${boundMask ? `<span class="lbg-ost-mask-chip" title="Привязан к маске ${escHtml(boundMask)}">${escHtml(boundMask)}</span>` : ''}
              <span style="opacity:0.65;font-size:10px;">${escHtml(t.game)}</span>
            </div>`;
          }).join('')}
        </div>
      `;

      const sfxInner = `
        <div class="lbg-sound-grid">
          ${Object.entries(SOUND_PACKS).map(([k, info], idx) => `
            <button class="lbg-sound-card ${soundPack === k ? 'active' : ''}" data-sound="${k}" style="--i:${idx};">
              <span class="sn">${info.label}</span>
              <span class="sd">${info.desc}</span>
            </button>
          `).join('')}
        </div>
        <div class="lbg-ios-rows" style="margin:6px 0;">
          ${switchRowHtml('lbg-snd-dyn', 'Combo Pitch & Stereo', 'Рост высоты и панорамы при серии нажатий', cfg.dynamicAudio !== false)}
          ${switchRowHtml('lbg-snd-ui', 'UI Click Sounds', 'Тактильные щелчки интерфейса', cfg.uiSounds !== false)}
        </div>
        ${sliderHtml('soundVolume', 'Master Volume', 0, 1.0, 0.05, soundVolume)}
        <div class="lbg-ios-actions-bar">
          <button type="button" class="lbg-ios-pill-btn" id="lbg-snd-test" title="Прослушать аккорд отправки">Test Chord</button>
        </div>
      `;

      const hmFxInner = `
        <div class="lbg-ios-rows">
          ${switchRowHtml('lbg-hm-combo', 'Combo & Mask HUD', 'Счётчик комбо и очков при быстром наборе', cfg.hmCombo !== false)}
          ${switchRowHtml('lbg-hm-vhs', 'VHS Tape Switch', 'VHS-перемотка при смене чата', cfg.hmVhs !== false)}
          ${switchRowHtml('lbg-hm-stage', 'Stage Clear Chip', 'Штамп STAGE CLEAR после ответа агента', cfg.hmStageClear !== false)}
          ${switchRowHtml('lbg-hm-rank', 'Level Rank S / A+', 'Оценка ранга на штампе завершения', cfg.hmRankGrade !== false)}
          ${switchRowHtml('lbg-hm-pers', 'Mascot Personality', 'Характер маскота и рулетка по двойному клику', cfg.mascotPersonality !== false)}
          ${switchRowHtml('lbg-hm-bpm', 'Typing BPM Pulse', 'Пульсация фона в ритме печати', cfg.hmBpmPulse !== false)}
          ${switchRowHtml('lbg-hm-shake', 'Enter Shake', 'Лёгкий удар экрана при отправке сообщения', cfg.hmShake !== false)}
          ${switchRowHtml('lbg-hm-scores', 'Score Popups', 'Всплывающие +pts очки при копировании и отправке', cfg.hmScorePopups !== false)}
          ${switchRowHtml('lbg-hm-scan', 'CRT Scanlines', 'Ретро сканлайны поверх экрана', Boolean(cfg.hmScanlines))}
          ${switchRowHtml('lbg-hm-palms', 'Miami Palms', 'Силуэты пальм с параллаксом на закате', cfg.hmPalmParallax === true)}
        </div>
      `;

      return (
        cardHtml('vibe-masks', `Маска · ${escHtml(curMaskObj.label)} (${escHtml(curMaskObj.role)})`, masksInner, true) +
        cardHtml('vibe-ost', 'Miami Radio OST (Drop MP3/WAV)', ostInner, true) +
        cardHtml('vibe-sfx', 'Звуки Клавиш (SFX)', sfxInner, true) +
        cardHtml('vibe-hmfx', 'Hotline Miami FX', hmFxInner, true)
      );
    }

    if (tab === 'shift') {
      const def = getPomoPresetDef(pomoState.preset);
      const leftSec = getPomoRemainingSec();
      const totalSec = pomoState.phase === 'break' ? def.breakSec : def.workSec;
      const pct = totalSec > 0 ? Math.max(0, Math.min(100, ((totalSec - leftSec) / totalSec) * 100)) : 0;
      const isBreak = pomoState.phase === 'break';
      const pomoInner = `
        <div class="lbg-pomo-hero ${isBreak ? 'is-break' : ''} ${pomoState.running ? 'is-running' : ''}">
          <div class="lbg-pomo-left">
            <span class="lbg-pomo-phase">${isBreak ? 'ПЕРЕРЫВ · BREAK' : 'ФОКУС-СМЕНА · WORK'}</span>
            <span class="lbg-pomo-clock" id="lbg-pomo-clock">${formatPomoClock(leftSec)}</span>
            <span class="lbg-pomo-meta">Закрыто смен: ${Number(pomoState.completedCycles || 0)} &bull; Пресет ${escHtml(def.label)}</span>
          </div>
          <div class="lbg-pomo-ctrls">
            <div class="lbg-pomo-btn-row">
              <button type="button" class="lbg-btn-sm ${pomoState.running ? 'active-pill' : ''}" id="lbg-pomo-toggle">${pomoState.running ? 'Пауза' : 'Старт'}</button>
              <button type="button" class="lbg-btn-sm" id="lbg-pomo-skip" title="Переключить фазу Смена / Перерыв">Фаза</button>
              <button type="button" class="lbg-btn-sm" id="lbg-pomo-reset" title="Сбросить таймер">Сброс</button>
            </div>
          </div>
        </div>
        <div class="lbg-pomo-progress"><i id="lbg-pomo-bar" style="width:${pct.toFixed(1)}%;"></i></div>
        <div class="lbg-seg" style="margin-bottom:7px;">
          ${Object.entries(POMO_PRESETS).map(([k, p]) => `
            <button type="button" data-pomo-preset="${k}" class="${pomoState.preset === k ? 'active' : ''}">${escHtml(p.label)}</button>
          `).join('')}
        </div>
        <div class="lbg-ios-rows">
          ${switchRowHtml('lbg-pomo-autofocus', 'Auto-Focus на смену', 'Включать Focus Mode и приглушать OST при старте смены', cfg.pomoAutoFocus !== false)}
        </div>
      `;

      const q = typeof promptHistorySearch === 'string' ? promptHistorySearch : '';
      const listHtml = typeof buildPromptHistoryItemsHtml === 'function' ? buildPromptHistoryItemsHtml(q) : '';
      const promptsInner = `
        <div class="lbg-ph-search-row">
          <input type="text" class="lbg-ph-search" id="lbg-ph-search" value="${escHtml(q)}" placeholder="Поиск по истории промптов..." />
          <button type="button" class="lbg-btn-sm" id="lbg-ph-clear" title="Очистить незакреплённые промпты">Очистить</button>
        </div>
        <div class="lbg-ph-list" id="lbg-ph-list">${listHtml}</div>
      `;

      return (
        cardHtml('shift-pomo', 'Таймер Смены (Pomodoro)', pomoInner, true) +
        cardHtml('shift-prompts', 'История Промптов (клик — вставить)', promptsInner, true)
      );
    }

    // tab === 'hud'
    const hasNativeApi = typeof api.getUsage === 'function' && typeof api.checkUpdate === 'function';
    const localVer = (currentState && currentState.version) || (updateStatus && updateStatus.localVersion) || '3.8.0';
    const wkTokM = Math.round(Number(cfg.usageWeeklyTokenBudget || 150000000) / 1e6);
    const wkCost = Math.round(Number(cfg.usageWeeklyCostBudget || 100));
    const updLine = !hasNativeApi
      ? 'Запусти reapply.ps1 один раз для активации нативного Usage HUD и авто-обновления.'
      : updateStatus
        ? (updateStatus.ok
            ? (updateStatus.updateAvailable
                ? `Доступна v${escHtml(updateStatus.remoteVersion)} (${escHtml(updateStatus.remoteShortSha)}): ${escHtml(updateStatus.commitMsg || '')}`
                : `Актуально: v${escHtml(localVer)} (${escHtml(updateStatus.remoteShortSha || 'main')})`)
            : `Ошибка проверки: ${escHtml(updateStatus.error || 'offline')}`)
        : `Установлена v${escHtml(localVer)} — Wenslpal/antigravity-liquid-glass`;
    const effortVer = (effortUpdateStatus && effortUpdateStatus.localVersion) || (currentState && currentState.effortVersion) || '1.5.3';
    const effortLine = effortUpdateStatus
      ? (effortUpdateStatus.ok
          ? (effortUpdateStatus.updateAvailable
              ? `Доступен v${escHtml(effortUpdateStatus.remoteVersion)} (сейчас v${escHtml(effortVer)})`
              : `Effort Slider v${escHtml(effortVer)} актуален`)
          : `Проверка Effort: ${escHtml(effortUpdateStatus.error || 'offline')}`)
      : `Встроенный Effort Slider v${escHtml(effortVer)}`;

    const chatHudInner = `
      <div class="lbg-ios-rows">
        ${switchRowHtml('lbg-hud-thoughts', 'In-Chat Thoughts', 'Живой HUD мыслей и действий прямо в чате', cfg.inlineThoughtsEnabled !== false)}
        ${switchRowHtml('lbg-hud-thoughts-ru', 'Auto-RU Thoughts', 'Авто-перевод мыслей агента на русский', cfg.inlineThoughtsRu !== false)}
        ${switchRowHtml('lbg-hud-thoughts-rainbow', 'Rainbow Thoughts', 'Радужный Miami-перелив на заголовке и акцентах', cfg.thoughtsRainbow !== false)}
        ${switchRowHtml('lbg-hud-inline-q', 'Inline 5h/Wk Bar', 'Полоска квот 5ч/нед внизу поля ввода', cfg.inlineQuotaBar !== false)}
        ${switchRowHtml('lbg-hud-compact-meta', 'Compact Hook & Steps', 'Компактные стеклянные плашки Hook и Worked-for', cfg.compactMetaRows !== false)}
        ${switchRowHtml('lbg-hud-hide-ext', 'Hide Ext Usage Bar', 'Скрыть дублирующую внешнюю капсулу квот', cfg.hideExternalUsageBar !== false)}
      </div>
    `;

    const islandHudInner = `
      <div class="lbg-ios-rows">
        ${switchRowHtml('lbg-hud-island', 'Dynamic Island', 'Умный верхний Остров с авто-уклонением и хабом', cfg.dynamicIsland !== false)}
        ${switchRowHtml('lbg-hud-island-tel', 'Island Mission Telemetry', 'GPU-прогресс шагов, активный файл тула и VHS-глитч ошибок', cfg.islandTelemetry !== false)}
        ${switchRowHtml('lbg-hud-accname', 'Account on Island', 'Показывать имя аккаунта на пилюле', cfg.showAccountName !== false)}
        ${switchRowHtml('lbg-hud-acc-claude', 'Claude/GPT in Acc Menu', 'Показывать квоты 3P моделей в списке аккаунтов', cfg.showClaudeQuotasInMenu === true)}
        ${switchRowHtml('lbg-hud-mask-email', 'Mask Acc Emails', 'Privacy Mode: скрывать адреса email звёздочками', cfg.maskAccountEmails === true)}
        ${switchRowHtml('lbg-hud-dodge', 'Smart Text Dodge', 'Уводить плавающие виджеты от текста чата', cfg.smartTextDodge !== false)}
        ${switchRowHtml('lbg-hud-am', '50B Answering Machine', 'Голосовой автоответчик в стиле Hotline Miami', cfg.answeringMachineEnabled !== false)}
        ${switchRowHtml('lbg-hud-bg-notify', 'Agent Done Alert', 'Звон и пробуждение OST, когда агент закончил в фоне', cfg.notifyAgentDone !== false)}
        ${switchRowHtml('lbg-hud-bg-toast', 'Agent Windows Toast', 'Свой тост Windows с маской (выкл, чтобы не дублировать нативный Antigravity)', cfg.notifyAgentDesktopToast === true)}
        ${switchRowHtml('lbg-hud-bg-unmuf', 'Unmuffle on Done', 'На пару секунд приоткрывать звук OST при завершении задачи', cfg.notifyAgentUnmuffle !== false)}
        ${switchRowHtml('lbg-hud-en', 'Topbar Usage HUD', 'Дополнительная капсула токенов в шапке', cfg.usageHud === true)}
        ${switchRowHtml('lbg-hud-auto-reload', 'Auto-Reload UI', 'Авто-перезагрузка окна по reload.trigger', cfg.autoReloadOnTrigger !== false)}
      </div>
      ${cfg.usageHud === true ? `
        <div style="margin-top:8px;">
          ${sliderHtml('usageWeeklyTokenBudgetM', 'Weekly Token Budget (M)', 20, 500, 10, wkTokM, 'M')}
          ${sliderHtml('usageWeeklyCostBudget', 'Weekly Cost Budget ($)', 10, 500, 10, wkCost, '$')}
        </div>
      ` : ''}
      <div class="lbg-ios-actions-bar">
        <button type="button" class="lbg-ios-pill-btn" id="lbg-hud-reset-pos">Сбросить позиции виджетов</button>
      </div>
    `;

    const effortInner = `
      <div class="lbg-ios-rows" style="margin-bottom:7px;">
        ${switchRowHtml('lbg-eff-en', 'Reasoning Effort Slider', effortLine, cfg.effortSliderEnabled !== false)}
        ${switchRowHtml('lbg-eff-auto', 'Auto-Update Slider', 'Автоматическая синхронизация слайдера с GitHub', cfg.effortAutoUpdate !== false)}
      </div>
      <div class="lbg-seg" style="margin-bottom:6px;">
        <button data-eff-motion="full" class="${(cfg.effortMotion || 'full') === 'full' ? 'active' : ''}">Full FX</button>
        <button data-eff-motion="fast" class="${cfg.effortMotion === 'fast' ? 'active' : ''}">Fast</button>
        <button data-eff-motion="quick" class="${cfg.effortMotion === 'quick' ? 'active' : ''}">Minimal</button>
      </div>
      <div class="lbg-seg" style="margin-bottom:7px;">
        <button data-eff-ticks="highlight" class="${(cfg.effortTicks || 'highlight') === 'highlight' ? 'active' : ''}">Bright Ticks</button>
        <button data-eff-ticks="dim" class="${cfg.effortTicks === 'dim' ? 'active' : ''}">Uniform</button>
        <button data-eff-ticks="hidden" class="${cfg.effortTicks === 'hidden' ? 'active' : ''}">Hidden</button>
      </div>
      <div class="lbg-ios-actions-bar">
        <button type="button" class="lbg-ios-pill-btn" id="lbg-eff-upd" ${effortUpdateBusy ? 'disabled' : ''}>${effortUpdateBusy ? 'Синхронизация...' : 'Update Slider'}</button>
      </div>
    `;

    const updInner = `
      <div class="lbg-upd-box">${updLine}</div>
      <div class="lbg-ios-rows" style="margin-bottom:6px;">
        ${switchRowHtml('lbg-upd-auto', 'Auto-Check Updates', 'Проверять свежие релизы на GitHub в фоне', cfg.autoCheckUpdates !== false)}
      </div>
      <div class="lbg-ios-actions-bar">
        <button type="button" class="lbg-ios-pill-btn" id="lbg-upd-check" ${updateBusy ? 'disabled' : ''}>${updateBusy ? 'Проверка...' : 'Check Updates'}</button>
        ${updateStatus && updateStatus.updateAvailable ? `
          <button type="button" class="lbg-ios-pill-btn accent" id="lbg-upd-apply" ${updateBusy ? 'disabled' : ''}>Update v${escHtml(updateStatus.remoteVersion)}</button>
        ` : `
          <button type="button" class="lbg-ios-pill-btn" id="lbg-upd-force" ${updateBusy ? 'disabled' : ''}>Force Sync GitHub</button>
        `}
      </div>
    `;

    return (
      cardHtml('hud-chat', 'Мысли и Чат', chatHudInner, true) +
      cardHtml('hud-island', 'Остров и Интерфейс', islandHudInner, true) +
      cardHtml('hud-effort', 'Reasoning Effort Slider', effortInner, true) +
      cardHtml('hud-upd', 'Обновления Liquid Glass', updInner, true)
    );
  }

  function bindStudioSectionEvents(panel, initialCfg) {
    if (!panel || !initialCfg) return;
    const getCfg = () => (currentState && currentState.config) || initialCfg;

    // Collapsible iOS glass cards (in-place height transition, zero flicker)
    panel.querySelectorAll('[data-ios-toggle]').forEach((headBtn) => {
      headBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        const key = headBtn.getAttribute('data-ios-toggle') || '';
        const card = headBtn.closest('.lbg-ios-card');
        if (!card || !key) return;
        const willCollapse = !card.classList.contains('collapsed');
        card.classList.toggle('collapsed', willCollapse);
        if (willCollapse) studioCollapsedCards.add(key);
        else studioCollapsedCards.delete(key);
        if (typeof persistIslandStateLocal === 'function') persistIslandStateLocal();
      });
    });

    // Helper: instant tactile iOS toggle flip in DOM reading live currentState.config on every click!
    const bindSwitch = (sel, handler) => {
      const btn = panel.querySelector(sel);
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        const liveCfg = getCfg();
        if (btn.classList.contains('lbg-ios-row')) {
          btn.classList.toggle('on');
          studioSoftToggleUntil = Date.now() + 260;
        }
        handler(liveCfg, btn);
      });
    };

    bindSwitch('#lbg-eff-en', (cfg) => { void savePatch({ effortSliderEnabled: cfg.effortSliderEnabled === false }, true); });
    bindSwitch('#lbg-eff-auto', (cfg) => { void savePatch({ effortAutoUpdate: cfg.effortAutoUpdate === false }, true); });
    panel.querySelector('#lbg-eff-upd')?.addEventListener('click', (e) => { e.stopPropagation(); void runEffortUpdate(false); });
    panel.querySelectorAll('[data-eff-motion]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        void savePatch({ effortMotion: btn.getAttribute('data-eff-motion') }, true);
      });
    });
    panel.querySelectorAll('[data-eff-ticks]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        void savePatch({ effortTicks: btn.getAttribute('data-eff-ticks') }, true);
      });
    });

    bindSwitch('#lbg-hud-inline-q', (cfg) => {
      void savePatch({ inlineQuotaBar: cfg.inlineQuotaBar === false }, true).then(() => { void pollUsageOnce(); });
    });
    bindSwitch('#lbg-hud-en', (cfg) => {
      studioSoftToggleUntil = 0; // Reveals budget sliders below
      void savePatch({ usageHud: cfg.usageHud !== true }, true).then(() => { void pollUsageOnce(); });
    });
    bindSwitch('#lbg-hud-hide-ext', (cfg) => {
      void savePatch({ hideExternalUsageBar: cfg.hideExternalUsageBar === false }, true);
    });
    bindSwitch('#lbg-hud-thoughts', (cfg) => {
      const nextVal = cfg.inlineThoughtsEnabled === false;
      void savePatch({ inlineThoughtsEnabled: nextVal }, true).then(() => {
        if (nextVal) void pollLiveThoughts(true);
        else renderInlineChatThoughts();
      });
    });
    bindSwitch('#lbg-hud-thoughts-ru', (cfg) => {
      void savePatch({ inlineThoughtsRu: cfg.inlineThoughtsRu === false }, true).then(() => {
        void pollLiveThoughts(true);
      });
    });
    bindSwitch('#lbg-hud-thoughts-rainbow', (cfg) => {
      void savePatch({ thoughtsRainbow: cfg.thoughtsRainbow === false }, true).then(() => {
        renderInlineChatThoughts();
      });
    });
    bindSwitch('#lbg-hud-accname', (cfg) => {
      void savePatch({ showAccountName: cfg.showAccountName === false }, true);
    });
    bindSwitch('#lbg-hud-acc-claude', (cfg) => {
      void savePatch({ showClaudeQuotasInMenu: cfg.showClaudeQuotasInMenu !== true }, true);
    });
    bindSwitch('#lbg-hud-mask-email', (cfg) => {
      void savePatch({ maskAccountEmails: cfg.maskAccountEmails !== true }, true);
    });
    bindSwitch('#lbg-hud-island', (cfg) => {
      studioSoftToggleUntil = 0;
      const next = cfg.dynamicIsland === false;
      void savePatch({ dynamicIsland: next }, true).then(() => {
        updateMaskVisuals();
        if (!next && typeof closeIslandHub === 'function') closeIslandHub(false);
      });
    });
    bindSwitch('#lbg-hud-island-tel', (cfg) => {
      const next = cfg.islandTelemetry === false;
      void savePatch({ islandTelemetry: next }, true).then(() => updateMaskVisuals());
    });
    bindSwitch('#lbg-hud-am', (cfg) => {
      void savePatch({ answeringMachineEnabled: cfg.answeringMachineEnabled === false }, true);
    });
    bindSwitch('#lbg-hud-bg-notify', (cfg) => {
      const next = cfg.notifyAgentDone === false;
      void savePatch({ notifyAgentDone: next }, true);
      showToast(next ? 'Звук завершения агента в фоне ВКЛ' : 'Звук завершения агента в фоне ВЫКЛ');
    });
    bindSwitch('#lbg-hud-bg-toast', (cfg) => {
      const next = cfg.notifyAgentDesktopToast !== true;
      void savePatch({ notifyAgentDesktopToast: next }, true);
      if (next && typeof window.Notification === 'function' && window.Notification.permission === 'default') {
        void window.Notification.requestPermission().catch(() => {});
      }
      showToast(next ? 'Windows-тост плагина ВКЛ' : 'Windows-тост плагина ВЫКЛ (только нативный)');
    });
    bindSwitch('#lbg-hud-bg-unmuf', (cfg) => {
      void savePatch({ notifyAgentUnmuffle: cfg.notifyAgentUnmuffle === false }, true);
    });
    bindSwitch('#lbg-hud-dodge', (cfg) => {
      const next = cfg.smartTextDodge === false;
      void savePatch({ smartTextDodge: next }, true).then(() => evaluateSmartTextDodge());
    });
    bindSwitch('#lbg-hud-compact-meta', (cfg) => {
      const next = cfg.compactMetaRows === false;
      document.documentElement.classList.toggle('ag-lbg-compact-meta', next);
      void savePatch({ compactMetaRows: next }, true);
    });
    bindSwitch('#lbg-hud-auto-reload', (cfg) => {
      const next = cfg.autoReloadOnTrigger === false;
      void savePatch({ autoReloadOnTrigger: next }, true);
      showToast(next ? 'Auto-Reload UI включён' : 'Auto-Reload UI выключен (обновляй через Ctrl+R)');
    });
    panel.querySelector('#lbg-hud-reset-pos')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      const fab = document.getElementById(FAB_ID);
      const mp = document.getElementById(MINI_PLAYER_ID);
      const st = document.getElementById(STUDIO_ID);
      if (fab) {
        fab.classList.remove('island-moved');
        if (fab.classList.contains('island-mode')) {
          fab.style.left = ''; fab.style.top = ''; fab.style.right = ''; fab.style.bottom = '';
        } else {
          fab.style.left = ''; fab.style.top = ''; fab.style.right = '22px'; fab.style.bottom = '20px';
        }
      }
      if (mp) { mp.style.left = '268px'; mp.style.top = ''; mp.style.right = ''; mp.style.bottom = '20px'; }
      if (st) { st.style.left = ''; st.style.top = ''; st.style.right = '22px'; st.style.bottom = '72px'; }
      lastAppliedPosKeys.fab = '';
      lastAppliedPosKeys.island = '';
      lastAppliedPosKeys.player = '';
      lastAppliedPosKeys.studio = '';
      void savePatch({ fabPos: null, islandPos: null, playerPos: null, studioPos: null, fabCompact: false }, true);
      if (typeof scheduleIslandSmartCenter === 'function') {
        lastIslandSmartCx = -1;
        scheduleIslandSmartCenter();
      }
      showToast('Позиции виджетов сброшены');
    });

    bindSwitch('#lbg-bg-hawaii', (cfg) => {
      const curOn = cfg.hawaiiEdges === true || (cfg.hawaiiEdges !== false && cfg.preset === 'hawaii-85');
      void savePatch({ hawaiiEdges: !curOn }, true);
    });
    bindSwitch('#lbg-bg-cycle', (cfg) => {
      const nextOn = cfg.miamiCycle !== true;
      void savePatch({ miamiCycle: nextOn }, true);
      if (nextOn) showToast(`Miami Cycle: ${getMiamiCycleInfo().label}`);
    });
    bindHotlineSeek(panel.querySelector('#lbg-ost-scrub'));
    bindDropTarget(panel.querySelector('#lbg-ost-deck'), true);
    bindSwitch('#lbg-fx-audioreact', (cfg) => { void savePatch({ audioReactive: cfg.audioReactive === false }, true); });
    bindSwitch('#lbg-fx-chaos', (cfg) => { void savePatch({ chaosMode: cfg.chaosMode === false }, true); });
    bindSwitch('#lbg-fx-whispers', (cfg) => { void savePatch({ mascotWhispers: cfg.mascotWhispers === false }, true); });
    bindSwitch('#lbg-fx-afk', (cfg) => {
      const next = cfg.afkDriftEnabled === false;
      if (!next) document.documentElement.classList.remove('ag-lbg-afk-drift');
      void savePatch({ afkDriftEnabled: next }, true);
    });
    bindSwitch('#lbg-fx-glint', (cfg) => {
      const next = cfg.codeGlassGlint === false;
      document.documentElement.classList.toggle('ag-lbg-code-glint', next);
      void savePatch({ codeGlassGlint: next }, true);
    });
    bindSwitch('#lbg-fx-beat', (cfg) => {
      const next = cfg.beatPulseEnabled === false;
      if (!next) setHotBassVars(0, 0);
      void savePatch({ beatPulseEnabled: next }, true);
    });
    bindSwitch('#lbg-fx-ripple', (cfg) => { void savePatch({ hmReticle: cfg.hmReticle !== true }, true); });
    panel.querySelector('#lbg-fx-surprise')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      triggerChaosEvent(true);
    });
    panel.querySelector('#lbg-ost-shuf')?.addEventListener('click', (e) => { e.stopPropagation(); ostToggleShuffle(); });
    panel.querySelector('#lbg-ost-loop')?.addEventListener('click', (e) => { e.stopPropagation(); ostToggleRepeatOne(); });
    panel.querySelector('#lbg-ost-fav-only')?.addEventListener('click', (e) => { e.stopPropagation(); ostToggleFavOnly(); });
    panel.querySelector('#lbg-ost-bind-mask')?.addEventListener('click', (e) => { e.stopPropagation(); bindCurrentTrackToMask(); });
    bindSwitch('#lbg-ost-mini', (cfg) => { void savePatch({ miniPlayerEnabled: cfg.miniPlayerEnabled === false }, true); });
    bindSwitch('#lbg-ost-pin-mp', () => {
      miniPlayerPinned = !miniPlayerPinned;
      void savePatch({ miniPlayerPinned }, true);
      renderMiniPlayer();
    });
    bindSwitch('#lbg-ost-blur-muf', (cfg) => {
      const next = cfg.ostAutoMuffleOnBlur === false;
      if (!next) { ostBlurMuffled = false; applyOstAudioParams(); }
      void savePatch({ ostAutoMuffleOnBlur: next }, true);
    });
    bindSwitch('#lbg-ost-xfade', (cfg) => { void savePatch({ ostCrossfade: cfg.ostCrossfade === false }, true); });
    bindSwitch('#lbg-ost-autobind', (cfg) => { void savePatch({ ostAutoBindTrack: cfg.ostAutoBindTrack === false }, true); });
    bindSwitch('#lbg-ost-autoproj', (cfg) => { void savePatch({ autoProjectProfile: !cfg.autoProjectProfile }, true); });
    panel.querySelector('#lbg-pomo-toggle')?.addEventListener('click', (e) => { e.stopPropagation(); playKeySound('ui'); togglePomoRunning(); });
    panel.querySelector('#lbg-pomo-skip')?.addEventListener('click', (e) => { e.stopPropagation(); playKeySound('ui'); skipPomoPhase(); });
    panel.querySelector('#lbg-pomo-reset')?.addEventListener('click', (e) => { e.stopPropagation(); playKeySound('ui'); resetPomo(); });
    bindSwitch('#lbg-pomo-autofocus', (cfg) => { void savePatch({ pomoAutoFocus: cfg.pomoAutoFocus === false }, true); });
    panel.querySelectorAll('[data-pomo-preset]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        switchPomoPreset(btn.getAttribute('data-pomo-preset') || '25/5');
      });
    });
    const phSearchInp = panel.querySelector('#lbg-ph-search');
    const phListEl = panel.querySelector('#lbg-ph-list');
    if (phListEl && typeof bindPromptHistoryListEvents === 'function') {
      bindPromptHistoryListEvents(phListEl);
    }
    if (phSearchInp instanceof HTMLInputElement) {
      phSearchInp.addEventListener('click', (e) => e.stopPropagation());
      phSearchInp.addEventListener('keydown', (e) => e.stopPropagation());
      phSearchInp.addEventListener('input', () => {
        promptHistorySearch = phSearchInp.value || '';
        if (phListEl && typeof buildPromptHistoryItemsHtml === 'function') {
          phListEl.innerHTML = buildPromptHistoryItemsHtml(promptHistorySearch);
          if (typeof bindPromptHistoryListEvents === 'function') bindPromptHistoryListEvents(phListEl);
        }
      });
    }
    panel.querySelector('#lbg-ph-clear')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      if (typeof clearUnpinnedPrompts === 'function') clearUnpinnedPrompts();
      if (phListEl && typeof buildPromptHistoryItemsHtml === 'function') {
        phListEl.innerHTML = buildPromptHistoryItemsHtml(promptHistorySearch);
        if (typeof bindPromptHistoryListEvents === 'function') bindPromptHistoryListEvents(phListEl);
      }
    });
    panel.querySelector('#lbg-preset-export')?.addEventListener('click', (e) => { e.stopPropagation(); exportPresetJson(); });
    panel.querySelector('#lbg-preset-import')?.addEventListener('click', (e) => { e.stopPropagation(); importPresetJson(); });
    panel.querySelector('#lbg-upd-check')?.addEventListener('click', (e) => { e.stopPropagation(); void runCheckUpdate(true); });
    panel.querySelector('#lbg-upd-apply')?.addEventListener('click', (e) => { e.stopPropagation(); void runAutoUpdate(false); });
    panel.querySelector('#lbg-upd-force')?.addEventListener('click', (e) => { e.stopPropagation(); void runAutoUpdate(true); });
    bindSwitch('#lbg-upd-auto', (cfg) => { void savePatch({ autoCheckUpdates: cfg.autoCheckUpdates === false }, true); });
    panel.querySelector('#lbg-ost-play')?.addEventListener('click', (e) => { e.stopPropagation(); ostTogglePlay(); });
    panel.querySelector('#lbg-ost-prev')?.addEventListener('click', (e) => { e.stopPropagation(); ostStepTrack(-1); });
    panel.querySelector('#lbg-ost-next')?.addEventListener('click', (e) => { e.stopPropagation(); ostStepTrack(1); });
    panel.querySelector('#lbg-ost-muffle')?.addEventListener('click', (e) => { e.stopPropagation(); ostToggleMuffle(); });
    panel.querySelectorAll('[data-ost-fav]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        ostToggleFavorite(btn.getAttribute('data-ost-fav') || '');
      });
    });
    panel.querySelectorAll('[data-ost-idx]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target instanceof HTMLElement && e.target.closest('[data-ost-fav]')) return;
        e.stopPropagation();
        ostPlayIndex(Number(row.getAttribute('data-ost-idx')), true);
      });
    });
    panel.querySelectorAll('[data-slot-load]').forEach((btn) => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); loadProfileSlot(Number(btn.getAttribute('data-slot-load'))); });
    });
    panel.querySelectorAll('[data-slot-save]').forEach((btn) => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); saveProfileSlot(Number(btn.getAttribute('data-slot-save'))); });
    });
    panel.querySelectorAll('[data-slot-peek]').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        startSlotWipePreview(Number(btn.getAttribute('data-slot-peek')), e.clientX);
      });
    });

    bindSwitch('#lbg-fx-caustics', (cfg) => {
      const next = cfg.webglCaustics === false;
      document.documentElement.classList.toggle('ag-lbg-caustics', next && !cfg.focusMode);
      void savePatch({ webglCaustics: next }, true);
    });
    bindSwitch('#lbg-fx-velrim', (cfg) => {
      const next = cfg.velocityRim === false;
      if (!next && activeComposerEl && activeComposerEl.isConnected) {
        activeComposerEl.style.removeProperty('--lbg-rim-heat');
      }
      void savePatch({ velocityRim: next }, true);
    });
    bindSwitch('#lbg-fx-sidebar', (cfg) => { void savePatch({ sidebarGlow: cfg.sidebarGlow === false }, true); });
    bindSwitch('#lbg-fx-minsidebar', (cfg) => {
      const next = cfg.minimalSidebar === false;
      document.documentElement.classList.toggle('ag-lbg-minimal-sidebar', next);
      void savePatch({ minimalSidebar: next }, true);
    });
    bindSwitch('#lbg-fx-analog', (cfg) => {
      const next = cfg.analogOptics === false;
      document.documentElement.classList.toggle('ag-lbg-analog-optics', next);
      void savePatch({ analogOptics: next }, true);
    });
    bindSwitch('#lbg-fx-typing', (cfg) => { void savePatch({ typingFx: cfg.typingFx === false }, true); });
    bindSwitch('#lbg-fx-sway', (cfg) => { void savePatch({ hotlineSway: cfg.hotlineSway === false }, true); });
    bindSwitch('#lbg-fx-jitter', (cfg) => { void savePatch({ hmTextJitter: cfg.hmTextJitter === false }, true); });
    bindSwitch('#lbg-fx-underline', (cfg) => { void savePatch({ hotlineUnderline: cfg.hotlineUnderline === false }, true); });
    bindSwitch('#lbg-ui-herohud', (cfg) => {
      const next = cfg.heroHudLine === false;
      document.documentElement.classList.toggle('ag-lbg-hero-hud', next);
      void savePatch({ heroHudLine: next }, true).then(() => scheduleScan(60));
    });
    bindSwitch('#lbg-fx-comp-always', (cfg) => { void savePatch({ composerAlwaysGlow: cfg.composerAlwaysGlow === false }, true); });
    bindSwitch('#lbg-snd-dyn', (cfg) => { void savePatch({ dynamicAudio: cfg.dynamicAudio === false }, true); });
    bindSwitch('#lbg-snd-ui', (cfg) => { void savePatch({ uiSounds: cfg.uiSounds === false }, true); });
    panel.querySelector('#lbg-snd-test')?.addEventListener('click', (e) => { e.stopPropagation(); playKeySound('send'); });

    panel.querySelectorAll('[data-mask]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.getAttribute('data-mask');
        if (!key) return;
        studioSoftToggleUntil = Date.now() + 560;
        panel.querySelectorAll('[data-mask]').forEach((b) => b.classList.toggle('active', b === btn));
        const mDef = HOTLINE_MASKS[key];
        const headSpan = panel.querySelector('[data-ios-toggle="vibe-masks"] span');
        if (mDef && headSpan && typeof morphMenuText === 'function') {
          morphMenuText(headSpan, `Маска · ${mDef.label} (${mDef.role})`, 'up');
        }
        applyMaskPreset(key);
      });
    });
    bindSwitch('#lbg-hm-combo', (cfg) => { void savePatch({ hmCombo: cfg.hmCombo === false }, true); });
    bindSwitch('#lbg-hm-vhs', (cfg) => { void savePatch({ hmVhs: cfg.hmVhs === false }, true); });
    bindSwitch('#lbg-hm-stage', (cfg) => { void savePatch({ hmStageClear: cfg.hmStageClear === false }, true); });
    bindSwitch('#lbg-hm-pers', (cfg) => { void savePatch({ mascotPersonality: cfg.mascotPersonality === false }, true); });
    bindSwitch('#lbg-hm-bpm', (cfg) => { void savePatch({ hmBpmPulse: cfg.hmBpmPulse === false }, true); });
    bindSwitch('#lbg-hm-shake', (cfg) => { void savePatch({ hmShake: cfg.hmShake === false }, true); });
    bindSwitch('#lbg-hm-scan', (cfg) => { void savePatch({ hmScanlines: !cfg.hmScanlines }, true); });
    bindSwitch('#lbg-hm-scores', (cfg) => { void savePatch({ hmScorePopups: cfg.hmScorePopups === false }, true); });
    bindSwitch('#lbg-hm-palms', (cfg) => {
      const next = cfg.hmPalmParallax !== true;
      document.documentElement.classList.toggle('ag-lbg-palms', next);
      void savePatch({ hmPalmParallax: next }, true);
    });
    bindSwitch('#lbg-hm-rank', (cfg) => { void savePatch({ hmRankGrade: cfg.hmRankGrade === false }, true); });

    panel.querySelectorAll('[data-textstyle]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        void savePatch({ textStyle: btn.getAttribute('data-textstyle'), enabled: true }, true);
      });
    });

    panel.querySelectorAll('[data-trail]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        void savePatch({ trailMode: btn.getAttribute('data-trail'), enabled: true }, true);
      });
    });

    panel.querySelectorAll('[data-sound]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextPack = btn.getAttribute('data-sound');
        void savePatch({ soundPack: nextPack }, true).then(() => {
          if (nextPack !== 'off') {
            playKeySound('key', 'a');
            setTimeout(() => playKeySound('key', 'k'), 90);
            setTimeout(() => playKeySound('space', ' '), 180);
          }
        });
      });
    });

    panel.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        void savePatch({ mode: btn.getAttribute('data-mode'), enabled: true }, true);
      });
    });

    panel.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        const nextPreset = btn.getAttribute('data-preset');
        const patch = { preset: nextPreset, enabled: true };
        if (nextPreset === 'hawaii-85') patch.hawaiiEdges = true;
        void savePatch(patch, true);
      });
    });

    const dz = panel.querySelector('#lbg-dropzone');
    if (dz) {
      dz.addEventListener('click', async (e) => {
        e.stopPropagation();
        const res = await api.pickMedia();
        if (res && res.state) applyState(res.state, true);
      });
      dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
      dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
      dz.addEventListener('drop', (e) => {
        e.preventDefault();
        dz.classList.remove('dragover');
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) void importDroppedFile(file);
      });
    }

    panel.querySelectorAll('[data-select-media]').forEach((row) => {
      const vidUrl = row.getAttribute('data-vid-url');
      if (vidUrl) {
        row.addEventListener('pointerenter', () => loadLazyVideoThumb(row, vidUrl), { once: true });
      }
      row.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target && e.target.getAttribute && e.target.getAttribute('data-del-media')) return;
        const name = row.getAttribute('data-select-media');
        const curMode = getCfg().mode || 'liquid';
        const nextMode = curMode === 'liquid' ? 'hybrid' : curMode;
        void savePatch({ mediaFile: name, mode: nextMode, enabled: true }, true);
      });
    });

    panel.querySelectorAll('[data-del-media]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const delName = btn.getAttribute('data-del-media');
        if (typeof evictVideoThumbByName === 'function') evictVideoThumbByName(delName);
        const res = await api.deleteMedia(delName);
        if (res && res.state) applyState(res.state, true);
      });
    });

    panel.querySelectorAll('input[type="range"]').forEach((inp) => {
      inp.addEventListener('pointerdown', (e) => { e.stopPropagation(); isDraggingSlider = true; });
      const endDrag = () => { isDraggingSlider = false; };
      inp.addEventListener('pointerup', endDrag);
      inp.addEventListener('pointercancel', endDrag);
      inp.addEventListener('change', endDrag);
      inp.addEventListener('input', () => {
        const key = inp.getAttribute('data-key');
        const suf = inp.getAttribute('data-suf') || '';
        const val = Number(inp.value);
        const minV = Number(inp.min || 0);
        const maxV = Number(inp.max || 100);
        const fillPct = Math.max(0, Math.min(100, ((val - minV) / Math.max(0.0001, maxV - minV)) * 100));
        inp.style.setProperty('--lbg-fill', `${fillPct.toFixed(1)}%`);
        const valEl = panel.querySelector(`[data-val="${key}"]`);
        if (valEl) valEl.textContent = `${val}${suf}`;
        if (key === 'ostVolume') {
          if (currentState && currentState.config) currentState.config.ostVolume = val;
          applyOstAudioParams();
        }
        if (key === 'usageWeeklyTokenBudgetM') {
          void savePatch({ usageWeeklyTokenBudget: Math.round(val * 1e6) }, false);
          return;
        }
        void savePatch({ [key]: val }, false);
      });
    });
  }

  function renderStudio() {
    if (!currentState) return;
    const cfg = currentState.config || {};
    const useIslandHub = cfg.dynamicIsland !== false && Boolean(document.getElementById('ag-lbg-island-menu'));

    if (useIslandHub) {
      // Ensure legacy separate studio window stays closed when Unified Dynamic Island Hub is active
      const legacySt = document.getElementById(STUDIO_ID);
      if (legacySt) legacySt.classList.remove('open');
      if (Date.now() < studioSoftToggleUntil) {
        if (typeof syncIslandMenuDynamicControls === 'function') syncIslandMenuDynamicControls();
        return;
      }
      const hub = document.getElementById('ag-lbg-island-menu');
      if (hub && hub.classList.contains('open') && typeof renderIslandAccountMenu === 'function') {
        if (islandHubTab === 'acc' && islandEditingAliasId) return;
        if (islandHubTab === 'shift' && document.activeElement && document.activeElement.id === 'lbg-ph-search') return;
        renderIslandAccountMenu({ preserveScroll: true });
      }
      return;
    }

    // Fallback floating Studio popover ONLY when Dynamic Island mode is explicitly disabled
    const panel = document.getElementById(STUDIO_ID);
    if (!panel) return;
    const prevScroll = panel.querySelector('.lbg-tab-body')?.scrollTop || 0;
    const normTab = normalizeHubTab(activeTab === 'acc' ? 'look' : activeTab);
    const bodyHtml = buildStudioSectionHtml(normTab, cfg);

    const headUpdBtn = updateStatus && updateStatus.updateAvailable
      ? `<button class="lbg-btn-sm upd-ready" id="lbg-head-upd" title="Click to install v${escHtml(updateStatus.remoteVersion)}">&#8679; v${escHtml(updateStatus.remoteVersion)}</button>`
      : '';

    panel.innerHTML = `
      <div class="lbg-head" title="Drag to move Studio (position auto-saves)">
        <span class="lbg-title"><span class="lbg-drag-dots"><i></i><i></i><i></i></span>LIQUID GLASS MIAMI</span>
        <div style="display:flex;gap:4px;align-items:center;">
          ${headUpdBtn}
          <button class="lbg-btn-sm ${cfg.focusMode ? 'active-pill' : ''}" id="lbg-focus" title="Focus / Work Mode (Ctrl+Shift+H)">Focus</button>
          <button class="lbg-btn-sm" id="lbg-reload" title="Reload UI Window">&#8635;</button>
          <button class="lbg-btn-sm ${cfg.enabled ? 'active-pill' : ''}" id="lbg-toggle-en">${cfg.enabled ? 'ON' : 'OFF'}</button>
          <button class="lbg-btn-sm" id="lbg-close" title="Close"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>
      </div>

      <div class="lbg-tabs">
        <button data-tab="look" class="${normTab === 'look' ? 'active' : ''}">Вид</button>
        <button data-tab="vibe" class="${normTab === 'vibe' ? 'active' : ''}">Вайб</button>
        <button data-tab="shift" class="${normTab === 'shift' ? 'active' : ''}">Смена</button>
        <button data-tab="hud" class="${normTab === 'hud' ? 'active' : ''}">HUD</button>
      </div>

      <div class="lbg-tab-body">${bodyHtml}</div>
    `;

    const tabBody = panel.querySelector('.lbg-tab-body');
    if (tabBody && prevScroll > 0) tabBody.scrollTop = prevScroll;

    panel.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        playKeySound('ui');
        activeTab = b.getAttribute('data-tab') || 'look';
        void savePatch({ studioTab: activeTab }, true);
        renderStudio();
      });
    });

    panel.querySelector('#lbg-head-upd')?.addEventListener('click', () => {
      if (updateStatus && updateStatus.updateAvailable) {
        void runAutoUpdate(false);
      } else {
        activeTab = 'hud';
        void savePatch({ studioTab: 'hud' }, true);
        renderStudio();
        void runCheckUpdate(true);
      }
    });
    panel.querySelector('#lbg-focus')?.addEventListener('click', () => toggleFocusMode());
    panel.querySelector('#lbg-reload')?.addEventListener('click', () => {
      if (typeof persistBeforeReloadSync === 'function') persistBeforeReloadSync();
      window.location.reload();
    });
    panel.querySelector('#lbg-close')?.addEventListener('click', () => {
      playKeySound('ui');
      studioOpen = false;
      panel.classList.remove('open');
      void savePatch({ studioOpen: false }, true);
    });
    panel.querySelector('#lbg-toggle-en')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ enabled: !cfg.enabled }, true);
    });

    bindStudioSectionEvents(panel, cfg);
  }
  // --- Keep Composer Flowing Continuously While Focused / Typing ---
  document.addEventListener('focusin', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.closest('#ag-liquid-bg-studio, #ag-lbg-island-menu')) return;
    if (t.tagName === 'TEXTAREA' || t.isContentEditable) {
      attachComposerFlow(t, false);
    }
  }, true);

  document.addEventListener('focusout', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (activeComposerEl && activeComposerEl.contains(t)) {
      setTimeout(() => {
        if (activeComposerEl && !activeComposerEl.contains(document.activeElement)) {
          activeComposerEl.classList.remove('ag-lbg-composer-focused', 'ag-lbg-composer-typing');
        }
      }, 120);
    }
  }, true);

  // --- Unified Global Keyboard Pipeline: Hotkeys + Draft Clear + Mascot Personality + Typing FX & Adaptive Sounds ---
  const BS_QUIPS = ['Передумал?', 'Стирай, бумага стерпит', 'Минус абзац — и ладно', 'Слова кончились?', 'Начинаем с чистого листа'];

  window.addEventListener('keydown', (e) => {
    lastUserActivityTs = Date.now();
    if (document.documentElement.classList.contains('ag-lbg-afk-drift')) {
      document.documentElement.classList.remove('ag-lbg-afk-drift');
    }

    if (e.key === 'Escape' && (studioOpen || islandHubPinned || document.getElementById('ag-lbg-island-menu')?.classList.contains('open'))) {
      closeIslandHub(true);
      return;
    }

    if (e.ctrlKey && e.shiftKey && (e.code === 'KeyH' || e.key.toLowerCase() === 'h' || e.key.toLowerCase() === 'р')) {
      e.preventDefault();
      toggleFocusMode();
      return;
    }

    if (e.ctrlKey && e.altKey && e.shiftKey && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
      e.preventDefault();
      if (!e.repeat) {
        startSlotWipePreview(Number(e.code.slice(-1)), prevMouse.x);
      }
      return;
    }

    if (e.ctrlKey && e.altKey && !e.shiftKey && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
      e.preventDefault();
      stopSlotWipePreview();
      loadProfileSlot(Number(e.code.slice(-1)));
      return;
    }

    if (e.ctrlKey && e.shiftKey && (e.code === 'KeyB' || e.key.toLowerCase() === 'b' || e.key.toLowerCase() === 'и')) {
      e.preventDefault();
      ensureStudioUi();
      toggleIslandHub();
      return;
    }

    const cfg = currentState && currentState.config;
    if (cfg && cfg.enabled && e.key === 'Backspace' && cfg.mascotPersonality !== false && !cfg.focusMode) {
      const now = Date.now();
      bsStreak = (now - bsLastTs < 420) ? (bsStreak + 1) : 1;
      bsLastTs = now;
      if (bsStreak === 11) {
        bsStreak = 0;
        const fab = document.getElementById(FAB_ID);
        if (fab) {
          fab.classList.remove('hm-fab-sassy');
          requestAnimationFrame(() => fab.classList.add('hm-fab-sassy'));
        }
        showMascotWhisper(BS_QUIPS[Math.floor(Math.random() * BS_QUIPS.length)], 2400);
      }
    } else if (e.key !== 'Backspace') {
      bsStreak = 0;
    }

    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.closest('#ag-liquid-bg-studio, #ag-lbg-island-menu')) return;
    const isEditable = target.tagName === 'TEXTAREA' || target.tagName === 'INPUT' || target.isContentEditable;
    if (!isEditable) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === 'Enter' && !e.shiftKey) {
      if (target.isContentEditable || target.tagName === 'TEXTAREA') {
        const sentTxt = readDraftFromEl(target);
        if (sentTxt && sentTxt.trim().length >= 2) recordSentPrompt(sentTxt);
        setTimeout(clearComposerDraft, 80);
      }
      if (cfg && cfg.enabled) {
        sessionPromptCount++;
        const comp = (activeComposerEl && activeComposerEl.isConnected ? activeComposerEl : target.closest('.ag-lbg-composer-card')) || target;
        const r = comp.getBoundingClientRect();
        spawnHmScorePopup('+250 SENT', r.left + r.width * 0.5, r.top - 10, 'gold');
      }
      playKeySound('send', 'Enter');
      if (cfg && cfg.hmMask === 'tony') {
        playKeySound('tony-punch');
      }
      spawnTypingParticles(target, 6, true);
      bumpComposerVelocityHeat(true);
      registerComboHit(true);
      triggerScreenShake(1.0);
      boostBpmPulse(0.55);
      const compCard = activeComposerEl && activeComposerEl.isConnected
        ? activeComposerEl
        : target.closest('.ag-lbg-composer-card');
      if (compCard) {
        compCard.classList.remove('ag-lbg-send-pulse');
        requestAnimationFrame(() => {
          compCard.classList.add('ag-lbg-send-pulse');
          setTimeout(() => compCard.classList.remove('ag-lbg-send-pulse'), 220);
        });
      }
      animateMascot('pop');
      triggerIslandEvent('launch');
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      playKeySound('back', 'Backspace');
      spawnTypingParticles(target, 2, false);
      bumpComposerVelocityHeat(false);
      boostBpmPulse(0.12);
    } else if (e.key === ' ') {
      playKeySound('space', ' ');
      spawnTypingParticles(target, 4, false);
      bumpComposerVelocityHeat(false);
      registerComboHit(false);
      boostBpmPulse(0.18);
    } else if (e.key.length === 1) {
      playKeySound('key', e.key);
      spawnTypingParticles(target, 3, false);
      bumpComposerVelocityHeat(false);
      registerComboHit(false);
      boostBpmPulse(0.16);
    }
  }, true);

  window.addEventListener('keyup', (e) => {
    if (!slotWipeActiveNum) return;
    if (
      ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code) ||
      e.key === 'Control' ||
      e.key === 'Alt' ||
      e.key === 'Shift'
    ) {
      stopSlotWipePreview();
    }
  }, true);

  // --- Vsync-locked Mouse Fluid Trail + Zero-Reflow GPU Parallax (moves outer wrap only, never the blurred img!) ---
  let cachedMediaWrap = null;
  function stepParallax() {
    if (document.hidden) {
      parallaxRaf = 0;
      return;
    }
    parallaxX += (targetParallaxX - parallaxX) * 0.05;
    parallaxY += (targetParallaxY - parallaxY) * 0.05;
    if (!cachedMediaWrap || !cachedMediaWrap.isConnected) {
      cachedMediaWrap = document.getElementById('ag-lbg-media-wrap');
    }
    if (cachedMediaWrap) {
      cachedMediaWrap.style.transform = `translate3d(${parallaxX.toFixed(1)}px, ${parallaxY.toFixed(1)}px, 0)`;
    }
    if (Math.abs(targetParallaxX - parallaxX) > 0.08 || Math.abs(targetParallaxY - parallaxY) > 0.08) {
      parallaxRaf = requestAnimationFrame(stepParallax);
    } else {
      parallaxRaf = 0;
    }
  }

  // Unified single 144Hz-safe pointermove listener (replaces 3 separate mousemove/pointermove listeners!)
  let unifiedMoveRaf = 0;
  let lastMoveEv = null;
  let lastGlintCard = null;
  let lastGlintRect = null;
  let lastGlintRectTs = 0;

  window.addEventListener('pointermove', (e) => {
    if (document.hidden) return;
    lastUserActivityTs = Date.now();
    const docEl = document.documentElement;
    if (docEl.classList.contains('ag-lbg-afk-drift')) {
      docEl.classList.remove('ag-lbg-afk-drift');
    }
    const cfg = currentState && currentState.config;
    const hasVisualMedia = Boolean(
      cfg && cfg.enabled && !cfg.focusMode && cfg.mode !== 'liquid' &&
      cfg.mediaFile && (cfg.mediaType === 'image' || cfg.mediaType === 'gif' || cfg.mediaType === 'video')
    );
    if (hasVisualMedia) {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      targetParallaxX = ((e.clientX / vw) - 0.5) * -6;
      targetParallaxY = ((e.clientY / vh) - 0.5) * -5;
      if (!parallaxRaf) parallaxRaf = requestAnimationFrame(stepParallax);
    }

    if (slotWipeActiveNum) {
      updateSlotWipePosition(e.clientX);
    }

    if (prevMouse.x < 0) {
      prevMouse = { x: e.clientX, y: e.clientY };
    } else {
      const vx = e.clientX - prevMouse.x;
      const vy = e.clientY - prevMouse.y;
      const distSq = vx * vx + vy * vy;
      if (distSq > 16) {
        addFluidSplash(e.clientX, e.clientY, vx, vy, 1);
        if (distSq > 210) {
          pushCausticsRipple(e.clientX, e.clientY, Math.min(0.95, 0.42 + Math.sqrt(distSq) * 0.006));
        }
        prevMouse = { x: e.clientX, y: e.clientY };
      }
    }

    const palmsOn = docEl.classList.contains('ag-lbg-palms');
    const heroActive = Boolean(cfg && cfg.enabled && !cfg.focusMode && cachedHeroEl && cachedHeroEl.isConnected);
    const codeCard = (cfg && cfg.enabled && cfg.codeGlassGlint !== false && e.target instanceof HTMLElement)
      ? e.target.closest('.md-code-surface, [data-ag-lbg-code="1"], .files-changed-header, [data-testid="changed-files-card-header"], [data-ag-lbg-code-card="1"], [data-ag-lbg-diff-card="1"]')
      : null;
    if (!codeCard) lastGlintCard = null;
    if (!palmsOn && !codeCard && !heroActive) return;

    lastMoveEv = { clientX: e.clientX, clientY: e.clientY, card: codeCard };
    if (!unifiedMoveRaf) {
      unifiedMoveRaf = requestAnimationFrame(() => {
        unifiedMoveRaf = 0;
        const ev = lastMoveEv;
        if (!ev) return;
        const vwNow = Math.max(1, window.innerWidth);
        const vhNow = Math.max(1, window.innerHeight);
        if (docEl.classList.contains('ag-lbg-palms')) {
          const p = document.getElementById('ag-lbg-palms');
          if (p) {
            const px = ((ev.clientX / vwNow) - 0.5) * -28;
            const py = ((ev.clientY / vhNow) - 0.5) * -10;
            p.style.setProperty('--lbg-px', `${px.toFixed(1)}px`);
            p.style.setProperty('--lbg-py', `${py.toFixed(1)}px`);
          }
        }
        if (cachedHeroEl && cachedHeroEl.isConnected) {
          const nx = (ev.clientX / vwNow) - 0.5;
          const ny = (ev.clientY / vhNow) - 0.5;
          const rx = `${(-ny * 8.5).toFixed(2)}deg`;
          const ry = `${(nx * 11).toFixed(2)}deg`;
          const tx = `${(nx * 7).toFixed(1)}px`;
          const ty = `${(ny * 4.5).toFixed(1)}px`;
          cachedHeroEl.style.setProperty('--lbg-hero-rx', rx);
          cachedHeroEl.style.setProperty('--lbg-hero-ry', ry);
          cachedHeroEl.style.setProperty('--lbg-hero-tx', tx);
          cachedHeroEl.style.setProperty('--lbg-hero-ty', ty);
          if (cachedHeroLogoEl && cachedHeroLogoEl.isConnected) {
            cachedHeroLogoEl.style.setProperty('--lbg-hero-tx', tx);
            cachedHeroLogoEl.style.setProperty('--lbg-hero-ty', ty);
          }
        }
        if (ev.card instanceof HTMLElement && ev.card.isConnected) {
          const now = performance.now();
          if (ev.card !== lastGlintCard || !lastGlintRect || now - lastGlintRectTs > 260) {
            lastGlintCard = ev.card;
            lastGlintRect = ev.card.getBoundingClientRect();
            lastGlintRectTs = now;
          }
          ev.card.style.setProperty('--lbg-cx', `${Math.round(ev.clientX - lastGlintRect.left)}px`);
          ev.card.style.setProperty('--lbg-cy', `${Math.round(ev.clientY - lastGlintRect.top)}px`);
        }
      });
    }
  }, { passive: true });

  window.addEventListener('mousedown', (e) => {
    addFluidSplash(e.clientX, e.clientY, 0, 0, 1.35);
    pushCausticsRipple(e.clientX, e.clientY, 0.88);
    if (e.target instanceof HTMLElement && !e.target.closest('#ag-liquid-bg-studio, #ag-lbg-island-menu, #ag-liquid-bg-fab, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts')) {
      spawnClickReticle(e.clientX, e.clientY);
      const sidebarItem = e.target.closest('[data-testid="conversation-row-sidebar"]');
      const newConvBtn = e.target.closest('[data-ag-lbg-newconv="1"], button, [role="button"]');
      if (sidebarItem) {
        const title = (sidebarItem.textContent || '').trim();
        triggerVhsSwitch(title);
        checkAutoProjectProfile(title);
      } else if (newConvBtn && (newConvBtn.getAttribute('data-ag-lbg-newconv') === '1' || /new conversation/i.test(newConvBtn.textContent || ''))) {
        triggerVhsSwitch('NEW SCENE');
      }
    }
    if ((studioOpen || islandHubPinned) && e.target instanceof Node) {
      const st = document.getElementById(STUDIO_ID);
      const hub = document.getElementById('ag-lbg-island-menu');
      const fab = document.getElementById(FAB_ID);
      const uh = document.getElementById(USAGE_HUD_ID);
      const inside = Boolean(
        (st && st.contains(e.target)) ||
        (hub && hub.contains(e.target)) ||
        (fab && fab.contains(e.target)) ||
        (uh && uh.contains(e.target))
      );
      if (!inside) {
        closeIslandHub(true);
      }
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    resizeFluidCanvas();
    resizeCausticsCanvas();
    scanWindowControls();
    const cfg = currentState && currentState.config;
    const fabEl = document.getElementById(FAB_ID);
    if (fabEl) {
      if (fabEl.classList.contains('island-mode')) {
        if (cfg && cfg.islandPos) applySavedPos(fabEl, cfg.islandPos, true);
      } else if (cfg && cfg.fabPos) {
        applySavedPos(fabEl, cfg.fabPos);
      }
    }
    if (cfg && cfg.playerPos) applySavedPos(document.getElementById(MINI_PLAYER_ID), cfg.playerPos);
    if (cfg && cfg.studioPos) applySavedPos(document.getElementById(STUDIO_ID), cfg.studioPos);
    updateChatScrollProgress();
    scheduleScan(160);
  });

  // Code-copy neon glass flash + HM score popup on Copy / Send
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    const btn = t.closest('button');
    if (!btn) return;
    if (btn.closest('.ag-lbg-composer-card') && btn.type === 'submit') {
      const inpEl = findChatInputElement();
      if (inpEl) {
        const sentTxt = readDraftFromEl(inpEl);
        if (sentTxt && sentTxt.trim().length >= 2) recordSentPrompt(sentTxt);
      }
      spawnHmScorePopup('+250 SENT', e.clientX - 24, e.clientY - 18, 'gold');
      triggerIslandEvent('launch');
    }
    const card = btn.closest('.md-code-surface, [data-ag-lbg-code-card="1"]');
    if (!card) return;
    const btnMeta = `${btn.getAttribute('aria-label') || ''} ${btn.title || ''} ${btn.textContent || ''}`;
    if (/run|apply|wrap|expand|collapse|accept|reject|insert|diff|more|less/i.test(btnMeta) && !/copy|копир/i.test(btnMeta)) {
      return;
    }
    playKeySound('ui');
    triggerIslandEvent('copy');
    card.classList.remove('ag-lbg-copy-flash');
    requestAnimationFrame(() => {
      card.classList.add('ag-lbg-copy-flash');
      setTimeout(() => card.classList.remove('ag-lbg-copy-flash'), 480);
    });
    spawnHmScorePopup('+100 COPY', e.clientX, e.clientY - 8, 'cyan');
  }, true);

  // 144Hz throttled scroll scanner + rAF-batched GPU chat scroll-progress laser
  let lastScrollScanTs = 0;
  let scrollProgressRaf = 0;
  window.addEventListener('scroll', (e) => {
    const tgt = e.target;
    if (tgt instanceof HTMLElement && tgt.closest('#ag-liquid-bg-studio, #ag-lbg-island-menu, #ag-lbg-chat-thoughts, .md-code-surface, .md-table-scroll, .monaco-editor')) {
      return;
    }
    const isSidebarScroll = tgt instanceof HTMLElement && Boolean(
      (cachedSidebarRoot && cachedSidebarRoot.contains(tgt)) || tgt.closest('aside, nav, [data-ag-lbg-sidebar-root="1"]')
    );
    // Native sidebar scrolling runs with ZERO JS interference (locked 144Hz, zero jank)
    if (isSidebarScroll) return;
    hideActionTooltip();
    const isChatScroll = tgt === document || (tgt instanceof HTMLElement && (tgt.matches('[data-testid="autoscroll-viewport"]') || Boolean(tgt.querySelector('[data-testid="agent-response"]'))));
    if (isChatScroll && !scrollProgressRaf) {
      scrollProgressRaf = requestAnimationFrame(() => {
        scrollProgressRaf = 0;
        updateChatScrollProgress();
      });
    }
    scheduleSmartDodge(260);
    const now = performance.now();
    if (fastScrollRaf || now - lastScrollScanTs < 240) return;
    lastScrollScanTs = now;
    fastScrollRaf = requestAnimationFrame(() => {
      fastScrollRaf = 0;
      try {
        scanChatTypography(isAgentStreamingNow());
      } catch {}
    });
  }, { passive: true, capture: true });

  // Prevent stuck drag/scrub flags when focus is lost or DOM redraws mid-drag
  const resetTransientDragFlags = () => {
    ostScrubbing = false;
    isDraggingSlider = false;
    stopSlotWipePreview();
  };
  window.addEventListener('blur', resetTransientDragFlags);
  window.addEventListener('pointerup', resetTransientDragFlags, { passive: true });
  window.addEventListener('pointercancel', resetTransientDragFlags, { passive: true });

  // Zero idle CPU/GPU when Antigravity is minimized or hidden
  document.addEventListener('visibilitychange', () => {
    document.documentElement.classList.toggle('ag-lbg-paused', document.hidden);
    syncFluidWorkerConfig();
    if (document.hidden) {
      stopSlotWipePreview();
      persistBeforeReloadSync();
    } else {
      wakeCaustics(1400);
      if (ostPlaying) {
        const ctx = getAudioCtx();
        if (ctx && ctx.state === 'suspended') void ctx.resume();
        if (ostAudioEl && ostAudioEl.paused && ostAudioEl.src) {
          void ostAudioEl.play().catch(() => {});
        }
        startAudioVisualizer();
      } else if (ostAutoResumePending) {
        ostPlayIndex(ostTrackIdx, true, { seekSec: ostPendingSeekSec, silent: true, isAutoRestore: true });
      }
      renderInlineChatThoughts();
    }
  });

  let popoverRaf = 0;
  function schedulePopovers() {
    if (popoverRaf) return;
    popoverRaf = requestAnimationFrame(() => {
      popoverRaf = 0;
      scanPopovers();
    });
  }

  const observer = new MutationObserver((mutations) => {
    let relevant = false;
    let addedFloating = false;
    let layoutChanged = false;
    const cfg = currentState && currentState.config;
    const revealEnabled = Boolean(cfg && cfg.enabled && (cfg.textStyle || 'hotline') !== 'clean');

    for (const m of mutations) {
      const tgt = m.target;
      if (tgt instanceof HTMLElement && (
        tgt.isContentEditable ||
        tgt.tagName === 'TEXTAREA' ||
        tgt.closest('[contenteditable="true"], textarea, [data-lbg-owned="1"], #ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-lbg-inline-quota, #ag-lbg-answering, #ag-lbg-island-menu, #ag-lbg-act-tip, #ag-lbg-toast, #ag-lbg-scan-beam, #ag-lbg-blank-guard, #ag-lbg-audio-edge, #ag-lbg-scroll-progress, #ag-usage-monitor-capsule, #ag-usage-monitor-portal')
      )) {
        continue;
      }
      if (tgt.nodeType === 3 && tgt.parentElement && tgt.parentElement.closest('[contenteditable="true"], textarea')) {
        continue;
      }
      // Completely ignore virtualized scroll/list mutations inside the native left sidebar -> locked 144Hz scroll, zero jank!
      if (
        cachedSidebarRoot && cachedSidebarRoot.isConnected &&
        tgt instanceof HTMLElement &&
        (cachedSidebarRoot === tgt || cachedSidebarRoot.contains(tgt)) &&
        !tgt.matches('[role="dialog"], [role="menu"], [role="listbox"]')
      ) {
        continue;
      }
      // Ignore mutations consisting solely of our own injected nodes (prevents MutationObserver feedback loops!)
      let hasNativeMutation = m.addedNodes.length === 0 && m.removedNodes.length === 0;
      if (!hasNativeMutation) {
        const isOwnNode = (n) => n instanceof HTMLElement && n.dataset.lbgOwned === '1';
        for (const n of m.addedNodes) { if (!isOwnNode(n)) { hasNativeMutation = true; break; } }
        if (!hasNativeMutation) {
          for (const n of m.removedNodes) { if (!isOwnNode(n)) { hasNativeMutation = true; break; } }
        }
      }
      if (!hasNativeMutation) continue;
      relevant = true;
      const inChatStream = tgt instanceof HTMLElement && Boolean(tgt.closest('[data-testid="agent-response"], [data-testid="autoscroll-viewport"]'));
      if (!inChatStream && (m.addedNodes.length > 0 || m.removedNodes.length > 0)) {
        for (const rn of m.removedNodes) {
          if (rn instanceof HTMLElement) {
            const rt = rn.tagName;
            if (rt === 'DIV' || rt === 'ASIDE' || rt === 'SECTION' || rt === 'MAIN' || rt === 'HEADER' || rt === 'NAV' || rn.getAttribute('role') === 'tab' || rn.getAttribute('role') === 'tablist') {
              layoutChanged = true;
              break;
            }
          }
        }
      }
      for (const node of m.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        if (node.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-lbg-inline-quota, #ag-lbg-answering, #ag-lbg-island-menu, #ag-lbg-act-tip, #ag-lbg-toast, #ag-lbg-scan-beam, #ag-lbg-blank-guard, #ag-lbg-audio-edge, #ag-lbg-scroll-progress, #ag-usage-monitor-capsule, #ag-usage-monitor-portal')) continue;
        const stAttr = node.getAttribute('style') || '';
        const roleAttr = node.getAttribute('role') || '';
        if (!inChatStream && (
          roleAttr === 'tab' ||
          roleAttr === 'tablist' ||
          node.tagName === 'ASIDE' ||
          node.tagName === 'HEADER' ||
          node.tagName === 'NAV' ||
          node.tagName === 'MAIN' ||
          node.tagName === 'SECTION' ||
          (node.tagName === 'DIV' && (node.classList.contains('monaco-editor') || node.classList.contains('part') || node.classList.contains('split-view-view') || node.children.length > 0))
        )) {
          layoutChanged = true;
        }
        if (
          tgt === document.body ||
          node.hasAttribute('data-radix-popper-content-wrapper') ||
          node.hasAttribute('data-floating-ui-portal') ||
          roleAttr === 'tooltip' ||
          roleAttr === 'menu' ||
          roleAttr === 'listbox' ||
          stAttr.includes('fixed') ||
          stAttr.includes('translate')
        ) {
          addedFloating = true;
        }
        // Queue surface candidates (zero getBoundingClientRect inside MutationObserver!)
        if (pendingSurfaceNodes.size < 400) {
          if (node.tagName === 'DIV' || node.tagName === 'SECTION' || node.tagName === 'ASIDE' || node.tagName === 'MAIN' || node.tagName === 'NAV' || node.tagName === 'HEADER' || node.tagName === 'FOOTER') {
            pendingSurfaceNodes.add(node);
          }
          if (node.children.length > 0 && pendingSurfaceNodes.size < 350) {
            const sub = node.querySelectorAll('div, section, aside, header');
            const cap = Math.min(sub.length, 24);
            for (let si = 0; si < cap; si++) pendingSurfaceNodes.add(sub[si]);
          }
        }
        if (revealEnabled && node.matches && node.matches('p, li, pre, blockquote, h1, h2, h3')) {
          pendingRevealNodes.add(node);
        }
      }
    }
    if (pendingRevealNodes.size > 0 && !revealFlushRaf) {
      revealFlushRaf = requestAnimationFrame(flushPendingRevealNodes);
    }
    if (addedFloating) schedulePopovers();
    if (layoutChanged) scheduleIslandSmartCenter();
    if (relevant) scheduleScan(480);
  });

  // --- Chat Composer Draft Auto-Save & Prompt History Ring (Last 30 Prompts) ---
  const DRAFT_STORAGE_KEY = 'ag_lbg_chat_draft_v1';
  const PROMPT_HISTORY_KEY = 'ag_lbg_prompt_history_v1';
  const PROMPT_HISTORY_MAX = 30;
  let draftSaveTimer = 0;
  let promptHistorySearch = '';
  let lastRecordedPromptSig = '';
  let lastRecordedPromptTs = 0;

  function loadPromptHistory() {
    try {
      const raw = localStorage.getItem(PROMPT_HISTORY_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr
        .filter((x) => x && typeof x.text === 'string' && x.text.trim().length > 0)
        .map((x) => ({
          id: String(x.id || `${x.ts || Date.now()}`),
          text: String(x.text),
          ts: Number(x.ts || Date.now()),
          pinned: Boolean(x.pinned),
        }));
    } catch {
      return [];
    }
  }

  function savePromptHistory(list) {
    try {
      localStorage.setItem(PROMPT_HISTORY_KEY, JSON.stringify(list.slice(0, PROMPT_HISTORY_MAX)));
    } catch {}
  }

  function recordSentPrompt(rawText) {
    const clean = String(rawText || '').replace(/\r\n/g, '\n').trim().slice(0, 4000);
    if (clean.length < 2) return;
    const now = Date.now();
    if (clean === lastRecordedPromptSig && now - lastRecordedPromptTs < 1500) return;
    lastRecordedPromptSig = clean;
    lastRecordedPromptTs = now;

    const list = loadPromptHistory();
    let wasPinned = false;
    const filtered = list.filter((item) => {
      if (item.text === clean) {
        if (item.pinned) wasPinned = true;
        return false;
      }
      return true;
    });
    const entry = {
      id: `p_${now}_${Math.random().toString(36).slice(2, 6)}`,
      text: clean,
      ts: now,
      pinned: wasPinned,
    };
    const next = [entry, ...filtered];
    const pinnedItems = next.filter((x) => x.pinned);
    const regularItems = next.filter((x) => !x.pinned);
    const trimmed = [...pinnedItems, ...regularItems].slice(0, PROMPT_HISTORY_MAX);
    trimmed.sort((a, b) => (Number(b.pinned) - Number(a.pinned)) || (b.ts - a.ts));
    savePromptHistory(trimmed);
    const livePhList = document.getElementById('lbg-ph-list');
    if (livePhList && islandHubTab === 'shift') {
      livePhList.innerHTML = buildPromptHistoryItemsHtml(promptHistorySearch);
      bindPromptHistoryListEvents(livePhList);
    }
  }

  function togglePinPrompt(id) {
    const list = loadPromptHistory();
    const target = list.find((x) => x.id === id);
    if (!target) return;
    target.pinned = !target.pinned;
    list.sort((a, b) => (Number(b.pinned) - Number(a.pinned)) || (b.ts - a.ts));
    savePromptHistory(list);
    showToast(target.pinned ? 'Промпт закреплён' : 'Промпт откреплён');
  }

  function deletePromptById(id) {
    const list = loadPromptHistory().filter((x) => x.id !== id);
    savePromptHistory(list);
  }

  function clearUnpinnedPrompts() {
    const list = loadPromptHistory().filter((x) => x.pinned);
    savePromptHistory(list);
    showToast('История очищена (закреплённые сохранены)');
  }

  function insertTextIntoComposer(text) {
    const str = String(text || '');
    if (!str) return false;
    const el = findChatInputElement();
    if (!el) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        void navigator.clipboard.writeText(str);
      }
      showToast('Поле ввода не найдено — скопировано в буфер');
      return false;
    }
    el.focus();
    try {
      if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
        const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
        const curVal = el.value || '';
        const nextVal = curVal.trim().length > 0 ? `${curVal}\n${str}` : str;
        if (setter) setter.call(el, nextVal);
        else el.value = nextVal;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      } else {
        const sel = window.getSelection();
        if (sel) {
          const range = document.createRange();
          range.selectNodeContents(el);
          range.collapse(false);
          sel.removeAllRanges();
          sel.addRange(range);
        }
        const curTxt = readDraftFromEl(el).trim();
        const toInsert = curTxt.length > 0 ? `\n${str}` : str;
        let ok = Boolean(document.execCommand && document.execCommand('insertText', false, toInsert));
        if (!ok) {
          // React-safe synthetic paste (NEVER assign el.textContent on React-owned contenteditable!)
          try {
            const dt = new DataTransfer();
            dt.setData('text/plain', toInsert);
            const pasteEv = new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: dt });
            el.dispatchEvent(pasteEv);
            ok = readDraftFromEl(el).includes(str.slice(0, 16));
          } catch {}
        }
        if (!ok && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          void navigator.clipboard.writeText(str);
          closeIslandHub(true);
          showToast('Промпт скопирован в буфер (Ctrl+V)');
          return true;
        }
      }
      persistComposerDraftNow();
      closeIslandHub(true);
      triggerIslandEvent('copy');
      showToast('Промпт вставлен в чат');
      return true;
    } catch {
      showToast('Не удалось вставить промпт');
      return false;
    }
  }

  function buildPromptHistoryItemsHtml(query = '') {
    const q = String(query || '').trim().toLowerCase();
    const all = loadPromptHistory();
    const list = q ? all.filter((item) => item.text.toLowerCase().includes(q)) : all;
    if (list.length === 0) {
      return `<div class="lbg-ph-empty">${all.length === 0 ? 'Пока пусто — отправь промпт в чат, и он появится здесь.' : 'Ничего не найдено по запросу.'}</div>`;
    }
    return list.map((item) => `
      <div class="lbg-ph-item ${item.pinned ? 'pinned' : ''}" data-ph-insert="${escHtml(item.id)}" title="Клик — вставить в поле ввода">
        <div class="lbg-ph-text">${escHtml(item.text)}</div>
        <div class="lbg-ph-foot">
          <span>${escHtml(fmtAgoRu(item.ts))} &bull; ${item.text.length} симв.</span>
          <span class="lbg-ph-tools">
            <button type="button" class="lbg-ph-btn" data-ph-copy="${escHtml(item.id)}" title="Скопировать">Копия</button>
            <button type="button" class="lbg-ph-btn pin ${item.pinned ? 'on' : ''}" data-ph-pin="${escHtml(item.id)}" title="${item.pinned ? 'Открепить' : 'Закрепить'}">${item.pinned ? '&#9733;' : '&#9734;'}</button>
            <button type="button" class="lbg-ph-btn del" data-ph-del="${escHtml(item.id)}" title="Удалить">&times;</button>
          </span>
        </div>
      </div>
    `).join('');
  }

  function bindPromptHistoryListEvents(listEl) {
    if (!listEl) return;
    const refreshList = () => {
      listEl.innerHTML = buildPromptHistoryItemsHtml(promptHistorySearch);
      bindPromptHistoryListEvents(listEl);
    };
    listEl.querySelectorAll('[data-ph-copy]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        const id = btn.getAttribute('data-ph-copy');
        const item = loadPromptHistory().find((x) => x.id === id);
        if (item && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          void navigator.clipboard.writeText(item.text).then(() => showToast('Промпт скопирован'));
        }
      });
    });
    listEl.querySelectorAll('[data-ph-pin]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        togglePinPrompt(btn.getAttribute('data-ph-pin') || '');
        refreshList();
      });
    });
    listEl.querySelectorAll('[data-ph-del]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        deletePromptById(btn.getAttribute('data-ph-del') || '');
        refreshList();
      });
    });
    listEl.querySelectorAll('[data-ph-insert]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target instanceof HTMLElement && e.target.closest('button')) return;
        e.stopPropagation();
        playKeySound('ui');
        const id = row.getAttribute('data-ph-insert');
        const item = loadPromptHistory().find((x) => x.id === id);
        if (item) insertTextIntoComposer(item.text);
      });
    });
  }

  function findChatInputElement() {
    const candidates = document.querySelectorAll('[contenteditable="true"], textarea');
    let best = null;
    for (const el of candidates) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-studio, #ag-lbg-mini-player, #ag-lbg-usage-popover')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 180 || r.height < 18 || r.bottom < window.innerHeight * 0.45) continue;
      best = el;
    }
    return best;
  }

  function readDraftFromEl(el) {
    if (!el) return '';
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return el.value || '';
    return (el.innerText || el.textContent || '').replace(/\u200B/g, '');
  }

  function persistComposerDraftNow() {
    try {
      const el = findChatInputElement();
      if (!el) return;
      const txt = readDraftFromEl(el);
      if (txt.trim().length > 0) {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({
          text: txt,
          ts: Date.now(),
          convId: getActiveConvId() || '',
        }));
      } else {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {}
  }

  function clearComposerDraft() {
    try { localStorage.removeItem(DRAFT_STORAGE_KEY); } catch {}
  }

  function initComposerDraftGuard() {
    document.addEventListener('input', (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      if (t.closest('#ag-liquid-bg-studio, #ag-lbg-mini-player')) return;
      if (t.isContentEditable || t.tagName === 'TEXTAREA') {
        clearTimeout(draftSaveTimer);
        draftSaveTimer = setTimeout(persistComposerDraftNow, 180);
      }
    }, true);

    window.addEventListener('beforeunload', () => {
      persistComposerDraftNow();
      persistBeforeReloadSync();
    });
    window.addEventListener('pagehide', () => {
      persistComposerDraftNow();
      persistBeforeReloadSync();
    });

    // Restore saved draft after reload if composer is empty and draft is fresh (< 20 min)
    let tries = 0;
    const restoreInterval = setInterval(() => {
      tries++;
      if (tries > 26) { clearInterval(restoreInterval); return; }
      try {
        const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (!raw) { clearInterval(restoreInterval); return; }
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.text || (Date.now() - Number(parsed.ts || 0)) > 20 * 60 * 1000) {
          clearComposerDraft();
          clearInterval(restoreInterval);
          return;
        }
        const curConv = getActiveConvId();
        if (parsed.convId && curConv && parsed.convId !== curConv) {
          clearInterval(restoreInterval);
          return;
        }
        const el = findChatInputElement();
        if (!el) return;
        const cur = readDraftFromEl(el).trim();
        if (cur.length > 0) {
          clearInterval(restoreInterval);
          return;
        }
        el.focus();
        if (el instanceof HTMLTextAreaElement) {
          el.value = parsed.text;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        } else {
          // React-safe text insertion (NEVER mutate el.textContent directly on React-owned contenteditable!)
          let ok = Boolean(document.execCommand && document.execCommand('insertText', false, parsed.text));
          if (!ok || !readDraftFromEl(el).trim()) {
            try {
              const dt = new DataTransfer();
              dt.setData('text/plain', parsed.text);
              el.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: dt }));
              ok = Boolean(readDraftFromEl(el).trim());
            } catch {}
          }
          if (!ok) {
            clearInterval(restoreInterval);
            return;
          }
        }
        showMascotWhisper('ЧЕРНОВИК ВОССТАНОВЛЕН', 2600);
        clearInterval(restoreInterval);
      } catch {
        clearInterval(restoreInterval);
      }
    }, 300);
  }

  // --- v2.7.0 Living Organism Suite: Focus Club Muffle, Mascot Personality + Roulette, AFK Night Drift, 50B Answering Machine, Code Glass Glint ---
  let sessionPromptCount = 0;
  let lastUserActivityTs = Date.now();
  let bsStreak = 0;
  let bsLastTs = 0;
  let amHideTimer = 0;
  let amNextTimer = 0;

  function spinMiamiRoulette() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    const maskKeys = Object.keys(HOTLINE_MASKS);
    const curMask = cfg.hmMask || 'richard';
    const otherMasks = maskKeys.filter((k) => k !== curMask);
    const nextKey = otherMasks[Math.floor(Math.random() * otherMasks.length)] || 'richard';
    applyMaskPreset(nextKey, { roulette: true });
  }

  function showAnsweringMachineMessage() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.focusMode || cfg.answeringMachineEnabled === false || document.hidden) return;
    let el = document.getElementById('ag-lbg-answering');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ag-lbg-answering';
      el.dataset.lbgOwned = '1';
      el.addEventListener('click', () => {
        el.classList.remove('visible');
        clearTimeout(amHideTimer);
      });
      document.body.appendChild(el);
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const lines = [
      `«50 Blessings на связи. Время ${hh}:${mm}. Сессия идёт ровно — не сбавляй темп.»`,
      sessionPromptCount > 0
        ? `«Запись #01. За эту смену уже ${sessionPromptCount} заходов в чат. Двигаем дальше.»`
        : `«Запись #01. Кассета крутится, неон горит. Ждём следующую задачу.»`,
      `«Ты знаешь, который час в Маями? ${hh}:${mm}. Код сам себя не поправит.»`,
      `«Линия чистая. Если наскучил вайб — дабл-клик по маске крутит рулетку.»`,
      `«Напоминалка с автоответчика: колесо по Острову крутит громкость OST, а средняя кнопка ставит паузу.»`,
    ];
    const msg = lines[Math.floor(Math.random() * lines.length)];
    el.innerHTML = `<div class="lbg-am-head"><span class="lbg-am-rec"></span><span>REC &bull; 50 BLESSINGS // ${hh}:${mm}</span></div><div class="lbg-am-body">${escHtml(msg)}</div>`;
    playKeySound('vhs');
    el.classList.add('visible');
    clearTimeout(amHideTimer);
    amHideTimer = setTimeout(() => el.classList.remove('visible'), 5200);
  }

  function scheduleNextAnsweringMachine() {
    clearTimeout(amNextTimer);
    const delayMs = (16 + Math.random() * 9) * 60 * 1000;
    amNextTimer = setTimeout(() => {
      showAnsweringMachineMessage();
      scheduleNextAnsweringMachine();
    }, delayMs);
  }

  function initLivingFeaturesV27() {
    const cfg0 = currentState && currentState.config;
    document.documentElement.classList.toggle('ag-lbg-code-glint', !cfg0 || cfg0.codeGlassGlint !== false);
    document.documentElement.classList.toggle('ag-lbg-analog-optics', !cfg0 || cfg0.analogOptics !== false);
    document.documentElement.classList.toggle('ag-lbg-compact-meta', !cfg0 || cfg0.compactMetaRows !== false);
    document.documentElement.classList.toggle('ag-lbg-minimal-sidebar', !cfg0 || cfg0.minimalSidebar !== false);

    // 1. Focus Club Muffle on window blur/focus (strictly respects manual Club Muffled toggle!)
    window.addEventListener('blur', () => {
      const cfg = currentState && currentState.config;
      if (!cfg || !cfg.enabled || cfg.ostAutoMuffleOnBlur === false) return;
      if (ostPlaying && !ostMuffled) {
        ostBlurMuffled = true;
        applyOstAudioParams();
      }
    });
    window.addEventListener('focus', () => {
      if (ostBlurMuffled) {
        ostBlurMuffled = false;
        applyOstAudioParams();
      }
      if (ostPlaying) {
        const ctx = getAudioCtx();
        if (ctx && ctx.state === 'suspended') void ctx.resume();
        if (ostAudioEl && ostAudioEl.paused && ostAudioEl.src) {
          void ostAudioEl.play().catch(() => {});
        }
      }
    });

    // 2. Mascot Personality & prompt counter are handled in the unified top-level window keydown listener.

    // 3. AFK Night Drift (pointermove & Code Glass Glint are handled in the unified top-level pointermove listener!)
    setInterval(() => {
      const cfg = currentState && currentState.config;
      if (!cfg || !cfg.enabled || cfg.focusMode || cfg.afkDriftEnabled === false || document.hidden) {
        document.documentElement.classList.remove('ag-lbg-afk-drift');
        return;
      }
      if (Date.now() - lastUserActivityTs >= 120000) {
        document.documentElement.classList.add('ag-lbg-afk-drift');
      }
    }, 15000);

    // 4. 50 Blessings Answering Machine scheduler
    scheduleNextAnsweringMachine();

    // 5. Smart Text Dodge (purely event-driven on scroll/resize/drag — ZERO periodic elementsFromPoint micro-stutters!)
    setTimeout(evaluateSmartTextDodge, 800);
    setTimeout(scanWindowControls, 400);
  }

  let dodgeTimer = 0;
  function scheduleSmartDodge(delayMs = 180) {
    clearTimeout(dodgeTimer);
    dodgeTimer = setTimeout(evaluateSmartTextDodge, delayMs);
  }

  function elementHasDirectText(el) {
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim().length >= 2) return true;
    }
    return false;
  }

  function hasReadableTextAtPoint(x, y) {
    if (x < 4 || y < 4 || x > window.innerWidth - 4 || y > window.innerHeight - 4) return false;
    const stack = document.elementsFromPoint(x, y);
    for (const el of stack) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-fab-whisper, #ag-lbg-answering')) {
        continue;
      }
      if (el.closest('aside, nav')) return false;
      if (el.matches('p, li, pre, code, h1, h2, h3, h4, blockquote, td, th, button, a, img, .lbg-th-text, .md-code-surface, .files-changed-header, [data-ag-lbg-chat-text="1"], [data-ag-lbg-code="1"], [data-ag-lbg-user-bubble="1"], [data-ag-lbg-code-card="1"], [data-ag-lbg-diff-card="1"], [data-testid="worked-for-collapsible"], [data-testid="system-message-row"], [contenteditable="true"], textarea')) {
        const txt = (el.textContent || '').trim();
        if (txt.length >= 2 || el.tagName === 'IMG') return true;
      }
      if ((el.tagName === 'DIV' || el.tagName === 'SPAN') && elementHasDirectText(el)) {
        return true;
      }
    }
    return false;
  }

  function rectsOverlap(l1, t1, w1, h1, r2) {
    if (!r2 || r2.width <= 0 || r2.height <= 0) return false;
    return l1 < r2.right && (l1 + w1) > r2.left && t1 < r2.bottom && (t1 + h1) > r2.top;
  }

  function rectHitsText(left, top, width, height, contentBox, probeBudget) {
    // Fast-path: if widget rectangle doesn't even intersect the visible chat content bounds, zero elementsFromPoint calls!
    if (contentBox && !rectsOverlap(left, top, width, height, contentBox)) return false;
    // Sample at most 3 points (center, top-left, bottom-right) with global per-pass budget cap (<= 4 probes total)
    const pts = [
      [left + width * 0.5, top + height * 0.5],
      [left + width * 0.16, top + height * 0.25],
      [left + width * 0.84, top + height * 0.75],
    ];
    for (const [x, y] of pts) {
      if (probeBudget.left <= 0) return false;
      probeBudget.left--;
      if (hasReadableTextAtPoint(x, y)) return true;
    }
    return false;
  }

  function resetWidgetDodge(el) {
    if (!el) return;
    el.style.setProperty('--lbg-dodge-x', '0px');
    el.style.setProperty('--lbg-dodge-y', '0px');
    el.classList.remove('lbg-dodge-ghost');
  }

  function evaluateSmartTextDodge() {
    const cfg = currentState && currentState.config;
    const targets = [
      document.getElementById(FAB_ID),
      document.getElementById(MINI_PLAYER_ID),
      document.getElementById('ag-lbg-answering'),
    ].filter(Boolean);

    if (!cfg || !cfg.enabled || cfg.smartTextDodge === false) {
      for (const el of targets) resetWidgetDodge(el);
      return;
    }

    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;

    // Precompute rough bounding box of visible chat column/latest cards (single read batch)
    let contentBox = null;
    const chatCards = document.querySelectorAll('[data-testid="agent-response"], [data-testid="user-message-bubble"], .ag-lbg-composer-card');
    if (chatCards.length > 0) {
      let minL = Infinity, minT = Infinity, maxR = -Infinity, maxB = -Infinity;
      const startIdx = Math.max(0, chatCards.length - 6);
      for (let i = startIdx; i < chatCards.length; i++) {
        const cr = chatCards[i].getBoundingClientRect();
        if (cr.width <= 0 || cr.height <= 0 || cr.bottom < 0 || cr.top > vh) continue;
        if (cr.left < minL) minL = cr.left;
        if (cr.top < minT) minT = cr.top;
        if (cr.right > maxR) maxR = cr.right;
        if (cr.bottom > maxB) maxB = cr.bottom;
      }
      if (minL < maxR && minT < maxB) {
        contentBox = { left: minL, top: minT, right: maxR, bottom: maxB, width: maxR - minL, height: maxB - minT };
      }
    }

    for (const el of targets) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.classList.contains('island-mode')) { resetWidgetDodge(el); continue; }
      if (el.classList.contains('dragging') || el.matches(':hover')) continue;
      if (el.id === MINI_PLAYER_ID && !el.classList.contains('visible')) { resetWidgetDodge(el); continue; }
      if (el.id === 'ag-lbg-answering' && !el.classList.contains('visible')) { resetWidgetDodge(el); continue; }

      const curDx = parseFloat(el.style.getPropertyValue('--lbg-dodge-x')) || 0;
      const curDy = parseFloat(el.style.getPropertyValue('--lbg-dodge-y')) || 0;
      const r = el.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) continue;

      const baseL = r.left - curDx;
      const baseT = r.top - curDy;
      const budget = { left: 4 };

      if (!rectHitsText(baseL, baseT, r.width, r.height, contentBox, budget)) {
        resetWidgetDodge(el);
        continue;
      }

      // Slide into the nearest clear margin (prefers right corridor outside contentBox with zero extra hit-tests!)
      let foundDx = null;
      let foundDy = null;
      const rightEdgeL = vw - r.width - 18;
      const dxRight = Math.max(0, rightEdgeL - baseL);
      const candidates = [
        [dxRight, 0],
        [dxRight, -54],
        [0, -64],
      ];
      for (const [dx, dy] of candidates) {
        const nl = baseL + dx;
        const nt = baseT + dy;
        if (nl < 12 || nt < 44 || nl + r.width > vw - 8 || nt + r.height > vh - 12) continue;
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) continue;
        if (!contentBox || !rectsOverlap(nl, nt, r.width, r.height, contentBox)) {
          foundDx = Math.round(dx);
          foundDy = Math.round(dy);
          break;
        }
        if (budget.left > 0) {
          budget.left--;
          if (!hasReadableTextAtPoint(nl + r.width * 0.5, nt + r.height * 0.5)) {
            foundDx = Math.round(dx);
            foundDy = Math.round(dy);
            break;
          }
        }
      }

      if (foundDx !== null && foundDy !== null) {
        el.style.setProperty('--lbg-dodge-x', `${foundDx}px`);
        el.style.setProperty('--lbg-dodge-y', `${foundDy}px`);
        el.classList.remove('lbg-dodge-ghost');
      } else {
        el.style.setProperty('--lbg-dodge-x', '0px');
        el.style.setProperty('--lbg-dodge-y', '0px');
        el.classList.add('lbg-dodge-ghost');
      }
    }
  }

  // --- Unified Dynamic Island Hub, Kinetic Menu & Smart Collision Engine (v3.8.0) ---
  const ISLAND_STORAGE_KEY = 'ag_lbg_island_state_v1';
  const HUB_TAB_LABELS = { acc: 'Акк', look: 'Вид', vibe: 'Вайб', shift: 'Смена', hud: 'HUD' };
  let islandMenuCloseTimer = 0;
  let islandMenuAccounts = [];
  let islandArmedDeleteId = '';
  let islandArmedDeleteTimer = 0;
  let islandEditingAliasId = '';
  let islandRefreshingAll = false;
  let islandMenuJustOpened = false;
  let islandFlashUntilMs = 0;
  let islandHubTab = 'acc';
  let islandLastSettingsTab = 'look';
  let islandHubPinned = false;

  function readSavedIslandState(cfg) {
    let ls = null;
    try {
      const raw = localStorage.getItem(ISLAND_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          ls = {
            lastTab: parsed.lastTab ? normalizeHubTab(parsed.lastTab) : '',
            lastSettingsTab: parsed.lastSettingsTab ? normalizeHubTab(parsed.lastSettingsTab === 'acc' ? 'look' : parsed.lastSettingsTab) : '',
            open: typeof parsed.open === 'boolean' ? parsed.open : null,
            collapsedCards: Array.isArray(parsed.collapsedCards) ? parsed.collapsedCards : null,
            ts: Number(parsed.ts || 0),
          };
        }
      }
    } catch {}

    const cfgTs = Number((cfg && cfg.updatedAt) || 0);
    const cfgLastTabRaw = cfg && typeof cfg.islandLastTab === 'string' && cfg.islandLastTab ? cfg.islandLastTab : '';
    const cfgStudioTabRaw = cfg && typeof cfg.studioTab === 'string' && cfg.studioTab ? cfg.studioTab : '';
    const cfgTab = cfgLastTabRaw
      ? normalizeHubTab(cfgLastTabRaw)
      : ((cfg && cfg.studioOpen === true && cfgStudioTabRaw) ? normalizeHubTab(cfgStudioTabRaw) : 'acc');
    const cfgSettingsTab = cfgStudioTabRaw
      ? normalizeHubTab(cfgStudioTabRaw === 'acc' ? 'look' : cfgStudioTabRaw)
      : (cfgTab !== 'acc' ? cfgTab : 'look');

    const preferLs = Boolean(ls && ls.lastTab && (!cfgLastTabRaw || ls.ts >= cfgTs));
    const lastTab = preferLs ? ls.lastTab : cfgTab;
    const lastSettingsTab = (preferLs && ls.lastSettingsTab)
      ? ls.lastSettingsTab
      : (lastTab !== 'acc' ? lastTab : cfgSettingsTab);
    const open = (ls && ls.open !== null && ls.ts >= cfgTs)
      ? ls.open
      : Boolean(cfg && cfg.studioOpen === true);

    return {
      lastTab,
      lastSettingsTab,
      open,
      collapsedCards: ls && Array.isArray(ls.collapsedCards) ? ls.collapsedCards : null,
    };
  }

  function persistIslandStateLocal() {
    try {
      localStorage.setItem(ISLAND_STORAGE_KEY, JSON.stringify({
        lastTab: normalizeHubTab(islandHubTab || 'acc'),
        lastSettingsTab: normalizeHubTab(islandLastSettingsTab === 'acc' ? 'look' : (islandLastSettingsTab || 'look')),
        open: Boolean(islandHubPinned || studioOpen),
        collapsedCards: Array.from(studioCollapsedCards),
        ts: Date.now(),
      }));
    } catch {}
  }

  function persistBeforeReloadSync() {
    persistIslandStateLocal();
    persistOstStateNow({ saveConfig: false });
    savePomoState();
  }

  function buildOstConfigSnapshot() {
    const tracks = getOstTracks();
    const curTrack = tracks[ostTrackIdx] || null;
    const trackFile = curTrack
      ? curTrack.file
      : String((currentState && currentState.config && currentState.config.ostLastTrack) || '');
    if (!trackFile) return {};
    const clock = getOstClockState();
    return {
      ostLastTrack: trackFile,
      ostLastTime: Math.max(0, Math.floor(clock.cur || 0)),
      ostWasPlaying: Boolean(ostPlaying || ostAutoResumePending),
    };
  }
  let islandSmartCenterRaf = 0;
  let lastIslandSmartCx = -1;
  let lastIslandSmartY = 5;
  let lastIslandSlim = false;
  let lastIslandSubDock = false;
  let islandGlideTimer = 0;
  let islandLayoutSettleTimer = 0;
  const islandCipherRafs = new WeakMap();

  const IM_SVG = {
    sort: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 15l5 5 5-5"/><path d="M7 9l5-5 5 5"/></svg>',
    eyeOpen: '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.4 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.6 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
    plus: '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    refresh: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',
    edit: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
    close: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    arrowRight: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    chevDown: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    play: '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>',
    pause: '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>',
    next: '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="4,5 15,12 4,19"/><rect x="17" y="5" width="3" height="14" rx="1"/></svg>',
    focus: '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.5"/><path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7Z"/></svg>',
    studio: '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    dock: '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><polyline points="5 12 12 5 19 12"/></svg>',
    sparkles: '<svg width="10.5" height="10.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  };

  function morphMenuText(el, nextText, dir = 'up') {
    if (!el) return;
    const s = String(nextText ?? '');
    if (el.textContent === s) return;
    const hadText = Boolean(el.textContent);
    el.textContent = s;
    if (!hadText) return;
    const cls = dir === 'down' ? 'lbg-im-morph-down' : 'lbg-im-morph-up';
    el.classList.remove('lbg-im-morph-up', 'lbg-im-morph-down');
    void el.offsetWidth;
    el.classList.add(cls);
    el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
  }

  function cipherScrambleText(el, targetText) {
    if (!el) return;
    const prevRaf = islandCipherRafs.get(el);
    if (prevRaf) cancelAnimationFrame(prevRaf);
    const dst = String(targetText || '');
    if (el.textContent === dst) return;
    const glyphs = '01*#@$%&+=-_';
    const startMs = performance.now();
    const durMs = 230;
    el.classList.add('lbg-im-cipher');
    const step = (now) => {
      if (!el.isConnected) {
        islandCipherRafs.delete(el);
        return;
      }
      if (document.hidden) {
        el.textContent = dst;
        el.classList.remove('lbg-im-cipher');
        islandCipherRafs.delete(el);
        return;
      }
      const p = Math.min(1, (now - startMs) / durMs);
      if (p >= 1) {
        el.textContent = dst;
        el.classList.remove('lbg-im-cipher');
        islandCipherRafs.delete(el);
        return;
      }
      const revealCount = Math.floor(p * dst.length);
      let out = '';
      for (let i = 0; i < dst.length; i++) {
        const ch = dst[i];
        if (i < revealCount || ch === '@' || ch === '.' || ch === ' ') {
          out += ch;
        } else {
          out += glyphs[(i * 7 + Math.floor(now * 0.05)) % glyphs.length];
        }
      }
      el.textContent = out;
      const id = requestAnimationFrame(step);
      islandCipherRafs.set(el, id);
    };
    const id = requestAnimationFrame(step);
    islandCipherRafs.set(el, id);
  }

  function animateMenuHeight(menu, mutatorFn) {
    if (!menu || typeof mutatorFn !== 'function') return;
    const startH = menu.getBoundingClientRect().height;
    mutatorFn();
    const endH = menu.getBoundingClientRect().height;
    if (Math.abs(endH - startH) < 2) return;
    menu.style.height = `${startH}px`;
    void menu.offsetHeight;
    menu.style.transition = 'height 0.28s cubic-bezier(0.22, 1.15, 0.36, 1), opacity 0.20s ease, transform 0.36s cubic-bezier(0.22, 1.24, 0.36, 1), left 0.48s cubic-bezier(0.22, 1.16, 0.36, 1), top 0.42s cubic-bezier(0.22, 1.16, 0.36, 1)';
    menu.style.height = `${endH}px`;
    const finish = () => {
      menu.style.height = '';
      menu.style.transition = '';
    };
    setTimeout(finish, 300);
  }

  function buildIslandMenuStatusData() {
    const cfg = (currentState && currentState.config) || {};
    const maskKey = cfg.hmMask || 'richard';
    const maskDef = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
    const isBusy = Boolean(
      (document.getElementById(CHAT_THOUGHTS_ID)?.dataset.live === '1') ||
      document.querySelector('[data-ag-lbg-working="1"]')
    );
    const isFocus = Boolean(cfg.focusMode);
    const stepLive = islandActiveStep && !islandActiveStep.isClear && islandActiveStep.total > 0 ? islandActiveStep : null;
    let leftText = `ГОТОВ · ${maskDef ? maskDef.label : 'MIAMI'}`;
    let dotColor = '#34d399';
    if (pomoState && pomoState.running) {
      const pClk = formatPomoClock(getPomoRemainingSec());
      if (pomoState.phase === 'break') {
        leftText = `ПЕРЕРЫВ · ${pClk}`;
        dotColor = '#34d399';
      } else if (isBusy) {
        const meta = ISLAND_PHASE_META[islandLivePhase] || ISLAND_PHASE_META.think;
        leftText = `СМЕНА ${pClk} · ${meta.label}`;
        dotColor = meta.color;
      } else {
        leftText = `СМЕНА · ${pClk}`;
        dotColor = isFocus ? '#38bdf8' : '#ffbe0b';
      }
    } else if (isBusy) {
      const meta = ISLAND_PHASE_META[islandLivePhase] || ISLAND_PHASE_META.think;
      if (stepLive) {
        const sNum = Math.max(stepLive.activeNum || 0, stepLive.done);
        leftText = `${sNum}/${stepLive.total} ${meta.label} · ${stepLive.title.slice(0, 26)}`;
      } else {
        leftText = `АГЕНТ · ${meta.label}`;
      }
      dotColor = meta.color;
    } else if (isFocus) {
      leftText = 'FOCUS MODE · ТИШИНА';
      dotColor = '#38bdf8';
    } else if (stepLive && stepLive.title) {
      const sNum = Math.max(stepLive.activeNum || 0, stepLive.done);
      leftText = `ШАГ ${sNum}/${stepLive.total} · ${stepLive.title.slice(0, 28)}`;
      dotColor = '#00f5ff';
    }
    const tracks = getOstTracks();
    const curTrack = tracks[ostTrackIdx] || tracks[0] || null;
    let rightText = `${islandMenuAccounts.length || 0} АКК`;
    if (ostPlaying && curTrack) {
      rightText = `OST · ${String(curTrack.title || '').slice(0, 16)}`;
    } else if (lastIslandSubDock) {
      rightText = 'AUTO-DOCK';
    } else if (lastIslandSlim) {
      rightText = 'AUTO-SLIM';
    }
    const ostLabel = curTrack ? String(curTrack.title || 'OST').slice(0, 17) : 'OST';
    const fab = document.getElementById(FAB_ID);
    const isMoved = Boolean(fab && fab.classList.contains('island-moved'));
    return { leftText, dotColor, rightText, ostLabel, isFocus, isMoved };
  }

  function updateHubTabGlider(menu) {
    if (!menu) return;
    const glider = menu.querySelector('.lbg-hub-tab-glider');
    const actBtn = menu.querySelector(`.lbg-hub-tab[data-hub-tab="${islandHubTab}"]`);
    if (!(glider instanceof HTMLElement) || !(actBtn instanceof HTMLElement)) return;
    const left = actBtn.offsetLeft;
    const w = actBtn.offsetWidth;
    if (w > 0) {
      glider.style.width = `${w}px`;
      glider.style.transform = `translateX(${left}px)`;
    }
  }

  function syncIslandHubHeader(menu) {
    if (!menu) return;
    const cfg = (currentState && currentState.config) || {};
    menu.classList.toggle('hub-wide', islandHubTab !== 'acc');
    menu.querySelectorAll('.lbg-hub-tab').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-hub-tab') === islandHubTab);
    });
    requestAnimationFrame(() => updateHubTabGlider(menu));

    const focusSys = menu.querySelector('#lbg-hub-focus');
    if (focusSys) focusSys.classList.toggle('focus-on', Boolean(cfg.focusMode));
    const enSys = menu.querySelector('#lbg-hub-en');
    if (enSys) {
      enSys.classList.toggle('on', Boolean(cfg.enabled));
      morphMenuText(enSys, cfg.enabled ? 'ON' : 'OFF', cfg.enabled ? 'up' : 'down');
    }
    const closeSys = menu.querySelector('#lbg-hub-close');
    if (closeSys instanceof HTMLElement) {
      closeSys.style.display = (islandHubPinned || islandHubTab !== 'acc') ? '' : 'none';
    }
    const updSys = menu.querySelector('#lbg-hub-upd');
    if (updSys instanceof HTMLElement) {
      if (updateStatus && updateStatus.updateAvailable) {
        updSys.style.display = '';
        updSys.textContent = `↑${updateStatus.remoteVersion}`;
      } else {
        updSys.style.display = 'none';
      }
    }
  }

  function ensureIslandHubShell(menu) {
    if (!menu || menu.dataset.hubShell === '1') return;
    menu.dataset.hubShell = '1';
    const stData = buildIslandMenuStatusData();
    menu.innerHTML = `
      <div class="lbg-hub-nav">
        <div class="lbg-hub-tabs" role="tablist">
          <span class="lbg-hub-tab-glider" aria-hidden="true"></span>
          <button type="button" class="lbg-hub-tab active" data-hub-tab="acc">Акк</button>
          <button type="button" class="lbg-hub-tab" data-hub-tab="look">Вид</button>
          <button type="button" class="lbg-hub-tab" data-hub-tab="vibe">Вайб</button>
          <button type="button" class="lbg-hub-tab" data-hub-tab="shift">Смена</button>
          <button type="button" class="lbg-hub-tab" data-hub-tab="hud">HUD</button>
        </div>
        <div class="lbg-hub-sys">
          <button type="button" class="lbg-hub-sbtn upd-ready" id="lbg-hub-upd" style="display:none;" title="Установить обновление"></button>
          <button type="button" class="lbg-hub-sbtn" id="lbg-hub-focus" title="Focus Mode (Ctrl+Shift+H)">${IM_SVG.focus}</button>
          <button type="button" class="lbg-hub-sbtn on" id="lbg-hub-en" title="Вкл / Выкл Liquid Glass">ON</button>
          <button type="button" class="lbg-hub-sbtn" id="lbg-hub-reload" title="Перезагрузить UI">${IM_SVG.refresh}</button>
          <button type="button" class="lbg-hub-sbtn" id="lbg-hub-close" style="display:none;" title="Свернуть Dynamic Island">${IM_SVG.close}</button>
        </div>
      </div>
      <div class="lbg-im-status-strip">
        <span class="lbg-im-status-left">
          <i class="lbg-im-status-dot" style="--lbg-act-c:${escHtml(stData.dotColor)};"></i>
          <span class="lbg-im-status-txt">${escHtml(stData.leftText)}</span>
        </span>
        <span class="lbg-im-status-right">${escHtml(stData.rightText)}</span>
      </div>
      <div class="lbg-hub-viewport">
        <div class="lbg-hub-pane"></div>
      </div>
    `;

    menu.querySelectorAll('.lbg-hub-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextTab = tabBtn.getAttribute('data-hub-tab') || 'acc';
        switchIslandHubTab(nextTab, true);
      });
    });
    menu.querySelector('#lbg-hub-focus')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      toggleFocusMode();
    });
    menu.querySelector('#lbg-hub-en')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      const curCfg = (currentState && currentState.config) || {};
      void savePatch({ enabled: !curCfg.enabled }, true);
    });
    menu.querySelector('#lbg-hub-reload')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      persistBeforeReloadSync();
      window.location.reload();
    });
    menu.querySelector('#lbg-hub-close')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      closeIslandHub(true);
    });
    menu.querySelector('#lbg-hub-upd')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      if (updateStatus && updateStatus.updateAvailable) void runAutoUpdate(false);
      else switchIslandHubTab('hud', true);
    });
  }

  function switchIslandHubTab(rawNextTab, pinHub = true) {
    const menu = document.getElementById('ag-lbg-island-menu');
    if (!menu) return;
    const nextTab = rawNextTab ? normalizeHubTab(rawNextTab) : 'acc';
    const prevTab = islandHubTab;
    const prevIdx = HUB_TAB_ORDER.indexOf(prevTab);
    const nextIdx = HUB_TAB_ORDER.indexOf(nextTab);
    const slideDir = nextTab === prevTab ? '' : (nextIdx > prevIdx ? 'slide-l' : 'slide-r');

    playKeySound('ui');
    islandHubTab = nextTab;
    if (nextTab !== 'acc') {
      islandLastSettingsTab = nextTab;
      activeTab = nextTab;
    }
    if (pinHub) {
      islandHubPinned = true;
      studioOpen = true;
    }
    persistIslandStateLocal();
    clearTimeout(islandMenuCloseTimer);
    ensureIslandHubShell(menu);
    syncIslandHubHeader(menu);
    positionIslandMenu();

    animateMenuHeight(menu, () => {
      renderIslandAccountMenu({ slideDir });
    });

    const patch = { islandLastTab: nextTab };
    if (nextTab !== 'acc') patch.studioTab = nextTab;
    if (pinHub) patch.studioOpen = true;
    void savePatch(patch, true);
    if (nextTab === 'acc' && islandMenuAccounts.length === 0 && typeof api.getAccounts === 'function') {
      void api.getAccounts().then((res) => {
        if (res && res.ok) {
          islandMenuAccounts = res.accounts || [];
          if (!islandEditingAliasId && islandHubTab === 'acc' && menu.classList.contains('open')) {
            renderIslandAccountMenu({ preserveScroll: true });
          }
        }
      }).catch(() => {});
    }
    setTimeout(() => {
      positionIslandMenu();
      updateHubTabGlider(menu);
    }, 180);
  }

  function openIslandHub(tab = '', pin = false, opts = {}) {
    const cfg = (currentState && currentState.config) || {};
    const fab = document.getElementById(FAB_ID);
    const menu = document.getElementById('ag-lbg-island-menu');
    const useHub = cfg.dynamicIsland !== false && Boolean(fab && menu);
    const shouldPersist = opts.persist !== false;

    if (!useHub) {
      // Fallback floating Studio popover only when Dynamic Island is explicitly disabled
      const st = document.getElementById(STUDIO_ID);
      if (tab) activeTab = normalizeHubTab(tab === 'acc' ? 'look' : tab);
      studioOpen = true;
      if (st) {
        if (cfg.studioPos) applySavedPos(st, cfg.studioPos);
        else positionStudioNearFab();
        st.classList.add('open');
      }
      renderStudio();
      if (shouldPersist) void savePatch({ studioTab: activeTab, studioOpen: true }, true);
      return;
    }

    // Hide legacy separate Studio window forever while Dynamic Island is enabled
    const legacySt = document.getElementById(STUDIO_ID);
    if (legacySt) legacySt.classList.remove('open');

    clearTimeout(islandMenuCloseTimer);
    const targetTab = tab ? normalizeHubTab(tab) : (islandHubTab ? normalizeHubTab(islandHubTab) : 'acc');
    const prevTab = islandHubTab;
    const wasOpen = menu.classList.contains('open');
    islandHubTab = targetTab;
    if (targetTab !== 'acc') {
      islandLastSettingsTab = targetTab;
      activeTab = targetTab;
    }
    if (pin) {
      islandHubPinned = true;
      studioOpen = true;
    }
    if (!wasOpen) islandMenuJustOpened = true;
    persistIslandStateLocal();

    ensureIslandHubShell(menu);
    syncIslandHubHeader(menu);
    const slideDir = (wasOpen && prevTab !== targetTab)
      ? (HUB_TAB_ORDER.indexOf(targetTab) > HUB_TAB_ORDER.indexOf(prevTab) ? 'slide-l' : 'slide-r')
      : '';
    if (wasOpen && prevTab !== targetTab) {
      animateMenuHeight(menu, () => renderIslandAccountMenu({ slideDir }));
    } else {
      renderIslandAccountMenu({ slideDir });
    }
    positionIslandMenu();
    menu.classList.add('open');
    fab.classList.add('island-menu-open');
    if (!wasOpen) {
      requestAnimationFrame(() => {
        if (menu.classList.contains('open')) {
          menu.classList.add('tracking');
          updateHubTabGlider(menu);
        }
      });
    } else {
      requestAnimationFrame(() => updateHubTabGlider(menu));
    }
    if (pin && shouldPersist) {
      const patch = { islandLastTab: targetTab, studioOpen: true };
      if (targetTab !== 'acc') patch.studioTab = targetTab;
      void savePatch(patch, true);
    }
  }

  function closeIslandHub(persist = true) {
    clearTimeout(islandMenuCloseTimer);
    const wasPinnedOrOpen = Boolean(studioOpen || islandHubPinned);
    islandHubPinned = false;
    islandArmedDeleteId = '';
    islandEditingAliasId = '';
    studioOpen = false;
    const menu = document.getElementById('ag-lbg-island-menu');
    const fab = document.getElementById(FAB_ID);
    const st = document.getElementById(STUDIO_ID);
    if (menu) menu.classList.remove('open', 'tracking');
    if (fab) fab.classList.remove('island-menu-open');
    if (st) st.classList.remove('open');
    persistIslandStateLocal();
    if (persist && wasPinnedOrOpen) {
      void savePatch({ studioOpen: false, islandLastTab: islandHubTab }, true);
    }
  }

  function toggleIslandHub(defaultTab = '') {
    const cfg = (currentState && currentState.config) || {};
    const menu = document.getElementById('ag-lbg-island-menu');
    const useHub = cfg.dynamicIsland !== false && Boolean(menu);

    if (!useHub) {
      studioOpen = !studioOpen;
      const st = document.getElementById(STUDIO_ID);
      if (st) {
        if (cfg.studioPos) applySavedPos(st, cfg.studioPos);
        else positionStudioNearFab();
        st.classList.toggle('open', studioOpen);
      }
      if (studioOpen) renderStudio();
      void savePatch({ studioOpen }, true);
      return;
    }

    const isOpen = menu.classList.contains('open');
    if (isOpen && islandHubPinned) {
      closeIslandHub(true);
      return;
    }
    const nextTab = defaultTab
      ? normalizeHubTab(defaultTab)
      : (islandHubTab ? normalizeHubTab(islandHubTab) : 'acc');
    openIslandHub(nextTab, true);
  }

  function syncIslandMenuDynamicControls() {
    const menu = document.getElementById('ag-lbg-island-menu');
    if (!menu || !menu.classList.contains('open')) return;
    syncIslandHubHeader(menu);
    const st = buildIslandMenuStatusData();
    const dot = menu.querySelector('.lbg-im-status-dot');
    if (dot) dot.style.setProperty('--lbg-act-c', st.dotColor);
    morphMenuText(menu.querySelector('.lbg-im-status-txt'), st.leftText, 'up');
    morphMenuText(menu.querySelector('.lbg-im-status-right'), st.rightText, 'down');

    const ostBtn = menu.querySelector('#lbg-im-q-ost');
    if (ostBtn) {
      ostBtn.classList.toggle('on', Boolean(ostPlaying));
      const ico = ostBtn.querySelector('.lbg-im-qico');
      const wantState = ostPlaying ? 'pause' : 'play';
      if (ico && ostBtn.getAttribute('data-ost-state') !== wantState) {
        ostBtn.setAttribute('data-ost-state', wantState);
        ico.innerHTML = ostPlaying ? IM_SVG.pause : IM_SVG.play;
      }
      morphMenuText(ostBtn.querySelector('.lbg-im-qtxt'), ostPlaying ? st.ostLabel : 'OST', 'up');
    }
    const focusBtn = menu.querySelector('#lbg-im-q-focus');
    if (focusBtn) {
      focusBtn.classList.toggle('focus-on', st.isFocus);
      morphMenuText(focusBtn.querySelector('.lbg-im-qtxt'), st.isFocus ? 'Focus ON' : 'Focus', st.isFocus ? 'up' : 'down');
    }
    const dockBtn = menu.querySelector('#lbg-im-q-dock');
    if (dockBtn) {
      dockBtn.classList.toggle('on', st.isMoved);
      const ico = dockBtn.querySelector('.lbg-im-qico');
      const wantMode = st.isMoved ? 'dock' : 'vibe';
      if (ico && dockBtn.getAttribute('data-dock-mode') !== wantMode) {
        dockBtn.setAttribute('data-dock-mode', wantMode);
        ico.innerHTML = st.isMoved ? IM_SVG.dock : IM_SVG.sparkles;
      }
      morphMenuText(dockBtn.querySelector('.lbg-im-qtxt'), st.isMoved ? 'В шапку' : 'Vibe', 'up');
    }
  }

  function syncIslandMenuMaskSelection(maskKey) {
    const menu = document.getElementById('ag-lbg-island-menu');
    if (!menu || !menu.classList.contains('open')) return;
    const mDef = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
    if (!mDef) return;
    menu.querySelectorAll('[data-im-mask]').forEach((btn) => {
      const isAct = btn.getAttribute('data-im-mask') === maskKey;
      btn.classList.toggle('active', isAct);
      if (isAct) {
        btn.classList.remove('pop-act');
        void btn.offsetWidth;
        btn.classList.add('pop-act');
        setTimeout(() => btn.classList.remove('pop-act'), 380);
      }
    });
    const headImg = menu.querySelector('.lbg-im-masks-left img');
    const sprite = getHmSprite(`mask_${maskKey}`);
    if (headImg instanceof HTMLImageElement && sprite) {
      headImg.src = sprite;
      headImg.classList.remove('flip');
      void headImg.offsetWidth;
      headImg.classList.add('flip');
      setTimeout(() => headImg.classList.remove('flip'), 540);
    }
    morphMenuText(menu.querySelector('.lbg-im-masks-title-txt'), `МАСКА · ${mDef.label}`, 'up');
    morphMenuText(menu.querySelector('.lbg-im-masks-role-txt'), mDef.role, 'down');
    syncIslandMenuDynamicControls();
  }

  function getAccountInitials(name, email) {
    const clean = String(name || email || 'A').trim();
    const parts = clean.split(/[\s._-]+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function fmtAgoRu(ts) {
    const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts || 0)) / 1000));
    if (diffSec < 60) return 'только что';
    const m = Math.floor(diffSec / 60);
    if (m < 60) return `${m} мин назад`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} ч назад`;
    const d = Math.floor(h / 24);
    return `${d} дн назад`;
  }

  function fmtResetLeft(iso) {
    if (!iso) return '';
    const ms = Date.parse(iso) - Date.now();
    if (!Number.isFinite(ms) || ms <= 0) return 'готов!';
    const mins = Math.ceil(ms / 60000);
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h >= 24 ? `${Math.floor(h / 24)}д ${h % 24}ч` : (h > 0 ? `${h}ч ${m}м` : `${m}м`);
  }

  function maskAccountEmail(email) {
    const s = String(email || '').trim();
    const at = s.indexOf('@');
    if (at <= 0) return s;
    const local = s.slice(0, at);
    const dom = s.slice(at);
    const visible = local.length <= 2 ? local.slice(0, 1) : local.slice(0, 2);
    return `${visible}***${dom}`;
  }

  function classifyAccountTier(a) {
    const id = String((a && a.tierId) || '').toLowerCase();
    const raw = String((a && a.tierName) || '').trim();
    const mult = String((a && a.tierMultiplier) || '').trim();
    const hay = `${id} ${raw}`.toLowerCase();
    const droppedFrom = String((a && a.tierDowngradedFrom) || '').trim();
    if (/ultra/.test(hay)) {
      const m = mult || (/20x|g1-ultra-tier/.test(hay) && !/lite|5x/.test(hay) ? '20x' : (/5x|lite/.test(hay) ? '5x' : ''));
      return { kind: 'ultra', label: m ? `ULTRA ${m}` : 'ULTRA', title: raw || 'Google AI Ultra', droppedFrom };
    }
    if (/team|enterprise|business/.test(hay)) {
      return { kind: 'teams', label: 'TEAMS', title: raw || 'Google AI Teams', droppedFrom };
    }
    if (/\bpro\b|g1-pro/.test(hay)) {
      return { kind: 'pro', label: 'PRO', title: raw || 'Google AI Pro', droppedFrom };
    }
    if (/free|standard/.test(hay) || raw) {
      return { kind: 'free', label: /free|standard/.test(hay) ? 'FREE' : raw.slice(0, 12).toUpperCase(), title: raw || 'Google AI Free', droppedFrom };
    }
    return { kind: '', label: '', title: '', droppedFrom };
  }

  function computeAccountEffectiveQuota(a, nowMs) {
    const q = (a && a.quotas) || {};
    const r5Passed = Boolean(q.reset5h && Number.isFinite(Date.parse(q.reset5h)) && Date.parse(q.reset5h) <= nowMs);
    const rWPassed = Boolean(q.resetWk && Number.isFinite(Date.parse(q.resetWk)) && Date.parse(q.resetWk) <= nowMs);
    const cr5Passed = Boolean(q.claudeReset5h && Number.isFinite(Date.parse(q.claudeReset5h)) && Date.parse(q.claudeReset5h) <= nowMs);
    const crWPassed = Boolean(q.claudeResetWk && Number.isFinite(Date.parse(q.claudeResetWk)) && Date.parse(q.claudeResetWk) <= nowMs);
    const gem5h = r5Passed ? 100 : (q.gem5h != null ? Number(q.gem5h) : null);
    const gemWk = rWPassed ? 100 : (q.gemWk != null ? Number(q.gemWk) : null);
    const claude5h = cr5Passed ? 100 : (q.claude5h != null ? Number(q.claude5h) : null);
    const claudeWk = crWPassed ? 100 : (q.claudeWk != null ? Number(q.claudeWk) : null);
    const tierKind = classifyAccountTier(a).kind;
    const tierBonus = tierKind === 'ultra' ? 8 : (tierKind === 'pro' ? 3 : 0);
    const score = (gemWk != null ? gemWk * 1.4 : -10) + (gem5h != null ? gem5h * 0.6 : -10) + tierBonus;
    return {
      q,
      r5Passed,
      rWPassed,
      cr5Passed,
      crWPassed,
      gem5h,
      gemWk,
      claude5h,
      claudeWk,
      score,
    };
  }

  function positionIslandMenu() {
    const menu = document.getElementById('ag-lbg-island-menu');
    const fab = document.getElementById(FAB_ID);
    if (!menu || !fab) return;
    const r = fab.getBoundingClientRect();
    const wantW = menu.classList.contains('hub-wide') ? 432 : 374;
    const mw = Math.min(wantW, Math.max(280, window.innerWidth - 20));
    const left = Math.max(10, Math.min(window.innerWidth - mw - 10, Math.round(r.left + r.width * 0.5 - mw * 0.5)));
    const top = Math.min(window.innerHeight - 260, Math.round(r.bottom + 8));
    menu.style.left = `${left}px`;
    menu.style.top = `${Math.max(38, top)}px`;
  }

  function renderIslandAccountMenu(opts = {}) {
    const menu = document.getElementById('ag-lbg-island-menu');
    if (!menu) return;
    ensureIslandHubShell(menu);
    syncIslandHubHeader(menu);

    const viewport = menu.querySelector('.lbg-hub-viewport');
    const pane = menu.querySelector('.lbg-hub-pane');
    if (!pane) return;
    const prevScroll = (opts && opts.preserveScroll && viewport) ? viewport.scrollTop : 0;
    const slideDir = String((opts && opts.slideDir) || '');

    const cfg = (currentState && currentState.config) || {};
    menu.classList.toggle('scanning', islandRefreshingAll);

    // Unified Studio Settings sections inside Dynamic Island Hub (Вид / Вайб / HUD)
    if (islandHubTab !== 'acc') {
      pane.classList.remove('slide-l', 'slide-r');
      pane.innerHTML = buildStudioSectionHtml(islandHubTab, cfg);
      if (slideDir) {
        void pane.offsetWidth;
        pane.classList.add(slideDir);
      }
      if (viewport) viewport.scrollTop = slideDir ? 0 : prevScroll;
      bindStudioSectionEvents(pane, cfg);
      syncIslandMenuDynamicControls();
      return;
    }

    const animateFlip = Boolean(opts && opts.animateFlip);
    const prevTopById = new Map();
    if (animateFlip) {
      pane.querySelectorAll('.lbg-im-card[data-acc-switch]').forEach((el) => {
        const id = el.getAttribute('data-acc-switch');
        if (id) prevTopById.set(id, el.getBoundingClientRect().top);
      });
    }

    const showClaude = cfg.showClaudeQuotasInMenu === true;
    const maskEmails = cfg.maskAccountEmails === true;
    const sortMode = cfg.accountMenuSort === 'quota' ? 'quota' : 'recent';
    const masksCollapsed = cfg.islandMasksCollapsed !== false;
    const doStagger = islandMenuJustOpened && !animateFlip;
    islandMenuJustOpened = false;
    const doFlash = Date.now() < islandFlashUntilMs;

    const rawList = Array.isArray(islandMenuAccounts) ? islandMenuAccounts : [];
    const nowMs = Date.now();
    const enriched = rawList.map((a) => ({ a, eff: computeAccountEffectiveQuota(a, nowMs) }));

    let bestId = '';
    let bestScore = -Infinity;
    for (const item of enriched) {
      const { a, eff } = item;
      if (a.isActive || !a.hasSnapshot || a.tokenStatus === 'expired') continue;
      if ((eff.gemWk == null || eff.gemWk <= 5) && (eff.gem5h == null || eff.gem5h <= 10)) continue;
      if (eff.score > bestScore) {
        bestScore = eff.score;
        bestId = a.id;
      }
    }

    const sorted = [...enriched].sort((x, y) => {
      if (x.a.isActive && !y.a.isActive) return -1;
      if (!x.a.isActive && y.a.isActive) return 1;
      if (sortMode === 'quota') {
        if (y.eff.score !== x.eff.score) return y.eff.score - x.eff.score;
      }
      return Number(y.a.lastSeenAt || 0) - Number(x.a.lastSeenAt || 0);
    });

    const quotaClass = (val, passed) => (
      passed ? 'ready' : (val == null ? 'ok' : (val <= 20 ? 'low' : val <= 45 ? 'mid' : 'ok'))
    );
    const renderQuotaCell = (lbl, val, rstIso, passed) => {
      const cls = quotaClass(val, passed);
      const rstTxt = rstIso ? fmtResetLeft(rstIso) : '';
      const txt = val != null ? `${val}%${rstTxt ? ` · ${rstTxt}` : ''}` : '--%';
      const w = val != null ? Math.max(4, Math.min(100, val)) : 0;
      const urgentCls = (val != null && val <= 10 && !passed) ? ' urgent' : '';
      const flashCls = doFlash ? ' flash' : '';
      return `
        <span class="lbg-im-q">
          <span class="lbg-im-qrow"><span class="lbg-im-qlbl">${lbl}</span><span class="lbg-im-qval ${cls}${urgentCls}${flashCls}">${escHtml(txt)}</span></span>
          <span class="lbg-im-qbar ${cls}">
            <span class="lbg-im-qtrack"><i style="width:${w}%;"></i></span>
            ${w > 3 ? `<span class="lbg-im-qspark" style="left:${w}%;"></span>` : ''}
          </span>
        </span>
      `;
    };

    const cardsHtml = sorted.length === 0
      ? `<div style="font-size:11px;opacity:0.65;padding:6px 2px;">Нажми кнопку обновления, чтобы сохранить текущий аккаунт в сейф.</div>`
      : sorted.map(({ a, eff }, idx) => {
          const tier = classifyAccountTier(a);
          const isBest = Boolean(bestId && a.id === bestId);
          const isEditing = islandEditingAliasId === a.id;
          const isArmedDel = islandArmedDeleteId === a.id;
          const primaryName = a.alias ? a.alias : (a.name || 'Account');
          const origSub = a.alias && a.name && a.alias !== a.name ? a.name : '';
          const shownEmail = a.email ? (maskEmails ? maskAccountEmail(a.email) : a.email) : '';
          const seenTs = a.quotaCheckedAt && Number(a.quotaCheckedAt) > Number(a.lastSeenAt || 0)
            ? a.quotaCheckedAt
            : a.lastSeenAt;
          const initials = getAccountInitials(primaryName, a.email);
          const canQuickSwitch = !a.isActive && a.hasSnapshot && a.tokenStatus !== 'expired';

          const tierBadgeHtml = tier.label
            ? `<span class="lbg-im-tier ${tier.kind}" title="Подписка: ${escHtml(tier.title)}">${escHtml(tier.label)}</span>`
            : '';
          const droppedBadgeHtml = tier.droppedFrom
            ? `<span class="lbg-im-tier dropped" title="Подписка слетела (ранее: ${escHtml(tier.droppedFrom)})">СЛЕТЕЛА</span>`
            : '';

          let statusBadgeHtml = '';
          if (a.isActive) {
            statusBadgeHtml = '<span class="lbg-im-badge"><i class="lbg-im-live-dot"></i>АКТИВЕН</span>';
          } else if (a.tokenStatus === 'expired') {
            statusBadgeHtml = '<span class="lbg-im-badge expired" title="Токен протух — нажми «+ Акк» и войди заново">ПРОТУХ</span>';
          } else if (!a.hasSnapshot) {
            statusBadgeHtml = '<span class="lbg-im-badge pending">ВОЙДИ 1 РАЗ</span>';
          } else if (isBest) {
            statusBadgeHtml = '<span class="lbg-im-badge best" title="Наибольший остаток квоты среди неактивных">ЛУЧШИЙ</span>';
          } else {
            statusBadgeHtml = `<span class="lbg-im-time" title="Обновлено: ${escHtml(fmtAgoRu(seenTs))}">${escHtml(fmtAgoRu(seenTs))}</span>`;
          }

          const claudeRowHtml = showClaude
            ? `<div class="lbg-im-quotas with-tag">
                 <span class="lbg-im-qtag cla" title="Квота Claude / GPT">3P</span>
                 ${renderQuotaCell('5h', eff.claude5h, eff.q.claudeReset5h, eff.cr5Passed)}
                 ${renderQuotaCell('wk', eff.claudeWk, eff.q.claudeResetWk, eff.crWPassed)}
               </div>`
            : '';

          const cardTitle = a.isActive
            ? `Текущий аккаунт${tier.title ? ` (${tier.title})` : ''}`
            : (a.tokenStatus === 'expired'
              ? 'Токен протух — нажми «+ Акк» и перелогинься'
              : (a.hasSnapshot ? 'Клик — переключиться в 1 клик (без браузера)' : 'Нет снапшота — войди в него 1 раз'));

          const tierCardCls = tier.kind ? ` tier-${tier.kind}` : '';
          return `
            <div class="lbg-im-card ${a.isActive ? 'active' : ''} ${isBest ? 'best-pick' : ''}${tierCardCls}${doStagger ? ' stagger-in' : ''}${isArmedDel ? ' del-armed' : ''}" style="--idx:${idx};" data-acc-switch="${escHtml(a.id)}" title="${escHtml(cardTitle)}">
              ${a.isActive ? '<span class="lbg-im-active-rail"></span>' : ''}
              <div class="lbg-im-avatar ${tier.kind || 'free'}">
                <span class="lbg-im-avatar-fb">${escHtml(initials)}</span>
                ${a.avatarUrl ? `<img src="${escHtml(a.avatarUrl)}" alt="" referrerpolicy="no-referrer" />` : ''}
              </div>
              <div class="lbg-im-body">
                <div class="lbg-im-top">
                  <span class="lbg-im-ident">
                    <span class="lbg-im-name">${escHtml(primaryName)}</span>
                    ${origSub ? `<span class="lbg-im-subname">(${escHtml(origSub)})</span>` : ''}
                  </span>
                  <span class="lbg-im-right">
                    ${tierBadgeHtml}
                    ${droppedBadgeHtml}
                    ${statusBadgeHtml}
                  </span>
                </div>
                ${isEditing ? `
                  <div class="lbg-im-alias-form" data-alias-form="${escHtml(a.id)}">
                    <input type="text" class="lbg-im-alias-input" maxlength="36" value="${escHtml(a.alias || '')}" placeholder="Ярлык (пусто = сброс)" />
                    <button type="button" class="lbg-im-alias-btn" data-alias-save="${escHtml(a.id)}">OK</button>
                    <button type="button" class="lbg-im-alias-btn cancel" data-alias-cancel="1">${IM_SVG.close}</button>
                  </div>
                ` : `
                  <div class="lbg-im-meta-row">
                    ${shownEmail
                      ? `<span class="lbg-im-email" data-copy-email="${escHtml(a.email)}" title="Клик — скопировать email">${escHtml(shownEmail)}</span>`
                      : `<span class="lbg-im-email" style="opacity:0.45;">—</span>`}
                    <span class="lbg-im-card-tools">
                      ${canQuickSwitch ? `<span class="lbg-im-go-pill">Войти${IM_SVG.arrowRight}</span>` : ''}
                      <button type="button" class="lbg-im-edit" data-acc-edit="${escHtml(a.id)}" title="Задать свой ярлык / заметку">${IM_SVG.edit}</button>
                      ${!a.isActive ? `<button type="button" class="lbg-im-del ${isArmedDel ? 'armed' : ''}" data-acc-del="${escHtml(a.id)}" title="${isArmedDel ? 'Нажми ещё раз, чтобы удалить из сейфа' : 'Удалить из сейфа (2 клика)'}">${isArmedDel ? 'УДАЛИТЬ?' : IM_SVG.close}</button>` : ''}
                    </span>
                  </div>
                `}
                <div class="lbg-im-qgroups">
                  <div class="lbg-im-quotas${showClaude ? ' with-tag' : ''}">
                    ${showClaude ? '<span class="lbg-im-qtag" title="Квота Gemini">GEM</span>' : ''}
                    ${renderQuotaCell('5h', eff.gem5h, eff.q.reset5h, eff.r5Passed)}
                    ${renderQuotaCell('wk', eff.gemWk, eff.q.resetWk, eff.rWPassed)}
                  </div>
                  ${claudeRowHtml}
                </div>
              </div>
            </div>
          `;
        }).join('');

    const ISLAND_QUICK_MASKS = ['richard', 'tony', 'rasmus', 'biker', 'corey'];
    const curMaskKey = (currentState && currentState.config && currentState.config.hmMask) || 'richard';
    const curMaskDef = HOTLINE_MASKS[curMaskKey] || HOTLINE_MASKS.richard;
    const curMaskSprite = getHmSprite(`mask_${curMaskKey}`);
    const masksHtml = ISLAND_QUICK_MASKS.map((mk) => {
      const m = HOTLINE_MASKS[mk];
      if (!m) return '';
      const src = getHmSprite(`mask_${mk}`);
      const isAct = curMaskKey === mk;
      return `<button type="button" class="lbg-im-mbtn ${isAct ? 'active' : ''}" data-im-mask="${mk}" style="--mc1:${m.sparkA};--mc2:${m.sparkB};" title="${escHtml(m.label)} — ${escHtml(m.role)}">${src ? `<img src="${src}" alt="${escHtml(m.label)}" />` : ''}<span>${escHtml(m.label)}</span></button>`;
    }).join('');

    const stData = buildIslandMenuStatusData();
    const headTitle = islandRefreshingAll ? 'СКАНИРОВАНИЕ...' : 'АККАУНТЫ';

    pane.classList.remove('slide-l', 'slide-r');
    pane.innerHTML = `
      <div class="lbg-im-head">
        <span class="lbg-im-title" id="lbg-im-title">${escHtml(headTitle)}</span>
        <span class="lbg-im-actions">
          <button type="button" class="lbg-im-save ${sortMode === 'quota' ? 'active-ctl' : ''}" id="lbg-im-sort" title="${sortMode === 'quota' ? 'Сортировка: по остатку квоты (клик -> по времени)' : 'Сортировка: недавние (клик -> по квоте)'}">${IM_SVG.sort}<span id="lbg-im-sort-txt">${sortMode === 'quota' ? 'Квота' : 'Недавн'}</span></button>
          <button type="button" class="lbg-im-save icon-only ${maskEmails ? 'active-ctl' : ''}" id="lbg-im-mask-email" title="${maskEmails ? 'Показать email (Privacy ON)' : 'Скрыть email (Privacy Mode)'}">${maskEmails ? IM_SVG.eyeOff : IM_SVG.eyeOpen}</button>
          <button type="button" class="lbg-im-save" id="lbg-im-add" title="Добавить ещё аккаунт (текущий сохранится в сейф без отзыва токена)">${IM_SVG.plus}<span>Акк</span></button>
          <button type="button" class="lbg-im-save icon-only ${islandRefreshingAll ? 'spinning' : ''}" id="lbg-im-save" title="Обновить квоты и подписки ВСЕХ аккаунтов в фоне (без перезапуска)">${IM_SVG.refresh}</button>
        </span>
      </div>
      <div class="lbg-im-list">${cardsHtml}</div>
      <div class="lbg-im-masks-wrap ${masksCollapsed ? 'collapsed' : ''}">
        <button type="button" class="lbg-im-masks-head" id="lbg-im-masks-toggle" title="${masksCollapsed ? 'Раскрыть выбор маски' : 'Свернуть выбор маски'}">
          <span class="lbg-im-masks-left">${curMaskSprite ? `<img src="${curMaskSprite}" alt="" />` : ''}<span class="lbg-im-masks-title-txt">МАСКА · ${escHtml(curMaskDef.label)}</span></span>
          <span class="lbg-im-masks-role"><span class="lbg-im-masks-role-txt">${escHtml(curMaskDef.role)}</span><span class="lbg-im-masks-chev">${IM_SVG.chevDown}</span></span>
        </button>
        <div class="lbg-im-masks-body"><div class="lbg-im-masks-inner"><div class="lbg-im-masks">${masksHtml}</div></div></div>
      </div>
      <div class="lbg-im-quickbar">
        <button type="button" class="lbg-im-qchip grow ${ostPlaying ? 'on' : ''}" id="lbg-im-q-ost" data-ost-state="${ostPlaying ? 'pause' : 'play'}" title="OST Play / Pause"><span class="lbg-im-qico">${ostPlaying ? IM_SVG.pause : IM_SVG.play}</span><span class="lbg-im-qtxt">${escHtml(ostPlaying ? stData.ostLabel : 'OST')}</span></button>
        <button type="button" class="lbg-im-qchip icon-sq" id="lbg-im-q-next" title="Следующий трек OST">${IM_SVG.next}</button>
        <button type="button" class="lbg-im-qchip ${stData.isFocus ? 'focus-on' : ''}" id="lbg-im-q-focus" title="Focus Mode (Ctrl+Shift+H)">${IM_SVG.focus}<span class="lbg-im-qtxt">${stData.isFocus ? 'Focus ON' : 'Focus'}</span></button>
        <button type="button" class="lbg-im-qchip" id="lbg-im-q-studio" title="Настройки Liquid Glass внутри Dynamic Island">${IM_SVG.studio}<span>${escHtml(HUB_TAB_LABELS[islandLastSettingsTab] || 'Вид')}</span></button>
        <button type="button" class="lbg-im-qchip ${stData.isMoved ? 'on' : ''}" id="lbg-im-q-dock" data-dock-mode="${stData.isMoved ? 'dock' : 'vibe'}" title="${stData.isMoved ? 'Вернуть Dynamic Island на автопилот в шапку' : 'Случайный вайб Miami Roulette'}"><span class="lbg-im-qico">${stData.isMoved ? IM_SVG.dock : IM_SVG.sparkles}</span><span class="lbg-im-qtxt">${stData.isMoved ? 'В шапку' : 'Vibe'}</span></button>
      </div>
    `;
    if (slideDir) {
      void pane.offsetWidth;
      pane.classList.add(slideDir);
    }
    if (viewport) viewport.scrollTop = slideDir ? 0 : prevScroll;

    // Safe avatar load / fallback
    menu.querySelectorAll('.lbg-im-avatar img').forEach((img) => {
      if (img.complete && img.naturalWidth > 0) img.classList.add('loaded');
      else {
        img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
        img.addEventListener('error', () => img.remove(), { once: true });
      }
    });

    // FLIP smooth reorder animation when toggling sort mode
    if (animateFlip && prevTopById.size > 0) {
      menu.querySelectorAll('.lbg-im-card[data-acc-switch]').forEach((el) => {
        const id = el.getAttribute('data-acc-switch');
        if (!id || !prevTopById.has(id)) return;
        const dy = prevTopById.get(id) - el.getBoundingClientRect().top;
        if (Math.abs(dy) < 1) return;
        el.style.transition = 'none';
        el.style.transform = `translateY(${dy}px)`;
        requestAnimationFrame(() => {
          el.style.transition = 'transform 0.36s cubic-bezier(0.22, 1.15, 0.36, 1)';
          el.style.transform = 'translateY(0)';
          setTimeout(() => {
            el.style.transition = '';
            el.style.transform = '';
          }, 380);
        });
      });
    }

    // Cursor spotlight, subtle 3D tilt, and tactile ripple on each card
    menu.querySelectorAll('.lbg-im-card').forEach((card) => {
      card.addEventListener('pointermove', (ev) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        const nx = (x / rect.width) * 2 - 1;
        const ny = (y / rect.height) * 2 - 1;
        card.style.setProperty('--mx', `${x.toFixed(1)}px`);
        card.style.setProperty('--my', `${y.toFixed(1)}px`);
        card.style.setProperty('--rx', `${(-ny * 2.4).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 2.8).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
      card.addEventListener('pointerdown', (ev) => {
        if (
          card.classList.contains('active') ||
          (ev.target instanceof HTMLElement && ev.target.closest('button, input, [data-copy-email]'))
        ) return;
        const rect = card.getBoundingClientRect();
        const rip = document.createElement('span');
        rip.className = 'lbg-im-ripple';
        rip.style.left = `${(ev.clientX - rect.left).toFixed(1)}px`;
        rip.style.top = `${(ev.clientY - rect.top).toFixed(1)}px`;
        card.appendChild(rip);
        setTimeout(() => rip.remove(), 540);
      });
    });

    // Live Quickbar actions inside Island menu
    menu.querySelector('#lbg-im-q-ost')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      ostTogglePlay();
    });
    menu.querySelector('#lbg-im-q-next')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      ostStepTrack(1);
    });
    menu.querySelector('#lbg-im-q-focus')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      toggleFocusMode();
    });
    menu.querySelector('#lbg-im-q-studio')?.addEventListener('click', (e) => {
      e.stopPropagation();
      switchIslandHubTab(islandLastSettingsTab || 'look', true);
    });
    menu.querySelector('#lbg-im-q-dock')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      const fabEl = document.getElementById(FAB_ID);
      if (fabEl && fabEl.classList.contains('island-moved')) {
        fabEl.classList.remove('island-moved');
        fabEl.style.left = '';
        fabEl.style.top = '';
        fabEl.style.right = '';
        fabEl.style.bottom = '';
        void savePatch({ islandPos: null }, true);
        lastIslandSmartCx = -1;
        lastIslandSmartY = -1;
        scheduleIslandSmartCenter();
        showToast('Dynamic Island: автопилот включён');
        syncIslandMenuDynamicControls();
      } else {
        if (typeof spinMiamiRoulette === 'function') spinMiamiRoulette();
        else triggerChaosEvent(true);
      }
    });

    menu.querySelector('#lbg-im-masks-toggle')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      studioSoftToggleUntil = Date.now() + 420;
      const wrap = menu.querySelector('.lbg-im-masks-wrap');
      const nowCollapsed = wrap ? !wrap.classList.contains('collapsed') : !masksCollapsed;
      if (currentState && currentState.config) currentState.config.islandMasksCollapsed = nowCollapsed;
      if (wrap) wrap.classList.toggle('collapsed', nowCollapsed);
      const toggleBtn = menu.querySelector('#lbg-im-masks-toggle');
      if (toggleBtn) toggleBtn.title = nowCollapsed ? 'Раскрыть выбор маски' : 'Свернуть выбор маски';
      void savePatch({ islandMasksCollapsed: nowCollapsed }, true);
    });
    menu.querySelectorAll('[data-im-mask]').forEach((mb) => {
      mb.addEventListener('click', (e) => {
        e.stopPropagation();
        const mk = mb.getAttribute('data-im-mask');
        if (mk) {
          studioSoftToggleUntil = Date.now() + 600;
          const mDef = HOTLINE_MASKS[mk];
          if (mDef) {
            menu.style.setProperty('--pulse-c1', mDef.sparkA || '#ff2a85');
            menu.style.setProperty('--pulse-c2', mDef.sparkB || '#00f5ff');
            menu.classList.remove('mask-pulse');
            void menu.offsetWidth;
            menu.classList.add('mask-pulse');
            setTimeout(() => menu.classList.remove('mask-pulse'), 680);
          }
          applyMaskPreset(mk);
        }
      });
    });

    // Smooth IN-PLACE sort toggle with icon flip, blur-roll text morph & FLIP card reorder
    menu.querySelector('#lbg-im-sort')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      studioSoftToggleUntil = Date.now() + 480;
      const curCfg = (currentState && currentState.config) || {};
      const curSort = curCfg.accountMenuSort === 'quota' ? 'quota' : 'recent';
      const nextSort = curSort === 'quota' ? 'recent' : 'quota';
      if (currentState && currentState.config) currentState.config.accountMenuSort = nextSort;

      const sortBtn = menu.querySelector('#lbg-im-sort');
      if (sortBtn) {
        sortBtn.classList.toggle('active-ctl', nextSort === 'quota');
        sortBtn.title = nextSort === 'quota'
          ? 'Сортировка: по остатку квоты (клик -> по времени)'
          : 'Сортировка: недавние (клик -> по квоте)';
        sortBtn.classList.remove('lbg-im-sort-flip');
        void sortBtn.offsetWidth;
        sortBtn.classList.add('lbg-im-sort-flip');
        setTimeout(() => sortBtn.classList.remove('lbg-im-sort-flip'), 440);
      }
      morphMenuText(menu.querySelector('#lbg-im-sort-txt'), nextSort === 'quota' ? 'Квота' : 'Недавн', nextSort === 'quota' ? 'up' : 'down');

      const listEl = menu.querySelector('.lbg-im-list');
      if (listEl) {
        const cards = Array.from(listEl.querySelectorAll('.lbg-im-card[data-acc-switch]'));
        if (cards.length > 1) {
          const prevRects = new Map();
          for (const c of cards) prevRects.set(c, c.getBoundingClientRect().top);

          const accById = new Map();
          const nowT = Date.now();
          for (const a of (Array.isArray(islandMenuAccounts) ? islandMenuAccounts : [])) {
            accById.set(a.id, { a, eff: computeAccountEffectiveQuota(a, nowT) });
          }
          cards.sort((elA, elB) => {
            const x = accById.get(elA.getAttribute('data-acc-switch'));
            const y = accById.get(elB.getAttribute('data-acc-switch'));
            if (!x || !y) return 0;
            if (x.a.isActive && !y.a.isActive) return -1;
            if (!x.a.isActive && y.a.isActive) return 1;
            if (nextSort === 'quota' && y.eff.score !== x.eff.score) return y.eff.score - x.eff.score;
            return Number(y.a.lastSeenAt || 0) - Number(x.a.lastSeenAt || 0);
          });
          for (const c of cards) listEl.appendChild(c);

          const nextTops = new Map();
          for (const c of cards) nextTops.set(c, c.getBoundingClientRect().top);
          for (const c of cards) {
            const dy = (prevRects.get(c) || 0) - (nextTops.get(c) || 0);
            if (Math.abs(dy) < 1) continue;
            c.style.transition = 'none';
            c.style.transform = `translateY(${dy}px)`;
            requestAnimationFrame(() => {
              c.style.transition = 'transform 0.38s cubic-bezier(0.22, 1.16, 0.36, 1)';
              c.style.transform = 'translateY(0)';
              setTimeout(() => {
                c.style.transition = '';
                c.style.transform = '';
              }, 400);
            });
          }
        }
      }
      void savePatch({ accountMenuSort: nextSort }, true);
    });

    // Smooth IN-PLACE Privacy Mode toggle with digital cipher scramble/dissolve on every email
    menu.querySelector('#lbg-im-mask-email')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      studioSoftToggleUntil = Date.now() + 400;
      const curCfg = (currentState && currentState.config) || {};
      const nextMask = !(curCfg.maskAccountEmails === true);
      if (currentState && currentState.config) currentState.config.maskAccountEmails = nextMask;

      const eyeBtn = menu.querySelector('#lbg-im-mask-email');
      if (eyeBtn) {
        eyeBtn.classList.toggle('active-ctl', nextMask);
        eyeBtn.title = nextMask ? 'Показать email (Privacy ON)' : 'Скрыть email (Privacy Mode)';
        eyeBtn.innerHTML = nextMask ? IM_SVG.eyeOff : IM_SVG.eyeOpen;
      }
      menu.querySelectorAll('.lbg-im-email[data-copy-email]').forEach((emEl) => {
        const raw = emEl.getAttribute('data-copy-email') || '';
        if (!raw) return;
        emEl.classList.remove('copied');
        cipherScrambleText(emEl, nextMask ? maskAccountEmail(raw) : raw);
      });
      void savePatch({ maskAccountEmails: nextMask }, true);
    });

    // Smooth IN-PLACE Email Copy morph ("✓ СКОПИРОВАНО" -> smooth morph back)
    menu.querySelectorAll('[data-copy-email]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const em = el.getAttribute('data-copy-email') || '';
        if (!em) return;
        playKeySound('ui');
        const showCopied = () => {
          el.classList.add('copied');
          morphMenuText(el, '✓ СКОПИРОВАНО', 'up');
          triggerIslandEvent('copy');
          showToast('Email скопирован');
          clearTimeout(Number(el.dataset.copyRestoreTimer || 0));
          const tId = setTimeout(() => {
            if (!el.isConnected) return;
            el.classList.remove('copied');
            const mNow = Boolean(currentState && currentState.config && currentState.config.maskAccountEmails === true);
            morphMenuText(el, mNow ? maskAccountEmail(em) : em, 'down');
          }, 1150);
          el.dataset.copyRestoreTimer = String(tId);
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          void navigator.clipboard.writeText(em).then(showCopied).catch(() => showToast('Не удалось скопировать'));
        }
      });
    });

    const commitAliasEdit = async (accId, val) => {
      islandEditingAliasId = '';
      if (typeof api.updateAccountMeta !== 'function') {
        showToast('Обнови app.asar через reapply.ps1');
        animateMenuHeight(menu, () => renderIslandAccountMenu());
        return;
      }
      try {
        const res = await api.updateAccountMeta(accId, { alias: val });
        if (res && res.accounts) islandMenuAccounts = res.accounts;
        animateMenuHeight(menu, () => renderIslandAccountMenu());
        if (res && res.ok) showToast(val.trim() ? 'Ярлык сохранён' : 'Ярлык сброшен');
      } catch (err) {
        showToast(`Ошибка: ${String(err && err.message ? err.message : err)}`);
        animateMenuHeight(menu, () => renderIslandAccountMenu());
      }
    };

    const aliasInput = menu.querySelector('.lbg-im-alias-input');
    if (aliasInput instanceof HTMLInputElement) {
      aliasInput.focus();
      aliasInput.select();
      aliasInput.addEventListener('click', (e) => e.stopPropagation());
      aliasInput.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') {
          e.preventDefault();
          void commitAliasEdit(islandEditingAliasId, aliasInput.value);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          islandEditingAliasId = '';
          animateMenuHeight(menu, () => renderIslandAccountMenu());
        }
      });
    }
    menu.querySelector('[data-alias-save]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      const id = e.currentTarget.getAttribute('data-alias-save');
      const inp = menu.querySelector('.lbg-im-alias-input');
      if (id && inp instanceof HTMLInputElement) void commitAliasEdit(id, inp.value);
    });
    menu.querySelector('[data-alias-cancel]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      islandEditingAliasId = '';
      animateMenuHeight(menu, () => renderIslandAccountMenu());
    });

    let accountOpBusy = false;
    const setMenuBusy = (busy) => {
      accountOpBusy = busy;
      menu.querySelectorAll('button, [data-acc-switch]').forEach((el) => {
        el.style.pointerEvents = busy ? 'none' : '';
        el.style.opacity = busy ? '0.6' : '';
      });
    };

    menu.querySelectorAll('[data-acc-edit]').forEach((eb) => {
      eb.addEventListener('click', (e) => {
        e.stopPropagation();
        if (accountOpBusy) return;
        playKeySound('ui');
        islandArmedDeleteId = '';
        islandEditingAliasId = eb.getAttribute('data-acc-edit') || '';
        animateMenuHeight(menu, () => renderIslandAccountMenu());
      });
    });

    menu.querySelector('#lbg-im-add')?.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (accountOpBusy) return;
      playKeySound('ui');
      if (typeof api.addNewAccount !== 'function') { showToast('Обнови app.asar через reapply.ps1'); return; }
      setMenuBusy(true);
      try {
        persistBeforeReloadSync();
        try { await savePatch({ islandLastTab: islandHubTab, ...buildOstConfigSnapshot() }, true); } catch {}
        showToast('Сохраняю текущий акк и открываю чистый вход...');
        const res = await api.addNewAccount();
        if (!res || !res.ok) {
          showToast(`Ошибка: ${(res && res.error) || 'не удалось открыть вход'}`);
          setMenuBusy(false);
        }
      } catch (err) {
        showToast(`Ошибка: ${String(err && err.message ? err.message : err)}`);
        setMenuBusy(false);
      }
    });

    // Smooth IN-PLACE scan state without wiping menu DOM while refreshing
    menu.querySelector('#lbg-im-save')?.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (accountOpBusy || islandRefreshingAll) return;
      playKeySound('ui');
      const hasRefreshAll = typeof api.refreshAllAccounts === 'function';
      if (!hasRefreshAll && typeof api.saveCurrentAccount !== 'function') {
        showToast('Обнови app.asar через reapply.ps1');
        return;
      }
      islandRefreshingAll = true;
      menu.classList.add('scanning');
      menu.querySelector('#lbg-im-save')?.classList.add('spinning');
      morphMenuText(menu.querySelector('#lbg-im-title'), 'СКАНИРОВАНИЕ...', 'up');
      try {
        const res = hasRefreshAll ? await api.refreshAllAccounts() : await api.saveCurrentAccount();
        if (res && res.accounts) islandMenuAccounts = res.accounts;
        islandRefreshingAll = false;
        islandFlashUntilMs = Date.now() + 900;
        renderIslandAccountMenu();
        morphMenuText(menu.querySelector('#lbg-im-title'), 'АККАУНТЫ', 'down');
        if (res && res.ok) {
          triggerIslandEvent('clear');
          if (hasRefreshAll && res.total != null) {
            const failTxt = res.failed ? `, ошибок: ${res.failed}` : '';
            showToast(`Обновлено ${res.refreshed}/${res.total} акков${failTxt}`);
          } else {
            showToast('Снапшот аккаунта сохранён в сейф');
          }
        } else {
          triggerIslandEvent('error');
          showToast(`Ошибка: ${(res && res.error) || 'не удалось обновить'}`);
        }
      } catch (err) {
        islandRefreshingAll = false;
        menu.classList.remove('scanning');
        menu.querySelector('#lbg-im-save')?.classList.remove('spinning');
        morphMenuText(menu.querySelector('#lbg-im-title'), 'АККАУНТЫ', 'down');
        triggerIslandEvent('error');
        showToast(`Ошибка: ${String(err && err.message ? err.message : err)}`);
      }
    });

    // Smooth IN-PLACE 2-click Delete morph ("×" <-> "УДАЛИТЬ?") without flashing the whole menu
    const disarmAllDeleteButtons = () => {
      menu.querySelectorAll('.lbg-im-del.armed').forEach((btn) => {
        btn.classList.remove('armed');
        btn.innerHTML = IM_SVG.close;
        btn.title = 'Удалить из сейфа (2 клика)';
        btn.closest('.lbg-im-card')?.classList.remove('del-armed');
      });
    };

    menu.querySelectorAll('[data-acc-del]').forEach((b) => {
      b.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (accountOpBusy) return;
        playKeySound('ui');
        const id = b.getAttribute('data-acc-del') || '';
        if (!id || typeof api.deleteAccount !== 'function') return;
        if (islandArmedDeleteId !== id) {
          disarmAllDeleteButtons();
          islandArmedDeleteId = id;
          b.classList.add('armed');
          b.title = 'Нажми ещё раз, чтобы удалить из сейфа';
          b.closest('.lbg-im-card')?.classList.add('del-armed');
          morphMenuText(b, 'УДАЛИТЬ?', 'up');
          clearTimeout(islandArmedDeleteTimer);
          islandArmedDeleteTimer = setTimeout(() => {
            if (islandArmedDeleteId === id) {
              islandArmedDeleteId = '';
              if (b.isConnected) {
                b.classList.remove('armed');
                b.innerHTML = IM_SVG.close;
                b.title = 'Удалить из сейфа (2 клика)';
                b.closest('.lbg-im-card')?.classList.remove('del-armed');
              }
            }
          }, 3500);
          return;
        }
        clearTimeout(islandArmedDeleteTimer);
        islandArmedDeleteId = '';
        setMenuBusy(true);
        try {
          const delRes = await api.deleteAccount(id);
          if (!delRes || !delRes.ok) {
            triggerIslandEvent('error');
            showToast(`Не удалось удалить: ${(delRes && delRes.error) || 'ошибка'}`);
          } else {
            const next = await api.getAccounts();
            if (next && next.ok) islandMenuAccounts = next.accounts || [];
            animateMenuHeight(menu, () => renderIslandAccountMenu());
            showToast('Аккаунт удалён из сейфа');
          }
        } catch (err) {
          triggerIslandEvent('error');
          showToast(`Ошибка удаления: ${String(err && err.message ? err.message : err)}`);
        } finally {
          setMenuBusy(false);
        }
      });
    });

    menu.querySelectorAll('[data-acc-switch]').forEach((card) => {
      card.addEventListener('click', async (e) => {
        if (
          e.target instanceof HTMLElement &&
          e.target.closest('[data-acc-del], [data-acc-edit], [data-copy-email], [data-alias-form]')
        ) return;
        if (card.classList.contains('active') || accountOpBusy || islandEditingAliasId) return;
        e.stopPropagation();
        playKeySound('ui');
        const id = card.getAttribute('data-acc-switch');
        if (typeof api.switchAccount !== 'function') return;
        setMenuBusy(true);
        triggerAnalogGlitch();
        triggerIslandEvent('vhs');
        try {
          persistBeforeReloadSync();
          try { await savePatch({ islandLastTab: islandHubTab, ...buildOstConfigSnapshot() }, true); } catch {}
          const res = await api.switchAccount(id);
          if (res && res.ok) {
            showToast('Переключаю аккаунт — перезапускаю Antigravity...');
          } else {
            triggerIslandEvent('error');
            showToast(`Не удалось переключить: ${(res && res.error) || 'ошибка'}`);
            setMenuBusy(false);
          }
        } catch (err) {
          triggerIslandEvent('error');
          showToast(`Не удалось переключить: ${String(err && err.message ? err.message : err)}`);
          setMenuBusy(false);
        }
      });
    });
  }

  function initIslandAccountSwitcher() {
    const fab = document.getElementById(FAB_ID);
    if (!fab || document.getElementById('ag-lbg-island-menu')) return;
    const menu = document.createElement('div');
    menu.id = 'ag-lbg-island-menu';
    document.body.appendChild(menu);
    menu.addEventListener('pointerdown', (e) => {
      const btn = e.target instanceof HTMLElement ? e.target.closest('button') : null;
      if (btn && menu.contains(btn) && !btn.classList.contains('lbg-ios-row')) spawnMenuRipple(btn, e);
    });

    let openReqSeq = 0;
    const openHoverMenu = async () => {
      clearTimeout(islandMenuCloseTimer);
      const cfg = (currentState && currentState.config) || {};
      if (cfg.dynamicIsland === false || fab.classList.contains('dragging')) return;
      if (islandHubPinned && menu.classList.contains('open')) return;
      const mySeq = ++openReqSeq;
      const targetTab = islandHubTab ? normalizeHubTab(islandHubTab) : 'acc';
      openIslandHub(targetTab, false);
      if (typeof api.getAccounts !== 'function') return;
      try {
        const res = await api.getAccounts();
        if (mySeq !== openReqSeq) return;
        if (res && res.ok) {
          const prevSig = JSON.stringify(islandMenuAccounts);
          const nextAccs = res.accounts || [];
          const nextSig = JSON.stringify(nextAccs);
          islandMenuAccounts = nextAccs;
          if (!islandEditingAliasId && islandHubTab === 'acc' && prevSig !== nextSig) {
            renderIslandAccountMenu({ preserveScroll: true });
          } else {
            syncIslandMenuDynamicControls();
          }
          if (res.switchNotice && res.switchNotice.message) {
            showToast(res.switchNotice.message);
          }
        }
      } catch {}
    };
    if (typeof api.getAccounts === 'function') {
      void api.getAccounts().then((res) => {
        if (res && res.ok) {
          islandMenuAccounts = res.accounts || [];
          if (menu.classList.contains('open') && islandHubTab === 'acc' && !islandEditingAliasId) {
            renderIslandAccountMenu({ preserveScroll: true });
          }
          if (res.switchNotice && res.switchNotice.message) {
            showToast(res.switchNotice.message);
          }
        }
      }).catch(() => {});
    }
    const scheduleClose = () => {
      clearTimeout(islandMenuCloseTimer);
      islandMenuCloseTimer = setTimeout(() => {
        if (
          islandEditingAliasId ||
          islandHubPinned ||
          isDraggingSlider ||
          ostScrubbing ||
          slotWipeActiveNum ||
          (document.activeElement && document.activeElement.id === 'lbg-ph-search')
        ) return;
        islandArmedDeleteId = '';
        menu.classList.remove('open', 'tracking');
        fab.classList.remove('island-menu-open');
        persistIslandStateLocal();
      }, 280);
    };

    fab.addEventListener('mouseenter', () => { void openHoverMenu(); });
    fab.addEventListener('mouseleave', scheduleClose);
    menu.addEventListener('mouseenter', () => clearTimeout(islandMenuCloseTimer));
    menu.addEventListener('mouseleave', scheduleClose);
  }

  function updateIslandSmartCenter() {
    islandSmartCenterRaf = 0;
    const fab = document.getElementById(FAB_ID);
    if (!fab || !fab.classList.contains('island-mode')) return;
    if (fab.classList.contains('island-moved') || fab.classList.contains('dragging')) return;

    // --- PHASE 1: READ (O(1) hit-test top strip via elementsFromPoint, zero full-DOM scan!) ---
    const vw = window.innerWidth || 1280;
    const isToast = fab.classList.contains('island-toast');
    const isMenuOpen = fab.classList.contains('island-menu-open');
    const measuredW = fab.offsetWidth || 204;
    const fullW = lastIslandSlim && !isToast && !isMenuOpen
      ? Math.max(198, measuredW + 76)
      : Math.max(188, Math.min(440, measuredW));
    const slimW = 116;

    let sidebarRight = 0;
    const sidebarCands = document.querySelectorAll('aside, nav');
    for (const el of sidebarCands) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-studio, #ag-lbg-island-menu')) continue;
      const r = el.getBoundingClientRect();
      if (r.left <= 18 && r.width >= 68 && r.width <= vw * 0.45 && r.height >= 220) {
        if (r.right > sidebarRight) sidebarRight = r.right;
      }
    }

    let chatRect = null;
    const chatEl = document.querySelector('[data-testid="conversation-view"], [data-testid="autoscroll-viewport"], .ag-lbg-composer-card');
    if (chatEl instanceof HTMLElement) {
      const cr = chatEl.getBoundingClientRect();
      if (cr.width >= 200 && cr.height >= 80) chatRect = cr;
    }

    let rightPaneLeft = 0;
    const rightCands = document.querySelectorAll('.monaco-editor, .part.editor, [data-testid*="editor"], [data-testid*="diff"], [data-testid*="artifact"], [role="tablist"]');
    for (const el of rightCands) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-lbg-island-menu, #ag-lbg-mini-player')) continue;
      const r = el.getBoundingClientRect();
      if (r.width >= 160 && r.height >= 24 && r.left >= Math.max(220, sidebarRight + 140) && r.right >= vw - 80) {
        if (!rightPaneLeft || r.left < rightPaneLeft) rightPaneLeft = r.left;
      }
    }
    const hasRightPane = Boolean(
      rightPaneLeft > 0 ||
      (chatRect && chatRect.right > 260 && chatRect.right < vw - 220)
    );
    const effectiveRightPaneLeft = rightPaneLeft || (chatRect && hasRightPane ? chatRect.right : 0);

    // Probe top header strip (y = 14px and y = 26px) via Chromium hit-testing + explicit tabs
    const rawObstacles = [];
    const seenObs = new Set();
    const safeMinX = Math.max(56, sidebarRight > 40 ? sidebarRight + 10 : 76);
    const safeMaxX = vw - 148;
    const maxObsW = Math.min(520, vw * 0.46);
    const isOwnUi = (node) => Boolean(
      (node.id && (node.id.startsWith('ag-liquid-bg') || node.id.startsWith('ag-lbg-'))) ||
      node.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-lbg-island-menu, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-act-tip')
    );

    const recordObstacle = (el) => {
      if (!(el instanceof Element) || seenObs.has(el)) return;
      if (isOwnUi(el)) return;
      const anchor = el.closest('button, a, input, [role="tab"], [role="button"], .tab, [data-testid*="tab"]') || el;
      if (!(anchor instanceof Element) || seenObs.has(anchor) || isOwnUi(anchor)) return;
      seenObs.add(el);
      seenObs.add(anchor);

      const tag = (anchor.tagName || '').toUpperCase();
      const role = anchor.getAttribute('role') || '';
      const clsStr = typeof anchor.className === 'string' ? anchor.className : '';
      const isInteractive = (
        tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'SVG' || tag === 'PATH' ||
        role === 'tab' || role === 'button' || /\btab\b/i.test(clsStr)
      );
      if (!isInteractive) {
        const txt = (anchor.textContent || '').trim();
        if (!txt || txt.length > 96 || anchor.children.length > 4) return;
      }
      const r = anchor.getBoundingClientRect();
      if (r.bottom <= 2 || r.top >= 44) return;
      if (r.width < 8 || r.height < 8 || r.height > 48 || r.width > maxObsW) return;
      if (r.right <= safeMinX - 8 || r.left >= safeMaxX + 8) return;
      rawObstacles.push([Math.max(safeMinX, r.left - 12), Math.min(safeMaxX, r.right + 12)]);
    };

    const tabNodes = document.querySelectorAll('[role="tab"], .tab, [role="tablist"] > *, [data-testid*="tab"]');
    for (let i = 0; i < tabNodes.length; i++) recordObstacle(tabNodes[i]);

    if (typeof document.elementsFromPoint === 'function') {
      const stepX = 24;
      for (let px = safeMinX + 4; px < safeMaxX; px += stepX) {
        for (const py of [12, 22, 32]) {
          const stack = document.elementsFromPoint(px, py);
          const cap = Math.min(stack.length, 6);
          for (let k = 0; k < cap; k++) {
            const node = stack[k];
            if (!(node instanceof Element)) continue;
            if (isOwnUi(node)) continue;
            recordObstacle(node);
            break;
          }
        }
      }
    }

    // --- PHASE 2: PLAN (pure geometry calculation, zero DOM access) ---
    rawObstacles.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const seg of rawObstacles) {
      if (seg[1] <= seg[0]) continue;
      if (merged.length === 0 || seg[0] > merged[merged.length - 1][1]) {
        merged.push([seg[0], seg[1]]);
      } else if (seg[1] > merged[merged.length - 1][1]) {
        merged[merged.length - 1][1] = seg[1];
      }
    }

    const gaps = [];
    let cursor = safeMinX;
    for (const [oL, oR] of merged) {
      if (oL - cursor >= 40) gaps.push({ l: cursor, r: oL, w: oL - cursor, c: (cursor + oL) * 0.5 });
      if (oR > cursor) cursor = oR;
    }
    if (safeMaxX - cursor >= 40) {
      gaps.push({ l: cursor, r: safeMaxX, w: safeMaxX - cursor, c: (cursor + safeMaxX) * 0.5 });
    }

    // Preferred target center:
    // - If a right pane is open: prefer the open area of the right pane's tab bar (to the right of its tabs) or chat center
    // - Otherwise: clean center of the active workspace (between sidebarRight and vw)
    let preferredCx = vw * 0.5;
    if (hasRightPane && effectiveRightPaneLeft > 0) {
      preferredCx = effectiveRightPaneLeft + (safeMaxX - effectiveRightPaneLeft) * 0.52;
    } else if (sidebarRight > 40 && chatRect) {
      preferredCx = sidebarRight + (vw - sidebarRight) * 0.5;
    }

    const clampIntoGap = (gap, needW, pref) => {
      const half = needW * 0.5;
      const lo = gap.l + half;
      const hi = gap.r - half;
      if (hi < lo) return gap.c;
      return Math.max(lo, Math.min(hi, pref));
    };

    const pickGapForWidth = (needW) => {
      const fit = gaps.filter((g) => g.w >= needW);
      if (fit.length === 0) return null;
      // When right pane is open, prefer a roomy unobstructed gap inside the right pane or well-cleared gap
      let best = fit[0];
      let bestScore = -Infinity;
      for (const g of fit) {
        const candidateCx = clampIntoGap(g, needW, preferredCx);
        const distPenalty = Math.abs(candidateCx - preferredCx) * 0.35;
        const roomBonus = Math.min(g.w - needW, 240) * 0.45;
        const rightPaneBonus = (hasRightPane && effectiveRightPaneLeft > 0 && g.l >= effectiveRightPaneLeft - 24) ? 55 : 0;
        const score = roomBonus + rightPaneBonus - distPenalty;
        if (score > bestScore) {
          bestScore = score;
          best = g;
        }
      }
      return { gap: best, cx: clampIntoGap(best, needW, preferredCx) };
    };

    const fullNeed = fullW + 14;
    const slimNeed = slimW + 12;
    let targetCx = preferredCx;
    let targetY = 5;
    let nextSlim = false;
    let nextSubDock = false;

    const fullPick = pickGapForWidth(fullNeed);
    if (fullPick) {
      targetCx = fullPick.cx;
    } else if (!isToast && !isMenuOpen) {
      const slimPick = pickGapForWidth(slimNeed);
      if (slimPick) {
        targetCx = slimPick.cx;
        nextSlim = true;
      } else {
        // Top bar is 100% saturated -> gracefully glide below header tabs into floating sub-dock!
        nextSubDock = true;
        targetY = 42;
        if (hasRightPane && effectiveRightPaneLeft > 0) {
          targetCx = Math.min(vw - fullW * 0.5 - 24, effectiveRightPaneLeft + (vw - effectiveRightPaneLeft) * 0.5);
        } else if (chatRect) {
          targetCx = Math.max(chatRect.left + fullW * 0.5 + 16, Math.min(vw - fullW * 0.5 - 24, chatRect.left + chatRect.width * 0.5));
        } else {
          targetCx = Math.max(fullW * 0.5 + 24, Math.min(vw - fullW * 0.5 - 24, vw * 0.5));
        }
      }
    } else {
      // Active toast or open menu: stay cleanly clamped within viewport and avoid top-bar obstacles if possible
      const fallbackGap = gaps.reduce((acc, g) => (!acc || g.w > acc.w ? g : acc), null);
      if (fallbackGap && fallbackGap.w >= fullW * 0.7) {
        targetCx = clampIntoGap(fallbackGap, Math.min(fullW, fallbackGap.w), preferredCx);
      } else {
        targetCx = Math.max(safeMinX + fullW * 0.5, Math.min(safeMaxX - fullW * 0.5, preferredCx));
      }
    }

    // Clamp final X safely inside viewport bounds
    const activeW = nextSlim ? slimW : fullW;
    const minBoundX = Math.max(activeW * 0.5 + 14, nextSubDock ? 20 + activeW * 0.5 : safeMinX + activeW * 0.5 - 4);
    const maxBoundX = Math.min(vw - activeW * 0.5 - 14, nextSubDock ? vw - activeW * 0.5 - 18 : safeMaxX - activeW * 0.5 + 4);
    if (maxBoundX > minBoundX) {
      targetCx = Math.max(minBoundX, Math.min(maxBoundX, targetCx));
    } else {
      targetCx = vw * 0.5;
    }

    // Anti-jitter hysteresis: if current position is already collision-free and close, hold steady
    if (
      lastIslandSmartCx > 0 &&
      nextSubDock === lastIslandSubDock &&
      nextSlim === lastIslandSlim &&
      targetY === lastIslandSmartY
    ) {
      const curHalf = activeW * 0.5 + 4;
      const curFree = nextSubDock || gaps.some((g) => lastIslandSmartCx - curHalf >= g.l && lastIslandSmartCx + curHalf <= g.r);
      if (curFree && Math.abs(targetCx - lastIslandSmartCx) < 28) {
        return;
      }
    }

    const roundedX = Math.round(targetCx);
    const roundedY = Math.round(targetY);
    const dx = lastIslandSmartCx > 0 ? (roundedX - lastIslandSmartCx) : 0;
    const dy = lastIslandSmartCx > 0 ? (roundedY - lastIslandSmartY) : 0;
    const stateChanged = (
      Math.abs(roundedX - lastIslandSmartCx) >= 2 ||
      roundedY !== lastIslandSmartY ||
      nextSlim !== lastIslandSlim ||
      nextSubDock !== lastIslandSubDock
    );
    if (!stateChanged) return;

    // --- PHASE 3: WRITE (single batched DOM update + liquid glide squash-and-stretch) ---
    const hadPrev = lastIslandSmartCx > 0;
    lastIslandSmartCx = roundedX;
    lastIslandSmartY = roundedY;
    lastIslandSlim = nextSlim;
    lastIslandSubDock = nextSubDock;

    fab.style.setProperty('--lbg-island-cx', `${roundedX}px`);
    fab.style.setProperty('--lbg-island-y', `${roundedY}px`);
    fab.classList.toggle('island-slim', nextSlim);
    fab.classList.toggle('island-docked-sub', nextSubDock);

    if (hadPrev && (Math.abs(dx) >= 18 || Math.abs(dy) >= 10)) {
      const glideCls = Math.abs(dy) >= 10 ? 'island-glide-v' : (dx > 0 ? 'island-glide-right' : 'island-glide-left');
      fab.classList.remove('island-glide-right', 'island-glide-left', 'island-glide-v');
      void fab.offsetWidth;
      fab.classList.add(glideCls);
      clearTimeout(islandGlideTimer);
      islandGlideTimer = setTimeout(() => {
        fab.classList.remove('island-glide-right', 'island-glide-left', 'island-glide-v');
      }, 580);
    }

    const menu = document.getElementById('ag-lbg-island-menu');
    if (menu && menu.classList.contains('open')) {
      positionIslandMenu();
      syncIslandMenuDynamicControls();
      setTimeout(positionIslandMenu, 260);
    }
  }

  function scheduleIslandSmartCenter() {
    if (islandSmartCenterRaf) return;
    islandSmartCenterRaf = requestAnimationFrame(updateIslandSmartCenter);
  }

  function scheduleIslandSmartCenterSettled() {
    scheduleIslandSmartCenter();
    clearTimeout(islandLayoutSettleTimer);
    islandLayoutSettleTimer = setTimeout(() => {
      scheduleIslandSmartCenter();
    }, 240);
  }

  function initIslandSmartCenter() {
    scheduleIslandSmartCenter();
    window.addEventListener('resize', scheduleIslandSmartCenterSettled, { passive: true });
    window.addEventListener('focus', scheduleIslandSmartCenter, { passive: true });
    document.addEventListener('click', (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      if (t.closest('#ag-liquid-bg-studio, #ag-lbg-island-menu, #ag-liquid-bg-fab')) return;
      // Only run top-bar obstacle hit-testing when clicking near the header bar or layout/tab controls (never on chat clicks!)
      if (
        e.clientY <= 56 ||
        t.closest('header, [role="tab"], [role="tablist"], [aria-label*="sidebar" i], [aria-label*="panel" i], [title*="sidebar" i]')
      ) {
        scheduleIslandSmartCenterSettled();
      }
    }, true);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) scheduleIslandSmartCenter();
    });
    if (typeof ResizeObserver === 'function') {
      try {
        const ro = new ResizeObserver(() => scheduleIslandSmartCenter());
        ro.observe(document.body);
        const attachLayoutObs = () => {
          document.querySelectorAll('aside, nav, main, [data-testid="conversation-view"], [data-main-content-body="true"], .part.editor, .split-view-view, [role="tablist"]').forEach((n) => {
            if (n instanceof HTMLElement && !n.dataset.lbgCenterObs) {
              n.dataset.lbgCenterObs = '1';
              ro.observe(n);
            }
          });
        };
        attachLayoutObs();
        const mo = new MutationObserver((mutations) => {
          let hasForeign = false;
          for (const m of mutations) {
            for (const n of m.addedNodes) {
              if (n instanceof HTMLElement && n.dataset.lbgOwned !== '1') { hasForeign = true; break; }
            }
            if (hasForeign) break;
            for (const n of m.removedNodes) {
              if (n instanceof HTMLElement && n.dataset.lbgOwned !== '1') { hasForeign = true; break; }
            }
            if (hasForeign) break;
          }
          if (!hasForeign) return;
          attachLayoutObs();
          scheduleIslandSmartCenterSettled();
        });
        mo.observe(document.body, { childList: true, subtree: false });
      } catch {}
    }
  }

  // --- Background "Agent Finished" Watcher (strict run -> finish state machine; zero start/mid-run false positives) ---
  let bgWatcherTimer = 0;
  let bgWatcherBusy = false;

  function isAgentRunningInDom() {
    const composerRoot = document.querySelector('.ag-lbg-composer-card, .surface-composer-card, [data-testid="composer"]');
    if (composerRoot && composerRoot.querySelector('button[aria-label*="Stop" i], button[aria-label*="Cancel" i], button[title*="Stop" i], [data-testid*="stop" i]')) {
      return true;
    }
    const responses = document.querySelectorAll('[data-testid="agent-response"]');
    const lastResp = responses.length > 0 ? responses[responses.length - 1] : null;
    if (lastResp) {
      if (lastResp.querySelector('[data-ag-lbg-working="1"]')) return true;
      const tgs = lastResp.querySelectorAll('[data-testid="tool-group-collapsible"]');
      for (const tg of tgs) {
        if (/^\s*running\b/i.test((tg.textContent || '').trim())) return true;
      }
    }
    return false;
  }

  function isAgentRunningNow() {
    return isAgentRunningInDom() || Boolean(usageData && usageData.isRunning);
  }

  function getLatestWorkedDurationFromDom() {
    const responses = document.querySelectorAll('[data-testid="agent-response"]');
    const lastResp = responses.length > 0 ? responses[responses.length - 1] : null;
    const scope = lastResp || document;
    const workedEls = scope.querySelectorAll('[data-testid="worked-for-collapsible"]');
    if (!workedEls || workedEls.length === 0) return '';
    const lastW = workedEls[workedEls.length - 1];
    const rawTxt = ((lastW && lastW.textContent) || '').trim().split('\n')[0].slice(0, 48);
    return extractWorkedDurationLabel(rawTxt);
  }

  function getCurrentTurnBaselineKey() {
    const fromData = liveThoughtsData && liveThoughtsData.turnKey ? String(liveThoughtsData.turnKey) : '';
    if (fromData) return fromData;
    const fromBox = document.getElementById(CHAT_THOUGHTS_ID)?.dataset.turnKey || '';
    return String(fromBox || '');
  }

  function ensureBgRunSessionStarted() {
    if (bgRunSession || !isAgentRunningInDom()) return;
    const convId = getActiveConvId() || (liveThoughtsData && liveThoughtsData.convId) || '';
    bgRunSession = {
      convId: String(convId || ''),
      startedAt: Date.now(),
      baselineTurnKey: getCurrentTurnBaselineKey(),
      observedActiveTurnKey: '',
      sawActiveTranscript: false,
      idleTicks: 0,
    };
  }

  function startBackgroundDoneWatcher() {
    if (bgWatcherTimer) return;
    const onLeaveForeground = () => {
      ensureBgRunSessionStarted();
    };
    const onEnterForeground = () => {
      if (!isAgentRunningInDom()) {
        const cId = getActiveConvId() || (liveThoughtsData && liveThoughtsData.convId) || 'default';
        const tKey = getCurrentTurnBaselineKey();
        if (tKey && liveThoughtsData && liveThoughtsData.turnDone === true) {
          bgLastNotifiedTurnKey = `${cId}:${tKey}`;
        }
        bgRunSession = null;
      }
    };
    window.addEventListener('blur', onLeaveForeground, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) onLeaveForeground();
      else onEnterForeground();
    });
    window.addEventListener('focus', onEnterForeground, { passive: true });

    bgWatcherTimer = setInterval(async () => {
      const cfg = currentState && currentState.config;
      if (!cfg || !cfg.enabled || (cfg.notifyAgentDone === false && cfg.notifyAgentDesktopToast !== true)) {
        bgRunSession = null;
        return;
      }
      const runningDom = isAgentRunningInDom();
      const isBg = Boolean(document.hidden || (typeof document.hasFocus === 'function' && !document.hasFocus()));

      if (runningDom) {
        ensureBgRunSessionStarted();
      }

      if (!bgRunSession) {
        // Keep baseline turnKey synced while idle in foreground so stale finished turns never fire on later blur
        if (!isBg && liveThoughtsData && liveThoughtsData.turnDone === true && liveThoughtsData.turnKey) {
          const cId = String(liveThoughtsData.convId || getActiveConvId() || 'default');
          bgLastNotifiedTurnKey = `${cId}:${String(liveThoughtsData.turnKey)}`;
        }
        return;
      }

      const curConvId = String(getActiveConvId() || '');
      if (curConvId && bgRunSession.convId && curConvId !== bgRunSession.convId) {
        // User switched chats mid-run: reset session cleanly instead of alerting on another chat's finished state
        bgRunSession = runningDom ? {
          convId: curConvId,
          startedAt: Date.now(),
          baselineTurnKey: getCurrentTurnBaselineKey(),
          observedActiveTurnKey: '',
          sawActiveTranscript: false,
          idleTicks: 0,
        } : null;
        return;
      }
      if (!bgRunSession.convId && curConvId) bgRunSession.convId = curConvId;

      if (bgWatcherBusy) return;
      bgWatcherBusy = true;
      try {
        const session = bgRunSession;
        if (!session) return;
        const convForApi = session.convId || curConvId;

        if (runningDom) {
          session.idleTicks = 0;
          // While running in background, peek transcript once until we confirm the new active turnKey (never notify while running!)
          if (isBg && !session.sawActiveTranscript && typeof api.getLiveThoughts === 'function') {
            const res = await api.getLiveThoughts({ convId: convForApi, translateRu: false });
            if (res && res.ok && bgRunSession === session) {
              const tKey = String(res.turnKey || '');
              if (res.turnDone !== true && tKey) {
                session.sawActiveTranscript = true;
                session.observedActiveTurnKey = tKey;
              } else if (res.turnDone === true && tKey && !session.baselineTurnKey) {
                // Capture pre-existing completed turnKey so it can never trigger a false "finished" alert
                session.baselineTurnKey = tKey;
              }
            }
          }
          return;
        }

        // Agent stopped running in DOM — confirm true turn completion before notifying
        session.idleTicks += 1;
        const elapsedMs = Date.now() - session.startedAt;
        if (elapsedMs < 1500) return;

        if (typeof api.getLiveThoughts === 'function') {
          const res = await api.getLiveThoughts({ convId: convForApi, translateRu: false });
          if (bgRunSession !== session) return;
          if (res && res.ok) {
            const tKey = String(res.turnKey || '');
            const cId = String(res.convId || convForApi || 'default');
            const doneKey = tKey ? `${cId}:${tKey}` : '';
            const updatedAt = Number(res.updatedAt || 0);
            const isConfirmedNewFinish = Boolean(
              res.turnDone === true &&
              tKey &&
              (
                (session.sawActiveTranscript && (tKey === session.observedActiveTurnKey || tKey !== session.baselineTurnKey)) ||
                (tKey !== session.baselineTurnKey && updatedAt >= session.startedAt - 300)
              )
            );
            if (isConfirmedNewFinish) {
              bgRunSession = null;
              if (doneKey && doneKey !== bgLastNotifiedTurnKey) {
                bgLastNotifiedTurnKey = doneKey;
                if (isBg) {
                  notifyAgentFinishedInBackground(getLatestWorkedDurationFromDom(), doneKey);
                }
              }
              return;
            }
            if (res.turnDone !== true && tKey) {
              session.sawActiveTranscript = true;
              session.observedActiveTurnKey = tKey;
            }
            // If user cancelled/aborted or agent paused for approval without finishing, drop session after 3 idle ticks (~6s)
            if (session.idleTicks >= 3) {
              bgRunSession = null;
            }
            return;
          }
        }

        // Fallback when transcript file is unavailable: require 2 consecutive idle ticks after >= 4s of real run
        if (session.idleTicks >= 2 && elapsedMs >= 4000) {
          const fallbackKey = `${convForApi || 'default'}:dom-${Math.floor(Date.now() / 5000)}`;
          bgRunSession = null;
          if (isBg && fallbackKey !== bgLastNotifiedTurnKey) {
            bgLastNotifiedTurnKey = fallbackKey;
            notifyAgentFinishedInBackground(getLatestWorkedDurationFromDom(), fallbackKey);
          }
        }
      } catch {} finally {
        bgWatcherBusy = false;
      }
    }, 2000);
  }

  function startBlankScreenGuard() {
    let blankTicks = 0;
    let bootConfirmed = false;
    let guardTimer = 0;

    const checkBlankUi = () => {
      if (document.hidden) return;
      let hasUi = Boolean(
        document.querySelector('aside, nav, main, [data-testid="conversation-view"], [contenteditable="true"], textarea')
      );
      if (!hasUi) {
        const nativeCands = document.querySelectorAll('button, input, form, h1, h2');
        for (const el of nativeCands) {
          if (!(el instanceof HTMLElement)) continue;
          if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-lbg-island-menu, #ag-lbg-blank-guard, #ag-lbg-mini-player, #ag-lbg-act-tip')) continue;
          const r = el.getBoundingClientRect();
          if (r.width > 12 && r.height > 12) { hasUi = true; break; }
        }
      }
      const existing = document.getElementById('ag-lbg-blank-guard');
      if (hasUi) {
        blankTicks = 0;
        if (existing) existing.remove();
        if (!bootConfirmed) {
          bootConfirmed = true;
          clearInterval(guardTimer);
          // Once main UI booted cleanly, drop to a lightweight 15s heartbeat + direct body childList watch
          guardTimer = setInterval(checkBlankUi, 15000);
          try {
            const rootWatch = new MutationObserver(() => {
              if (!document.querySelector('aside, nav, main, [data-testid="conversation-view"]')) {
                setTimeout(checkBlankUi, 1200);
              }
            });
            rootWatch.observe(document.body, { childList: true, subtree: false });
          } catch {}
        }
        return;
      }
      blankTicks++;
      if (blankTicks >= 3 && !existing) {
        const g = document.createElement('div');
        g.id = 'ag-lbg-blank-guard';
        g.dataset.lbgOwned = '1';
        g.innerHTML = `<span>Интерфейс Antigravity отвалился</span><button type="button" id="ag-lbg-bg-recover">Восстановить</button>`;
        g.querySelector('#ag-lbg-bg-recover')?.addEventListener('click', () => window.location.reload());
        document.body.appendChild(g);
      }
    };

    guardTimer = setInterval(checkBlankUi, 5000);
  }

  async function boot() {
    ensureBaseStyles();
    ensureBackdropRoot();
    ensureStudioUi();
    ensureHotlineOverlays();
    ensureUsageHudUi();
    ensureMiniPlayer();
    const staleAf = document.getElementById('ag-lbg-ai-feed');
    if (staleAf) staleAf.remove();
    try {
      const state = await api.getState();
      if (state) {
        applyState(state, true);
        if (state.config && state.config.enabled !== false && state.config.soundPack !== 'off') {
          preloadGameSfx();
        }
      }
    } catch (err) {
      console.error('[LiquidBG] initial getState failed:', err);
    }
    api.onStateChanged((next) => applyState(next, !isDraggingSlider));
    if (typeof api.onUpdateStatus === 'function') {
      api.onUpdateStatus((st) => {
        updateStatus = st;
        renderUsageHud();
        if (isStudioOrHubVisible()) renderStudio();
      });
    }
    if (typeof api.onEffortUpdateStatus === 'function') {
      api.onEffortUpdateStatus((st) => {
        effortUpdateStatus = st;
        if (st && st.justUpdated) {
          if (window.__agCodexEffortSliderInstance && typeof window.__agCodexEffortSliderInstance.stop === 'function') {
            try { window.__agCodexEffortSliderInstance.stop(); } catch {}
          }
          delete window.AntigravityCodexEffortSlider;
          effortLoaded = false;
          void syncEffortSliderRuntime(currentState && currentState.config);
        }
        if (isStudioOrHubVisible()) renderStudio();
      });
    }
    startUsagePolling();
    startThoughtsPolling();
    scheduleNextChaos();
    scheduleNextTextShiver();
    setInterval(() => {
      if (currentState && currentState.config && currentState.config.miamiCycle === true) {
        applyMiamiCycleAtmosphere(currentState.config);
      }
    }, 5 * 60 * 1000);
    setTimeout(updateChatScrollProgress, 600);
    initComposerDraftGuard();
    initLivingFeaturesV27();
    initIslandAccountSwitcher();
    initIslandSmartCenter();
    initOstMediaSessionHandlers();
    restorePomoTimerOnBoot();
    startBackgroundDoneWatcher();
    startBlankScreenGuard();
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(scheduleScan, 300);
    setTimeout(scheduleScan, 1200);
  }

  void boot();
})();
