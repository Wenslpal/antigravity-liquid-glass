(() => {
  if (window.__agLiquidBgClientActive) return;
  window.__agLiquidBgClientActive = true;
  window.__AG_LIQUID_BG_VER__ = '3.2.2';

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
      role: 'Classic Rooster',
      preset: 'hotline-neon',
      soundPack: 'hm1',
      trailMode: 'fluid',
      sparkA: '#ff2a85',
      sparkB: '#00f5ff',
      shake: 0.45,
      scanlines: false,
      selectSfx: 'menuAccept',
    },
    tony: {
      label: 'Tony',
      role: 'Fists + Heavy Shake',
      preset: 'sunset-vapor',
      soundPack: 'hm2',
      trailMode: 'fluid',
      sparkA: '#ff3b30',
      sparkB: '#ffcc00',
      shake: 1.0,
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
      scanlines: false,
      selectSfx: 'lock',
    },
    rasmus: {
      label: 'Rasmus',
      role: 'Owl + Glass Harp',
      preset: 'obsidian-prism',
      soundPack: 'glass',
      trailMode: 'ripples',
      sparkA: '#ffe600',
      sparkB: '#38bdf8',
      shake: 0.3,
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

  function makePanner(ctx, pan) {
    const dest = getAudioMaster(ctx);
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.68, Math.min(0.68, pan));
      p.connect(dest);
      return p;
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
    const pack = cfg.soundPack || 'thock';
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

      // Soft tape-rewind air brush
      const dur = 0.042;
      const bufSize = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        const env = Math.sin((i / bufSize) * Math.PI);
        d[i] = (Math.random() * 2 - 1) * env * 0.45;
      }
      const n = ctx.createBufferSource();
      n.buffer = buf;
      const lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.setValueAtTime(1450 * glide, t);
      lp.frequency.exponentialRampToValueAtTime(480 * glide, t + dur);
      lp.Q.value = 1.9;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(vol * 0.14, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      n.connect(lp);
      lp.connect(ng);
      ng.connect(out);
      n.start(t);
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
      // Fallback synthesized VHS whir
      const dur = 0.24;
      const bufSize = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        const env = Math.sin((i / bufSize) * Math.PI);
        d[i] = (Math.random() * 2 - 1) * env * 0.6;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(520, t);
      bp.frequency.exponentialRampToValueAtTime(2400, t + 0.12);
      bp.frequency.exponentialRampToValueAtTime(680, t + dur);
      bp.Q.value = 3.2;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(vol * 0.22, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(out);
      noise.start(t);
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
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
      return;
    }

    if (kind === 'send') {
      if (pack === 'hm1' && playGameSfx('menuAccept', 0.44, 1.0, 0)) return;
      if (pack === 'hm2' && playGameSfx('shotgun', 0.34, 1.0, 0)) return;
      const chords = {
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

      // Soft warm felt keycap transient
      const dur = kind === 'space' ? 0.016 : 0.011;
      const bufSize = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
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
      noise.start(t);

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
      const bufSize = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.26));
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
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
      noise.start(t);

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
      const bufSize = Math.floor(ctx.sampleRate * 0.016);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.2));
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = kind === 'space' ? 1400 : 2800 * jitter;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(vol * 0.34, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);
      noise.connect(hp);
      hp.connect(ng);
      ng.connect(out);
      noise.start(t);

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

  // --- Saturated Non-Blinding Fluid Liquid Swirl Canvas ---
  const fluidPuffs = [];
  let fluidCanvas = null;
  let fluidCtx = null;
  let fluidRafId = 0;
  let fluidPhase = 0;
  let prevMouse = { x: -1, y: -1 };

  const FLUID_SCALE = 0.33;

  function resizeFluidCanvas() {
    if (!fluidCanvas) return;
    fluidCanvas.width = Math.max(240, Math.floor(window.innerWidth * FLUID_SCALE));
    fluidCanvas.height = Math.max(160, Math.floor(window.innerHeight * FLUID_SCALE));
  }

  let fluidIdleFrames = 0;

  function wakeFluidCanvas() {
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
    wakeFluidCanvas();

    const preset = PRESETS[cfg.preset] || PRESETS['aurora-glass'];
    const pal = preset.palette || [[45, 195, 255], [175, 85, 255], [35, 230, 185]];
    const colorIdx = Math.floor((fluidPhase * 1.4 + Math.random() * 0.6) % pal.length);
    const col = pal[colorIdx];
    const sizeBase = Number(cfg.trailSize ?? 85) * FLUID_SCALE;
    const speed = Math.hypot(vx, vy);
    const intensity = Math.max(0.1, Math.min(1.0, Number(cfg.trailIntensity ?? 0.52)));

    if (mode === 'ripples') {
      fluidPuffs.push({
        kind: 'ripple',
        x: x * FLUID_SCALE,
        y: y * FLUID_SCALE,
        vx: vx * 0.025,
        vy: vy * 0.025,
        r: Math.max(8, sizeBase * 0.25),
        maxR: sizeBase * (1.7 + Math.min(1.0, speed * 0.03)) * boost,
        alpha: Math.min(0.5, (0.3 + speed * 0.005) * intensity),
        col,
      });
    } else {
      const angle = Math.atan2(vy, vx) + (Math.random() - 0.5) * 0.8;
      const cvx = Math.max(-2.2, Math.min(2.2, vx * 0.035));
      const cvy = Math.max(-2.2, Math.min(2.2, vy * 0.035));
      fluidPuffs.push({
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
      });
    }

    if (fluidPuffs.length > 36) {
      fluidPuffs.splice(0, fluidPuffs.length - 36);
    }
  }

  function stepFluidCanvas() {
    fluidRafId = 0;
    if (!fluidCtx || !fluidCanvas) return;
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

  function updateMaskVisuals() {
    const cfg = currentState && currentState.config;
    const maskKey = (cfg && cfg.hmMask) || 'richard';
    const maskDef = HOTLINE_MASKS[maskKey] || HOTLINE_MASKS.richard;
    const maskSrc = getHmSprite(`mask_${maskKey}`);
    const showName = !cfg || cfg.showAccountName !== false;
    const accName = (usageData && usageData.account && usageData.account.name) || 'Liquid Glass';
    const isBusy = Boolean(usageData && usageData.isRunning);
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
          <span class="hm-fab-sheen"></span>
          <span class="hm-fab-avatar">
            <span class="hm-fab-ring"></span>
            <img alt="" class="hm-fab-mask" />
            <span class="hm-fab-dot"></span>
          </span>
          <span class="hm-fab-meta">
            <span class="hm-fab-user"></span>
            <span class="hm-fab-sub"></span>
          </span>
          <span class="hm-fab-wave" aria-hidden="true">
            <i style="--h:0.32;--c:#38bdf8"></i>
            <i style="--h:0.62;--c:#22d3ee"></i>
            <i style="--h:0.95;--c:#00f5ff"></i>
            <i style="--h:0.74;--c:#60a5fa"></i>
            <i style="--h:0.46;--c:#818cf8"></i>
            <i style="--h:0.36;--c:#a855f7"></i>
            <i style="--h:0.84;--c:#ec4899"></i>
            <i style="--h:0.64;--c:#f472b6"></i>
            <i style="--h:0.34;--c:#ff2a85"></i>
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
      }
      const orbEl = fab.querySelector('.hm-fab-status-orb');
      if (orbEl) orbEl.className = `hm-fab-status-orb ${dotCls}`;
      fab.classList.toggle('ost-live', Boolean(ostPlaying));

      const imgEl = fab.querySelector('.hm-fab-mask');
      if (imgEl instanceof HTMLImageElement) {
        if (maskSrc) {
          if (imgEl.getAttribute('data-mask-key') !== maskKey) {
            imgEl.src = maskSrc;
            imgEl.alt = maskKey;
            imgEl.setAttribute('data-mask-key', maskKey);
          }
          imgEl.style.display = '';
        } else {
          imgEl.style.display = 'none';
        }
      }
      const dotEl = fab.querySelector('.hm-fab-dot');
      if (dotEl) dotEl.className = `hm-fab-dot ${dotCls}`;
      const userEl = fab.querySelector('.hm-fab-user');
      if (userEl && userEl.textContent !== accName) userEl.textContent = accName;
      const subEl = fab.querySelector('.hm-fab-sub');
      if (subEl && subEl.textContent !== subText) subEl.textContent = subText;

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
      }

      barEl.style.transition = 'none';
      barEl.style.transform = 'scaleX(1)';
      void barEl.offsetWidth;
      barEl.style.transition = 'transform 1.85s linear';
      barEl.style.transform = 'scaleX(0)';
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
    vhs.classList.remove('active');
    void vhs.offsetWidth;
    vhs.classList.add('active');
    clearTimeout(hmVhsTimer);
    hmVhsTimer = setTimeout(() => vhs.classList.remove('active'), 480);
  }

  function triggerStageClear(detail = '') {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.hmStageClear === false) return;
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
    sub.textContent = `${rank} \u2022 ${shortDetail}`;

    playKeySound('stageclear');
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
    'mediaBrightness', 'glassBlur', 'surfaceOpacity', 'scrimOpacity', 'iridescence',
    'animSpeed', 'chatFontSize', 'textStyle', 'hotlineSway', 'sidebarGlow',
    'typingFx', 'composerAlwaysGlow', 'trailMode', 'trailIntensity', 'trailSize',
    'trailDecay', 'soundPack', 'soundVolume', 'dynamicAudio', 'uiSounds',
    'hmMask', 'hmCombo', 'hmVhs', 'hmStageClear', 'hmBpmPulse', 'hmReticle',
    'hmShake', 'hmScanlines',
  ];

  const DEFAULT_PROFILES = {
    1: { name: 'Hotline Drive', data: { preset: 'hotline-neon', hmMask: 'richard', textStyle: 'hotline', soundPack: 'hm1', trailMode: 'fluid', hmScanlines: false, scrimOpacity: 0.30 } },
    2: { name: 'Night Focus', data: { preset: 'obsidian-prism', hmMask: 'rasmus', textStyle: 'clean', soundPack: 'thock', trailMode: 'off', hmCombo: false, hmReticle: false, hmShake: false, scrimOpacity: 0.42 } },
    3: { name: 'Biker Cyber', data: { preset: 'ocean-silk', hmMask: 'biker', textStyle: 'hotline', soundPack: 'synth', trailMode: 'aurora', hmScanlines: false, scrimOpacity: 0.28 } },
    4: { name: 'VHS Noir', data: { preset: 'obsidian-prism', hmMask: 'richter', textStyle: 'hotline', soundPack: 'hm2', trailMode: 'ripples', hmScanlines: true, scrimOpacity: 0.38 } },
  };

  let ostAudioEl = null;
  let ostTrackIdx = 0;
  let ostPlaying = false;
  let ostMuffled = false;
  let ostBlurMuffled = false;
  let ostSourceNode = null;
  let ostFilterNode = null;
  let ostGainNode = null;
  let ostToastTimer = null;

  function showToast(text) {
    let el = document.getElementById('ag-lbg-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ag-lbg-toast';
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(ostToastTimer);
    ostToastTimer = setTimeout(() => el.classList.remove('show'), 1800);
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
        }

        // Organic bass kick bloom on background fluid canvas
        if (bass > 0.62 && nowTs - lastBeatSplashTs > 460 && (cfg.trailMode || 'fluid') !== 'off') {
          lastBeatSplashTs = nowTs;
          const vw = window.innerWidth || 1280;
          const vh = window.innerHeight || 800;
          addFluidSplash(vw * (0.2 + Math.random() * 0.6), vh * (0.2 + Math.random() * 0.6), (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 14, 1.25);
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

  function syncOstSeekBars(forcePct = null) {
    if (ostScrubbing && forcePct == null) return;
    const dur = ostAudioEl && Number.isFinite(ostAudioEl.duration) && ostAudioEl.duration > 0 ? ostAudioEl.duration : 0;
    const cur = ostAudioEl && Number.isFinite(ostAudioEl.currentTime) ? ostAudioEl.currentTime : 0;
    const pct = forcePct != null ? Math.max(0, Math.min(100, forcePct)) : (dur > 0 ? Math.min(100, (cur / dur) * 100) : 0);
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
      if (commit && ostAudioEl && ostAudioEl.duration > 0) {
        ostAudioEl.currentTime = ratio * ostAudioEl.duration;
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

  function ensureOstAudio() {
    if (!ostAudioEl) {
      ostAudioEl = document.createElement('audio');
      ostAudioEl.crossOrigin = 'anonymous';
      ostAudioEl.preload = 'none';
      ostAudioEl.addEventListener('timeupdate', () => syncOstSeekBars());
      ostAudioEl.addEventListener('loadedmetadata', () => syncOstSeekBars());
      ostAudioEl.addEventListener('ended', () => {
        const tracks = getOstTracks();
        if (ostShuffle && tracks.length > 1) {
          let rnd = Math.floor(Math.random() * tracks.length);
          if (rnd === ostTrackIdx) rnd = (rnd + 1) % tracks.length;
          ostPlayIndex(rnd, true);
        } else {
          ostPlayIndex(ostTrackIdx + 1, true);
        }
      });
      ostAudioEl.addEventListener('error', () => {
        ostPlaying = false;
        showToast('Run reapply.ps1 once to enable MP3 streaming');
        renderMiniPlayer();
        if (studioOpen) renderStudio();
      });
    }
    const ctx = getAudioCtx();
    if (ctx && !ostSourceNode) {
      try {
        ostSourceNode = ctx.createMediaElementSource(ostAudioEl);
        ostFilterNode = ctx.createBiquadFilter();
        ostFilterNode.type = 'lowpass';
        ostFilterNode.frequency.value = ostMuffled ? 520 : 20000;
        ostFilterNode.Q.value = 1.4;
        ostAnalyser = ctx.createAnalyser();
        ostAnalyser.fftSize = 128;
        ostAnalyser.smoothingTimeConstant = 0.82;
        ostFreqData = new Uint8Array(ostAnalyser.frequencyBinCount);
        ostGainNode = ctx.createGain();
        ostGainNode.gain.value = Number((currentState && currentState.config && currentState.config.ostVolume) ?? 0.25);
        ostSourceNode.connect(ostFilterNode);
        ostFilterNode.connect(ostAnalyser);
        ostAnalyser.connect(ostGainNode);
        ostGainNode.connect(ctx.destination);
      } catch {
        ostAudioEl.volume = Number((currentState && currentState.config && currentState.config.ostVolume) ?? 0.25);
      }
    }
    return ostAudioEl;
  }

  function applyOstAudioParams() {
    const vol = Math.max(0, Math.min(1, Number((currentState && currentState.config && currentState.config.ostVolume) ?? 0.25)));
    const ctx = getAudioCtx();
    if (ostGainNode && ctx) {
      ostGainNode.gain.setTargetAtTime(vol, ctx.currentTime, 0.04);
    } else if (ostAudioEl) {
      ostAudioEl.volume = vol;
    }
    if (ostFilterNode && ctx) {
      const effectiveMuffle = Boolean(ostMuffled || ostBlurMuffled);
      ostFilterNode.frequency.setTargetAtTime(effectiveMuffle ? 460 : 20000, ctx.currentTime, 0.14);
    }
  }

  function ostPlayIndex(idx, autoPlay = true) {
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
    const audio = ensureOstAudio();
    applyOstAudioParams();
    if (audio.src !== url) {
      audio.src = url;
    }
    if (autoPlay) {
      const ctx = getAudioCtx();
      if (ctx && ctx.state === 'suspended') void ctx.resume();
      audio.play().then(() => {
        ostPlaying = true;
        startAudioVisualizer();
        void savePatch({ ostLastTrack: track.file }, false);
        showToast(`OST: ${track.title}`);
        renderMiniPlayer();
        if (studioOpen) renderStudio();
      }).catch(() => {
        ostPlaying = false;
        showToast('Audio playback blocked — click Play again');
        renderMiniPlayer();
        if (studioOpen) renderStudio();
      });
    }
  }

  function ostTogglePlay() {
    const tracks = getOstTracks();
    if (tracks.length === 0) return;
    const audio = ensureOstAudio();
    if (!audio.src) {
      const saved = currentState && currentState.config && currentState.config.ostLastTrack;
      const found = saved ? tracks.findIndex((t) => t.file === saved) : 0;
      ostPlayIndex(found >= 0 ? found : 0, true);
      return;
    }
    if (ostPlaying && !audio.paused) {
      audio.pause();
      ostPlaying = false;
      renderMiniPlayer();
    } else {
      const ctx = getAudioCtx();
      if (ctx && ctx.state === 'suspended') void ctx.resume();
      audio.play().then(() => {
        ostPlaying = true;
        startAudioVisualizer();
        renderMiniPlayer();
        if (studioOpen) renderStudio();
      }).catch(() => {});
    }
    if (studioOpen) renderStudio();
  }

  function ostToggleMuffle() {
    ostMuffled = !ostMuffled;
    applyOstAudioParams();
    void savePatch({ ostMuffled }, true);
    showToast(ostMuffled ? 'OST: Club Muffle ON' : 'OST: Full Spectrum');
    renderMiniPlayer();
    if (studioOpen) renderStudio();
  }

  function ostToggleShuffle() {
    ostShuffle = !ostShuffle;
    void savePatch({ ostShuffle }, true);
    showToast(ostShuffle ? 'OST: Shuffle ON' : 'OST: Sequential');
    renderMiniPlayer();
    if (studioOpen) renderStudio();
  }

  function toggleFocusMode() {
    const cfg = currentState && currentState.config;
    if (!cfg) return;
    const entering = !cfg.focusMode;
    if (entering) {
      const snapshot = {
        textStyle: cfg.textStyle,
        hotlineSway: cfg.hotlineSway,
        trailMode: cfg.trailMode,
        typingFx: cfg.typingFx,
        hmCombo: cfg.hmCombo,
        hmVhs: cfg.hmVhs,
        hmStageClear: cfg.hmStageClear,
        hmBpmPulse: cfg.hmBpmPulse,
        hmReticle: cfg.hmReticle,
        hmShake: cfg.hmShake,
        hmScanlines: cfg.hmScanlines,
        soundPack: cfg.soundPack,
        uiSounds: cfg.uiSounds,
      };
      if (ostPlaying) { ostMuffled = true; applyOstAudioParams(); }
      void savePatch({
        focusMode: true,
        focusSnapshot: snapshot,
        textStyle: 'clean',
        hotlineSway: false,
        trailMode: 'off',
        typingFx: false,
        hmCombo: false,
        hmVhs: false,
        hmStageClear: false,
        hmBpmPulse: false,
        hmReticle: false,
        hmShake: false,
        hmScanlines: false,
        soundPack: 'off',
        uiSounds: false,
      }, true);
      showToast('FOCUS MODE ON (Ctrl+Shift+H to exit)');
    } else {
      const snap = (cfg.focusSnapshot && typeof cfg.focusSnapshot === 'object') ? cfg.focusSnapshot : {
        textStyle: 'hotline', hotlineSway: true, trailMode: 'fluid', typingFx: true,
        hmCombo: true, hmVhs: true, hmStageClear: true, hmBpmPulse: true,
        hmReticle: true, hmShake: true, soundPack: 'hm1', uiSounds: true,
      };
      if (ostPlaying) { ostMuffled = false; applyOstAudioParams(); }
      void savePatch({ ...snap, focusMode: false }, true);
      showToast('HOTLINE MODE RESTORED');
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
    void savePatch({ ...entry.data, activeSlot: slotNum, focusMode: false, enabled: true }, true);
    triggerVhsSwitch(`SLOT ${slotNum}: ${entry.name}`);
    showToast(`Loaded Slot ${slotNum}: ${entry.name}`);
  }

  function ensureBaseStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      @property --lbg-border-angle {
        syntax: '<angle>';
        initial-value: 0deg;
        inherits: false;
      }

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
      html.ag-lbg-enabled [class*="markdown"] li,
      html.ag-lbg-enabled .ag-lbg-composer-card textarea,
      html.ag-lbg-enabled .ag-lbg-composer-card [contenteditable="true"] {
        font-size: var(--lbg-chat-font) !important;
        line-height: 1.62 !important;
        letter-spacing: 0.01em;
        color: rgba(244, 247, 255, 0.96);
        text-shadow: 0 1px 8px rgba(0, 0, 0, 0.82), 0 0 2px rgba(0, 0, 0, 0.9);
      }

      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"]:hover {
        color: #ffffff;
        text-shadow:
          0 0 14px color-mix(in srgb, var(--lbg-accent) 28%, transparent),
          0 1px 8px rgba(0, 0, 0, 0.88);
      }

      /* Inline code chips inside chat: Liquid Glass neon pills */
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] code:not(pre code) {
        font-size: calc(var(--lbg-chat-font) * 0.88) !important;
        background: linear-gradient(135deg, rgba(16, 26, 48, 0.72), rgba(32, 16, 48, 0.68)) !important;
        color: #7ef9ff !important;
        border: 1px solid rgba(104, 212, 255, 0.34) !important;
        border-radius: 7px !important;
        padding: 1px 6px !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
        text-shadow: 0 0 8px rgba(0, 245, 255, 0.45) !important;
        transition: border-color 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"] code:not(pre code):hover {
        border-color: rgba(255, 64, 150, 0.68) !important;
        color: #ffffff !important;
        box-shadow: 0 0 14px rgba(0, 245, 255, 0.38), 0 0 10px rgba(255, 42, 133, 0.28) !important;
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

      /* Hook Json PreInvocation / Running ... / Ran ... / Tool Group / Step Plan cards */
      html.ag-lbg-enabled [data-testid="system-message-row"] > div,
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"],
      html.ag-lbg-enabled [data-testid="step-plan"] {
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
      html.ag-lbg-enabled [data-testid="tool-group-collapsible"]:hover,
      html.ag-lbg-enabled [data-testid="step-plan"]:hover {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 48%, rgba(0, 245, 255, 0.36)) !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.36),
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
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

      /* Compact Apple Liquid Glass pills for collapsed Hook Json, tool-group & Worked-for rows (never clips expanded lists!) */
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"],
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"],
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"]:not(:has(pre)):not(:has([aria-expanded="true"])) {
        display: inline-flex !important;
        width: auto !important;
        max-width: 100% !important;
        padding: 3px 10px !important;
        min-height: 24px !important;
        border-radius: 999px !important;
        font-size: 11px !important;
        opacity: 0.72;
        background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.13) 0%, rgba(255, 255, 255, 0.03) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.16) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="worked-for-collapsible"]:hover,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-ag-lbg-chat-bar="1"]:hover,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"]:not(:has(pre)):not(:has([aria-expanded="true"])):hover {
        opacity: 1;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"]:not(:has(pre)):not(:has([aria-expanded="true"])) > button,
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="tool-group-collapsible"]:not(:has(pre)):not(:has([aria-expanded="true"])) > div {
        padding: 0 !important;
        width: auto !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div:not(:has(pre)) {
        display: inline-flex !important;
        width: auto !important;
        max-width: 100% !important;
        border-radius: 999px !important;
        opacity: 0.56;
        background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.02) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.20), 0 2px 8px rgba(0, 0, 0, 0.16) !important;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div:not(:has(pre)):hover {
        opacity: 1;
      }
      html.ag-lbg-enabled.ag-lbg-compact-meta [data-testid="system-message-row"] > div:not(:has(pre)) button {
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
      html.ag-lbg-enabled pre:has(.md-code-surface) {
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
      html.ag-lbg-enabled [data-ag-lbg-code="1"]:not(:has(.md-code-surface)) {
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

      /* 4. Diff / "N files changed +X -Y | Review" cards — direct native selector, ONE sleek glass border (zero double box!) */
      html.ag-lbg-enabled [data-testid="changed-files-card"] {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled .files-changed-header,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"],
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] {
        background-color: transparent !important;
        background-image:
          linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.01) 50%, transparent 100%),
          linear-gradient(120deg, rgba(18, 28, 52, 0.46) 0%, rgba(40, 16, 54, 0.44) 52%, rgba(12, 34, 48, 0.46) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, rgba(255, 255, 255, 0.16)) !important;
        border-radius: 13px !important;
        box-shadow:
          0 8px 22px rgba(0, 0, 0, 0.30),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 12%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
        transition: border-color 0.18s ease, box-shadow 0.18s ease !important;
      }
      html.ag-lbg-enabled .files-changed-header:hover,
      html.ag-lbg-enabled [data-testid="changed-files-card-header"]:hover,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"]:hover {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 56%, rgba(0, 245, 255, 0.42)) !important;
        box-shadow:
          0 10px 26px rgba(0, 0, 0, 0.38),
          0 0 18px color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
      }
      html.ag-lbg-enabled .files-changed-header > div,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] div,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] a {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"],
      html.ag-lbg-enabled .files-changed-header button,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] button {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.06) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.28) !important;
        border-radius: 9px !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.45) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.34), 0 3px 10px rgba(0, 0, 0, 0.22) !important;
        transition: background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"]:hover,
      html.ag-lbg-enabled .files-changed-header button:hover,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] button:hover {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.26) 0%, rgba(0, 245, 255, 0.14) 100%) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 70%, #fff) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, transparent) !important;
        transform: translateY(-0.5px);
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
      html.ag-lbg-enabled.ag-lbg-txt-hotline ol:has(li[data-ag-lbg-chat-text="1"]),
      html.ag-lbg-enabled.ag-lbg-txt-hotline ul:has(li[data-ag-lbg-chat-text="1"]) {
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
        will-change: transform;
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

      /* Pure GPU-composited 3D perspective float (ONLY transform — zero text-shadow repaint = locked 144fps!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway .ag-lbg-h3d {
        animation: agLbgReal3DFloat 5.2s ease-in-out infinite;
      }
      @keyframes agLbgReal3DFloat {
        0%, 100% { transform: rotateX(10deg) rotateY(-9deg) translate3d(0, 0px, 0); }
        50% { transform: rotateX(-6deg) rotateY(9deg) translate3d(0, -2.5px, 8px); }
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

      /* Chat bold phrases & lead-in titles: crisp inline Hotline Miami 3D depth (clean text selection, zero skewed rects!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b {
        position: relative;
        display: inline;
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

      /* Links: sharp cyan 3D bevel + subtle hover glow */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] a {
        color: #7ef9ff !important;
        -webkit-text-fill-color: #7ef9ff !important;
        background: none !important;
        border-bottom: 1px solid rgba(0, 245, 255, 0.42);
        padding-bottom: 1px;
        text-shadow: 0.8px 1.2px 0 #3b0764, 1.6px 2.4px 0 #160428;
        transition: color 0.16s ease, border-color 0.16s ease;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] a:hover {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        border-bottom-color: #ff2a85;
      }

      @keyframes agLbgHotlineSlide {
        0% { background-position: 0% 50%; }
        100% { background-position: 260% 50%; }
      }
      @keyframes agLbgHotlineUnderline {
        0% { background-position: 0% 100%; }
        100% { background-position: 220% 100%; }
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
        padding: 1.3px;
        background: linear-gradient(125deg,
          color-mix(in srgb, var(--hm-c2, #00f5ff) 78%, #fff),
          rgba(255, 255, 255, 0.16),
          color-mix(in srgb, var(--hm-c1, #ff2a85) 78%, #fff),
          rgba(168, 85, 247, 0.42),
          color-mix(in srgb, var(--hm-c2, #00f5ff) 78%, #fff));
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: exclude;
        pointer-events: none;
        z-index: 2;
        opacity: 0;
        transition: opacity 0.25s ease;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-focused,
      html.ag-lbg-enabled.ag-lbg-composer-always .ag-lbg-composer-card {
        border-color: transparent !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.42),
          0 0 14px color-mix(in srgb, var(--hm-c2, #00f5ff) 16%, transparent),
          0 0 18px color-mix(in srgb, var(--hm-c1, #ff2a85) 12%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.15) !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-focused::before,
      html.ag-lbg-enabled.ag-lbg-composer-always .ag-lbg-composer-card::before {
        opacity: 0.72;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-typing {
        border-color: transparent !important;
        box-shadow:
          0 12px 32px rgba(0, 0, 0, 0.48),
          0 0 20px color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, transparent),
          0 0 26px color-mix(in srgb, var(--hm-c1, #ff2a85) 22%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-typing::before {
        opacity: 1;
      }

      @keyframes agLbgBorderSpin {
        from { --lbg-border-angle: 0deg; }
        to { --lbg-border-angle: 360deg; }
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

      /* Sidebar Iridescent Sections — razor-sharp luminous text + clean dot accent + glass icon buttons (zero CPU repaint!) */
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head] {
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
        font-weight: 700 !important;
        letter-spacing: 0.05em !important;
        -webkit-background-clip: text !important;
        background-clip: text !important;
        -webkit-text-fill-color: transparent !important;
        filter: none !important;
        text-shadow: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head]::before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;
        display: inline-block;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="pinned"] {
        background-image: linear-gradient(90deg, #ffe29f 0%, #ff9a9e 50%, #ffe29f 100%) !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="pinned"]::before {
        background: #ffbe6b;
        box-shadow: 0 0 8px rgba(255, 190, 107, 0.85), 0 0 14px rgba(255, 113, 154, 0.45);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="projects"] {
        background-image: linear-gradient(90deg, #5efce8 0%, #38bdf8 50%, #818cf8 100%) !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="projects"]::before {
        background: #46f5c0;
        box-shadow: 0 0 8px rgba(70, 245, 192, 0.85), 0 0 14px rgba(56, 189, 248, 0.45);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="chats"] {
        background-image: linear-gradient(90deg, #d8b4fe 0%, #818cf8 50%, #f472b6 100%) !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="chats"]::before {
        background: #c084fc;
        box-shadow: 0 0 8px rgba(192, 132, 252, 0.85), 0 0 14px rgba(244, 114, 182, 0.45);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-btn="1"] {
        background: rgba(255, 255, 255, 0.05) !important;
        border: 1px solid rgba(255, 255, 255, 0.10) !important;
        border-radius: 7px !important;
        color: rgba(235, 242, 255, 0.78) !important;
        filter: none !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10) !important;
        transition: background-color 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, color 0.18s ease, transform 0.15s ease !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-btn="1"]:hover {
        background: rgba(255, 255, 255, 0.13) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 55%, rgba(255, 255, 255, 0.28)) !important;
        color: #ffffff !important;
        box-shadow: 0 0 10px color-mix(in srgb, var(--hm-c2, #00f5ff) 32%, transparent) !important;
        transform: translateY(-0.5px);
      }

      /* Zero-latency pure CSS sidebar anti-blackout (rounded opaque-frosted theme headers so scrolled rows never bleed through, zero GPU blur!) */
      html.ag-lbg-enabled [data-testid="pinned-section-header"],
      html.ag-lbg-enabled [data-testid="section-header"],
      html.ag-lbg-enabled aside [class*="sticky"],
      html.ag-lbg-enabled nav [class*="sticky"] {
        position: sticky;
        z-index: 6 !important;
        background: linear-gradient(180deg, rgba(36, 18, 46, 0.92) 0%, rgba(22, 12, 32, 0.92) 100%) !important;
        background-color: rgba(24, 13, 34, 0.92) !important;
        border-radius: 10px !important;
        border: 1px solid rgba(255, 255, 255, 0.10) !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.14) !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      html.ag-lbg-enabled aside [class*="bg-ide-sidebar"],
      html.ag-lbg-enabled nav [class*="bg-ide-sidebar"],
      html.ag-lbg-enabled [class*="bg-ide-sidebar-background"] {
        background-color: transparent !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-testid="conversation-row-sidebar"]:not([data-ag-lbg-item]) {
        border-radius: 10px !important;
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(168, 85, 247, 0.12) 0%, rgba(129, 140, 248, 0.09) 55%, rgba(244, 114, 182, 0.10) 100%) !important;
        border: 1px solid rgba(192, 132, 252, 0.22) !important;
        box-shadow: inset 3px 0 0 rgba(192, 132, 252, 0.72) !important;
      }

      /* Hotline Miami × Liquid Glass standalone "+ New Conversation" CTA button */
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] {
        position: relative !important;
        overflow: hidden !important;
        border-radius: 11px !important;
        background:
          linear-gradient(105deg, rgba(255, 42, 133, 0.20) 0%, rgba(18, 16, 36, 0.56) 46%, rgba(0, 245, 255, 0.16) 100%) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 54%, rgba(255, 255, 255, 0.22)) !important;
        box-shadow:
          inset 3px 0 0 #ff2a85,
          inset 0 1px 0 rgba(255, 255, 255, 0.28),
          0 6px 18px rgba(0, 0, 0, 0.34),
          0 0 14px rgba(255, 42, 133, 0.18) !important;
        color: #ffffff !important;
        font-weight: 700 !important;
        letter-spacing: 0.03em !important;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.72), 0 0 10px rgba(0, 245, 255, 0.28) !important;
        transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.22s ease, background 0.22s ease !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]::after {
        content: "";
        position: absolute;
        top: 0; left: -120%; width: 70%; height: 100%;
        background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.22) 50%, transparent 100%);
        transform: skewX(-20deg);
        pointer-events: none;
        transition: left 0.52s cubic-bezier(0.22, 1, 0.36, 1);
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]:hover {
        transform: translateY(-1px) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 72%, rgba(255, 255, 255, 0.36)) !important;
        background:
          linear-gradient(105deg, rgba(255, 42, 133, 0.30) 0%, rgba(22, 18, 44, 0.62) 48%, rgba(0, 245, 255, 0.26) 100%) !important;
        box-shadow:
          inset 3px 0 0 #00f5ff,
          inset 0 1px 0 rgba(255, 255, 255, 0.38),
          0 10px 24px rgba(0, 0, 0, 0.42),
          0 0 20px rgba(0, 245, 255, 0.28),
          0 0 14px rgba(255, 42, 133, 0.26) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]:hover::after {
        left: 145%;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"]:active {
        transform: scale(0.985) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] > *,
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] span,
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] div {
        background: transparent !important;
        background-color: transparent !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-newconv="1"] svg {
        color: #00f5ff !important;
        filter: drop-shadow(0 0 6px rgba(0, 245, 255, 0.72)) !important;
      }

      /* Sidebar items: NEVER override position, transform, or overflow; kill ALL opaque dark hover boxes & fade masks inside/adjacent! */
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item] {
        border-radius: 10px !important;
        background-size: 200% 200% !important;
        box-sizing: border-box !important;
        transition: box-shadow 0.18s ease, border-color 0.18s ease, filter 0.18s ease !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item][data-ag-lbg-pad="1"] {
        padding-left: 11px !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item]:hover {
        filter: brightness(1.14);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item] *,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item] *::before,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item] *::after,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item]:hover *,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item]:hover *::before,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item]:hover *::after,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-clear-bg="1"],
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-clear-bg="1"] * {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item] button,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-clear-bg="1"] button {
        border-radius: 6px !important;
        transition: background-color 0.15s ease !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item] button:hover,
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-clear-bg="1"] button:hover {
        background-color: rgba(255, 255, 255, 0.18) !important;
      }

      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item="pinned"] {
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(255, 196, 86, 0.14) 0%, rgba(255, 116, 168, 0.11) 45%, rgba(255, 224, 140, 0.15) 100%) !important;
        border: 1px solid rgba(255, 196, 110, 0.22) !important;
        box-shadow: inset 3px 0 0 rgba(255, 196, 110, 0.85);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item="pinned"]:hover {
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(255, 204, 102, 0.22) 0%, rgba(255, 116, 168, 0.18) 50%, rgba(255, 224, 140, 0.22) 100%) !important;
        border-color: rgba(255, 210, 128, 0.55) !important;
        box-shadow: inset 3px 0 0 #ffd86f, 0 0 14px rgba(255, 180, 100, 0.26);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item="projects"] {
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(42, 245, 198, 0.14) 0%, rgba(56, 189, 248, 0.14) 48%, rgba(99, 102, 241, 0.12) 100%) !important;
        border: 1px solid rgba(72, 232, 218, 0.24) !important;
        box-shadow: inset 3px 0 0 rgba(70, 245, 192, 0.85);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item="projects"]:hover {
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(42, 245, 198, 0.22) 0%, rgba(56, 189, 248, 0.22) 50%, rgba(99, 102, 241, 0.20) 100%) !important;
        border-color: rgba(72, 232, 218, 0.58) !important;
        box-shadow: inset 3px 0 0 #46f5c0, 0 0 14px rgba(56, 224, 240, 0.26);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item="chats"] {
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(168, 102, 255, 0.11) 0%, rgba(96, 165, 250, 0.11) 50%, rgba(232, 121, 249, 0.11) 100%) !important;
        border: 1px solid rgba(168, 130, 255, 0.18) !important;
        box-shadow: inset 3px 0 0 rgba(192, 132, 252, 0.8);
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-item="chats"]:hover {
        background-color: transparent !important;
        background-image: linear-gradient(115deg, rgba(168, 102, 255, 0.20) 0%, rgba(96, 165, 250, 0.20) 50%, rgba(232, 121, 249, 0.20) 100%) !important;
        border-color: rgba(192, 132, 252, 0.55) !important;
        box-shadow: inset 3px 0 0 #c084fc, 0 0 14px rgba(168, 118, 255, 0.28);
      }
      @keyframes agLbgCardFlow {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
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
      #ag-lbg-img, #ag-lbg-video {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: none;
        /* Static cached GPU filter layer — NEVER moved directly with mouse parallax! */
        filter: blur(var(--lbg-media-blur)) saturate(var(--lbg-media-sat)) brightness(var(--lbg-media-bright));
        transform: scale(var(--lbg-media-scale)) translateZ(0);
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

      /* No fullscreen 20px CSS blur or mix-blend-mode on canvas -> 144fps mouse trails! */
      #ag-lbg-fluid-canvas {
        position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
        opacity: 0.78;
        transform: translateZ(0);
      }
      /* Disabled fullscreen rotating soft-light conic-gradient (saved ~1 full 2560x1440 blend pass per frame!) */
      #ag-lbg-sheen {
        display: none !important;
      }

      /* === HOTLINE MIAMI 2: HAWAII '85 (BEARD JUNGLE WAR) ANIMATED MAP-EDGE OVERFLOWS (144Hz GPU-ONLY!) === */
      #ag-lbg-hawaii-edges {
        position: absolute; inset: 0; pointer-events: none; overflow: hidden;
        opacity: 0; transition: opacity 0.6s ease;
      }
      html.ag-lbg-enabled.ag-lbg-hawaii-edges #ag-lbg-hawaii-edges {
        opacity: clamp(0.45, calc(0.76 + var(--lbg-bass, 0) * 0.24), 1);
      }
      .lbg-hw-edge {
        position: absolute; pointer-events: none; will-change: transform, opacity;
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
      html.ag-lbg-paused .hm-fab-ring,
      html.ag-lbg-paused .hm-fab-mask,
      html.ag-lbg-paused .lbg-th-portrait img,
      html.ag-lbg-paused .lbg-th-phasebar > i,
      html.ag-lbg-paused .ag-lbg-h3d {
        animation-play-state: paused !important;
      }
      html.ag-lbg-enabled #ag-lbg-orbs {
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.055 + var(--lbg-bpm-boost, 0) * 0.025));
        opacity: clamp(0, calc(var(--lbg-iridescence) + var(--lbg-bass, 0) * 0.18), 1);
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

      /* Authentic Pixel-Art Crosshair Reticle from Hotline Miami */
      .ag-lbg-reticle-sprite {
        position: fixed;
        width: 33px;
        height: 33px;
        margin-left: -16.5px;
        margin-top: -16.5px;
        image-rendering: pixelated;
        pointer-events: none;
        filter: drop-shadow(-1.5px 0 0 var(--ret-c2, #00f5ff)) drop-shadow(1.5px 0 0 var(--ret-c1, #ff2a85)) drop-shadow(0 0 8px var(--ret-c1, #ff2a85));
        animation: agLbgSpriteReticle 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      @keyframes agLbgSpriteReticle {
        0% { opacity: 1; transform: scale(1.45) rotate(-18deg); }
        55% { opacity: 0.95; transform: scale(0.92) rotate(0deg); }
        100% { opacity: 0; transform: scale(0.55) rotate(16deg); }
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
        will-change: transform;
        filter: drop-shadow(-2px 0 0 #00f5ff) drop-shadow(2px 2px 0 #ff2a85) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.75));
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
        animation: agLbgGoBlink 0.32s steps(2) infinite;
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

      /* Spinning Click Reticle (fallback) */
      .ag-lbg-reticle {
        position: fixed;
        width: 34px;
        height: 34px;
        margin-left: -17px;
        margin-top: -17px;
        border: 2px solid var(--ret-c2, #00f5ff);
        box-shadow: 0 0 10px var(--ret-c1, #ff2a85), inset 0 0 8px var(--ret-c2, #00f5ff);
        pointer-events: none;
        animation: agLbgReticleSnap 0.34s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .ag-lbg-reticle::before,
      .ag-lbg-reticle::after {
        content: "";
        position: absolute;
        left: 50%;
        top: 50%;
        background: var(--ret-c1, #ff2a85);
        transform: translate(-50%, -50%);
      }
      .ag-lbg-reticle::before { width: 14px; height: 2px; }
      .ag-lbg-reticle::after { width: 2px; height: 14px; }
      @keyframes agLbgReticleSnap {
        0% { opacity: 0.95; transform: rotate(0deg) scale(1.35); }
        60% { opacity: 0.9; transform: rotate(45deg) scale(0.82); }
        100% { opacity: 0; transform: rotate(90deg) scale(0.45); }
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
        position: fixed;
        inset: 0;
        z-index: 2147482750;
        pointer-events: none;
        opacity: 0;
        overflow: hidden;
      }
      #ag-lbg-hm-vhs.active {
        animation: agLbgVhsFlash 0.46s ease-out forwards;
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
        transition: opacity 0.3s ease;
      }
      html.ag-lbg-enabled.ag-lbg-scanlines #ag-lbg-hm-scanlines {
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
        font-family: "Consolas", "Cascadia Mono", monospace;
        font-size: 10.5px; font-weight: 900; font-style: italic; letter-spacing: 0.06em;
        color: #ffbe0b;
        padding: 1px 7px; border-radius: 999px;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.22), rgba(255, 190, 11, 0.16));
        border: 1px solid rgba(255, 190, 11, 0.45);
        text-shadow: 0 0 8px rgba(255, 190, 11, 0.65), 1px 1px 0 rgba(255, 42, 133, 0.7);
        font-variant-numeric: tabular-nums;
      }
      .lbg-th-timer.done {
        color: #7ef9ff;
        background: rgba(0, 245, 255, 0.10);
        border-color: rgba(0, 245, 255, 0.28);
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
        display: inline-flex; align-items: center; gap: 5px;
        font-size: 10px; font-weight: 700; letter-spacing: 0.03em;
        color: rgba(206, 232, 255, 0.72);
        padding: 1px 7px; border-radius: 999px;
        background: rgba(14, 18, 32, 0.42);
        border: 1px solid rgba(255, 255, 255, 0.10);
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
        white-space: nowrap;
      }
      .lbg-th-meta:empty { display: none; }
      .lbg-th-meta-accent { color: #7ef9ff; font-weight: 800; }
      .lbg-th-meta-sep { opacity: 0.35; }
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
        font-size: 12px; font-weight: 850; letter-spacing: 0.03em;
        white-space: normal; line-height: 1.3;
        color: #fff2ff;
        text-shadow:
          -0.8px -0.8px 0 rgba(0, 245, 255, 0.72),
          1px 1.5px 0 #d946ef,
          2px 3px 0 #3b0764;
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
        display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 5px 0; padding: 3px 16px 4px 2px;
      }
      .lbg-th-act {
        position: relative; cursor: pointer;
        display: inline-flex; align-items: center; gap: 5px;
        padding: 3px 9px 3px 10px; border-radius: 9px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.15) 0%, rgba(20, 16, 36, 0.46) 100%);
        border: 1px solid rgba(255, 255, 255, 0.18);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.30), 0 2px 8px rgba(0, 0, 0, 0.20);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 11px; font-weight: 600; letter-spacing: 0.01em;
        color: rgba(246, 250, 255, 0.94);
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55);
        animation: agLbgActIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) backwards;
        transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      }
      .lbg-th-act::before {
        content: ""; position: absolute; left: 0; top: 3px; bottom: 3px; width: 2.5px; border-radius: 99px;
      }
      .lbg-th-act:hover {
        transform: translateY(-1px);
        border-color: rgba(255, 255, 255, 0.34);
      }
      @keyframes agLbgActIn {
        0% { opacity: 0; transform: translateY(5px) scale(0.94); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      .lbg-th-act[data-kind="read"]::before { background: #68f0ff; box-shadow: 0 0 8px rgba(104, 240, 255, 0.75); }
      .lbg-th-act[data-kind="edit"]::before { background: #ff4fa0; box-shadow: 0 0 8px rgba(255, 79, 160, 0.75); }
      .lbg-th-act[data-kind="write"]::before { background: #ffd86b; box-shadow: 0 0 8px rgba(255, 216, 107, 0.75); }
      .lbg-th-act[data-kind="cmd"]::before { background: #46f5c0; box-shadow: 0 0 8px rgba(70, 245, 192, 0.75); }
      .lbg-th-act[data-kind="web"]::before { background: #c084fc; box-shadow: 0 0 8px rgba(192, 132, 252, 0.75); }
      .lbg-th-act-verb { opacity: 0.66; font-weight: 500; }
      .lbg-th-act-tgt {
        font-family: "Consolas", monospace; font-size: 10.5px; font-weight: 700; color: #ffffff;
        max-width: 190px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .lbg-th-items {
        position: relative;
        display: flex; flex-direction: column; gap: 8px;
        padding-left: 12px;
      }
      .lbg-th-items::before {
        content: "";
        position: absolute; left: 3px; top: 6px; bottom: 6px; width: 2px; border-radius: 99px;
        background: linear-gradient(180deg, rgba(0, 245, 255, 0.78) 0%, rgba(168, 85, 247, 0.58) 52%, rgba(255, 42, 133, 0.75) 100%);
        box-shadow: 0 0 8px rgba(0, 245, 255, 0.36);
        pointer-events: none;
      }
      .lbg-th-item {
        display: flex; align-items: baseline; gap: 7px;
        animation: agLbgDialogueLine 0.44s cubic-bezier(0.16, 1, 0.3, 1) backwards;
      }
      @keyframes agLbgDialogueLine {
        0% { opacity: 0; transform: translateY(8px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      .lbg-th-badge {
        flex-shrink: 0;
        font-family: "Consolas", monospace; font-size: 11px; font-weight: 800; letter-spacing: 0.04em;
        color: #ff66b2;
        text-shadow: 0 0 8px rgba(255, 42, 133, 0.65), 0 1px 4px rgba(0, 0, 0, 0.9);
      }
      .lbg-th-text {
        flex: 1; min-width: 0;
        font-size: calc(var(--lbg-chat-font, 16px) * 0.96);
        font-weight: 600;
        line-height: 1.62;
        letter-spacing: 0.012em;
        color: rgba(240, 236, 255, 0.90);
        white-space: pre-wrap;
        word-break: break-word;
        text-shadow:
          0.8px 1.2px 0 rgba(48, 8, 72, 0.88),
          1.8px 2.6px 0 rgba(12, 4, 24, 0.84),
          0 0 12px rgba(0, 245, 255, 0.14);
      }
      .lbg-th-key {
        color: #fff6c8;
        font-weight: 700;
        text-shadow:
          0.8px 1.2px 0 rgba(56, 8, 76, 0.94),
          1.8px 2.6px 0 rgba(14, 4, 26, 0.90),
          0 0 12px rgba(255, 214, 102, 0.32);
      }
      .lbg-th-code {
        color: #7ef9ff;
        font-family: "Consolas", monospace;
        font-size: 0.90em;
        font-weight: 700;
        padding: 0 4px;
        border-radius: 5px;
        background: rgba(0, 245, 255, 0.10);
        border: 1px solid rgba(0, 245, 255, 0.24);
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
        backdrop-filter: blur(14px) saturate(1.7);
        -webkit-backdrop-filter: blur(14px) saturate(1.7);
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
      html.ag-lbg-enabled.ag-lbg-usage-hud #ag-lbg-usage-hud { display: inline-flex; }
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
      #ag-lbg-usage-popover.open { display: block; backdrop-filter: blur(16px) saturate(1.65); -webkit-backdrop-filter: blur(16px) saturate(1.65); }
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
        display: flex; align-items: center; gap: 6px; margin-bottom: 6px;
      }
      .lbg-ost-title { flex: 1; font-size: 11.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-ost-list {
        display: flex; flex-direction: column; gap: 4px; max-height: 210px; overflow-y: auto; margin-bottom: 8px;
      }
      .lbg-ost-row {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 6px 8px; border-radius: 8px; background: rgba(255, 255, 255, 0.04);
        border: 1px solid transparent; cursor: pointer; font-size: 11px;
      }
      .lbg-ost-row:hover { background: rgba(255, 255, 255, 0.1); }
      .lbg-ost-row.active { border-color: #ff2a85; background: rgba(255, 42, 133, 0.2); color: #fff; }
      .lbg-slot-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
      .lbg-slot-card {
        display: flex; flex-direction: column; gap: 5px; padding: 8px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.14);
      }
      .lbg-slot-card.active { border-color: #00f5ff; background: rgba(0, 224, 255, 0.14); }
      .lbg-slot-head { display: flex; justify-content: space-between; align-items: center; font-weight: 600; font-size: 11px; }
      .lbg-slot-btns { display: flex; gap: 4px; }
      .lbg-slot-btns button { flex: 1; }
      #ag-lbg-toast {
        position: fixed; bottom: 58px; left: 50%; z-index: 2147483100;
        transform: translateX(-50%) translateY(10px);
        padding: 7px 14px; border-radius: 999px;
        background: rgba(14, 17, 26, 0.88);
        border: 1px solid rgba(255, 42, 133, 0.55);
        backdrop-filter: blur(16px); color: #fff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 12px; font-weight: 600; letter-spacing: 0.02em;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(0, 245, 255, 0.25);
        pointer-events: none; opacity: 0; transition: opacity 0.2s ease, transform 0.2s ease;
      }
      #ag-lbg-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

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
        position: absolute; inset: 0; pointer-events: none;
        opacity: 0; transition: opacity 1.1s ease, background 1.4s ease;
      }
      html.ag-lbg-enabled.ag-lbg-miami-cycle #ag-lbg-cycle-tint { opacity: 1; }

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

      /* === 7. HOTLINE MIAMI SIDEBAR BOOKMARKS / TAGS (zero width when idle so native Antigravity icons never crowd!) === */
      /* Prevent sidebar conversation title text from bleeding underneath right-side hover action icons (archive/unpin/menu) while keeping pure transparent glass! */
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"]:hover .truncate,
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"]:hover [class*="truncate"] {
        -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 76px), transparent calc(100% - 48px));
        mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 76px), transparent calc(100% - 48px));
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"] svg {
        color: color-mix(in srgb, var(--hm-c2, #00f5ff) 82%, #ffffff) !important;
        filter: drop-shadow(0 0 4px color-mix(in srgb, var(--hm-c2, #00f5ff) 42%, transparent)) !important;
        flex-shrink: 0 !important;
      }
      .lbg-chat-tag-btn {
        position: relative; z-index: 5; flex-shrink: 0;
        display: inline-flex; align-items: center; justify-content: center;
        height: 17px; width: 0; min-width: 0; padding: 0; margin-right: 0;
        overflow: hidden;
        border-radius: 6px; border: 0 solid rgba(255, 255, 255, 0.18);
        background: rgba(12, 16, 28, 0.48) !important;
        color: rgba(226, 236, 255, 0.78);
        font-family: "Consolas", monospace; font-size: 9px; font-weight: 800; letter-spacing: 0.05em;
        cursor: pointer; opacity: 0; pointer-events: none;
        transition: opacity 0.16s ease, width 0.16s ease, min-width 0.16s ease, padding 0.16s ease, margin 0.16s ease, transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.16s ease, box-shadow 0.16s ease;
      }
      [data-testid="conversation-row-sidebar"]:hover .lbg-chat-tag-btn,
      .lbg-chat-tag-btn.has-tag {
        width: auto; min-width: 17px; padding: 0 5px; margin-right: 4px;
        border-width: 1px;
        opacity: 1 !important; pointer-events: auto;
      }
      .lbg-chat-tag-btn:hover { transform: scale(1.1); color: #fff; border-color: rgba(255, 255, 255, 0.45); }
      .lbg-chat-tag-btn:active { transform: scale(0.9); }
      .lbg-chat-tag-btn[data-tag="hot"] {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.45), rgba(255, 118, 44, 0.36)) !important;
        border-color: #ff2a85 !important; color: #fff !important;
        box-shadow: 0 0 10px rgba(255, 42, 133, 0.55) !important;
      }
      .lbg-chat-tag-btn[data-tag="vip"] {
        background: linear-gradient(135deg, rgba(255, 206, 56, 0.45), rgba(255, 136, 48, 0.36)) !important;
        border-color: #ffd84d !important; color: #fffbe6 !important;
        box-shadow: 0 0 10px rgba(255, 206, 56, 0.50) !important;
      }
      .lbg-chat-tag-btn[data-tag="dev"] {
        background: linear-gradient(135deg, rgba(0, 245, 255, 0.38), rgba(99, 102, 241, 0.38)) !important;
        border-color: #00f5ff !important; color: #e6ffff !important;
        box-shadow: 0 0 10px rgba(0, 245, 255, 0.48) !important;
      }
      .lbg-chat-tag-btn[data-tag="ok"] {
        background: linear-gradient(135deg, rgba(52, 211, 153, 0.38), rgba(16, 185, 129, 0.32)) !important;
        border-color: #34d399 !important; color: #ecfdf5 !important;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.45) !important;
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"][data-lbg-tag="hot"] {
        border-color: rgba(255, 42, 133, 0.65) !important;
        box-shadow: inset 3px 0 0 #ff2a85, 0 0 12px rgba(255, 42, 133, 0.22) !important;
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"][data-lbg-tag="vip"] {
        border-color: rgba(255, 216, 77, 0.65) !important;
        box-shadow: inset 3px 0 0 #ffd84d, 0 0 12px rgba(255, 216, 77, 0.22) !important;
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"][data-lbg-tag="dev"] {
        border-color: rgba(0, 245, 255, 0.60) !important;
        box-shadow: inset 3px 0 0 #00f5ff, 0 0 12px rgba(0, 245, 255, 0.20) !important;
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"][data-lbg-tag="ok"] {
        border-color: rgba(52, 211, 153, 0.60) !important;
        box-shadow: inset 3px 0 0 #34d399, 0 0 12px rgba(52, 211, 153, 0.20) !important;
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"][data-lbg-tag="custom"] {
        border-color: color-mix(in srgb, var(--lbg-custom-tag, #ff2a85) 64%, transparent) !important;
        box-shadow: inset 3px 0 0 var(--lbg-custom-tag, #ff2a85), 0 0 12px color-mix(in srgb, var(--lbg-custom-tag, #ff2a85) 24%, transparent) !important;
      }
      html.ag-lbg-enabled [data-testid="conversation-row-sidebar"].lbg-filter-hidden {
        display: none !important;
      }

      /* === 8. SIDEBAR MISSION FILTER BAR & CUSTOM TAG POPOVER === */
      #ag-lbg-tag-filter {
        position: relative; z-index: 7;
        display: flex; align-items: center; gap: 3px; flex-wrap: nowrap;
        margin: 6px 8px 6px 8px; padding: 3px 4px; border-radius: 10px;
        background: linear-gradient(135deg, rgba(24, 18, 42, 0.72), rgba(34, 16, 48, 0.68));
        border: 1px solid rgba(255, 255, 255, 0.13);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
      }
      #ag-lbg-tag-filter button {
        flex: 1; min-width: 0; height: 19px; padding: 0 3px; border-radius: 7px;
        border: 1px solid transparent; background: transparent;
        color: rgba(226, 236, 255, 0.66);
        font-family: "Consolas", monospace; font-size: 9px; font-weight: 800; letter-spacing: 0.04em;
        cursor: pointer; transition: all 0.15s ease;
      }
      #ag-lbg-tag-filter button:hover { color: #fff; background: rgba(255, 255, 255, 0.08); }
      #ag-lbg-tag-filter button.active {
        color: #fff; background: linear-gradient(135deg, rgba(255, 42, 133, 0.36), rgba(0, 245, 255, 0.28));
        border-color: rgba(0, 245, 255, 0.45); box-shadow: 0 0 10px rgba(255, 42, 133, 0.28);
      }
      #ag-lbg-tag-editor {
        position: fixed; z-index: 2147483100; width: 210px; padding: 10px; border-radius: 14px;
        background: linear-gradient(145deg, rgba(16, 20, 38, 0.78), rgba(32, 14, 48, 0.82));
        backdrop-filter: blur(22px) saturate(1.9);
        border: 1px solid rgba(0, 245, 255, 0.34);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.62), 0 0 20px rgba(255, 42, 133, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.24);
        color: #f4f7ff; font-family: system-ui, -apple-system, sans-serif;
      }
      #ag-lbg-tag-editor input {
        width: 100%; box-sizing: border-box; padding: 5px 8px; border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.22); background: rgba(8, 12, 24, 0.62);
        color: #fff; font-family: "Consolas", monospace; font-size: 11px; font-weight: 700;
        outline: none; margin-bottom: 8px; text-transform: uppercase;
      }
      #ag-lbg-tag-editor input:focus { border-color: #00f5ff; box-shadow: 0 0 10px rgba(0, 245, 255, 0.32); }
      .lbg-te-colors { display: flex; gap: 6px; margin-bottom: 8px; justify-content: space-between; }
      .lbg-te-dot {
        width: 22px; height: 22px; border-radius: 50%; border: 2px solid transparent; cursor: pointer;
        transition: transform 0.14s ease, border-color 0.14s ease;
      }
      .lbg-te-dot:hover { transform: scale(1.14); }
      .lbg-te-dot.active { border-color: #ffffff; transform: scale(1.16); }
      .lbg-te-actions { display: flex; gap: 6px; }
      .lbg-te-actions button {
        flex: 1; padding: 5px 6px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.08); color: #fff; font-size: 10.5px; font-weight: 700; cursor: pointer;
      }
      .lbg-te-actions button.save {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.55), rgba(0, 245, 255, 0.45));
        border-color: rgba(0, 245, 255, 0.55);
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
      html.ag-lbg-enabled.ag-lbg-code-glint .md-code-surface {
        position: relative;
      }
      html.ag-lbg-enabled.ag-lbg-code-glint .md-code-surface::after {
        content: '';
        position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 1;
        background: radial-gradient(240px circle at var(--lbg-cx, -999px) var(--lbg-cy, -999px), rgba(126, 249, 255, 0.11), rgba(255, 42, 133, 0.04) 45%, transparent 72%);
      }
      html.ag-lbg-enabled #ag-lbg-scroll-progress {
        filter: brightness(calc(1 + var(--lbg-beat, 0) * 0.28));
      }
      /* === 10. v3.2.0 FLAGSHIP OVERRIDES (placed LAST in stylesheet so nothing overrides Dynamic Island, Minimal Sidebar, Crystal Composer & Review!) === */
      html.ag-lbg-enabled.ag-lbg-minimal-sidebar [data-ag-lbg-item]:not(:hover):not([data-lbg-tag]):not([aria-current="page"]):not([data-active="true"]):not([data-selected="true"]),
      html.ag-lbg-enabled.ag-lbg-minimal-sidebar [data-testid="conversation-row-sidebar"]:not(:hover):not([data-lbg-tag]):not([aria-current="page"]):not([data-active="true"]):not([data-selected="true"]) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        border: 1px solid transparent !important;
        box-shadow: none !important;
      }
      html.ag-lbg-enabled.ag-lbg-minimal-sidebar [data-testid="conversation-row-sidebar"][aria-current="page"],
      html.ag-lbg-enabled.ag-lbg-minimal-sidebar [data-testid="conversation-row-sidebar"][data-active="true"],
      html.ag-lbg-enabled.ag-lbg-minimal-sidebar [data-testid="conversation-row-sidebar"][data-selected="true"] {
        background-image: linear-gradient(115deg, rgba(255, 42, 133, 0.22) 0%, rgba(120, 60, 180, 0.16) 55%, rgba(0, 245, 255, 0.14) 100%) !important;
        border: 1px solid rgba(255, 42, 133, 0.56) !important;
        box-shadow: inset 3px 0 0 #ff2a85, 0 0 14px rgba(255, 42, 133, 0.22) !important;
      }
      #ag-liquid-bg-fab.island-mode {
        position: fixed !important;
        top: 5px;
        left: var(--lbg-island-cx, 50%);
        right: auto;
        bottom: auto;
        height: 28px !important;
        min-width: 192px !important;
        width: auto !important;
        padding: 2px 11px 2px 5px !important;
        gap: 9px !important;
        border-radius: 999px !important;
        border: 1px solid rgba(255, 255, 255, 0.28) !important;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.04) 48%, rgba(12, 10, 24, 0.16) 100%),
          linear-gradient(135deg, rgba(24, 16, 38, 0.62), rgba(36, 18, 48, 0.56)) !important;
        backdrop-filter: blur(18px) saturate(1.9) !important;
        -webkit-backdrop-filter: blur(18px) saturate(1.9) !important;
        box-shadow:
          0 6px 20px rgba(0, 0, 0, 0.36),
          0 0 18px rgba(255, 42, 133, 0.15),
          inset 0 1px 0 rgba(255, 255, 255, 0.44),
          inset 0 -1px 0 rgba(255, 255, 255, 0.10) !important;
        /* Independent CSS translate keeps center locked even when .anim-pop / .hm-fab-sassy / .dragover animate transform! */
        translate: -50% 0 !important;
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035));
        transition:
          left 0.38s cubic-bezier(0.22, 1, 0.36, 1),
          top 0.32s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.24s ease !important;
        cursor: grab !important;
        -webkit-app-region: no-drag !important;
        z-index: 2147483050 !important;
      }
      #ag-liquid-bg-fab.island-mode.island-moved {
        translate: 0 0 !important;
        transform: scale(calc(1 + var(--lbg-bass, 0) * 0.035));
      }
      #ag-liquid-bg-fab.island-mode.dragging {
        cursor: grabbing !important;
        transform: scale(1.03);
        transition: transform 0.12s ease !important;
      }
      #ag-liquid-bg-fab.island-mode::before { opacity: 0.36 !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-avatar { width: 22px !important; height: 22px !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-mask { width: 17px !important; height: 17px !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-dot,
      #ag-liquid-bg-fab.island-mode .hm-fab-sub,
      #ag-liquid-bg-fab.island-mode .hm-fab-quick { display: none !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-meta { display: flex !important; max-width: 132px !important; }
      #ag-liquid-bg-fab.island-mode .hm-fab-user {
        font-size: 12px !important; font-weight: 700 !important; letter-spacing: 0.01em !important;
        color: #f8fbff !important; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.55) !important;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-wave {
        display: inline-flex !important; align-items: center; gap: 2px; height: 14px; margin-left: 4px;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-wave i {
        display: block; width: 2px; height: 13px; border-radius: 99px;
        background: var(--c, #00f5ff);
        box-shadow: 0 0 6px var(--c, #00f5ff);
        transform: scaleY(var(--h, 0.5));
        transition: transform 0.08s linear;
        opacity: 0.94;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb {
        display: block !important; width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
        background: #34d399;
        box-shadow: 0 0 9px rgba(52, 211, 153, 0.9), inset 0 1px 2px rgba(255, 255, 255, 0.55);
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb.busy {
        background: #ff2a85;
        box-shadow: 0 0 12px #ff2a85;
        animation: agLbgPulseDot 1.1s ease-in-out infinite;
      }
      #ag-liquid-bg-fab.island-mode .hm-fab-status-orb.focus {
        background: #38bdf8;
        box-shadow: 0 0 10px #38bdf8;
      }
      /* === 11. DYNAMIC ISLAND ACCOUNT VAULT POPOVER & BLANK-SCREEN RECOVERY GUARD (v3.2.0) === */
      #ag-lbg-island-menu {
        position: fixed; z-index: 2147483060; width: 304px;
        padding: 11px; border-radius: 20px; overflow: hidden;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 38%, rgba(8, 10, 20, 0.14) 100%),
          linear-gradient(145deg, rgba(16, 16, 34, 0.58), rgba(34, 12, 46, 0.62));
        border: 1px solid rgba(255, 255, 255, 0.24);
        box-shadow:
          0 24px 56px rgba(0, 0, 0, 0.56),
          0 0 28px rgba(255, 42, 133, 0.16),
          0 0 18px rgba(0, 245, 255, 0.14),
          inset 0 1px 0 rgba(255, 255, 255, 0.44);
        color: #f6f9ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        opacity: 0; pointer-events: none; transform: translateY(-6px) scale(0.96);
        transition: opacity 0.2s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-island-menu::before {
        content: '';
        position: absolute; top: 0; left: 16px; right: 16px; height: 1.5px;
        background: linear-gradient(90deg, transparent, #ff2a85 28%, #ffbe0b 52%, #00f5ff 76%, transparent);
        opacity: 0.85; pointer-events: none;
      }
      #ag-lbg-island-menu.open {
        opacity: 1; pointer-events: auto; transform: translateY(0) scale(1);
        backdrop-filter: blur(26px) saturate(2.1);
        -webkit-backdrop-filter: blur(26px) saturate(2.1);
      }
      .lbg-im-head {
        display: flex; align-items: center; justify-content: space-between; margin-bottom: 9px; padding: 0 3px;
      }
      .lbg-im-title {
        font-size: 11px; font-weight: 900; font-style: italic; letter-spacing: 0.12em;
        color: #fff2ff;
        text-shadow: -1px -0.5px 0 rgba(0, 245, 255, 0.65), 1.5px 1.5px 0 rgba(217, 70, 239, 0.7);
      }
      .lbg-im-save {
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(0, 245, 255, 0.08));
        color: #9ff8ff; border-radius: 999px; padding: 3px 10px; font-size: 10px; font-weight: 700; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26);
        transition: background 0.16s ease, border-color 0.16s ease, transform 0.14s ease, box-shadow 0.16s ease;
      }
      .lbg-im-save:hover {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.26), rgba(0, 245, 255, 0.22));
        border-color: rgba(0, 245, 255, 0.72); color: #fff; transform: translateY(-0.5px);
        box-shadow: 0 0 12px rgba(0, 245, 255, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.35);
      }
      .lbg-im-list { display: flex; flex-direction: column; gap: 7px; max-height: 280px; overflow-y: auto; }
      .lbg-im-card {
        position: relative; padding: 9px 11px; border-radius: 14px;
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.03));
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
        cursor: pointer; transition: background 0.16s ease, border-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
      }
      .lbg-im-card:hover {
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.14), rgba(0, 245, 255, 0.08));
        border-color: rgba(0, 245, 255, 0.55); transform: translateY(-1px);
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28), 0 0 14px rgba(0, 245, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.26);
      }
      .lbg-im-card.active {
        background: linear-gradient(130deg, rgba(255, 42, 133, 0.20), rgba(140, 40, 255, 0.14) 52%, rgba(0, 245, 255, 0.14));
        border-color: rgba(255, 42, 133, 0.62);
        box-shadow: 0 6px 20px rgba(255, 42, 133, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.28);
        cursor: default;
      }
      .lbg-im-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 3px; }
      .lbg-im-name { font-size: 12.5px; font-weight: 750; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-shadow: 0 1px 6px rgba(0,0,0,0.6); }
      .lbg-im-badge {
        font-family: "Consolas", monospace; font-size: 9px; font-weight: 800; padding: 2px 7px; border-radius: 99px; flex-shrink: 0;
        background: rgba(52, 211, 153, 0.18); border: 1px solid rgba(52, 211, 153, 0.56); color: #6ee7b7;
        box-shadow: 0 0 10px rgba(52, 211, 153, 0.22);
      }
      .lbg-im-badge.pending {
        background: rgba(251, 191, 36, 0.16); border-color: rgba(251, 191, 36, 0.48); color: #fde68a;
        box-shadow: none;
      }
      .lbg-im-time { font-size: 10px; color: rgba(210, 224, 248, 0.62); flex-shrink: 0; }
      .lbg-im-email { font-size: 10.5px; color: rgba(220, 232, 255, 0.70); margin-bottom: 7px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .lbg-im-quotas { display: flex; align-items: center; gap: 12px; font-size: 10px; font-weight: 700; }
      .lbg-im-q { display: inline-flex; flex-direction: column; gap: 3px; min-width: 72px; }
      .lbg-im-qrow { display: inline-flex; align-items: center; gap: 4px; }
      .lbg-im-qlbl { opacity: 0.58; font-weight: 600; }
      .lbg-im-qval.ok { color: #7ef9ff; }
      .lbg-im-qval.mid { color: #fde68a; }
      .lbg-im-qval.low { color: #fda4af; }
      .lbg-im-qval.ready { color: #6ee7b7; }
      .lbg-im-qbar { width: 68px; height: 3px; border-radius: 99px; background: rgba(255, 255, 255, 0.14); overflow: hidden; }
      .lbg-im-qbar > i { display: block; height: 100%; border-radius: inherit; }
      .lbg-im-qbar.ok > i { background: linear-gradient(90deg, #38bdf8, #a5f3fc); box-shadow: 0 0 6px rgba(56, 189, 248, 0.6); }
      .lbg-im-qbar.mid > i { background: linear-gradient(90deg, #fbbf24, #fde68a); box-shadow: 0 0 6px rgba(251, 191, 36, 0.5); }
      .lbg-im-qbar.low > i { background: linear-gradient(90deg, #ff2a85, #fda4af); box-shadow: 0 0 6px rgba(255, 42, 133, 0.6); }
      .lbg-im-qbar.ready > i { background: linear-gradient(90deg, #34d399, #6ee7b7); box-shadow: 0 0 6px rgba(52, 211, 153, 0.6); }
      .lbg-im-del {
        position: absolute; top: 6px; right: 6px; width: 18px; height: 18px; border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.22); background: rgba(14, 16, 28, 0.72);
        color: #fff; font-size: 11px; line-height: 1; display: flex; align-items: center; justify-content: center;
        cursor: pointer; opacity: 0; transition: opacity 0.14s ease, background 0.14s ease;
      }
      .lbg-im-card:not(.active):hover .lbg-im-del { opacity: 1; }
      .lbg-im-del:hover { background: #ff2a85; border-color: #ff2a85; }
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
        <canvas id="${FLUID_CANVAS_ID}"></canvas>
        <div id="ag-lbg-sheen"></div>
        <div id="ag-lbg-scrim"></div>
      `;
      document.body.insertBefore(root, document.body.firstChild);
      fluidCanvas = document.getElementById(FLUID_CANVAS_ID);
      if (fluidCanvas) {
        fluidCtx = fluidCanvas.getContext('2d');
        resizeFluidCanvas();
        if (!fluidRafId) stepFluidCanvas();
      }
    }
    if (!document.getElementById(FX_LAYER_ID)) {
      const fx = document.createElement('div');
      fx.id = FX_LAYER_ID;
      document.body.appendChild(fx);
    }
    if (!document.getElementById('ag-lbg-audio-edge')) {
      const ae = document.createElement('div');
      ae.id = 'ag-lbg-audio-edge';
      ae.innerHTML = Array.from({ length: 24 }, () => '<span class="lbg-ae-bar"></span>').join('');
      document.body.appendChild(ae);
    }
    if (!document.getElementById('ag-lbg-scroll-progress')) {
      const sp = document.createElement('div');
      sp.id = 'ag-lbg-scroll-progress';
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
    document.querySelectorAll('[data-ag-lbg-surface], [data-ag-lbg-winbtn], [data-ag-lbg-actions], [data-ag-lbg-popover], [data-ag-lbg-chat-text], [data-ag-lbg-heading], [data-ag-lbg-code], [data-ag-lbg-code-card], [data-ag-lbg-diff-card], [data-ag-lbg-chat-bar], [data-ag-lbg-user-bubble], [data-ag-lbg-pad], [data-ag-lbg-clear-bg]').forEach((el) => {
      el.removeAttribute('data-ag-lbg-surface');
      el.removeAttribute('data-ag-lbg-winbtn');
      el.removeAttribute('data-ag-lbg-actions');
      el.removeAttribute('data-ag-lbg-popover');
      el.removeAttribute('data-ag-lbg-chat-text');
      el.removeAttribute('data-ag-lbg-heading');
      el.removeAttribute('data-ag-lbg-code');
      el.removeAttribute('data-ag-lbg-code-card');
      el.removeAttribute('data-ag-lbg-diff-card');
      el.removeAttribute('data-ag-lbg-chat-bar');
      el.removeAttribute('data-ag-lbg-user-bubble');
      el.removeAttribute('data-ag-lbg-pad');
      el.removeAttribute('data-ag-lbg-clear-bg');
      el.style.removeProperty('--ag-lbg-rgb');
    });
    const iq = document.getElementById('ag-lbg-inline-quota');
    if (iq) iq.remove();
    document.querySelectorAll('[data-ag-lbg-item], [data-ag-lbg-sec-head], [data-ag-lbg-sec-btn]').forEach((el) => {
      el.removeAttribute('data-ag-lbg-item');
      el.removeAttribute('data-ag-lbg-sec-head');
      el.removeAttribute('data-ag-lbg-sec-btn');
      el.style.removeProperty('animation-delay');
    });
    checkedSurfaceNodes = new WeakSet();
    checkedBubbleNodes = new WeakSet();
  }

  function ensureHeading3DLayer(el) {
    // NEVER reparent React-owned child nodes (prevents React NotFoundError removeChild blank-screen crashes!)
    if (!(el instanceof HTMLElement)) return;
    if (!el.classList.contains('ag-lbg-h3d')) {
      el.classList.add('ag-lbg-h3d', 'ag-lbg-h3d-rich');
    }
  }

  function scanChatTypography() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;

    const chatRoot =
      document.querySelector('[data-testid="autoscroll-viewport"]') ||
      document.querySelector('[data-testid="conversation-view"]') ||
      document.querySelector('main') ||
      document;
    const textNodes = chatRoot.querySelectorAll('p, li, blockquote, h1, h2, h3');
    for (const el of textNodes) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"], aside, nav, header, button, [role="menu"], [role="listbox"], [role="tooltip"], [role="dialog"], [data-ag-lbg-popover], [data-ag-lbg-item]')) continue;
      if (el.hasAttribute('data-ag-lbg-chat-text')) {
        if (el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3') {
          if (!el.hasAttribute('data-ag-lbg-heading')) el.setAttribute('data-ag-lbg-heading', el.tagName.slice(1));
          ensureHeading3DLayer(el);
        }
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width < 120 || rect.height < 14) continue;
      if (rect.left < 200) continue; // skip left sidebar

      el.setAttribute('data-ag-lbg-chat-text', '1');
      if (el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3') {
        el.setAttribute('data-ag-lbg-heading', el.tagName.slice(1));
        ensureHeading3DLayer(el);
      }
    }

    // Tag standalone <pre> blocks only when they don't already contain .md-code-surface (pure CSS styles .md-code-surface natively!)
    const codeBlocks = chatRoot.querySelectorAll('pre');
    for (const pre of codeBlocks) {
      if (!(pre instanceof HTMLElement)) continue;
      if (pre.closest('#ag-liquid-bg-studio, aside, nav, [data-testid="system-message-row"], [data-testid="tool-group-collapsible"]')) continue;
      if (pre.querySelector('.md-code-surface')) continue;
      if (!pre.hasAttribute('data-ag-lbg-code')) {
        const pr = pre.getBoundingClientRect();
        if (pr.width >= 120 && pr.left >= 180) {
          pre.setAttribute('data-ag-lbg-code', '1');
        }
      }
    }

    // Strip any stale oversized chat-bar wrappers (prevents giant box around an entire agent-response turn!)
    chatRoot.querySelectorAll('[data-ag-lbg-chat-bar="1"]').forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      const r = el.getBoundingClientRect();
      if (
        r.height > 60 ||
        el.hasAttribute('data-step-list') ||
        el.getAttribute('data-testid') === 'agent-response' ||
        el.closest('[data-testid="system-message-row"], [data-testid="tool-group-collapsible"], [data-testid="worked-for-collapsible"], [data-testid="changed-files-card"]')
      ) {
        el.removeAttribute('data-ag-lbg-chat-bar');
      }
    });

    // Style native grey "Working" / "Thinking" status indicator in Hotline Miami style (100% React-safe via data-attr + CSS)
    const HM_WORKING_RU = ['НА ЛИНИИ // 50 BLESSINGS', 'КРУЧУ КОД...', 'В РАБОТЕ...', 'РАЗБИРАЮСЬ...', 'ЧИЩУ ЭТАЖ...'];
    const HM_WORKING_EN = ['ON THE WIRE // 50 BLESSINGS', 'LOCKED IN...', 'DIALING IN...', 'RUNNING CODE...', 'CLEANING FLOOR...'];
    const wantRuWork = !(currentState && currentState.config && currentState.config.inlineThoughtsRu === false);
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
    const allRespsForWork = chatRoot.querySelectorAll('[data-testid="agent-response"]');
    const lastRespForWork = allRespsForWork.length > 0 ? allRespsForWork[allRespsForWork.length - 1] : null;
    if (lastRespForWork) {
      const workCands = lastRespForWork.querySelectorAll('span, div, p');
      for (const el of workCands) {
        if (!(el instanceof HTMLElement)) continue;
        if (el.children.length > 0 || el.closest('#ag-lbg-chat-thoughts, pre, code')) continue;
        const t = (el.textContent || '').trim();
        if (/^(working|thinking|generating)\.{0,3}$/i.test(t)) {
          el.setAttribute('data-ag-lbg-working', '1');
          el.setAttribute('data-hm-label', workPhrase);
        }
      }
    }

    // Count "Worked for ..." reliably via native data-testid (fallback to compact buttons) for STAGE CLEAR banner
    const nativeWorked = chatRoot.querySelectorAll('[data-testid="worked-for-collapsible"]');
    let curWorkedCount = nativeWorked.length;
    let latestWorkedText = '';
    if (curWorkedCount > 0) {
      const lastW = nativeWorked[curWorkedCount - 1];
      latestWorkedText = ((lastW && lastW.textContent) || '').trim().split('\n')[0].slice(0, 32);
    } else {
      const workedFallback = chatRoot.querySelectorAll('button, [role="button"]');
      for (const el of workedFallback) {
        if (!(el instanceof HTMLElement)) continue;
        if (el.closest('#ag-liquid-bg-studio, aside, nav, header, pre, .ag-lbg-composer-card')) continue;
        const txt = (el.textContent || '').trim();
        if (/^worked for\s+\d+/i.test(txt) && txt.length <= 64) {
          curWorkedCount++;
          latestWorkedText = txt.split('\n')[0].slice(0, 32);
          if (!el.hasAttribute('data-ag-lbg-chat-bar')) el.setAttribute('data-ag-lbg-chat-bar', '1');
        }
      }
    }

    // Reliably trigger STAGE CLEAR when a new "Worked for ..." finishes (works even on React in-place text updates!)
    const nowTs = Date.now();
    if (hmKnownWorkedCount < 0 || nowTs - hmBootTs < 3500 || nowTs - hmLastVhsTs < 2500) {
      hmKnownWorkedCount = curWorkedCount;
    } else if (curWorkedCount > hmKnownWorkedCount) {
      hmKnownWorkedCount = curWorkedCount;
      triggerStageClear(latestWorkedText || 'FLOOR CLEARED');
      setTimeout(() => { void pollUsageOnce(true); }, 900);
    } else if (curWorkedCount < hmKnownWorkedCount) {
      hmKnownWorkedCount = curWorkedCount;
    }

    // Fallback user message bubble detection ONLY if native [data-testid="user-message-bubble"] is absent
    if (!chatRoot.querySelector('[data-testid="user-message-bubble"]')) {
      const vw = window.innerWidth || 1280;
      const bubbleCandidates = chatRoot.querySelectorAll('div');
      for (const el of bubbleCandidates) {
        if (!(el instanceof HTMLElement)) continue;
        if (checkedBubbleNodes.has(el)) continue;
        if (el.hasAttribute('data-ag-lbg-user-bubble') || el.hasAttribute('data-ag-lbg-chat-bar')) {
          checkedBubbleNodes.add(el);
          continue;
        }
        if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, aside, nav, header, [role="menu"], [role="dialog"], [data-ag-lbg-popover], [data-ag-lbg-item], pre, .ag-lbg-composer-card')) {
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
        el.setAttribute('data-ag-lbg-user-bubble', '1');
      }
    }
  }

  function tagIfPopover(el, vw, vh) {
    if (!(el instanceof HTMLElement)) return;
    if (el.id && (el.id.startsWith('ag-liquid-bg') || el.id.startsWith('ag-lbg-') || el.id.startsWith('ag-usage-monitor'))) return;
    if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"]')) return;
    if (el.hasAttribute('data-ag-lbg-popover')) return;

    const rect = el.getBoundingClientRect();
    if (rect.width < 80 || rect.height < 28) return;
    if (rect.width > Math.min(580, vw * 0.55) || rect.height > Math.min(520, vh * 0.72)) return;

    const cs = window.getComputedStyle(el);
    const z = parseInt(cs.zIndex, 10);
    let isFloating = cs.position === 'fixed' || cs.position === 'absolute' || (!Number.isNaN(z) && z >= 20);
    if (!isFloating) {
      // Also catch static inner cards mounted inside Radix/FloatingUI/fixed portal wrappers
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
    if (!isFloating) return;

    const rad = parseFloat(cs.borderTopLeftRadius || '0');
    if (rad < 6) return;

    const parsed = parseRgba(cs.backgroundColor);
    if (!parsed || parsed.a < 0.35) return;
    const lum = parsed.r * 0.299 + parsed.g * 0.587 + parsed.b * 0.114;
    if (lum > 115) return;

    el.setAttribute('data-ag-lbg-popover', '1');
  }

  function scanPopovers() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;

    // Style floating hover cards, tooltips, context menus, and popovers rendered via portals/fixed overlays
    const candidates = document.querySelectorAll(
      'body > div, [data-radix-popper-content-wrapper], [data-floating-ui-portal], [role="tooltip"], [role="menu"], [role="listbox"], div[style*="position: fixed"], div[style*="translate3d"], div[style*="translate("]'
    );
    for (const root of candidates) {
      if (!(root instanceof HTMLElement)) continue;
      if (root.id && (root.id.startsWith('ag-liquid-bg') || root.id.startsWith('ag-lbg-'))) continue;
      tagIfPopover(root, vw, vh);
      root.querySelectorAll(':scope > div, :scope > div > div, :scope > div > div > div').forEach((child) => {
        tagIfPopover(child, vw, vh);
      });
    }
  }

  function scanSidebarSections() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.sidebarGlow === false) {
      document.querySelectorAll('[data-ag-lbg-item], [data-ag-lbg-sec-head], [data-ag-lbg-actions]').forEach((el) => {
        el.removeAttribute('data-ag-lbg-item');
        el.removeAttribute('data-ag-lbg-sec-head');
        el.removeAttribute('data-ag-lbg-actions');
        el.style.removeProperty('animation-delay');
      });
      return;
    }

    const vh = window.innerHeight || 800;
    let pinnedY = null;
    let projectsY = null;
    let chatsY = null;
    const seenHeads = new Set();

    // Scope queries to cached sidebar container when found (cuts ~3500 nodes -> ~120 nodes for instant scroll!)
    let sidebarScope = cachedSidebarRoot && cachedSidebarRoot.isConnected ? cachedSidebarRoot : null;
    if (!sidebarScope) {
      sidebarScope = document.querySelector('aside, nav');
      if (sidebarScope) {
        const sr = sidebarScope.getBoundingClientRect();
        if (sr.width < 160 || sr.width > 420 || sr.height < vh * 0.5) sidebarScope = null;
      }
      cachedSidebarRoot = sidebarScope;
    }
    const queryRoot = sidebarScope || document;
    // Match "+ New Conversation" reliably whether it's a <button>, <a>, or interactive <div> (even with shortcut hints or outside <aside>)
    if (!document.querySelector('[data-ag-lbg-newconv="1"]')) {
      const ncCandidates = document.querySelectorAll('button, a, [role="button"], div[tabindex], div[class*="cursor-pointer"]');
      for (const b of ncCandidates) {
        if (!(b instanceof HTMLElement)) continue;
        const r = b.getBoundingClientRect();
        if (r.width < 110 || r.width > 340 || r.height < 24 || r.height > 56 || r.left > 240 || r.top > 180) continue;
        const t = (b.textContent || '').replace(/\s+/g, ' ').trim();
        if (/new conversation/i.test(t) && t.length <= 36) {
          b.setAttribute('data-ag-lbg-newconv', '1');
          break;
        }
      }
    }

    const textEls = queryRoot.querySelectorAll('div, span, p, h2, h3, h4, button');
    for (const el of textEls) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts')) continue;
      if (el.children.length > 2) continue;
      // Never tag wrapper rows holding icons/buttons or another matching child span (prevents blown-out neon halo!)
      if (el.querySelector('svg, button')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0 || rect.left > 260 || rect.right > 380) continue;
      if (rect.top < 40 || rect.bottom > vh - 36) continue;

      const txt = (el.textContent || '').trim().toLowerCase();
      if (txt !== 'pinned conversations' && txt !== 'pinned' && txt !== 'projects' && txt !== 'conversations') continue;
      let hasMatchingChild = false;
      for (const ch of el.children) {
        if (ch instanceof HTMLElement && (ch.textContent || '').trim().toLowerCase() === txt) {
          hasMatchingChild = true;
          break;
        }
      }
      if (hasMatchingChild) continue;

      const tagRowButtons = (headEl) => {
        const row = headEl.parentElement && headEl.parentElement.parentElement ? headEl.parentElement.parentElement : headEl.parentElement;
        if (!(row instanceof HTMLElement)) return;
        row.querySelectorAll('button, [role="button"]').forEach((b) => {
          if (b instanceof HTMLElement && !b.hasAttribute('data-ag-lbg-sec-head') && b.querySelector('svg')) {
            const br = b.getBoundingClientRect();
            if (br.width <= 38 && br.height <= 34) b.setAttribute('data-ag-lbg-sec-btn', '1');
          }
        });
      };

      if (txt === 'pinned conversations' || txt === 'pinned') {
        if (pinnedY === null || rect.top < pinnedY) pinnedY = rect.top;
        el.setAttribute('data-ag-lbg-sec-head', 'pinned');
        seenHeads.add(el);
        tagRowButtons(el);
      } else if (txt === 'projects') {
        if (projectsY === null || rect.top < projectsY) projectsY = rect.top;
        el.setAttribute('data-ag-lbg-sec-head', 'projects');
        seenHeads.add(el);
        tagRowButtons(el);
      } else if (txt === 'conversations') {
        if (chatsY === null || rect.top < chatsY) chatsY = rect.top;
        el.setAttribute('data-ag-lbg-sec-head', 'chats');
        seenHeads.add(el);
        tagRowButtons(el);
      }
    }

    document.querySelectorAll('[data-ag-lbg-sec-head]').forEach((el) => {
      if (!seenHeads.has(el)) el.removeAttribute('data-ag-lbg-sec-head');
    });

    const markers = [
      pinnedY !== null ? { kind: 'pinned', y: pinnedY } : null,
      projectsY !== null ? { kind: 'projects', y: projectsY } : null,
      chatsY !== null ? { kind: 'chats', y: chatsY } : null,
    ].filter(Boolean).sort((a, b) => a.y - b.y);

    // Continue even when all section headers scrolled above the viewport so deep conversation rows stay styled as 'chats'

    const classifyY = (y, isConvRow = false) => {
      let chosen = null;
      for (const m of markers) {
        if (y > m.y + 8) chosen = m.kind;
      }
      // If all section headers scrolled above the viewport, deep-scrolled conversation rows belong to 'chats' (never hijack top nav as 'pinned'!)
      if (!chosen && isConvRow) {
        if (markers.length === 0) return 'chats';
        if (pinnedY === null && markers[0].kind === 'projects' && y < markers[0].y - 4) return 'pinned';
        if (pinnedY === null && markers[0].kind === 'chats' && y < markers[0].y - 4) return 'pinned';
        return 'chats';
      }
      return chosen;
    };

    const seenItems = new Set();
    const isInsideSeenItem = (node) => {
      let cur = node.parentElement;
      for (let d = 0; d < 6 && cur; d++) {
        if (seenItems.has(cur)) return true;
        cur = cur.parentElement;
      }
      return false;
    };

    let idx = 0;
    const rowCandidates = queryRoot.querySelectorAll('button, a, [role="button"], [role="listitem"], [role="treeitem"], div');
    for (const el of rowCandidates) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx')) continue;
      if (el.closest('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper], [data-ag-lbg-popover], [aria-modal="true"]')) continue;
      if (el.hasAttribute('data-ag-lbg-sec-head')) continue;
      // Check against THIS pass's seenItems (NOT stale data-ag-lbg-item from the previous pass, which caused odd/even flicker!)
      if (seenItems.has(el) || isInsideSeenItem(el)) continue;

      const rect = el.getBoundingClientRect();
      if (rect.left > 140 || rect.right > 380) continue;
      if (rect.width < 120 || rect.height < 22 || rect.height > 62) continue;
      if (rect.top < 45 || rect.bottom > vh - 40) continue;

      const txt = (el.textContent || '').trim();
      if (!txt || txt.length > 140) continue;
      const lower = txt.toLowerCase();
      if (
        lower === 'pinned' || lower === 'pinned conversations' || lower === 'projects' ||
        lower === 'conversations' || lower === 'no conversations yet' || lower === 'settings' ||
        lower === 'automations' || lower === 'plugins' || lower === 'liquid glass miami' ||
        lower === 'marketplace' || lower.includes('new conversation')
      ) {
        continue;
      }

      const cs = window.getComputedStyle(el);
      const isClickable = cs.cursor === 'pointer' || el.tagName === 'BUTTON' || el.tagName === 'A' || el.getAttribute('role') === 'button' || el.getAttribute('role') === 'listitem';
      if (!isClickable) continue;

      if (el.tagName === 'DIV') {
        // Skip outer wrapper divs if a direct child is a full-width clickable row itself
        let hasFullChild = false;
        for (const ch of el.children) {
          if (!(ch instanceof HTMLElement)) continue;
          const cr = ch.getBoundingClientRect();
          if (cr.width >= rect.width * 0.85 && cr.height >= rect.height * 0.85 && (ch.tagName === 'BUTTON' || ch.tagName === 'A' || ch.getAttribute('role') === 'button')) {
            hasFullChild = true;
            break;
          }
        }
        if (hasFullChild) continue;
      }

      const isConvRow = Boolean(el.matches('[data-testid="conversation-row-sidebar"]') || el.closest('[data-testid="conversation-row-sidebar"]'));
      const kind = classifyY(rect.top, isConvRow);
      if (!kind) continue;

      // If this is an inner title button/div inside a full conversation row (that also holds "2h" / action icons),
      // style the outer row container so the border & left accent bar wrap the entire row consistently on every pass.
      let targetEl = el;
      const par = el.parentElement;
      if (par instanceof HTMLElement && !par.hasAttribute('data-ag-lbg-sec-head') && !isInsideSeenItem(par)) {
        const pr = par.getBoundingClientRect();
        if (
          pr.left <= 140 &&
          pr.right <= 380 &&
          pr.height >= 24 &&
          pr.height <= 62 &&
          pr.width >= rect.width + 12 &&
          pr.width <= 360
        ) {
          targetEl = par;
        }
      }

      if (seenItems.has(targetEl)) continue;
      seenItems.add(targetEl);
      const prev = targetEl.getAttribute('data-ag-lbg-item');
      if (prev !== kind) {
        targetEl.setAttribute('data-ag-lbg-item', kind);
      }
      const tPadLeft = parseFloat(window.getComputedStyle(targetEl).paddingLeft || '0');
      if (tPadLeft < 10) {
        targetEl.setAttribute('data-ag-lbg-pad', '1');
      }
      // Clear any sibling hover-action gradient overlay right next to targetEl inside its row wrapper
      if (targetEl.parentElement) {
        for (const sib of targetEl.parentElement.children) {
          if (sib !== targetEl && sib instanceof HTMLElement && !sib.hasAttribute('data-ag-lbg-item')) {
            const sr = sib.getBoundingClientRect();
            if (sr.height > 0 && sr.height <= 48 && sr.width > 12 && sr.width <= 140) {
              sib.setAttribute('data-ag-lbg-clear-bg', '1');
            }
          }
        }
      }

      idx++;
    }

    document.querySelectorAll('[data-ag-lbg-item]').forEach((el) => {
      if (!seenItems.has(el)) {
        el.removeAttribute('data-ag-lbg-item');
        el.removeAttribute('data-ag-lbg-pad');
        el.style.removeProperty('animation-delay');
      }
    });
    syncSidebarChatTags();
  }

  // --- Hotline Miami Sidebar Bookmarks / Tags (saved by data-cascade-id in config.chatTags) ---
  const CHAT_TAG_ORDER = ['', 'hot', 'vip', 'dev', 'ok'];
  const CHAT_TAG_META = {
    hot: { label: 'HOT', title: 'Hotline Mark: HOT (click to cycle)' },
    vip: { label: 'VIP', title: 'Hotline Mark: VIP (click to cycle)' },
    dev: { label: 'DEV', title: 'Hotline Mark: DEV (click to cycle)' },
    ok:  { label: 'OK',  title: 'Hotline Mark: DONE (click to clear)' },
  };

  function cycleChatTag(cascadeId) {
    if (!cascadeId) return;
    const cfg = (currentState && currentState.config) || {};
    const tags = { ...(cfg.chatTags && typeof cfg.chatTags === 'object' ? cfg.chatTags : {}) };
    const cur = String(tags[cascadeId] || '');
    const next = CHAT_TAG_ORDER[(CHAT_TAG_ORDER.indexOf(cur) + 1) % CHAT_TAG_ORDER.length];
    if (next) tags[cascadeId] = next;
    else delete tags[cascadeId];
    playKeySound('ui');
    void savePatch({ chatTags: tags }, true).then(() => syncSidebarChatTags());
    showToast(next ? `Метка: ${CHAT_TAG_META[next].label}` : 'Метка снята');
  }

  let activeSidebarTagFilter = 'all';
  const CUSTOM_TAG_COLORS = ['#ff2a85', '#ffd84d', '#00f5ff', '#34d399', '#a855f7', '#fb923c'];

  let activeCustomTagCloser = null;

  function openCustomTagEditor(cid, anchorEl) {
    if (typeof activeCustomTagCloser === 'function') {
      activeCustomTagCloser();
      activeCustomTagCloser = null;
    }
    const existing = document.getElementById('ag-lbg-tag-editor');
    if (existing) existing.remove();
    const cfg = currentState && currentState.config;
    const customMap = (cfg && cfg.chatCustomTags && typeof cfg.chatCustomTags === 'object') ? cfg.chatCustomTags : {};
    const cur = customMap[cid] || { label: '', color: CUSTOM_TAG_COLORS[0] };
    let pickedColor = cur.color || CUSTOM_TAG_COLORS[0];

    const ed = document.createElement('div');
    ed.id = 'ag-lbg-tag-editor';
    const r = anchorEl.getBoundingClientRect();
    ed.style.left = `${Math.min(window.innerWidth - 224, Math.max(12, r.right + 8))}px`;
    ed.style.top = `${Math.min(window.innerHeight - 140, Math.max(12, r.top - 10))}px`;
    ed.innerHTML = `
      <input type="text" id="lbg-te-input" maxlength="6" placeholder="СВОЯ МЕТКА (ДО 6)" value="${escHtml(cur.label || '')}" />
      <div class="lbg-te-colors">
        ${CUSTOM_TAG_COLORS.map((c) => `<button type="button" class="lbg-te-dot ${c === pickedColor ? 'active' : ''}" data-c="${c}" style="background:${c};box-shadow:0 0 10px ${c}88;"></button>`).join('')}
      </div>
      <div class="lbg-te-actions">
        <button type="button" id="lbg-te-clear">Сброс</button>
        <button type="button" class="save" id="lbg-te-save">OK</button>
      </div>
    `;
    document.body.appendChild(ed);
    const inp = ed.querySelector('#lbg-te-input');
    requestAnimationFrame(() => inp && inp.focus());

    ed.querySelectorAll('.lbg-te-dot').forEach((d) => {
      d.addEventListener('click', () => {
        pickedColor = d.getAttribute('data-c') || CUSTOM_TAG_COLORS[0];
        ed.querySelectorAll('.lbg-te-dot').forEach((x) => x.classList.toggle('active', x === d));
      });
    });

    let outsideRaf = 0;
    const onOutside = (e) => {
      if (e.target instanceof Node && !ed.contains(e.target)) closeEd();
    };
    const closeEd = () => {
      if (outsideRaf) { cancelAnimationFrame(outsideRaf); outsideRaf = 0; }
      ed.remove();
      document.removeEventListener('pointerdown', onOutside, true);
      if (activeCustomTagCloser === closeEd) activeCustomTagCloser = null;
    };
    activeCustomTagCloser = closeEd;
    outsideRaf = requestAnimationFrame(() => {
      outsideRaf = 0;
      if (ed.isConnected) document.addEventListener('pointerdown', onOutside, true);
    });

    const saveCustom = () => {
      const label = String((inp && inp.value) || '').trim().toUpperCase().slice(0, 6);
      const nextTags = { ...((cfg && cfg.chatTags) || {}) };
      const nextCustom = { ...customMap };
      if (label) {
        nextTags[cid] = 'custom';
        nextCustom[cid] = { label, color: pickedColor };
      } else {
        delete nextTags[cid];
        delete nextCustom[cid];
      }
      playKeySound('ui');
      void savePatch({ chatTags: nextTags, chatCustomTags: nextCustom }, true).then(() => syncSidebarChatTags());
      closeEd();
    };
    ed.querySelector('#lbg-te-save')?.addEventListener('click', saveCustom);
    inp?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); saveCustom(); }
      if (e.key === 'Escape') { e.preventDefault(); closeEd(); }
    });
    ed.querySelector('#lbg-te-clear')?.addEventListener('click', () => {
      const nextTags = { ...((cfg && cfg.chatTags) || {}) };
      const nextCustom = { ...customMap };
      delete nextTags[cid];
      delete nextCustom[cid];
      playKeySound('ui');
      void savePatch({ chatTags: nextTags, chatCustomTags: nextCustom }, true).then(() => syncSidebarChatTags());
      closeEd();
    });
  }

  function ensureSidebarFilterBar(firstRow) {
    const cfg = currentState && currentState.config;
    const existing = document.getElementById('ag-lbg-tag-filter');
    if (!cfg || !cfg.enabled || cfg.sidebarTagsEnabled === false) {
      if (existing) existing.remove();
      return;
    }
    if (!firstRow || !firstRow.parentElement) return;
    let bar = existing;
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'ag-lbg-tag-filter';
      bar.innerHTML = ['all', 'hot', 'vip', 'dev', 'ok'].map((k) => (
        `<button type="button" data-f="${k}" class="${activeSidebarTagFilter === k ? 'active' : ''}">${k.toUpperCase()}</button>`
      )).join('');
      bar.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          playKeySound('ui');
          const fk = b.getAttribute('data-f') || 'all';
          activeSidebarTagFilter = (activeSidebarTagFilter === fk && fk !== 'all') ? 'all' : fk;
          bar.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x.getAttribute('data-f') === activeSidebarTagFilter));
          syncSidebarChatTags();
        });
      });
    }
    const anchor = firstRow.closest('[data-testid="pinned-section-header"]') || firstRow.parentElement;
    if (anchor && anchor.parentElement && bar.parentElement !== anchor.parentElement) {
      anchor.parentElement.insertBefore(bar, anchor);
    }
  }

  function syncSidebarChatTags() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    const enabled = cfg.sidebarTagsEnabled !== false;
    const tags = (cfg.chatTags && typeof cfg.chatTags === 'object') ? cfg.chatTags : {};
    const customMap = (cfg.chatCustomTags && typeof cfg.chatCustomTags === 'object') ? cfg.chatCustomTags : {};
    const rows = document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-cascade-id]');
    if (!enabled) {
      activeSidebarTagFilter = 'all';
      document.getElementById('ag-lbg-tag-filter')?.remove();
      for (const row of rows) {
        row.removeAttribute('data-lbg-tag');
        row.classList.remove('lbg-filter-hidden');
        row.querySelector(':scope > .lbg-chat-tag-btn')?.remove();
      }
      return;
    }
    if (rows.length > 0) ensureSidebarFilterBar(rows[0]);
    for (const row of rows) {
      if (!(row instanceof HTMLElement)) continue;
      const cid = row.getAttribute('data-cascade-id');
      if (!cid) continue;
      const tag = String(tags[cid] || '');
      const custom = tag === 'custom' ? customMap[cid] : null;
      if (custom && custom.label) {
        row.setAttribute('data-lbg-tag', 'custom');
        row.style.setProperty('--lbg-custom-tag', custom.color || '#ff2a85');
      } else if (tag && CHAT_TAG_META[tag]) {
        row.setAttribute('data-lbg-tag', tag);
        row.style.removeProperty('--lbg-custom-tag');
      } else {
        row.removeAttribute('data-lbg-tag');
        row.style.removeProperty('--lbg-custom-tag');
      }

      const matchesFilter = activeSidebarTagFilter === 'all' || tag === activeSidebarTagFilter;
      row.classList.toggle('lbg-filter-hidden', !matchesFilter);

      let btn = row.querySelector(':scope > .lbg-chat-tag-btn');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lbg-chat-tag-btn';
        btn.addEventListener('pointerdown', (e) => e.stopPropagation());
        btn.addEventListener('mousedown', (e) => e.stopPropagation());
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const curCid = row.getAttribute('data-cascade-id');
          if (curCid) cycleChatTag(curCid);
        });
        btn.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const curCid = row.getAttribute('data-cascade-id');
          if (curCid) openCustomTagEditor(curCid, btn);
        });
        row.insertBefore(btn, row.firstChild);
      }
      if (custom && custom.label) {
        btn.classList.add('has-tag');
        btn.setAttribute('data-tag', 'custom');
        btn.style.background = `${custom.color || '#ff2a85'}55`;
        btn.style.borderColor = custom.color || '#ff2a85';
        btn.style.color = '#ffffff';
        btn.style.boxShadow = `0 0 10px ${custom.color || '#ff2a85'}77`;
        btn.textContent = custom.label;
        btn.title = `${custom.label} (ПКМ — изменить)`;
      } else if (tag && CHAT_TAG_META[tag]) {
        btn.classList.add('has-tag');
        btn.setAttribute('data-tag', tag);
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.style.color = '';
        btn.style.boxShadow = '';
        btn.textContent = CHAT_TAG_META[tag].label;
        btn.title = `${CHAT_TAG_META[tag].title} (ПКМ — своя метка)`;
      } else {
        btn.classList.remove('has-tag');
        btn.removeAttribute('data-tag');
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.style.color = '';
        btn.style.boxShadow = '';
        btn.textContent = '+';
        btn.title = 'ЛКМ: HOT / VIP / DEV / OK • ПКМ: своя метка';
      }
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
    if (!card) return;

    // Locate the model selector button ("Gemini Neon High v" / "Claude ..." / "No Model Selected") inside the composer footer
    let modelBtn = card.querySelector('[data-testid="model-selector-trigger"]');
    if (!modelBtn) {
      const btns = card.querySelectorAll('button, [role="button"]');
      for (const b of btns) {
        if (!(b instanceof HTMLElement)) continue;
        if (b.id === 'ag-lbg-inline-quota') continue;
        const t = (b.textContent || '').trim();
        if (/(gemini|claude|orchestrator|gpt|o3|o4|no model)/i.test(t) && t.length <= 54) {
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
      badge.title = '5h & Weekly Quotas (click to refresh)';
      badge.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        void pollUsageOnce(true);
        showToast('Quotas refreshed');
      });
    }
    if (badge.parentElement !== modelBtn.parentElement || badge.previousElementSibling !== modelBtn) {
      modelBtn.insertAdjacentElement('afterend', badge);
    }

    const q = usageData && usageData.quotas;
    const modelLabel = String((modelBtn && modelBtn.textContent) || '');
    const isClaudeOrGpt = /claude|gpt|sonnet|opus|o3|o4/i.test(modelLabel);
    const grp = (q && q.groups) ? (isClaudeOrGpt ? (q.groups.claude || q.groups.gemini) : (q.groups.gemini || q.groups.claude)) : null;

    let pct5h = null;
    let pctWk = null;
    let val5h = '--%';
    let valWk = '--%';

    if (grp && (grp.remaining5hPct != null || grp.remainingWeeklyPct != null)) {
      if (grp.remaining5hPct != null) {
        pct5h = Math.round(grp.remaining5hPct);
        val5h = `${pct5h}%`;
      }
      if (grp.remainingWeeklyPct != null) {
        pctWk = Math.round(grp.remainingWeeklyPct);
        valWk = `${pctWk}%`;
      }
    } else if (q) {
      if (q.hasOfficial5h && q.remaining5hPct != null) {
        pct5h = Math.round(q.remaining5hPct);
        val5h = `${pct5h}%`;
      } else if (q.hasOfficial5h && q.official5hPct != null) {
        pct5h = Math.round(100 - q.official5hPct);
        val5h = `${pct5h}%`;
      } else if (q.cycle5h && q.cycle5h.tokens > 0) {
        val5h = fmtTokensShort(q.cycle5h.tokens);
      }

      if (q.hasOfficialWeekly && q.remainingWeeklyPct != null) {
        pctWk = Math.round(q.remainingWeeklyPct);
        valWk = `${pctWk}%`;
      } else if (q.hasOfficialWeekly && q.officialWeeklyPct != null) {
        pctWk = Math.round(100 - q.officialWeeklyPct);
        valWk = `${pctWk}%`;
      } else if (q.localWeeklyTokenPct != null && q.cycleWeekly && q.cycleWeekly.tokens > 0) {
        pctWk = Math.max(0, Math.min(100, Math.round(100 - q.localWeeklyTokenPct)));
        valWk = `${pctWk}%`;
      }
    }

    const clsFor = (p) => (p == null ? 'ok' : (p <= 20 ? 'low' : p <= 45 ? 'mid' : 'ok'));
    const tipParts = [isClaudeOrGpt ? 'Claude / GPT Pool' : 'Gemini Pool'];
    const d5 = (grp && grp.desc5h) || (q && q.desc5h) || '';
    const dW = (grp && grp.descWeekly) || (q && q.descWeekly) || '';
    if (d5) tipParts.push(d5);
    if (dW) tipParts.push(dW);
    if (tipParts.length > 0) badge.title = tipParts.join('\n');

    const quotaSig = `${val5h}|${valWk}|${clsFor(pct5h)}|${clsFor(pctWk)}|${modelLabel}`;
    if (badge.dataset.qsig === quotaSig) return;
    badge.dataset.qsig = quotaSig;

    const p5Bar = pct5h != null ? Math.max(4, Math.min(100, pct5h)) : 0;
    const pWBar = pctWk != null ? Math.max(4, Math.min(100, pctWk)) : 0;
    badge.innerHTML = `
      <span class="lbg-iq-slot">
        <span class="lbg-iq-row"><span class="lbg-iq-lbl">5h</span><span class="lbg-iq-val ${clsFor(pct5h)}">${val5h}</span></span>
        <span class="lbg-iq-bar ${clsFor(pct5h)}"><i style="width:${p5Bar}%;"></i></span>
      </span>
      <span class="lbg-iq-dot"></span>
      <span class="lbg-iq-slot">
        <span class="lbg-iq-row"><span class="lbg-iq-lbl">wk</span><span class="lbg-iq-val ${clsFor(pctWk)}">${valWk}</span></span>
        <span class="lbg-iq-bar ${clsFor(pctWk)}"><i style="width:${pWBar}%;"></i></span>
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

  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'LINK', 'META', 'IMG', 'VIDEO', 'AUDIO', 'CANVAS', 'SVG',
    'PATH', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'CODE', 'PRE', 'IFRAME', 'A', 'SPAN',
  ]);

  function scanSurfaces() {
    scanRaf = 0;
    try {
      if (!currentState || !currentState.config || !currentState.config.enabled) {
        clearGlassSurfaces();
        return;
      }

    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const nodes = document.querySelectorAll('div, main, aside, nav, header, section, footer');

    for (const el of nodes) {
      if (!(el instanceof HTMLElement)) continue;
      if (checkedSurfaceNodes.has(el)) continue;
      if (SKIP_TAGS.has(el.tagName)) { checkedSurfaceNodes.add(el); continue; }
      if (el.id && (el.id.startsWith('ag-liquid-bg') || el.id.startsWith('ag-lbg-') || el.id.startsWith('ag-usage-monitor'))) { checkedSurfaceNodes.add(el); continue; }
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"], pre, code')) { checkedSurfaceNodes.add(el); continue; }
      if (el.closest('[role="dialog"], [role="alertdialog"], [role="menu"], [role="menubar"], [role="listbox"], [role="tooltip"], [data-radix-popper-content-wrapper], [aria-modal="true"]')) continue;

      const role = el.getAttribute('role');
      if (role === 'dialog' || role === 'alertdialog' || role === 'menu' || role === 'menubar' || role === 'listbox' || role === 'tooltip') continue;
      if (el.hasAttribute('data-ag-lbg-surface')) { checkedSurfaceNodes.add(el); continue; }

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      checkedSurfaceNodes.add(el);
      if (rect.width < 28 || rect.height < 18) continue;

      const cs = window.getComputedStyle(el);
      if (cs.position === 'fixed') {
        tagIfPopover(el, vw, vh);
        continue;
      }

      if (rect.top <= 46 && rect.height <= 48 && rect.right >= vw - 220) {
        const pTop = parseRgba(cs.backgroundColor);
        if (pTop && pTop.a >= 0.5) {
          el.setAttribute('data-ag-lbg-surface', 'clear');
          continue;
        }
      }

      if (rect.width < 90) continue;

      if (cs.backgroundImage && cs.backgroundImage.includes('gradient') && rect.width > vw * 0.3 && rect.height < 140) {
        if (cs.pointerEvents === 'none' || el.children.length === 0) {
          el.setAttribute('data-ag-lbg-surface', 'clear');
          continue;
        }
      }

      const parsed = parseRgba(cs.backgroundColor);
      if (!parsed || parsed.a < 0.72) continue;

      const spread = Math.max(parsed.r, parsed.g, parsed.b) - Math.min(parsed.r, parsed.g, parsed.b);
      if (spread > 38 && rect.width < vw * 0.4) continue;

      if (el.getAttribute('data-main-content-body') === 'true' || el.classList.contains('md-code-surface') || el.classList.contains('files-changed-header') || el.classList.contains('surface-composer-card') || el.id === 'antigravity.agentSidePanelInputBox') {
        checkedSurfaceNodes.add(el);
        continue;
      }
      if (el.closest('[data-testid="system-message-row"], [data-testid="tool-group-collapsible"], [data-testid="worked-for-collapsible"], [data-testid="changed-files-card"], [data-testid="step-plan"], [data-step-list="true"], .md-code-surface')) {
        checkedSurfaceNodes.add(el);
        continue;
      }

      const isInLeftSidebar = rect.left < 320 && rect.right <= 440;
      const isStickyHeader = cs.position === 'sticky' || (isInLeftSidebar && rect.height >= 18 && rect.height <= 46);
      const isTopTitleBar = rect.top <= 4 && rect.height <= 50;
      const isLargeCanvas = rect.width >= vw * 0.5 && rect.height >= vh * 0.5;
      const isFullRoot = rect.width >= vw * 0.92 && rect.height >= vh * 0.92;
      const isSidebar = isInLeftSidebar && rect.width >= 160 && rect.height >= vh * 0.5;

      el.style.setProperty('--ag-lbg-rgb', `${parsed.r}, ${parsed.g}, ${parsed.b}`);

      if (isFullRoot || isLargeCanvas || isStickyHeader || isTopTitleBar) {
        el.setAttribute('data-ag-lbg-surface', 'clear');
      } else if (isSidebar) {
        // ONLY the compact left sidebar receives backdrop-filter (keeps active blur passes minimal -> 144Hz!)
        el.setAttribute('data-ag-lbg-surface', 'panel');
      } else if (isInLeftSidebar && rect.width >= 120) {
        el.setAttribute('data-ag-lbg-surface', 'clear');
      } else if (rect.width >= 150 && rect.height >= 36) {
        el.setAttribute('data-ag-lbg-surface', 'subtle');
      }
    }

      scanPopovers();
      scanSidebarSections();
      scanChatTypography();
      scanComposerCard();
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
    docEl.classList.toggle('ag-lbg-sidebar-glow', cfg.sidebarGlow !== false);
    docEl.classList.toggle('ag-lbg-composer-always', cfg.composerAlwaysGlow !== false);
    docEl.classList.toggle('ag-lbg-scanlines', Boolean(cfg.hmScanlines));
    const hawaiiOn = cfg.hawaiiEdges === true || (cfg.hawaiiEdges !== false && (cfg.preset === 'hawaii-85' || Boolean(preset.hawaiiEdges)));
    docEl.classList.toggle('ag-lbg-hawaii-edges', hawaiiOn);
    docEl.classList.toggle('ag-lbg-miami-cycle', cfg.miamiCycle === true);
    applyMiamiCycleAtmosphere(cfg);
    const hudOn = cfg.usageHud === true && typeof api.getUsage === 'function';
    docEl.classList.toggle('ag-lbg-usage-hud', hudOn);
    docEl.classList.toggle('ag-lbg-hide-ext-um', cfg.hideExternalUsageBar !== false);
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
        'ag-lbg-hotline-sway', 'ag-lbg-hotline-underline', 'ag-lbg-hm-jitter', 'ag-lbg-sidebar-glow', 'ag-lbg-composer-always', 'ag-lbg-scanlines',
        'ag-lbg-hawaii-edges', 'ag-lbg-miami-cycle', 'ag-lbg-usage-hud', 'ag-lbg-hide-ext-um'
      );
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

      const img = document.getElementById('ag-lbg-img');
      const vid = document.getElementById('ag-lbg-video');
      const mediaType = cfg.mediaType || 'none';

      if (cfg.mode !== 'liquid' && mediaUrl && mediaType === 'video') {
        if (img) img.style.display = 'none';
        if (vid) {
          vid.style.display = 'block';
          vid.muted = cfg.videoMuted !== false;
          vid.playbackRate = Number(cfg.videoSpeed ?? 1.0);
          if (lastMediaBaseUrl !== mediaBaseUrl || lastMediaType !== 'video') {
            vid.src = mediaUrl;
            vid.load();
          }
          vid.play().catch(() => {});
        }
      } else if (cfg.mode !== 'liquid' && mediaUrl && (mediaType === 'image' || mediaType === 'gif')) {
        if (vid) {
          vid.style.display = 'none';
          if (!vid.paused) try { vid.pause(); } catch {}
        }
        if (img) {
          img.style.display = 'block';
          if (lastMediaBaseUrl !== mediaBaseUrl || lastMediaType !== mediaType) {
            img.src = mediaUrl;
          }
        }
      } else {
        if (img) img.style.display = 'none';
        if (vid) {
          vid.style.display = 'none';
          if (!vid.paused) try { vid.pause(); } catch {}
        }
      }

      lastMediaBaseUrl = mediaBaseUrl;
      lastMediaType = mediaType;
      scheduleScan();
    }

    // Restore persisted UI states & widget positions across reloads
    if (typeof cfg.studioTab === 'string' && cfg.studioTab) activeTab = cfg.studioTab;
    ostShuffle = Boolean(cfg.ostShuffle);
    ostMuffled = Boolean(cfg.ostMuffled);
    miniPlayerPinned = Boolean(cfg.miniPlayerPinned);
    if (cfg.ostLastTrack) {
      const tracks = getOstTracks();
      const idx = tracks.findIndex((t) => t.file === cfg.ostLastTrack);
      if (idx >= 0) ostTrackIdx = idx;
    }

    const fab = document.getElementById(FAB_ID);
    if (fab) {
      fab.style.display = cfg.showFab === false ? 'none' : 'inline-flex';
      fab.classList.toggle('compact', Boolean(cfg.fabCompact));
      if (cfg.fabPos) applySavedPos(fab, cfg.fabPos);
    }
    const mp = document.getElementById(MINI_PLAYER_ID);
    if (mp && cfg.playerPos) applySavedPos(mp, cfg.playerPos);
    const stEl = document.getElementById(STUDIO_ID);
    if (stEl && cfg.studioPos) applySavedPos(stEl, cfg.studioPos);
    const oldAf = document.getElementById('ag-lbg-ai-feed');
    if (oldAf) oldAf.remove();

    if (!didRestoreInitialUi) {
      didRestoreInitialUi = true;
      if (cfg.studioOpen === true && stEl) {
        studioOpen = true;
        if (cfg.studioPos) applySavedPos(stEl, cfg.studioPos);
        else positionStudioNearFab();
        stEl.classList.add('open');
        renderStudio();
      }
    }

    if (state.updateStatus) updateStatus = state.updateStatus;
    if (state.effortUpdateStatus) effortUpdateStatus = state.effortUpdateStatus;
    void syncEffortSliderRuntime(cfg);
    updateMaskVisuals();
    renderUsageHud();
    renderInlineQuotaBar();
    renderMiniPlayer();
    if (!document.hidden) renderInlineChatThoughts();
    if (studioOpen && shouldRerenderStudio && !isDraggingSlider) renderStudio();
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
    }
  }

  function renderUsageHud() {
    const hud = document.getElementById(USAGE_HUD_ID);
    if (!hud) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.usageHud === false || typeof api.getUsage !== 'function') return;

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
    if (!cfg || !cfg.enabled) return;
    if (cfg.usageHud !== true && cfg.inlineQuotaBar === false && cfg.inlineThoughtsEnabled === false && cfg.showAccountName === false) return;
    if (typeof api.getUsage !== 'function') return;
    usageFetching = true;
    try {
      const res = await api.getUsage(force ? { force: true } : undefined);
      if (res && res.ok) {
        usageData = res;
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

    if (!window.AntigravityCodexEffortSlider && typeof api.loadEffortSlider === 'function') {
      if (!effortLoaded) {
        effortLoaded = true;
        try {
          let loaded = await api.loadEffortSlider();
          if ((!loaded || !loaded.ok || !loaded.code) && typeof api.applyEffortUpdate === 'function') {
            await api.applyEffortUpdate({ force: true });
            loaded = await api.loadEffortSlider();
          }
          if (loaded && loaded.ok && loaded.code) {
            window.__agCodexEffortSliderDisableAutoBoot = true;
            // Execute in main renderer world so React Fiber hooks work natively
            (0, eval)(loaded.code);
          } else {
            effortLoaded = false;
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

  function startUsagePolling() {
    if (usagePollTimer) clearInterval(usagePollTimer);
    void pollUsageOnce();
    usagePollTimer = setInterval(() => { void pollUsageOnce(); }, 4000);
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

  function renderMiniPlayer() {
    const mp = document.getElementById(MINI_PLAYER_ID);
    if (!mp) return;
    const cfg = currentState && currentState.config;
    const show = Boolean(cfg && cfg.enabled && cfg.miniPlayerEnabled !== false && (ostPlaying || miniPlayerPinned));
    mp.classList.toggle('visible', show);
    if (!show) return;

    const tracks = getOstTracks();
    const track = tracks[ostTrackIdx] || { title: 'Hotline Miami OST', game: 'OST' };
    const maskKey = (cfg && cfg.hmMask) || 'richard';
    const maskSrc = getHmSprite(`mask_${maskKey}`);
    const eqBars = Array.from({ length: 10 }, () => '<span class="lbg-eq-bar"></span>').join('');
    const curT = ostAudioEl && Number.isFinite(ostAudioEl.currentTime) ? fmtClock(ostAudioEl.currentTime) : '0:00';
    const durT = ostAudioEl && Number.isFinite(ostAudioEl.duration) ? fmtClock(ostAudioEl.duration) : '0:00';
    const pct = ostAudioEl && ostAudioEl.duration > 0 ? Math.min(100, (ostAudioEl.currentTime / ostAudioEl.duration) * 100) : 0;

    mp.innerHTML = `
      <div class="lbg-mp-top">
        <div class="lbg-mp-disc ${ostPlaying ? 'spinning' : ''}">
          ${maskSrc ? `<img src="${maskSrc}" alt="" />` : ''}
        </div>
        <div class="lbg-mp-info">
          <div class="lbg-mp-title">${escHtml(track.title)}</div>
          <div class="lbg-mp-sub"><span>${escHtml(track.game || 'OST')}</span>${ostMuffled ? '<span style="color:#ff66b2;">MUFFLED</span>' : ''}</div>
        </div>
        <div class="lbg-mp-eq">${eqBars}</div>
        <button class="lbg-mp-btn ${ostPlaying ? 'on' : ''}" id="lbg-mp-play" title="Play / Pause">
          ${ostPlaying
            ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>'
            : '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
        </button>
      </div>
      <div class="lbg-mp-extra">
        <div class="lbg-hm-seek" id="lbg-mp-scrub" title="Drag or click to seek">
          <div class="lbg-hm-seek-rail">
            <div class="lbg-hm-seek-fill" id="lbg-mp-fill" style="width:${pct.toFixed(1)}%;"></div>
            <div class="lbg-hm-seek-thumb" id="lbg-mp-thumb" style="left:${pct.toFixed(1)}%;"></div>
          </div>
        </div>
        <div class="lbg-mp-times"><span id="lbg-mp-cur">${curT}</span><span id="lbg-mp-dur">${durT}</span></div>
        <div class="lbg-mp-ctrls">
          <button class="lbg-mp-btn" id="lbg-mp-prev" title="Previous"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,20 9,12 19,4"/><rect x="5" y="4" width="2.5" height="16"/></svg></button>
          <button class="lbg-mp-btn" id="lbg-mp-next" title="Next"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16"/></svg></button>
          <button class="lbg-mp-btn ${ostShuffle ? 'on' : ''}" id="lbg-mp-shuf" title="Shuffle">Shuf</button>
          <button class="lbg-mp-btn ${ostMuffled ? 'on' : ''}" id="lbg-mp-muf" title="Club Low-Pass">Club</button>
          <button class="lbg-mp-btn" id="lbg-mp-hide" title="Hide Mini-Player">&times;</button>
        </div>
      </div>
    `;

    mp.querySelector('#lbg-mp-play')?.addEventListener('click', (e) => { e.stopPropagation(); ostTogglePlay(); });
    mp.querySelector('#lbg-mp-prev')?.addEventListener('click', (e) => { e.stopPropagation(); ostPlayIndex(ostTrackIdx - 1, true); });
    mp.querySelector('#lbg-mp-next')?.addEventListener('click', (e) => { e.stopPropagation(); ostPlayIndex(ostTrackIdx + 1, true); });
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

  const RU_HUMAN_RULES = [
    [/Первоначальное предположение указывало на[^,.]*?,?\s*но\s*/gi, 'Сначала подумал на другое, но '],
    [/проверка элемента выявила/gi, 'при проверке нашёл:'],
    [/индикатор выполнения прокрутки/gi, 'полоску прокрутки'],
    [/расположенный с фиксированным смещением/gi, 'прибитую намертво к одним координатам'],
    [/которое сохраняется независимо от видимости боковой панели/gi, 'даже когда левое меню скрыто или ещё не загрузилось'],
    [/Визуальный анализ подтверждает,?\s*что\s*/gi, 'На экране видно: '],
    [/Визуальная проверка ошибки рендеринга обнаруживает/gi, 'На скрине сразу видно:'],
    [/Визуальн(?:ая|ый)\s+(?:проверка|осмотр|анализ)[^,.]*?(?:обнаруживает|показывает|выявляет)/gi, 'Глянул — видно:'],
    [/из-за несоответствия координат/gi, 'координаты не совпадают, и поэтому'],
    [/обнаружено несоответствие координат/gi, 'координаты не совпадают'],
    [/несоответствие координат/gi, 'координаты съехали'],
    [/во время начальных последовательностей загрузки/gi, 'пока окно ещё грузится'],
    [/Ж[её]стко закодированные координаты смещения и статические размеры препятствуют правильной адаптации/gi, 'Вбитые вручную цифры не дают полоске подстраиваться'],
    [/Ж[её]стко закодированные/gi, 'Вбитые намертво'],
    [/при сворачивании боковой панели или изменении размера области просмотра/gi, 'когда сворачиваешь левое меню или тянешь окно'],
    [/Динамическое измерение границ активного контейнера вместе с проверкой видимости области просмотра/gi, 'Если брать реальные размеры чата и проверять, открыт ли он'],
    [/устранит аномалии рендеринга при переключении чата/gi, 'полоска перестанет баговать при переключении чатов'],
    [/аномалии рендеринга/gi, 'баги отрисовки'],
    [/осуществляется рендеринг/gi, 'рисуется на экране'],
    [/ошибка рендеринга/gi, 'баг отрисовки'],
    [/области просмотра/gi, 'окна чата'],
    [/область просмотра/gi, 'окно чата'],
    [/боковой панели/gi, 'левого меню'],
    [/боковую панель/gi, 'левое меню'],
    [/элемент отображается неправильно/gi, 'блок рисуется криво'],
    [/Первоначальное подозрение падает на/gi, 'Походу дело тут в том, что'],
    [/Расч[её]ты (?:перспективной проекции|преобразования перспективы) (?:показывают|подтверждают),?\s*что/gi, 'По геометрии выходит:'],
    [/Особенности рендеринга браузера,?\s*связанные с/gi, 'Браузер тут чудит с'],
    [/в результате чего/gi, 'из-за чего'],
    [/должны устранить пространственное перекрытие/gi, 'полностью уберут наезд текста'],
    [/устранить пространственное перекрытие/gi, 'убрать наложение'],
    [/пространственное перекрытие/gi, 'наезд текста'],
    [/Изменение начала преобразования по левому краю/gi, 'Перенос точки поворота на левый край'],
    [/Смещение начала координат преобразования/gi, 'Сдвиг точки поворота'],
    [/центральное начало координат по умолчанию/gi, 'поворот от центра'],
    [/начало координат по умолчанию/gi, 'точка поворота по умолчанию'],
    [/контекст форматирования блока/gi, 'блочная обёртка'],
    [/отдельный контекст стекирования/gi, 'отдельный слой наложения (z-index)'],
    [/контекст стекирования/gi, 'слой наложения'],
    [/отрицательным преобразованием тр[её]хмерного вращения/gi, '3D-наклоном'],
    [/увеличение заполнения элементов списка/gi, 'нормальный отступ у пунктов списка'],
    [/Сбой сервера был вызван преждевременной задержкой выполнения,?\s*из-за которой процесс работы приложения был заверш[её]н во время генерации окончательного ответа/gi, 'Сервер вырубился слишком рано — таймер рестарта сработал прямо пока писался ответ'],
    [/Корректировка параметров времени предотвращает преждевременное завершение процесса во время выдачи результата/gi, 'Увеличение паузы даёт ответу спокойно долететь до перезапуска'],
    [/преждевременное завершение процесса/gi, 'ранний обрыв процесса'],
    [/во время генерации окончательного ответа/gi, 'пока дописывался ответ'],
    [/Анализ (?:кодовой базы|исходного кода|структуры DOM)/gi, 'Смотрю код'],
    [/Исследование конфигурации/gi, 'Проверяю настройки'],
    [/Идентифицирована проблема/gi, 'Нашёл причину'],
    [/Осуществляется проверка/gi, 'Проверяю'],
    [/Выполняется обновление/gi, 'Обновляю'],
    [/Реализация (?:функциональности|механизма)/gi, 'Делаю'],
    [/в сочетании с/gi, 'вместе с'],
    [/непосредственно с/gi, 'прямо в'],
    [/размещается позади/gi, 'уезжает под'],
    [/текстового блока/gi, 'текста'],
    [/текстовый блок/gi, 'текст'],
    [/маркером списка/gi, 'цифрой списка'],
    [/маркер списка/gi, 'цифра списка'],
    [/Аудит кода подтверждает наличие избыточных кнопок и устаревшей логики перезагрузки в заголовке/gi, 'Вижу лишние кнопки в шапке меню — убираю их'],
    [/Аудит кода подтверждает/gi, 'По коду видно:'],
    [/Обнаружены структурные обходные пути в элементе меню,?\s*в частности/gi, 'В меню нашёл пару костылей —'],
    [/Обнаружены структурные обходные пути/gi, 'Нашёл пару костылей'],
    [/Проверка реализации стиля для замены сильной непрозрачности фона аутентичным эффектом матового стекла/gi, 'Переделываю глухой фон меню в настоящее матовое стекло'],
    [/Проверка реализации стиля/gi, 'Проверяю стили'],
    [/Удаление этих посторонних элементов управления упрощает макет интерфейса и обеспечивает более чистый поток взаимодействия/gi, 'Убираю лишние кнопки, чтобы меню стало чище'],
    [/Избыточные элементы управления вкладками OST,?\s*загромождающие интерфейс/gi, 'Чищу вкладку OST от лишнего хлама'],
    [/Избыточные элементы управления/gi, 'Лишние кнопки'],
    [/Перемещение вспомогательных функций в плавающую конфигурацию мини-плеера упрощает макет до чистого эстетического вида аудиоплеера/gi, 'Переношу всё лишнее в мини-плеер, чтобы в меню остался только чистый плеер'],
    [/упрощает макет интерфейса/gi, 'делает меню чище'],
    [/обеспечивает более чистый поток взаимодействия/gi, 'удобнее пользоваться'],
    [/оптимизации визуальной иерархии/gi, 'чистоты интерфейса'],
    [/аутентичным эффектом матового стекла/gi, 'живым матовым стеклом'],
    [/динамическим освещением кра[её]в,?\s*управляемым курсором/gi, 'бликом, который тянется за мышкой'],
    [/непрозрачность т[её]много наложения/gi, 'глухой тёмный фон'],
    [/устаревшей логики перезагрузки/gi, 'старой кнопки релоада'],
    [/избыточные служебные кнопки/gi, 'лишние кнопки'],
    [/\bDOM\b(?!\s*\()/g, 'DOM (дерево элементов)'],
    [/\bCDP\b(?!\s*\()/g, 'CDP (отладка браузера)'],
    [/\bbackdrop-filter\b(?!\s*\()/g, 'backdrop-filter (размытие фона)'],
    [/\bapp\.asar\b(?!\s*\()/g, 'app.asar (архив приложения)'],
  ];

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
      s = s.replace(/\s+([,.:;!?])/g, '$1').replace(/\s{2,}/g, ' ').trim();
    }

    // Keep thoughts punchy and human: up to 2 crisp sentences (max ~195 chars) so user sees what AI is doing at a glance
    const rawSents = s.split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter((x) => x.length >= 6);
    if (rawSents.length <= 1) {
      return s.length > 205 ? `${s.slice(0, 202).replace(/\s+\S*$/, '')}…` : s;
    }

    const kept = [];
    const keptSets = [];
    let totalLen = 0;
    for (const sent of rawSents) {
      const ws = sentenceWordSet(sent);
      if (keptSets.some((prev) => isNearDupSentence(ws, prev))) continue;
      if (kept.length > 0 && totalLen + sent.length > 210) break;
      kept.push(sent);
      keptSets.push(ws);
      totalLen += sent.length;
      if (kept.length >= 2) break;
    }
    const joined = kept.join(' ');
    return joined.length > 220 ? `${joined.slice(0, 217).replace(/\s+\S*$/, '')}…` : joined;
  }

  function isKeyInsightSentence(sent) {
    return /(на скрине|сразу видно|походу|косяк|баг|причин|наезд|наложен|убираю|чищу|переделываю|починил|фикс|исправ|отвалился|вырубился|главн|решени|выходит|root cause|bug|fix|solution)/i.test(sent);
  }

  function highlightInlineTokens(escapedStr) {
    // Highlight crisp code / CSS / file tokens inside thoughts
    return escapedStr.replace(
      /\b([a-zA-Z_][\w-]*\.(?:js|py|ps1|json|asar|css|html|ts)|inline-block|transform-origin|z-index|backdrop-filter|padding(?:-left)?|rotate[XYZ]|translate3d|144Hz|60fps|reload\.trigger|flex|grid)\b/g,
      '<span class="lbg-th-code">$1</span>'
    );
  }

  function formatDialogueHtml(humanText, showCursor = false) {
    const clean = String(humanText || '').trim();
    const safe = highlightInlineTokens(escHtml(clean));
    const body = isKeyInsightSentence(clean) ? `<span class="lbg-th-key">${safe}</span>` : safe;
    return `${body}${showCursor ? '<span class="lbg-th-cursor"></span>' : ''}`;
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
      el.innerHTML = `${escHtml(slice)}<span class="lbg-th-cursor"></span>`;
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
      hasTurnFooter || (/^worked for\s+/i.test(workedTxt) && !(usageData && usageData.isRunning) && !freshTranscript)
    );
    const isLive = !isFinishedTurn && Boolean(
      hasStopBtn ||
      hasRunningTool ||
      (usageData && usageData.isRunning) ||
      freshTranscript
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

    const baseMaskKey = (cfg && cfg.hmMask) || 'richard';
    const rawActs = Array.isArray(data.actions) ? data.actions : [];
    // Derive active phase/mask from the TRUE latest action BEFORE deduplication!
    const trueLastAct = rawActs.length > 0 ? rawActs[rawActs.length - 1] : null;
    const acts = [];
    for (const raw of rawActs) {
      if (!raw) continue;
      const key = `${raw.kind}:${raw.target}`;
      const existingIdx = acts.findIndex((x) => `${x.kind}:${x.target}` === key);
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

    const latestTxt = processed[lastIdx] || '';
    const actSig = acts.map((a) => `${a.kind}:${a.target}:${a.detail || ''}`).join(',');
    const sig = `${data.turnKey}|${data.thoughts.length}|${wantRu ? 'ru' : 'en'}|${isLive ? '1' : '0'}|${maskKey}|${curErrCount}|${actSig}|${latestTxt}`;

    // Build shell ONCE so updates NEVER flash or reset running CSS animations!
    const isFreshBox = box.dataset.built !== '1';
    if (isFreshBox) {
      box.dataset.built = '1';
      box.innerHTML = `<div class="lbg-th-head" id="lbg-th-toggle"><div class="lbg-th-left"><div class="lbg-th-portrait" id="lbg-th-portrait" title="Клик — глитч маски"></div><div class="lbg-th-idcol"><div class="lbg-th-callsign-row"><span class="lbg-th-dot" id="lbg-th-dot"></span><span class="lbg-th-title" id="lbg-th-title"></span><span class="lbg-th-timer" id="lbg-th-timer"></span><span class="lbg-th-meta" id="lbg-th-meta"></span></div></div></div><span class="lbg-th-ctrls"><button class="lbg-th-lang" id="lbg-th-lang" title="Переключить RU / EN"></button><span class="lbg-th-chev">&#9662;</span></span></div><div class="lbg-th-phasebar" id="lbg-th-phasebar"><i></i></div><div class="lbg-th-wrap"><div class="lbg-th-content"><div class="lbg-th-actions" id="lbg-th-actions"></div><div class="lbg-th-body" id="lbg-th-body"><div class="lbg-th-items" id="lbg-th-items"></div></div></div></div>`;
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

    // Track live combo stopwatch state continuously (even when sig is unchanged)
    box.dataset.live = isLive ? '1' : '0';
    box.dataset.startedAt = String(turnStartedAt);
    const durMatchNow = workedTxt.match(/worked for\s+([0-9]+(?:\.[0-9]+)?\s*[a-z]+)/i);
    if (durMatchNow) box.dataset.finalDur = durMatchNow[1];
    else if (isLive) delete box.dataset.finalDur;
    syncThoughtLiveTimer(box, isLive, turnStartedAt, durMatchNow ? durMatchNow[1] : '');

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
        playOneShotAnimClass(portraitEl, 'react-err', null, () => {
          if (phaseBarEl) phaseBarEl.classList.remove('err');
        });
      } else if (!turnChanged && prevLive && !isLive && isFinishedTurn) {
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
        const shortT = String(lastAct.target || '').slice(0, 22);
        if (shortT) metaParts.push(`<span class="lbg-th-meta-accent">${escHtml((lastAct.verb || '') + ' ' + shortT)}</span>`);
      }
      metaEl.innerHTML = metaParts.join('<span class="lbg-th-meta-sep">·</span>');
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
      const wantKeys = new Set(acts.map((a) => `${a.kind}:${a.target}`));
      Array.from(actsBox.children).forEach((ch) => {
        if (!wantKeys.has(ch.getAttribute('data-act-key'))) {
          hideActionTooltip();
          ch.remove();
        }
      });
      acts.forEach((a) => {
        const k = `${a.kind}:${a.target}`;
        let pill = actsBox.querySelector(`[data-act-key="${CSS.escape(k)}"]`);
        if (!pill) {
          pill = document.createElement('span');
          pill.className = 'lbg-th-act';
          pill.setAttribute('data-kind', a.kind || 'read');
          pill.setAttribute('data-act-key', k);
          pill.innerHTML = `<span class="lbg-th-act-verb">${escHtml(a.verb || '')}</span><span class="lbg-th-act-tgt">${escHtml(a.target || '')}</span>`;
          bindActionPillTooltip(pill);
          actsBox.appendChild(pill);
        }
        pill.setAttribute('data-act-verb', a.verb || '');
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

  async function pollLiveThoughts(force = false) {
    if (document.hidden || thoughtFetching) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.inlineThoughtsEnabled === false) return;
    if (typeof api.getLiveThoughts !== 'function') return;

    const convId = getActiveConvId();
    if (convId && convId !== lastKnownConvId) {
      const hadPrev = Boolean(lastKnownConvId);
      lastKnownConvId = convId;
      thoughtCollapsedTurn = null;
      liveThoughtsData = null;
      thoughtLastRenderedSig = '';
      stopThoughtTimers();
      hideActionTooltip();
      force = true;
      if (hadPrev) {
        const oldBox = document.getElementById(CHAT_THOUGHTS_ID);
        if (oldBox) {
          oldBox.removeAttribute('id');
          oldBox.classList.add('vhs-out');
          oldBox.addEventListener('animationend', () => oldBox.remove(), { once: true });
          setTimeout(() => { if (oldBox.isConnected) oldBox.remove(); }, 300);
        }
      }
    }

    thoughtFetching = true;
    try {
      const res = await api.getLiveThoughts({
        convId,
        translateRu: cfg.inlineThoughtsRu !== false,
      });
      if (convId && getActiveConvId() !== convId) return;
      if (res && res.ok) {
        const prevActLen = liveThoughtsData && Array.isArray(liveThoughtsData.actions) ? liveThoughtsData.actions.length : -1;
        const nextActLen = Array.isArray(res.actions) ? res.actions.length : 0;
        const prevLastA = prevActLen > 0 ? liveThoughtsData.actions[prevActLen - 1] : null;
        const nextLastA = nextActLen > 0 ? res.actions[nextActLen - 1] : null;
        const actChanged = prevActLen !== nextActLen || (prevLastA && nextLastA && (prevLastA.kind !== nextLastA.kind || prevLastA.target !== nextLastA.target || prevLastA.detail !== nextLastA.detail));
        const errChanged = (liveThoughtsData ? Number(liveThoughtsData.errorCount || 0) : -1) !== Number(res.errorCount || 0);
        const curBoxLive = document.getElementById(CHAT_THOUGHTS_ID)?.dataset.live === '1';
        const changed = force || curBoxLive || actChanged || errChanged || !liveThoughtsData || liveThoughtsData.updatedAt !== res.updatedAt || liveThoughtsData.turnKey !== res.turnKey || liveThoughtsData.count !== res.count;
        liveThoughtsData = res;
        if (changed) renderInlineChatThoughts();
      }
    } catch {} finally {
      thoughtFetching = false;
    }
  }

  function startThoughtsPolling() {
    if (thoughtPollTimer) return;
    void pollLiveThoughts(true);
    thoughtPollTimer = setInterval(() => {
      if (document.hidden) return;
      const cfg = currentState && currentState.config;
      if (!cfg || !cfg.enabled || cfg.inlineThoughtsEnabled === false) return;
      const composerRoot = document.querySelector('.ag-lbg-composer-card, .surface-composer-card');
      const hasStop = Boolean(composerRoot && composerRoot.querySelector('button[aria-label*="Stop" i], button[aria-label*="Cancel" i], [data-testid*="stop" i]'));
      const activeRun = Boolean(
        (usageData && usageData.isRunning) ||
        hasStop ||
        document.querySelector('[data-ag-lbg-working="1"]') ||
        (document.getElementById(CHAT_THOUGHTS_ID)?.dataset.live === '1') ||
        getActiveConvId() !== lastKnownConvId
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
      document.body.appendChild(beam);
    }
    beam.classList.remove('sweep');
    void beam.offsetWidth;
    beam.classList.add('sweep');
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
      // Temporary smooth neon horizon hue wash
      const deg = (Math.random() > 0.5 ? 1 : -1) * (20 + Math.floor(Math.random() * 34));
      document.documentElement.style.setProperty('--lbg-chaos-hue', `${deg}deg`);
      clearTimeout(chaosHueTimer);
      chaosHueTimer = setTimeout(() => {
        document.documentElement.style.setProperty('--lbg-chaos-hue', '0deg');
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
      // Subtle VHS edge ripple + fluid splash combo
      document.documentElement.classList.remove('ag-lbg-chaos-ripple');
      void document.documentElement.offsetWidth;
      document.documentElement.classList.add('ag-lbg-chaos-ripple');
      setTimeout(() => document.documentElement.classList.remove('ag-lbg-chaos-ripple'), 420);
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

  // --- Auto-Profile Switch by Active Project / Conversation Title ---
  function checkAutoProjectProfile(title) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || !cfg.autoProjectProfile || !title) return;
    const norm = String(title).trim().toLowerCase();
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
    rip.style.left = `${x}px`;
    rip.style.top = `${y}px`;
    btn.appendChild(rip);
    setTimeout(() => rip.remove(), 460);
  }

  function ensureStudioUi() {
    if (!document.getElementById(FAB_ID)) {
      const fab = document.createElement('div');
      fab.id = FAB_ID;
      fab.setAttribute('role', 'button');
      fab.setAttribute('tabindex', '0');
      fab.removeAttribute('title');
      document.body.appendChild(fab);
      makeDraggable(fab, 'fabPos', (e) => {
        e.stopPropagation();
        playKeySound('ui');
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
    // Scope strictly to the latest 2 agent responses (never run 400+ getBoundingClientRect across 50 historical turns!)
    const allResps = document.querySelectorAll('[data-testid="agent-response"]');
    const recentResps = Array.from(allResps).slice(-2);
    const pool = [];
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
    const prevCfg = currentState && currentState.config ? {
      mediaFile: currentState.config.mediaFile || '',
      mode: currentState.config.mode || 'liquid',
    } : null;

    const reader = new FileReader();
    reader.onload = async () => {
      const res = String(reader.result || '');
      const idx = res.indexOf(',');
      if (idx < 0) return;
      const base64 = res.slice(idx + 1);
      const out = await api.importMediaBytes({ name: file.name, base64 });
      if (!out || !out.ok) {
        showToast(out && out.error ? out.error : 'Unsupported file type');
        return;
      }
      if (out.state) applyState(out.state, true);
      if (isAud) {
        // Restore user's wallpaper so dropping an MP3 never overwrites the background!
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        if (prevCfg) {
          const restored = await api.saveConfig({
            mediaFile: prevCfg.mediaFile,
            mode: prevCfg.mode,
            ostLastTrack: safeName,
          });
          if (restored && restored.config) applyState(restored, true);
        }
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
    reader.readAsDataURL(file);
  }

  function renderStudio() {
    const panel = document.getElementById(STUDIO_ID);
    if (!panel || !currentState) return;
    const cfg = currentState.config;
    const mediaList = (currentState.mediaList || []).filter((m) => m.type !== 'audio');
    const soundPack = cfg.soundPack || 'thock';
    const trailMode = cfg.trailMode || 'fluid';
    const textStyle = cfg.textStyle || 'hotline';
    const chatFontSize = Number(cfg.chatFontSize ?? 16);
    const soundVolume = Number(cfg.soundVolume ?? 0.38);
    const trailIntensity = Number(cfg.trailIntensity ?? 0.52);
    const trailSize = Number(cfg.trailSize ?? 85);
    const trailDecay = Number(cfg.trailDecay ?? 0.048);

    const sliderHtml = (key, label, min, max, step, val, suffix = '') => {
      const pct = Math.max(0, Math.min(100, ((Number(val) - Number(min)) / Math.max(0.0001, Number(max) - Number(min))) * 100));
      return `
      <div class="lbg-slider">
        <label><span>${label}</span><span data-val="${key}">${val}${suffix}</span></label>
        <input type="range" data-key="${key}" data-suf="${suffix}" min="${min}" max="${max}" step="${step}" value="${val}" style="--lbg-fill:${pct.toFixed(1)}%;" />
      </div>
    `;
    };

    let bodyHtml = '';
    if (activeTab === 'backdrop') {
      bodyHtml = `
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
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.hawaiiEdges === true || (cfg.hawaiiEdges !== false && cfg.preset === 'hawaii-85') ? 'active' : ''}" id="lbg-bg-hawaii">Hawaii '85 Edges</button>
          <button class="lbg-chip ${cfg.miamiCycle === true ? 'active' : ''}" id="lbg-bg-cycle" title="Auto time-of-day mood (${escHtml(getMiamiCycleInfo().label)})">Miami Cycle</button>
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
            return `
              <div class="lbg-media-tile ${isAct ? 'active' : ''}" data-select-media="${escHtml(m.name)}" title="${escHtml(m.name)}">
                ${isVid
                  ? `<video src="${escHtml(url)}" muted playsinline preload="metadata"></video>`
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
      `;
    } else if (activeTab === 'fx') {
      bodyHtml = `
        <div class="lbg-section">Mouse Fluid Backdrop Trail</div>
        <div class="lbg-seg cols-4">
          ${Object.entries(TRAIL_MODES).map(([k, label]) => `
            <button data-trail="${k}" class="${trailMode === k ? 'active' : ''}">${label.split(' ')[0]}</button>
          `).join('')}
        </div>
        ${sliderHtml('trailIntensity', 'Trail Opacity', 0.1, 1.0, 0.04, trailIntensity)}
        ${sliderHtml('trailSize', 'Swirl Size', 35, 160, 5, trailSize, 'px')}
        ${sliderHtml('trailDecay', 'Fade Speed', 0.02, 0.12, 0.005, trailDecay)}

        <div class="lbg-section">Dynamic Glow &amp; Miami Chaos Engine</div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.hawaiiEdges === true || (cfg.hawaiiEdges !== false && cfg.preset === 'hawaii-85') ? 'active' : ''}" id="lbg-fx-hawaii">Hawaii '85 Edges</button>
          <button class="lbg-chip ${cfg.miamiCycle === true ? 'active' : ''}" id="lbg-fx-cycle" title="Auto time-of-day mood (${escHtml(getMiamiCycleInfo().label)})">Miami Cycle</button>
          <button class="lbg-chip ${cfg.sidebarGlow !== false ? 'active' : ''}" id="lbg-fx-sidebar">Sidebar Prism</button>
          <button class="lbg-chip ${cfg.minimalSidebar !== false ? 'active' : ''}" id="lbg-fx-minsidebar" title="Clean airy sidebar: glow only on active, tagged & hovered chats">Minimal Sidebar</button>
          <button class="lbg-chip ${cfg.typingFx !== false ? 'active' : ''}" id="lbg-fx-typing">Typing Sparks</button>
          <button class="lbg-chip ${cfg.composerAlwaysGlow !== false ? 'active' : ''}" id="lbg-fx-comp-always">Glass Input Rim</button>
          <button class="lbg-chip ${cfg.audioReactive !== false ? 'active' : ''}" id="lbg-fx-audioreact">Music-Reactive</button>
          <button class="lbg-chip ${cfg.chaosMode !== false ? 'active' : ''}" id="lbg-fx-chaos">Chaos Engine</button>
          <button class="lbg-chip ${cfg.mascotWhispers !== false ? 'active' : ''}" id="lbg-fx-whispers">Mascot Whispers</button>
          <button class="lbg-chip ${cfg.afkDriftEnabled !== false ? 'active' : ''}" id="lbg-fx-afk">AFK Night Drift</button>
          <button class="lbg-chip ${cfg.codeGlassGlint !== false ? 'active' : ''}" id="lbg-fx-glint">Code Glass Glint</button>
          <button class="lbg-chip ${cfg.beatPulseEnabled !== false ? 'active' : ''}" id="lbg-fx-beat">Beat Rim Pulse</button>
          <button class="lbg-chip ${cfg.hmReticle === true ? 'active' : ''}" id="lbg-fx-ripple">Click Ripple</button>
        </div>
        ${sliderHtml('iridescence', 'Liquid Aurora', 0, 1.0, 0.02, cfg.iridescence)}
        ${sliderHtml('animSpeed', 'Flow Speed', 0.2, 3.0, 0.1, cfg.animSpeed, 'x')}
      `;
    } else if (activeTab === 'hotline') {
      const curMask = cfg.hmMask || 'richard';
      const curMaskObj = HOTLINE_MASKS[curMask] || HOTLINE_MASKS.richard;
      bodyHtml = `
        <div class="lbg-section">Original Game Masks &mdash; ${curMaskObj.label} (${curMaskObj.role})</div>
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
        <div class="lbg-section">Hotline Miami FX</div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.hmCombo !== false ? 'active' : ''}" id="lbg-hm-combo">Combo &amp; Mask HUD</button>
          <button class="lbg-chip ${cfg.hmVhs !== false ? 'active' : ''}" id="lbg-hm-vhs">VHS Tape Switch</button>
          <button class="lbg-chip ${cfg.hmStageClear !== false ? 'active' : ''}" id="lbg-hm-stage">Stage Clear Chip</button>
          <button class="lbg-chip ${cfg.mascotPersonality !== false ? 'active' : ''}" id="lbg-hm-pers">Mascot Personality</button>
          <button class="lbg-chip ${cfg.hmBpmPulse !== false ? 'active' : ''}" id="lbg-hm-bpm">Typing BPM Pulse</button>
          <button class="lbg-chip ${cfg.hmShake !== false ? 'active' : ''}" id="lbg-hm-shake">Enter Shake</button>
          <button class="lbg-chip ${cfg.hmScanlines ? 'active' : ''}" id="lbg-hm-scan">CRT Scanlines</button>
        </div>
      `;
    } else if (activeTab === 'ost') {
      const tracks = getOstTracks();
      const curTrack = tracks[ostTrackIdx] || null;
      const ostVol = Number(cfg.ostVolume ?? 0.25);
      const curT = ostAudioEl && Number.isFinite(ostAudioEl.currentTime) ? fmtClock(ostAudioEl.currentTime) : '0:00';
      const durT = ostAudioEl && Number.isFinite(ostAudioEl.duration) ? fmtClock(ostAudioEl.duration) : '0:00';
      const ostPct = ostAudioEl && ostAudioEl.duration > 0 ? Math.min(100, (ostAudioEl.currentTime / ostAudioEl.duration) * 100) : 0;
      bodyHtml = `
        <div class="lbg-section">Miami Radio Deck (Drop MP3 / WAV here)</div>
        <div class="lbg-ost-deck" id="lbg-ost-deck">
          <div class="lbg-ost-bar">
            <button class="lbg-btn-sm" id="lbg-ost-prev" title="Previous"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,20 9,12 19,4"/><rect x="5" y="4" width="2.5" height="16"/></svg></button>
            <button class="lbg-btn-sm ${ostPlaying ? 'active-pill' : ''}" id="lbg-ost-play">${ostPlaying ? 'Pause' : 'Play'}</button>
            <button class="lbg-btn-sm" id="lbg-ost-next" title="Next"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16"/></svg></button>
            <span class="lbg-ost-title">${curTrack ? escHtml(curTrack.title) : 'No tracks'}</span>
            <button class="lbg-btn-sm ${ostShuffle ? 'active-pill' : ''}" id="lbg-ost-shuf" title="Shuffle">Shuf</button>
            <button class="lbg-btn-sm ${ostMuffled ? 'active-pill' : ''}" id="lbg-ost-muffle" title="Club Low-Pass Filter">Club</button>
          </div>
          <div class="lbg-hm-seek" id="lbg-ost-scrub" title="Drag or click to seek">
            <div class="lbg-hm-seek-rail">
              <div class="lbg-hm-seek-fill" id="lbg-ost-fill" style="width:${ostPct.toFixed(1)}%;"></div>
              <div class="lbg-hm-seek-thumb" id="lbg-ost-thumb" style="left:${ostPct.toFixed(1)}%;"></div>
            </div>
          </div>
          <div class="lbg-mp-times" style="margin-bottom:0;"><span id="lbg-ost-cur">${curT}</span><span id="lbg-ost-dur">${durT}</span></div>
        </div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.miniPlayerEnabled !== false ? 'active' : ''}" id="lbg-ost-mini">Floating Mini-Player</button>
          <button class="lbg-chip ${miniPlayerPinned ? 'active' : ''}" id="lbg-ost-pin-mp">Pin Mini-Player</button>
          <button class="lbg-chip ${cfg.ostAutoMuffleOnBlur !== false ? 'active' : ''}" id="lbg-ost-blur-muf" title="Auto-muffle OST behind club door when window loses focus (respects manual Club button)">Auto-Muffle Blur</button>
        </div>
        ${sliderHtml('ostVolume', 'Radio Volume', 0, 1.0, 0.02, ostVol)}
        <div class="lbg-ost-list">
          ${tracks.map((t, i) => `
            <div class="lbg-ost-row ${i === ostTrackIdx && ostPlaying ? 'active' : ''}" data-ost-idx="${i}">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${escHtml(t.title)}</span>
              <span style="opacity:0.65;font-size:10px;">${escHtml(t.game)}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeTab === 'sound') {
      bodyHtml = `
        <div class="lbg-section">Dynamic Sound Packs (click to preview)</div>
        <div class="lbg-sound-grid">
          ${Object.entries(SOUND_PACKS).map(([k, info], idx) => `
            <button class="lbg-sound-card ${soundPack === k ? 'active' : ''}" data-sound="${k}" style="--i:${idx};">
              <span class="sn">${info.label}</span>
              <span class="sd">${info.desc}</span>
            </button>
          `).join('')}
        </div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.dynamicAudio !== false ? 'active' : ''}" id="lbg-snd-dyn">Combo Pitch &amp; Stereo</button>
          <button class="lbg-chip ${cfg.uiSounds !== false ? 'active' : ''}" id="lbg-snd-ui">UI Click Sounds</button>
        </div>
        ${sliderHtml('soundVolume', 'Master Volume', 0, 1.0, 0.05, soundVolume)}
      `;
    } else if (activeTab === 'hud') {
      const hasNativeApi = typeof api.getUsage === 'function' && typeof api.checkUpdate === 'function';
      const localVer = (currentState && currentState.version) || (updateStatus && updateStatus.localVersion) || '1.8.0';
      const wkTokM = Math.round(Number(cfg.usageWeeklyTokenBudget || 150000000) / 1e6);
      const wkCost = Math.round(Number(cfg.usageWeeklyCostBudget || 100));
      const updLine = !hasNativeApi
        ? 'Run reapply.ps1 once to activate native Usage HUD & GitHub Auto-Updater in app.asar.'
        : updateStatus
          ? (updateStatus.ok
              ? (updateStatus.updateAvailable
                  ? `New version v${escHtml(updateStatus.remoteVersion)} (${escHtml(updateStatus.remoteShortSha)}) ready: ${escHtml(updateStatus.commitMsg || '')}`
                  : `Up to date on v${escHtml(localVer)} (${escHtml(updateStatus.remoteShortSha || 'main')})`)
              : `Check error: ${escHtml(updateStatus.error || 'offline')}`)
          : `Installed v${escHtml(localVer)} — repo Wenslpal/antigravity-liquid-glass`;
      const effortVer = (effortUpdateStatus && effortUpdateStatus.localVersion) || (currentState && currentState.effortVersion) || '1.5.3';
      const effortLine = effortUpdateStatus
        ? (effortUpdateStatus.ok
            ? (effortUpdateStatus.updateAvailable
                ? `Upstream v${escHtml(effortUpdateStatus.remoteVersion)} ready (installed v${escHtml(effortVer)})`
                : `Effort Slider v${escHtml(effortVer)} up to date`)
            : `Effort check: ${escHtml(effortUpdateStatus.error || 'offline')}`)
        : `Integrated Effort Slider v${escHtml(effortVer)} (auto-updates from GitHub)`;
      bodyHtml = `
        <div class="lbg-section">Integrated Reasoning Effort Slider</div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.effortSliderEnabled !== false ? 'active' : ''}" id="lbg-eff-en">Effort Slider ${cfg.effortSliderEnabled !== false ? 'ON' : 'OFF'}</button>
          <button class="lbg-chip ${cfg.effortAutoUpdate !== false ? 'active' : ''}" id="lbg-eff-auto">Auto-Update</button>
          <button class="lbg-btn-sm" id="lbg-eff-upd" ${effortUpdateBusy ? 'disabled' : ''}>${effortUpdateBusy ? 'Syncing...' : 'Update Slider'}</button>
        </div>
        <div class="lbg-seg" style="margin-bottom:6px;">
          <button data-eff-motion="full" class="${(cfg.effortMotion || 'full') === 'full' ? 'active' : ''}">Full FX</button>
          <button data-eff-motion="fast" class="${cfg.effortMotion === 'fast' ? 'active' : ''}">Fast</button>
          <button data-eff-motion="quick" class="${cfg.effortMotion === 'quick' ? 'active' : ''}">Minimal</button>
        </div>
        <div class="lbg-seg" style="margin-bottom:6px;">
          <button data-eff-ticks="highlight" class="${(cfg.effortTicks || 'highlight') === 'highlight' ? 'active' : ''}">Bright Ticks</button>
          <button data-eff-ticks="dim" class="${cfg.effortTicks === 'dim' ? 'active' : ''}">Uniform</button>
          <button data-eff-ticks="hidden" class="${cfg.effortTicks === 'hidden' ? 'active' : ''}">Hidden</button>
        </div>
        <div style="font-size:10px;opacity:0.66;margin-bottom:10px;">${effortLine}</div>

        <div class="lbg-section">HUD, In-Chat RU Thoughts &amp; Bubble</div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.inlineQuotaBar !== false ? 'active' : ''}" id="lbg-hud-inline-q">Inline 5h/Wk Bar</button>
          <button class="lbg-chip ${cfg.inlineThoughtsEnabled !== false ? 'active' : ''}" id="lbg-hud-thoughts">In-Chat Thoughts</button>
          <button class="lbg-chip ${cfg.inlineThoughtsRu !== false ? 'active' : ''}" id="lbg-hud-thoughts-ru">Auto-RU Thoughts</button>
          <button class="lbg-chip ${cfg.usageHud === true ? 'active' : ''}" id="lbg-hud-en">Topbar Usage HUD</button>
          <button class="lbg-chip ${cfg.showAccountName !== false ? 'active' : ''}" id="lbg-hud-accname">Account on Bubble</button>
          <button class="lbg-chip ${cfg.dynamicIsland !== false ? 'active' : ''}" id="lbg-hud-island" title="Top-center Apple Liquid Glass Dynamic Island with live audio wave">Dynamic Island</button>
          <button class="lbg-chip ${cfg.answeringMachineEnabled !== false ? 'active' : ''}" id="lbg-hud-am">50B Answering Machine</button>
          <button class="lbg-chip ${cfg.sidebarTagsEnabled !== false ? 'active' : ''}" id="lbg-hud-tags">Sidebar Mission Tags</button>
          <button class="lbg-chip ${cfg.smartTextDodge !== false ? 'active' : ''}" id="lbg-hud-dodge" title="Auto-slide or ghost floating widgets when they cover chat text">Smart Text Dodge</button>
          <button class="lbg-chip ${cfg.compactMetaRows !== false ? 'active' : ''}" id="lbg-hud-compact-meta" title="Shrink Hook PreInvocation & Worked-for bars into sleek glass pills">Compact Hook &amp; Steps</button>
          <button class="lbg-btn-sm" id="lbg-hud-reset-pos">Reset Positions</button>
        </div>
        ${cfg.usageHud === true ? `
          ${sliderHtml('usageWeeklyTokenBudgetM', 'Weekly Token Budget (Teams/Local)', 20, 500, 10, wkTokM, 'M')}
          ${sliderHtml('usageWeeklyCostBudget', 'Weekly Cost Budget ($)', 10, 500, 10, wkCost, '$')}
        ` : ''}

        <div class="lbg-section">Liquid Glass Miami Updater (1-Click)</div>
        <div class="lbg-upd-box">${updLine}</div>
        <div class="lbg-toggles">
          <button class="lbg-btn-sm" id="lbg-upd-check" ${updateBusy ? 'disabled' : ''}>${updateBusy ? 'Working...' : 'Check Updates'}</button>
          ${updateStatus && updateStatus.updateAvailable ? `
            <button class="lbg-btn-sm upd-ready" id="lbg-upd-apply" ${updateBusy ? 'disabled' : ''}>Update to v${escHtml(updateStatus.remoteVersion)}</button>
          ` : `
            <button class="lbg-btn-sm" id="lbg-upd-force" ${updateBusy ? 'disabled' : ''}>Force Sync GitHub</button>
          `}
          <button class="lbg-chip ${cfg.autoCheckUpdates !== false ? 'active' : ''}" id="lbg-upd-auto">Auto-Check</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="lbg-section">Dynamic Text Style</div>
        <div class="lbg-seg">
          ${Object.entries(TEXT_STYLES).map(([k, label]) => `
            <button data-textstyle="${k}" class="${textStyle === k ? 'active' : ''}">${label}</button>
          `).join('')}
        </div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.hotlineSway !== false ? 'active' : ''}" id="lbg-fx-sway">Hotline 3D Float</button>
          <button class="lbg-chip ${cfg.hmTextJitter !== false ? 'active' : ''}" id="lbg-fx-jitter">HM Text Jitter</button>
          <button class="lbg-chip ${cfg.hotlineUnderline !== false ? 'active' : ''}" id="lbg-fx-underline">Neon Underline</button>
        </div>
        ${sliderHtml('chatFontSize', 'Chat Text Size', 14, 26, 1, chatFontSize, 'px')}
        ${sliderHtml('glassBlur', 'Sidebar Glass Blur', 0, 24, 1, cfg.glassBlur, 'px')}
        ${sliderHtml('surfaceOpacity', 'Panel Opacity', 0.12, 0.92, 0.02, cfg.surfaceOpacity)}
      `;
    }

    const headUpdBtn = updateStatus && updateStatus.updateAvailable
      ? `<button class="lbg-btn-sm upd-ready" id="lbg-head-upd" title="Click to install v${escHtml(updateStatus.remoteVersion)}">&#8679; v${escHtml(updateStatus.remoteVersion)}</button>`
      : '';

    panel.innerHTML = `
      <div class="lbg-head" title="Drag to move Studio (position auto-saves)">
        <span class="lbg-title"><span class="lbg-drag-dots"><i></i><i></i><i></i></span>LIQUID GLASS MIAMI</span>
        <div style="display:flex;gap:4px;align-items:center;">
          ${headUpdBtn}
          <button class="lbg-btn-sm ${cfg.focusMode ? 'active-pill' : ''}" id="lbg-focus" title="Focus / Work Mode (Ctrl+Shift+H)">Focus</button>
          <button class="lbg-btn-sm ${cfg.enabled ? 'active-pill' : ''}" id="lbg-toggle-en">${cfg.enabled ? 'ON' : 'OFF'}</button>
          <button class="lbg-btn-sm" id="lbg-close" title="Close"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>
      </div>

      <div class="lbg-tabs">
        <button data-tab="backdrop" class="${activeTab === 'backdrop' ? 'active' : ''}">BG</button>
        <button data-tab="fx" class="${activeTab === 'fx' ? 'active' : ''}">FX</button>
        <button data-tab="hotline" class="${activeTab === 'hotline' ? 'active' : ''}">Mask</button>
        <button data-tab="ost" class="${activeTab === 'ost' ? 'active' : ''}">OST</button>
        <button data-tab="sound" class="${activeTab === 'sound' ? 'active' : ''}">SFX</button>
        <button data-tab="ui" class="${activeTab === 'ui' ? 'active' : ''}">Text</button>
        <button data-tab="hud" class="${activeTab === 'hud' ? 'active' : ''}">HUD</button>
      </div>

      <div class="lbg-tab-body">${bodyHtml}</div>
    `;

    panel.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        playKeySound('ui');
        activeTab = b.getAttribute('data-tab') || 'ui';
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
    panel.querySelector('#lbg-eff-en')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ effortSliderEnabled: cfg.effortSliderEnabled === false }, true);
    });
    panel.querySelector('#lbg-eff-auto')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ effortAutoUpdate: cfg.effortAutoUpdate === false }, true);
    });
    panel.querySelector('#lbg-eff-upd')?.addEventListener('click', () => { void runEffortUpdate(false); });
    panel.querySelectorAll('[data-eff-motion]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playKeySound('ui');
        void savePatch({ effortMotion: btn.getAttribute('data-eff-motion') }, true);
      });
    });
    panel.querySelectorAll('[data-eff-ticks]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playKeySound('ui');
        void savePatch({ effortTicks: btn.getAttribute('data-eff-ticks') }, true);
      });
    });
    panel.querySelector('#lbg-hud-inline-q')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ inlineQuotaBar: cfg.inlineQuotaBar === false }, true).then(() => { void pollUsageOnce(); });
    });
    panel.querySelector('#lbg-hud-en')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ usageHud: cfg.usageHud !== true }, true).then(() => { void pollUsageOnce(); });
    });
    panel.querySelector('#lbg-hud-hide-ext')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ hideExternalUsageBar: cfg.hideExternalUsageBar === false }, true);
    });
    panel.querySelector('#lbg-hud-thoughts')?.addEventListener('click', () => {
      playKeySound('ui');
      const nextVal = cfg.inlineThoughtsEnabled === false;
      void savePatch({ inlineThoughtsEnabled: nextVal }, true).then(() => {
        if (nextVal) void pollLiveThoughts(true);
        else renderInlineChatThoughts();
      });
    });
    panel.querySelector('#lbg-hud-thoughts-ru')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ inlineThoughtsRu: cfg.inlineThoughtsRu === false }, true).then(() => {
        void pollLiveThoughts(true);
      });
    });
    panel.querySelector('#lbg-hud-accname')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ showAccountName: cfg.showAccountName === false }, true);
    });
    panel.querySelector('#lbg-hud-island')?.addEventListener('click', () => {
      playKeySound('ui');
      const next = cfg.dynamicIsland === false;
      void savePatch({ dynamicIsland: next }, true).then(() => updateMaskVisuals());
    });
    panel.querySelector('#lbg-hud-am')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ answeringMachineEnabled: cfg.answeringMachineEnabled === false }, true);
    });
    panel.querySelector('#lbg-hud-tags')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ sidebarTagsEnabled: cfg.sidebarTagsEnabled === false }, true).then(() => syncSidebarChatTags());
    });
    panel.querySelector('#lbg-hud-dodge')?.addEventListener('click', () => {
      playKeySound('ui');
      const next = cfg.smartTextDodge === false;
      void savePatch({ smartTextDodge: next }, true).then(() => evaluateSmartTextDodge());
    });
    panel.querySelector('#lbg-hud-compact-meta')?.addEventListener('click', () => {
      playKeySound('ui');
      const next = cfg.compactMetaRows === false;
      document.documentElement.classList.toggle('ag-lbg-compact-meta', next);
      void savePatch({ compactMetaRows: next }, true);
    });
    panel.querySelector('#lbg-hud-reset-pos')?.addEventListener('click', () => {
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
      void savePatch({ fabPos: null, islandPos: null, playerPos: null, studioPos: null, fabCompact: false }, true);
      showToast('Widget positions reset');
    });
    const toggleHawaiiEdges = () => {
      playKeySound('ui');
      const curOn = cfg.hawaiiEdges === true || (cfg.hawaiiEdges !== false && cfg.preset === 'hawaii-85');
      void savePatch({ hawaiiEdges: !curOn }, true);
    };
    const toggleMiamiCycle = () => {
      playKeySound('ui');
      const nextOn = cfg.miamiCycle !== true;
      void savePatch({ miamiCycle: nextOn }, true);
      if (nextOn) showToast(`Miami Cycle: ${getMiamiCycleInfo().label}`);
    };
    panel.querySelector('#lbg-bg-hawaii')?.addEventListener('click', toggleHawaiiEdges);
    panel.querySelector('#lbg-fx-hawaii')?.addEventListener('click', toggleHawaiiEdges);
    panel.querySelector('#lbg-bg-cycle')?.addEventListener('click', toggleMiamiCycle);
    panel.querySelector('#lbg-fx-cycle')?.addEventListener('click', toggleMiamiCycle);
    bindHotlineSeek(panel.querySelector('#lbg-ost-scrub'));
    bindDropTarget(panel.querySelector('#lbg-ost-deck'), true);
    panel.querySelector('#lbg-fx-audioreact')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ audioReactive: cfg.audioReactive === false }, true);
    });
    panel.querySelector('#lbg-fx-chaos')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ chaosMode: cfg.chaosMode === false }, true);
    });
    panel.querySelector('#lbg-fx-whispers')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ mascotWhispers: cfg.mascotWhispers === false }, true);
    });
    panel.querySelector('#lbg-fx-afk')?.addEventListener('click', () => {
      playKeySound('ui');
      const next = cfg.afkDriftEnabled === false;
      if (!next) document.documentElement.classList.remove('ag-lbg-afk-drift');
      void savePatch({ afkDriftEnabled: next }, true);
    });
    panel.querySelector('#lbg-fx-glint')?.addEventListener('click', () => {
      playKeySound('ui');
      const next = cfg.codeGlassGlint === false;
      document.documentElement.classList.toggle('ag-lbg-code-glint', next);
      void savePatch({ codeGlassGlint: next }, true);
    });
    panel.querySelector('#lbg-fx-beat')?.addEventListener('click', () => {
      playKeySound('ui');
      const next = cfg.beatPulseEnabled === false;
      if (!next) setHotBassVars(0, 0);
      void savePatch({ beatPulseEnabled: next }, true);
    });
    panel.querySelector('#lbg-fx-ripple')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ hmReticle: cfg.hmReticle !== true }, true);
    });
    panel.querySelector('#lbg-fx-surprise')?.addEventListener('click', () => {
      playKeySound('ui');
      triggerChaosEvent(true);
    });
    panel.querySelector('#lbg-ost-shuf')?.addEventListener('click', () => ostToggleShuffle());
    panel.querySelector('#lbg-ost-mini')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ miniPlayerEnabled: cfg.miniPlayerEnabled === false }, true);
    });
    panel.querySelector('#lbg-ost-pin-mp')?.addEventListener('click', () => {
      playKeySound('ui');
      miniPlayerPinned = !miniPlayerPinned;
      void savePatch({ miniPlayerPinned }, true);
      renderMiniPlayer();
      renderStudio();
    });
    panel.querySelector('#lbg-ost-blur-muf')?.addEventListener('click', () => {
      playKeySound('ui');
      const next = cfg.ostAutoMuffleOnBlur === false;
      if (!next) { ostBlurMuffled = false; applyOstAudioParams(); }
      void savePatch({ ostAutoMuffleOnBlur: next }, true);
    });
    panel.querySelector('#lbg-ost-autoproj')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ autoProjectProfile: !cfg.autoProjectProfile }, true);
    });
    panel.querySelector('#lbg-preset-export')?.addEventListener('click', () => exportPresetJson());
    panel.querySelector('#lbg-preset-import')?.addEventListener('click', () => importPresetJson());
    panel.querySelector('#lbg-upd-check')?.addEventListener('click', () => { void runCheckUpdate(true); });
    panel.querySelector('#lbg-upd-apply')?.addEventListener('click', () => { void runAutoUpdate(false); });
    panel.querySelector('#lbg-upd-force')?.addEventListener('click', () => { void runAutoUpdate(true); });
    panel.querySelector('#lbg-upd-auto')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ autoCheckUpdates: cfg.autoCheckUpdates === false }, true);
    });
    panel.querySelector('#lbg-focus')?.addEventListener('click', () => toggleFocusMode());
    panel.querySelector('#lbg-reload')?.addEventListener('click', () => window.location.reload());
    panel.querySelector('#lbg-ost-play')?.addEventListener('click', () => ostTogglePlay());
    panel.querySelector('#lbg-ost-prev')?.addEventListener('click', () => ostPlayIndex(ostTrackIdx - 1, true));
    panel.querySelector('#lbg-ost-next')?.addEventListener('click', () => ostPlayIndex(ostTrackIdx + 1, true));
    panel.querySelector('#lbg-ost-muffle')?.addEventListener('click', () => ostToggleMuffle());
    panel.querySelectorAll('[data-ost-idx]').forEach((row) => {
      row.addEventListener('click', () => ostPlayIndex(Number(row.getAttribute('data-ost-idx')), true));
    });
    panel.querySelectorAll('[data-slot-load]').forEach((btn) => {
      btn.addEventListener('click', () => loadProfileSlot(Number(btn.getAttribute('data-slot-load'))));
    });
    panel.querySelectorAll('[data-slot-save]').forEach((btn) => {
      btn.addEventListener('click', () => saveProfileSlot(Number(btn.getAttribute('data-slot-save'))));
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

    panel.querySelector('#lbg-fx-sidebar')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ sidebarGlow: cfg.sidebarGlow === false }, true);
    });
    panel.querySelector('#lbg-fx-minsidebar')?.addEventListener('click', () => {
      playKeySound('ui');
      const next = cfg.minimalSidebar === false;
      document.documentElement.classList.toggle('ag-lbg-minimal-sidebar', next);
      void savePatch({ minimalSidebar: next }, true);
    });
    panel.querySelector('#lbg-fx-typing')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ typingFx: cfg.typingFx === false }, true);
    });
    panel.querySelector('#lbg-fx-sway')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ hotlineSway: cfg.hotlineSway === false }, true);
    });
    panel.querySelector('#lbg-fx-jitter')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ hmTextJitter: cfg.hmTextJitter === false }, true);
    });
    panel.querySelector('#lbg-fx-underline')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ hotlineUnderline: cfg.hotlineUnderline === false }, true);
    });
    panel.querySelector('#lbg-fx-comp-always')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ composerAlwaysGlow: cfg.composerAlwaysGlow === false }, true);
    });
    panel.querySelector('#lbg-snd-dyn')?.addEventListener('click', () => {
      void savePatch({ dynamicAudio: cfg.dynamicAudio === false }, true);
    });
    panel.querySelector('#lbg-snd-ui')?.addEventListener('click', () => {
      void savePatch({ uiSounds: cfg.uiSounds === false }, true);
    });
    panel.querySelector('#lbg-snd-test')?.addEventListener('click', () => {
      playKeySound('send');
    });

    // Hotline Miami v5 tab bindings
    panel.querySelectorAll('[data-mask]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-mask');
        const m = HOTLINE_MASKS[key];
        if (!m) return;
        void savePatch({
          hmMask: key,
          preset: m.preset,
          soundPack: m.soundPack,
          trailMode: m.trailMode,
          hmScanlines: m.scanlines,
          enabled: true,
        }, true).then(() => {
          triggerVhsSwitch(`MASK: ${m.label}`);
          if (m.selectSfx) playGameSfx(m.selectSfx, 0.78, 1.0, 0);
          if (m.shake >= 0.7) triggerScreenShake(m.shake);
        });
      });
    });
    panel.querySelector('#lbg-hm-combo')?.addEventListener('click', () => { playKeySound('ui'); void savePatch({ hmCombo: cfg.hmCombo === false }, true); });
    panel.querySelector('#lbg-hm-vhs')?.addEventListener('click', () => { playKeySound('ui'); void savePatch({ hmVhs: cfg.hmVhs === false }, true); });
    panel.querySelector('#lbg-hm-stage')?.addEventListener('click', () => { playKeySound('ui'); void savePatch({ hmStageClear: cfg.hmStageClear === false }, true); });
    panel.querySelector('#lbg-hm-pers')?.addEventListener('click', () => { playKeySound('ui'); void savePatch({ mascotPersonality: cfg.mascotPersonality === false }, true); });
    panel.querySelector('#lbg-hm-bpm')?.addEventListener('click', () => { playKeySound('ui'); void savePatch({ hmBpmPulse: cfg.hmBpmPulse === false }, true); });
    panel.querySelector('#lbg-hm-reticle')?.addEventListener('click', () => { playKeySound('ui'); void savePatch({ hmReticle: cfg.hmReticle === false }, true); });
    panel.querySelector('#lbg-hm-shake')?.addEventListener('click', () => { playKeySound('ui'); void savePatch({ hmShake: cfg.hmShake === false }, true); });
    panel.querySelector('#lbg-hm-scan')?.addEventListener('click', () => { playKeySound('ui'); void savePatch({ hmScanlines: !cfg.hmScanlines }, true); });
    panel.querySelector('#lbg-hm-test-stage')?.addEventListener('click', () => { hmLastStageTs = 0; triggerStageClear('FLOOR CLEARED'); });
    panel.querySelector('#lbg-hm-test-vhs')?.addEventListener('click', () => { triggerVhsSwitch('TAPE REWIND'); });
    panel.querySelector('#lbg-hm-test-phone')?.addEventListener('click', () => { playGameSfx('phone', 0.72, 1.0, 0); });

    panel.querySelectorAll('[data-textstyle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playKeySound('ui');
        void savePatch({ textStyle: btn.getAttribute('data-textstyle'), enabled: true }, true);
      });
    });

    panel.querySelectorAll('[data-trail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playKeySound('ui');
        void savePatch({ trailMode: btn.getAttribute('data-trail'), enabled: true }, true);
      });
    });

    panel.querySelectorAll('[data-sound]').forEach((btn) => {
      btn.addEventListener('click', () => {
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
      btn.addEventListener('click', () => {
        playKeySound('ui');
        void savePatch({ mode: btn.getAttribute('data-mode'), enabled: true }, true);
      });
    });

    panel.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playKeySound('ui');
        const nextPreset = btn.getAttribute('data-preset');
        const patch = { preset: nextPreset, enabled: true };
        if (nextPreset === 'hawaii-85') patch.hawaiiEdges = true;
        void savePatch(patch, true);
      });
    });

    const dz = panel.querySelector('#lbg-dropzone');
    if (dz) {
      dz.addEventListener('click', async () => {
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
      row.addEventListener('click', (e) => {
        if (e.target && e.target.getAttribute && e.target.getAttribute('data-del-media')) return;
        const name = row.getAttribute('data-select-media');
        const nextMode = cfg.mode === 'liquid' ? 'hybrid' : cfg.mode;
        void savePatch({ mediaFile: name, mode: nextMode, enabled: true }, true);
      });
    });

    panel.querySelectorAll('[data-del-media]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const res = await api.deleteMedia(btn.getAttribute('data-del-media'));
        if (res && res.state) applyState(res.state, true);
      });
    });

    panel.querySelectorAll('input[type="range"]').forEach((inp) => {
      inp.addEventListener('pointerdown', () => { isDraggingSlider = true; });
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

  // --- Keep Composer Flowing Continuously While Focused / Typing ---
  document.addEventListener('focusin', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.closest('#ag-liquid-bg-studio')) return;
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

  // --- Global Keyboard: Hotkey + Typing FX + Adaptive Sounds ---
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && studioOpen) {
      studioOpen = false;
      const st = document.getElementById(STUDIO_ID);
      if (st) st.classList.remove('open');
      void savePatch({ studioOpen: false }, true);
      return;
    }

    if (e.ctrlKey && e.shiftKey && (e.code === 'KeyH' || e.key.toLowerCase() === 'h' || e.key.toLowerCase() === 'р')) {
      e.preventDefault();
      toggleFocusMode();
      return;
    }

    if (e.ctrlKey && e.altKey && !e.shiftKey && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
      e.preventDefault();
      loadProfileSlot(Number(e.code.slice(-1)));
      return;
    }

    if (e.ctrlKey && e.shiftKey && (e.code === 'KeyB' || e.key.toLowerCase() === 'b' || e.key.toLowerCase() === 'и')) {
      e.preventDefault();
      ensureStudioUi();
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
      return;
    }

    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.closest('#ag-liquid-bg-studio')) return;
    const isEditable = target.tagName === 'TEXTAREA' || target.tagName === 'INPUT' || target.isContentEditable;
    if (!isEditable) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === 'Enter' && !e.shiftKey) {
      playKeySound('send', 'Enter');
      if (currentState && currentState.config && currentState.config.hmMask === 'tony') {
        playKeySound('tony-punch');
      }
      spawnTypingParticles(target, 6, true);
      registerComboHit(true);
      triggerScreenShake(1.0);
      boostBpmPulse(0.55);
      // 180ms glass rim send-pulse + mascot head micro-pop (no forced offsetWidth reflow!)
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
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      playKeySound('back', 'Backspace');
      spawnTypingParticles(target, 2, false);
      boostBpmPulse(0.12);
    } else if (e.key === ' ') {
      playKeySound('space', ' ');
      spawnTypingParticles(target, 4, false);
      registerComboHit(false);
      boostBpmPulse(0.18);
    } else if (e.key.length === 1) {
      playKeySound('key', e.key);
      spawnTypingParticles(target, 3, false);
      registerComboHit(false);
      boostBpmPulse(0.16);
    }
  }, true);

  // --- Vsync-locked Mouse Fluid Trail + Zero-Reflow GPU Parallax (moves outer wrap only, never the blurred img!) ---
  let cachedMediaWrap = null;
  function stepParallax() {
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

  window.addEventListener('mousemove', (e) => {
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    targetParallaxX = ((e.clientX / vw) - 0.5) * -6;
    targetParallaxY = ((e.clientY / vh) - 0.5) * -5;
    if (!parallaxRaf) parallaxRaf = requestAnimationFrame(stepParallax);

    if (prevMouse.x < 0) {
      prevMouse = { x: e.clientX, y: e.clientY };
      return;
    }
    const vx = e.clientX - prevMouse.x;
    const vy = e.clientY - prevMouse.y;
    if (vx * vx + vy * vy > 16) {
      addFluidSplash(e.clientX, e.clientY, vx, vy, 1);
      prevMouse = { x: e.clientX, y: e.clientY };
    }
  }, { passive: true });

  window.addEventListener('mousedown', (e) => {
    addFluidSplash(e.clientX, e.clientY, 0, 0, 1.35);
    if (e.target instanceof HTMLElement && !e.target.closest('#ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts')) {
      spawnClickReticle(e.clientX, e.clientY);
      const sidebarItem = e.target.closest('[data-ag-lbg-item]');
      const newConvBtn = e.target.closest('button');
      if (sidebarItem) {
        const title = (sidebarItem.textContent || '').trim();
        triggerVhsSwitch(title);
        checkAutoProjectProfile(title);
      } else if (newConvBtn && /new conversation/i.test(newConvBtn.textContent || '')) {
        triggerVhsSwitch('NEW SCENE');
      }
    }
    if (studioOpen && e.target instanceof Node) {
      const st = document.getElementById(STUDIO_ID);
      const fab = document.getElementById(FAB_ID);
      const uh = document.getElementById(USAGE_HUD_ID);
      if (st && !st.contains(e.target) && (!fab || !fab.contains(e.target)) && (!uh || !uh.contains(e.target))) {
        studioOpen = false;
        st.classList.remove('open');
        void savePatch({ studioOpen: false }, true);
      }
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    resizeFluidCanvas();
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

  // Code-copy neon glass flash when clicking Copy inside any .md-code-surface or code card
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    const btn = t.closest('button');
    if (!btn) return;
    const card = btn.closest('.md-code-surface, [data-ag-lbg-code-card="1"]');
    if (!card) return;
    playKeySound('ui');
    card.classList.remove('ag-lbg-copy-flash');
    void card.offsetWidth;
    card.classList.add('ag-lbg-copy-flash');
    setTimeout(() => card.classList.remove('ag-lbg-copy-flash'), 480);
  }, true);

  // 144Hz throttled scroll scanner + rAF-batched GPU chat scroll-progress laser
  let lastScrollScanTs = 0;
  let scrollProgressRaf = 0;
  window.addEventListener('scroll', (e) => {
    hideActionTooltip();
    const tgt = e.target;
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
        scanSidebarSections();
        scanChatTypography();
      } catch {}
    });
  }, { passive: true, capture: true });

  // Prevent stuck drag/scrub flags when focus is lost or DOM redraws mid-drag
  const resetTransientDragFlags = () => {
    ostScrubbing = false;
    isDraggingSlider = false;
  };
  window.addEventListener('blur', resetTransientDragFlags);
  window.addEventListener('pointerup', resetTransientDragFlags, { passive: true });
  window.addEventListener('pointercancel', resetTransientDragFlags, { passive: true });

  // Zero idle CPU/GPU when Antigravity is minimized or hidden
  document.addEventListener('visibilitychange', () => {
    document.documentElement.classList.toggle('ag-lbg-paused', document.hidden);
    if (!document.hidden) {
      if (ostPlaying) startAudioVisualizer();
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
    const cfg = currentState && currentState.config;
    const revealEnabled = Boolean(cfg && cfg.enabled && (cfg.textStyle || 'hotline') !== 'clean');

    for (const m of mutations) {
      const tgt = m.target;
      if (tgt instanceof HTMLElement && (
        tgt.isContentEditable ||
        tgt.tagName === 'TEXTAREA' ||
        tgt.closest('[contenteditable="true"], textarea, #ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-lbg-inline-quota, #ag-lbg-answering, #ag-lbg-tag-editor, #ag-lbg-tag-filter, #ag-lbg-island-menu, #ag-lbg-act-tip, #ag-lbg-toast, #ag-lbg-scan-beam, #ag-lbg-blank-guard, #ag-lbg-audio-edge, #ag-lbg-scroll-progress, #ag-usage-monitor-capsule, #ag-usage-monitor-portal')
      )) {
        continue;
      }
      if (tgt.nodeType === 3 && tgt.parentElement && tgt.parentElement.closest('[contenteditable="true"], textarea')) {
        continue;
      }
      relevant = true;
      for (const node of m.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        if (node.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-lbg-inline-quota, #ag-lbg-answering, #ag-lbg-tag-editor, #ag-lbg-tag-filter, #ag-lbg-island-menu, #ag-lbg-act-tip, #ag-lbg-toast, #ag-lbg-scan-beam, #ag-lbg-blank-guard, #ag-lbg-audio-edge, #ag-lbg-scroll-progress, #ag-usage-monitor-capsule, #ag-usage-monitor-portal')) continue;
        const stAttr = node.getAttribute('style') || '';
        const roleAttr = node.getAttribute('role') || '';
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
        if (revealEnabled && node.matches && node.matches('p, li, pre, blockquote, h1, h2, h3') && !node.closest('aside, nav, header, [role="menu"], [role="tooltip"], [data-ag-lbg-popover], [data-ag-lbg-item]')) {
          const r = node.getBoundingClientRect();
          if (r.left >= 200) {
            node.classList.add('ag-lbg-reveal');
            if (node.tagName === 'PRE') {
              node.setAttribute('data-ag-lbg-code', '1');
            } else {
              node.setAttribute('data-ag-lbg-chat-text', '1');
              if (node.tagName === 'H1' || node.tagName === 'H2' || node.tagName === 'H3') {
                node.setAttribute('data-ag-lbg-heading', node.tagName.slice(1));
                ensureHeading3DLayer(node);
              }
            }
          }
        }
      }
    }
    if (addedFloating) schedulePopovers();
    if (relevant) scheduleScan(480);
  });

  // --- Chat Composer Draft Auto-Save & Auto-Restore across Hot-Reloads ---
  const DRAFT_STORAGE_KEY = 'ag_lbg_chat_draft_v1';
  let draftSaveTimer = 0;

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

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.altKey) {
        const t = e.target;
        if (t instanceof HTMLElement && (t.isContentEditable || t.tagName === 'TEXTAREA') && !t.closest('#ag-liquid-bg-studio')) {
          setTimeout(clearComposerDraft, 80);
        }
      }
    }, true);

    window.addEventListener('beforeunload', () => {
      persistComposerDraftNow();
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
          const ok = document.execCommand && document.execCommand('insertText', false, parsed.text);
          if (!ok || !readDraftFromEl(el).trim()) {
            el.textContent = parsed.text;
            el.dispatchEvent(new InputEvent('input', { bubbles: true, data: parsed.text, inputType: 'insertText' }));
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
    const m = HOTLINE_MASKS[nextKey];
    if (!m) return;
    void savePatch({
      hmMask: nextKey,
      preset: m.preset,
      trailMode: m.trailMode,
      enabled: true,
    }, true).then(() => {
      triggerVhsSwitch(`ROULETTE: ${m.label}`);
      if (m.selectSfx) playGameSfx(m.selectSfx, 0.55, 1.0, 0);
      showMascotWhisper(`РУЛЕТКА: ${m.label.toUpperCase()}`, 2600);
      if (ostPlaying) {
        const tracks = getOstTracks();
        if (tracks.length > 1) ostPlayIndex(Math.floor(Math.random() * tracks.length), true);
      }
    });
  }

  function showAnsweringMachineMessage() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.focusMode || cfg.answeringMachineEnabled === false || document.hidden) return;
    let el = document.getElementById('ag-lbg-answering');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ag-lbg-answering';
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
      `«Напоминалка с автоответчика: правый клик по метке чата даёт свой цвет и имя.»`,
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
    });

    // 2. Mascot Personality (Backspace streak sassy reaction + prompt counter)
    const bsQuips = ['Передумал?', 'Стирай, бумага стерпит', 'Минус абзац — и ладно', 'Слова кончились?', 'Начинаем с чистого листа'];
    document.addEventListener('keydown', (e) => {
      lastUserActivityTs = Date.now();
      document.documentElement.classList.remove('ag-lbg-afk-drift');
      const cfg = currentState && currentState.config;
      if (!cfg || !cfg.enabled) return;
      if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.altKey) {
        const t = e.target;
        if (t instanceof HTMLElement && (t.isContentEditable || t.tagName === 'TEXTAREA') && !t.closest('#ag-liquid-bg-studio')) {
          sessionPromptCount++;
        }
      }
      if (e.key === 'Backspace' && cfg.mascotPersonality !== false && !cfg.focusMode) {
        const now = Date.now();
        bsStreak = (now - bsLastTs < 420) ? (bsStreak + 1) : 1;
        bsLastTs = now;
        if (bsStreak === 11) {
          bsStreak = 0;
          const fab = document.getElementById(FAB_ID);
          if (fab) {
            fab.classList.remove('hm-fab-sassy');
            void fab.offsetWidth;
            fab.classList.add('hm-fab-sassy');
          }
          showMascotWhisper(bsQuips[Math.floor(Math.random() * bsQuips.length)], 2400);
        }
      } else if (e.key !== 'Backspace') {
        bsStreak = 0;
      }
    }, true);

    // 3. AFK Night Drift + Code Glass Glint (zero per-frame getBoundingClientRect!)
    let glintRaf = 0;
    let lastGlintEv = null;
    let lastGlintCard = null;
    let lastGlintRect = null;
    let lastGlintRectTs = 0;
    document.addEventListener('pointermove', (e) => {
      lastUserActivityTs = Date.now();
      if (document.documentElement.classList.contains('ag-lbg-afk-drift')) {
        document.documentElement.classList.remove('ag-lbg-afk-drift');
      }
      const cfg = currentState && currentState.config;
      if (!cfg || !cfg.enabled || cfg.codeGlassGlint === false) return;
      lastGlintEv = e;
      if (glintRaf) return;
      glintRaf = requestAnimationFrame(() => {
        glintRaf = 0;
        const ev = lastGlintEv;
        if (!ev || !(ev.target instanceof HTMLElement)) return;
        const card = ev.target.closest('.md-code-surface, [data-ag-lbg-code-card="1"], [data-ag-lbg-diff-card="1"]');
        if (card instanceof HTMLElement) {
          const now = performance.now();
          if (card !== lastGlintCard || !lastGlintRect || now - lastGlintRectTs > 260) {
            lastGlintCard = card;
            lastGlintRect = card.getBoundingClientRect();
            lastGlintRectTs = now;
          }
          card.style.setProperty('--lbg-cx', `${Math.round(ev.clientX - lastGlintRect.left)}px`);
          card.style.setProperty('--lbg-cy', `${Math.round(ev.clientY - lastGlintRect.top)}px`);
        } else {
          lastGlintCard = null;
        }
      });
    }, { passive: true });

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

  function rectHitsText(left, top, width, height) {
    const ys = [top + height * 0.24, top + height * 0.76];
    const xs = [left + width * 0.14, left + width * 0.5, left + width * 0.86];
    for (const y of ys) {
      for (const x of xs) {
        if (hasReadableTextAtPoint(x, y)) return true;
      }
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

      // Compute widget's true home rectangle before any dodge translation
      const baseL = r.left - curDx;
      const baseT = r.top - curDy;

      if (!rectHitsText(baseL, baseT, r.width, r.height)) {
        resetWidgetDodge(el);
        continue;
      }

      // Text/card is directly underneath! Slide smoothly into the nearest clear margin (right corridor first, then up/down)
      let foundDx = null;
      let foundDy = null;
      const rightEdgeL = vw - r.width - 18;
      const dxRight = Math.max(0, rightEdgeL - baseL);
      const candidates = [
        [dxRight, 0],
        [Math.min(dxRight, Math.max(120, r.width + 24)), 0],
        [dxRight, -54],
        [dxRight, 54],
        [0, -64],
        [0, 64],
      ];
      for (const [dx, dy] of candidates) {
        const nl = baseL + dx;
        const nt = baseT + dy;
        if (nl < 12 || nt < 44 || nl + r.width > vw - 8 || nt + r.height > vh - 12) continue;
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) continue;
        if (!rectHitsText(nl, nt, r.width, r.height)) {
          foundDx = Math.round(dx);
          foundDy = Math.round(dy);
          break;
        }
      }

      if (foundDx !== null && foundDy !== null) {
        el.style.setProperty('--lbg-dodge-x', `${foundDx}px`);
        el.style.setProperty('--lbg-dodge-y', `${foundDy}px`);
        el.classList.remove('lbg-dodge-ghost');
      } else {
        // No free side lane — smoothly fade into translucent ghost so text reads right through!
        el.style.setProperty('--lbg-dodge-x', '0px');
        el.style.setProperty('--lbg-dodge-y', '0px');
        el.classList.add('lbg-dodge-ghost');
      }
    }
  }

  // --- Dynamic Island Hover Account Switcher & Blank-Screen Recovery Guard (v3.1.0) ---
  let islandMenuCloseTimer = 0;
  let islandMenuAccounts = [];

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

  function positionIslandMenu() {
    const menu = document.getElementById('ag-lbg-island-menu');
    const fab = document.getElementById(FAB_ID);
    if (!menu || !fab) return;
    const r = fab.getBoundingClientRect();
    const mw = 308;
    const left = Math.max(10, Math.min(window.innerWidth - mw - 10, Math.round(r.left + r.width * 0.5 - mw * 0.5)));
    const top = Math.min(window.innerHeight - 240, Math.round(r.bottom + 8));
    menu.style.left = `${left}px`;
    menu.style.top = `${Math.max(38, top)}px`;
  }

  function renderIslandAccountMenu() {
    const menu = document.getElementById('ag-lbg-island-menu');
    if (!menu) return;
    const list = Array.isArray(islandMenuAccounts) ? islandMenuAccounts : [];
    const cardsHtml = list.length === 0
      ? `<div style="font-size:11px;opacity:0.65;padding:6px 2px;">Нажми «Сохранить», чтобы добавить текущий аккаунт в сейф.</div>`
      : list.map((a) => {
          const q = a.quotas || {};
          const nowMs = Date.now();
          const r5Passed = q.reset5h && Number.isFinite(Date.parse(q.reset5h)) && Date.parse(q.reset5h) <= nowMs;
          const rWPassed = q.resetWk && Number.isFinite(Date.parse(q.resetWk)) && Date.parse(q.resetWk) <= nowMs;
          const p5 = r5Passed ? 100 : (q.gem5h != null ? Number(q.gem5h) : null);
          const pW = rWPassed ? 100 : (q.gemWk != null ? Number(q.gemWk) : null);
          const c5 = r5Passed ? 'ready' : (p5 == null ? 'ok' : (p5 <= 20 ? 'low' : p5 <= 45 ? 'mid' : 'ok'));
          const cW = rWPassed ? 'ready' : (pW == null ? 'ok' : (pW <= 20 ? 'low' : pW <= 45 ? 'mid' : 'ok'));
          const r5Txt = q.reset5h ? fmtResetLeft(q.reset5h) : '';
          const p5Label = p5 != null ? `${p5}%${r5Txt ? ` · ${r5Txt}` : ''}` : '--%';
          const pWLabel = pW != null ? `${pW}%` : '--%';
          return `
            <div class="lbg-im-card ${a.isActive ? 'active' : ''}" data-acc-switch="${escHtml(a.id)}" title="${a.isActive ? 'Текущий аккаунт' : (a.hasSnapshot ? 'Клик — переключиться в 1 клик (без браузера)' : 'Нет снапшота — войди в него 1 раз')}">
              ${!a.isActive ? `<button type="button" class="lbg-im-del" data-acc-del="${escHtml(a.id)}" title="Удалить из списка">&times;</button>` : ''}
              <div class="lbg-im-top">
                <span class="lbg-im-name">${escHtml(a.name || 'Account')}</span>
                ${a.isActive
                  ? '<span class="lbg-im-badge">АКТИВЕН</span>'
                  : (a.hasSnapshot
                    ? `<span class="lbg-im-time">${escHtml(fmtAgoRu(a.lastSeenAt))}</span>`
                    : '<span class="lbg-im-badge pending">ВОЙДИ 1 РАЗ</span>')}
              </div>
              ${a.email ? `<div class="lbg-im-email">${escHtml(a.email)}</div>` : ''}
              <div class="lbg-im-quotas">
                <span class="lbg-im-q">
                  <span class="lbg-im-qrow"><span class="lbg-im-qlbl">5h</span><span class="lbg-im-qval ${c5}">${escHtml(p5Label)}</span></span>
                  <span class="lbg-im-qbar ${c5}"><i style="width:${p5 != null ? Math.max(4, Math.min(100, p5)) : 0}%;"></i></span>
                </span>
                <span class="lbg-im-q">
                  <span class="lbg-im-qrow"><span class="lbg-im-qlbl">wk</span><span class="lbg-im-qval ${cW}">${escHtml(pWLabel)}</span></span>
                  <span class="lbg-im-qbar ${cW}"><i style="width:${pW != null ? Math.max(4, Math.min(100, pW)) : 0}%;"></i></span>
                </span>
              </div>
            </div>
          `;
        }).join('');

    menu.innerHTML = `
      <div class="lbg-im-head">
        <span class="lbg-im-title">АККАУНТЫ</span>
        <span style="display:inline-flex;gap:5px;align-items:center;">
          <button type="button" class="lbg-im-save" id="lbg-im-add" title="Добавить ещё аккаунт (текущий сохранится в сейф без отзыва токена)">+ Акк</button>
          <button type="button" class="lbg-im-save" id="lbg-im-save" title="Обновить снапшот и квоты сейчас">&#8635;</button>
        </span>
      </div>
      <div class="lbg-im-list">${cardsHtml}</div>
    `;
    let accountOpBusy = false;
    const setMenuBusy = (busy) => {
      accountOpBusy = busy;
      menu.querySelectorAll('button, [data-acc-switch]').forEach((el) => {
        el.style.pointerEvents = busy ? 'none' : '';
        el.style.opacity = busy ? '0.6' : '';
      });
    };
    menu.querySelector('#lbg-im-add')?.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (accountOpBusy) return;
      playKeySound('ui');
      if (typeof api.addNewAccount !== 'function') { showToast('Обнови app.asar через reapply.ps1'); return; }
      setMenuBusy(true);
      try {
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
    menu.querySelector('#lbg-im-save')?.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (accountOpBusy) return;
      playKeySound('ui');
      if (typeof api.saveCurrentAccount !== 'function') { showToast('Обнови app.asar через reapply.ps1'); return; }
      setMenuBusy(true);
      try {
        const res = await api.saveCurrentAccount();
        if (res && res.accounts) islandMenuAccounts = res.accounts;
        renderIslandAccountMenu();
        if (res && res.ok) {
          showToast('Снапшот аккаунта сохранён в сейф');
        } else {
          showToast(`Ошибка: ${(res && res.error) || 'не удалось сохранить'}`);
        }
      } catch (err) {
        showToast(`Ошибка: ${String(err && err.message ? err.message : err)}`);
      } finally {
        setMenuBusy(false);
      }
    });
    menu.querySelectorAll('[data-acc-del]').forEach((b) => {
      b.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (accountOpBusy) return;
        playKeySound('ui');
        const id = b.getAttribute('data-acc-del');
        if (typeof api.deleteAccount !== 'function') return;
        setMenuBusy(true);
        try {
          const delRes = await api.deleteAccount(id);
          if (!delRes || !delRes.ok) {
            showToast(`Не удалось удалить: ${(delRes && delRes.error) || 'ошибка'}`);
          } else {
            const next = await api.getAccounts();
            if (next && next.ok) islandMenuAccounts = next.accounts || [];
            renderIslandAccountMenu();
            showToast('Аккаунт удалён из сейфа');
          }
        } catch (err) {
          showToast(`Ошибка удаления: ${String(err && err.message ? err.message : err)}`);
        } finally {
          setMenuBusy(false);
        }
      });
    });
    menu.querySelectorAll('[data-acc-switch]').forEach((card) => {
      card.addEventListener('click', async (e) => {
        if (e.target instanceof HTMLElement && e.target.closest('[data-acc-del]')) return;
        if (card.classList.contains('active') || accountOpBusy) return;
        e.stopPropagation();
        playKeySound('ui');
        const id = card.getAttribute('data-acc-switch');
        if (typeof api.switchAccount !== 'function') return;
        setMenuBusy(true);
        try {
          const res = await api.switchAccount(id);
          if (res && res.ok) {
            showToast('Переключаю аккаунт — перезапускаю Antigravity...');
          } else {
            showToast(`Не удалось переключить: ${(res && res.error) || 'ошибка'}`);
            setMenuBusy(false);
          }
        } catch (err) {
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

    let openReqSeq = 0;
    const openMenu = async () => {
      clearTimeout(islandMenuCloseTimer);
      if (fab.classList.contains('dragging') || studioOpen) return;
      if (typeof api.getAccounts !== 'function') return;
      const mySeq = ++openReqSeq;
      if (islandMenuAccounts.length > 0 || menu.innerHTML.trim()) {
        positionIslandMenu();
        menu.classList.add('open');
      }
      try {
        const res = await api.getAccounts();
        if (mySeq !== openReqSeq) return;
        if (res && res.ok) {
          islandMenuAccounts = res.accounts || [];
          renderIslandAccountMenu();
          positionIslandMenu();
          menu.classList.add('open');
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
          if (res.switchNotice && res.switchNotice.message) {
            showToast(res.switchNotice.message);
          }
        }
      }).catch(() => {});
    }
    const scheduleClose = () => {
      clearTimeout(islandMenuCloseTimer);
      islandMenuCloseTimer = setTimeout(() => menu.classList.remove('open'), 260);
    };

    fab.addEventListener('mouseenter', () => { void openMenu(); });
    fab.addEventListener('mouseleave', scheduleClose);
    menu.addEventListener('mouseenter', () => clearTimeout(islandMenuCloseTimer));
    menu.addEventListener('mouseleave', scheduleClose);
  }

  let islandSmartCenterRaf = 0;
  let lastIslandSmartCx = -1;

  function updateIslandSmartCenter() {
    islandSmartCenterRaf = 0;
    const fab = document.getElementById(FAB_ID);
    if (!fab || !fab.classList.contains('island-mode')) return;
    if (fab.classList.contains('island-moved') || fab.classList.contains('dragging')) return;

    const vw = window.innerWidth || 1280;
    let sidebarRight = 0;
    const sidebarCands = document.querySelectorAll('aside, nav');
    for (const el of sidebarCands) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-studio, #ag-lbg-island-menu')) continue;
      const r = el.getBoundingClientRect();
      if (r.left <= 16 && r.width >= 70 && r.width <= vw * 0.45 && r.height >= 240) {
        if (r.right > sidebarRight) sidebarRight = r.right;
      }
    }

    // Also inspect if an active chat view is visible on screen
    const hasChatArea = Boolean(
      document.querySelector('[data-testid="conversation-view"], [data-testid="agent-response"], [contenteditable="true"]')
    );

    // When sidebar is collapsed (sidebarRight === 0) or outside a chat -> true window center (vw / 2)
    // When sidebar is open inside a chat -> smooth center of the chat viewport right of sidebar
    let targetCx = vw * 0.5;
    if (sidebarRight > 40 && hasChatArea) {
      targetCx = sidebarRight + (vw - sidebarRight) * 0.5;
    }

    const fabW = Math.max(192, fab.offsetWidth || 204);
    const minCx = (sidebarRight > 40 ? sidebarRight + fabW * 0.5 + 16 : fabW * 0.5 + 64);
    const maxCx = vw - 148 - fabW * 0.5;
    if (maxCx > minCx) {
      targetCx = Math.max(minCx, Math.min(maxCx, targetCx));
    } else {
      targetCx = vw * 0.5;
    }

    const rounded = Math.round(targetCx);
    if (Math.abs(rounded - lastIslandSmartCx) >= 2) {
      lastIslandSmartCx = rounded;
      fab.style.setProperty('--lbg-island-cx', `${rounded}px`);
      const menu = document.getElementById('ag-lbg-island-menu');
      if (menu && menu.classList.contains('open')) {
        setTimeout(positionIslandMenu, 180);
      }
    }
  }

  function scheduleIslandSmartCenter() {
    if (islandSmartCenterRaf) return;
    islandSmartCenterRaf = requestAnimationFrame(updateIslandSmartCenter);
  }

  function initIslandSmartCenter() {
    scheduleIslandSmartCenter();
    window.addEventListener('resize', scheduleIslandSmartCenter, { passive: true });
    window.addEventListener('focus', scheduleIslandSmartCenter, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) scheduleIslandSmartCenter();
    });
    if (typeof ResizeObserver === 'function') {
      try {
        const ro = new ResizeObserver(() => scheduleIslandSmartCenter());
        ro.observe(document.body);
        const attachSidebarObs = () => {
          document.querySelectorAll('aside, nav, main').forEach((n) => {
            if (n instanceof HTMLElement && !n.dataset.lbgCenterObs) {
              n.dataset.lbgCenterObs = '1';
              ro.observe(n);
            }
          });
        };
        attachSidebarObs();
        const mo = new MutationObserver(() => {
          attachSidebarObs();
          scheduleIslandSmartCenter();
        });
        mo.observe(document.body, { childList: true, subtree: false });
      } catch {}
    }
  }

  function startBlankScreenGuard() {
    let blankTicks = 0;
    setInterval(() => {
      if (document.hidden) return;
      let hasUi = Boolean(
        document.querySelector('aside, nav, main, [data-testid="conversation-view"], [contenteditable="true"], textarea')
      );
      // Do NOT false-trigger on Antigravity login / onboarding / welcome screens!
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
        return;
      }
      blankTicks++;
      if (blankTicks >= 3 && !existing) {
        const g = document.createElement('div');
        g.id = 'ag-lbg-blank-guard';
        g.innerHTML = `<span>Интерфейс Antigravity отвалился</span><button type="button" id="ag-lbg-bg-recover">Восстановить</button>`;
        g.querySelector('#ag-lbg-bg-recover')?.addEventListener('click', () => window.location.reload());
        document.body.appendChild(g);
      }
    }, 1800);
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
    preloadGameSfx();
    try {
      const state = await api.getState();
      if (state) applyState(state, true);
    } catch (err) {
      console.error('[LiquidBG] initial getState failed:', err);
    }
    api.onStateChanged((next) => applyState(next, !isDraggingSlider));
    if (typeof api.onUpdateStatus === 'function') {
      api.onUpdateStatus((st) => {
        updateStatus = st;
        renderUsageHud();
        if (studioOpen) renderStudio();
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
        if (studioOpen) renderStudio();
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
    startBlankScreenGuard();
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(scheduleScan, 300);
    setTimeout(scheduleScan, 1200);
  }

  void boot();
})();
