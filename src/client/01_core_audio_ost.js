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

