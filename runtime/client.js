(() => {
  if (window.__agLiquidBgClientActive) return;
  window.__agLiquidBgClientActive = true;
  window.__AG_LIQUID_BG_VER__ = '2.3.0';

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
    const pack = cfg.soundPack || 'velvet';
    if (pack === 'off') return;
    const vol = Math.max(0, Math.min(1, Number(cfg.soundVolume ?? 0.24)));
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

    if (fluidPuffs.length > 24) {
      fluidPuffs.splice(0, fluidPuffs.length - 24);
    }
  }

  function stepFluidCanvas() {
    fluidRafId = 0;
    if (!fluidCtx || !fluidCanvas) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || (cfg.trailMode || 'fluid') === 'off') {
      if (fluidPuffs.length > 0) {
        fluidPuffs.length = 0;
      }
      fluidCtx.clearRect(0, 0, fluidCanvas.width, fluidCanvas.height);
      return;
    }

    fluidPhase += 0.018 * Number(cfg.animSpeed ?? 1.0);
    const decay = Math.max(0.02, Math.min(0.14, Number(cfg.trailDecay ?? 0.048)));

    fluidCtx.globalCompositeOperation = 'destination-out';
    fluidCtx.fillStyle = `rgba(0, 0, 0, ${decay.toFixed(3)})`;
    fluidCtx.fillRect(0, 0, fluidCanvas.width, fluidCanvas.height);

    if (fluidPuffs.length === 0) {
      fluidIdleFrames++;
      if (fluidIdleFrames > 35) {
        fluidCtx.clearRect(0, 0, fluidCanvas.width, fluidCanvas.height);
        return;
      }
      fluidRafId = requestAnimationFrame(stepFluidCanvas);
      return;
    }
    fluidIdleFrames = 0;

    // Use source-over instead of additive 'lighter' so neon colors NEVER blow out to blinding white!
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
        p.alpha *= (1 - decay * 1.15);
      } else {
        p.r += (p.maxR - p.r) * 0.065;
        p.alpha *= (1 - decay * 1.2);
      }

      if (p.alpha < 0.01) {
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
    const composer = findOuterComposerCard(el);
    if (!composer) return;
    if (activeComposerEl && activeComposerEl !== composer) {
      activeComposerEl.classList.remove('ag-lbg-composer-card', 'ag-lbg-composer-focused', 'ag-lbg-composer-typing');
    }
    activeComposerEl = composer;
    composer.classList.add('ag-lbg-composer-card', 'ag-lbg-composer-focused');
    if (typingBoost) {
      composer.classList.add('ag-lbg-composer-typing');
      clearTimeout(typingCoolTimer);
      typingCoolTimer = setTimeout(() => {
        if (activeComposerEl) activeComposerEl.classList.remove('ag-lbg-composer-typing');
      }, 1800);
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

    for (let i = 0; i < count; i++) {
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

  // --- Hotline Miami v5 Interactive FX Engines ---
  function triggerScreenShake(power = 0.6) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.hmShake === false) return;
    const maskDef = HOTLINE_MASKS[cfg.hmMask || 'richard'];
    const mult = maskDef ? maskDef.shake : 0.5;
    const finalPower = power * mult;
    if (finalPower <= 0.05) return;

    const px = Math.min(2.6, Math.max(0.8, finalPower * 2.2));
    document.documentElement.style.setProperty('--lbg-shake-px', `${px.toFixed(1)}px`);
    document.documentElement.classList.remove('ag-lbg-shaking');
    void document.documentElement.offsetWidth;
    document.documentElement.classList.add('ag-lbg-shaking');
    setTimeout(() => document.documentElement.classList.remove('ag-lbg-shaking'), 190);
  }

  function boostBpmPulse(amount = 0.22) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.hmBpmPulse === false) return;
    bpmEnergy = Math.min(1, bpmEnergy + amount);
    if (!bpmRaf) {
      const tick = () => {
        bpmEnergy *= 0.945;
        if (bpmEnergy < 0.01) {
          bpmEnergy = 0;
          document.documentElement.style.setProperty('--lbg-bpm-boost', '0');
          bpmRaf = 0;
          return;
        }
        document.documentElement.style.setProperty('--lbg-bpm-boost', bpmEnergy.toFixed(3));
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
      fab.classList.toggle('compact', !showName);
      const avatarHtml = maskSrc
        ? `<img src="${maskSrc}" alt="${maskKey}" class="hm-fab-mask" />`
        : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18"/></svg>`;
      const subText = isFocus ? 'FOCUS' : (ostPlaying ? 'OST LIVE' : (isBusy ? 'AI ACTIVE' : (maskDef ? maskDef.label : 'MIAMI')));
      const dotCls = isFocus ? 'focus' : (isBusy ? 'busy' : '');
      fab.innerHTML = `
        <span class="hm-fab-avatar">${avatarHtml}<span class="hm-fab-dot ${dotCls}"></span></span>
        <span class="hm-fab-meta">
          <span class="hm-fab-user">${escHtml(accName)}</span>
          <span class="hm-fab-sub">${escHtml(subText)}</span>
        </span>
        <span class="hm-fab-quick">
          <button class="hm-fab-qbtn ${ostPlaying ? 'on' : ''}" data-qact="ost" title="OST Play/Pause">
            ${ostPlaying
              ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>'
              : '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
          </button>
          <button class="hm-fab-qbtn ${isFocus ? 'on' : ''}" data-qact="focus" title="Focus Mode (Ctrl+Shift+H)">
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
        <div class="hm-stage-row">
          <div class="hm-stage-main">STAGE CLEAR</div>
          ${goSrc ? `<img src="${goSrc}" class="hm-go-arrow" alt="GO!" />` : ''}
        </div>
        <div class="hm-stage-sub" id="ag-hm-stage-sub">RANK S &bull; FLOOR CLEARED</div>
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
    sub.textContent = detail ? `RANK ${rank} \u2022 ${detail.toUpperCase()}` : `RANK ${rank} \u2022 FLOOR CLEARED`;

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
    const step = () => {
      ostVisRaf = 0;
      const cfg = currentState && currentState.config;
      if (!ostPlaying || !ostAnalyser || document.hidden || !cfg || !cfg.enabled) {
        document.documentElement.style.setProperty('--lbg-bass', '0');
        document.documentElement.style.setProperty('--lbg-mid', '0');
        document.documentElement.style.setProperty('--lbg-high', '0');
        document.documentElement.style.setProperty('--lbg-music-hue', '0deg');
        return;
      }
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
        document.documentElement.style.setProperty('--lbg-bass', bass.toFixed(3));
        document.documentElement.style.setProperty('--lbg-mid', mid.toFixed(3));
        document.documentElement.style.setProperty('--lbg-high', high.toFixed(3));
        const hue = ((mid - high) * 28).toFixed(1);
        document.documentElement.style.setProperty('--lbg-music-hue', `${hue}deg`);

        // Organic bass kick bloom on background fluid canvas
        const now = performance.now();
        if (bass > 0.62 && now - lastBeatSplashTs > 460 && (cfg.trailMode || 'fluid') !== 'off') {
          lastBeatSplashTs = now;
          const vw = window.innerWidth || 1280;
          const vh = window.innerHeight || 800;
          addFluidSplash(vw * (0.2 + Math.random() * 0.6), vh * (0.2 + Math.random() * 0.6), (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 14, 1.25);
        }
      }

      // Live 12-bar spectrum inside floating Spotify mini-player
      const mp = document.getElementById(MINI_PLAYER_ID);
      if (mp && mp.classList.contains('visible')) {
        const bars = mp.querySelectorAll('.lbg-eq-bar');
        bars.forEach((bar, idx) => {
          const bin = Math.min(ostFreqData.length - 1, Math.floor(idx * 2.6));
          const val = (ostFreqData[bin] || 0) / 255;
          bar.style.transform = `scaleY(${Math.max(0.14, val).toFixed(2)})`;
        });
        const fill = mp.querySelector('#lbg-mp-fill');
        const curEl = mp.querySelector('#lbg-mp-cur');
        const durEl = mp.querySelector('#lbg-mp-dur');
        if (ostAudioEl && ostAudioEl.duration > 0) {
          const pct = (ostAudioEl.currentTime / ostAudioEl.duration) * 100;
          if (fill) fill.style.width = `${Math.min(100, pct).toFixed(1)}%`;
          if (curEl) curEl.textContent = fmtClock(ostAudioEl.currentTime);
          if (durEl) durEl.textContent = fmtClock(ostAudioEl.duration);
        }
      }

      ostVisRaf = requestAnimationFrame(step);
    };
    ostVisRaf = requestAnimationFrame(step);
  }

  function ensureOstAudio() {
    if (!ostAudioEl) {
      ostAudioEl = document.createElement('audio');
      ostAudioEl.crossOrigin = 'anonymous';
      ostAudioEl.preload = 'none';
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
      ostFilterNode.frequency.setTargetAtTime(ostMuffled ? 520 : 20000, ctx.currentTime, 0.08);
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

      html.ag-lbg-enabled [data-ag-lbg-surface="clear"] {
        background-color: transparent !important;
        background-image: none !important;
      }

      /* Compact left sidebar ONLY gets backdrop-filter (capped 12px = 144Hz GPU budget!) */
      html.ag-lbg-enabled [data-ag-lbg-surface="panel"] {
        background-color: rgba(var(--ag-lbg-rgb, 16, 18, 26), var(--lbg-surface-opacity)) !important;
        backdrop-filter: blur(min(var(--lbg-glass-blur), 12px)) saturate(min(var(--lbg-glass-sat), 1.55)) !important;
        -webkit-backdrop-filter: blur(min(var(--lbg-glass-blur), 12px)) saturate(min(var(--lbg-glass-sat), 1.55)) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09);
      }

      /* Secondary panes & inner cards: crisp frosted tint with ZERO stacked backdrop-filter = locked 144fps! */
      html.ag-lbg-enabled [data-ag-lbg-surface="subtle"] {
        background-color: rgba(var(--ag-lbg-rgb, 18, 20, 28), calc(var(--lbg-surface-opacity) * 0.62)) !important;
        border: 1px solid rgba(255, 255, 255, 0.08) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
      }

      /* REAL Chat & Composer Font Scaling (14px - 26px) + Dynamic Living Readability */
      html.ag-lbg-enabled [data-ag-lbg-chat-text="1"],
      html.ag-lbg-enabled main p,
      html.ag-lbg-enabled main li,
      html.ag-lbg-enabled main blockquote,
      html.ag-lbg-enabled article p,
      html.ag-lbg-enabled article li,
      html.ag-lbg-enabled [class*="prose"] p,
      html.ag-lbg-enabled [class*="prose"] li,
      html.ag-lbg-enabled [class*="markdown"] p,
      html.ag-lbg-enabled [class*="markdown"] li,
      html.ag-lbg-enabled textarea,
      html.ag-lbg-enabled [contenteditable="true"] {
        font-size: var(--lbg-chat-font) !important;
        line-height: 1.62 !important;
        letter-spacing: 0.01em;
        color: rgba(244, 247, 255, 0.96);
        text-shadow: 0 1px 8px rgba(0, 0, 0, 0.82), 0 0 2px rgba(0, 0, 0, 0.9);
        transition: text-shadow 0.25s ease, color 0.25s ease, border-color 0.25s ease;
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
        background: linear-gradient(135deg, rgba(0, 245, 255, 0.14), rgba(255, 42, 133, 0.14)) !important;
        border: 1px solid rgba(255, 255, 255, 0.20) !important;
        border-radius: 8px !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
        transition: background-color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease !important;
      }
      html.ag-lbg-enabled [data-testid="changed-files-card-review"]:hover,
      html.ag-lbg-enabled .files-changed-header button:hover,
      html.ag-lbg-enabled [data-ag-lbg-diff-card="1"] button:hover {
        background: linear-gradient(135deg, rgba(0, 245, 255, 0.26), rgba(255, 42, 133, 0.26)) !important;
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 65%, #fff) !important;
        box-shadow: 0 0 12px color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, transparent) !important;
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
      html.ag-lbg-enabled.ag-lbg-txt-hotline li[data-ag-lbg-chat-text="1"] {
        padding-left: 6px;
      }

      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] {
        color: #f6f8ff !important;
        text-shadow:
          0 1px 0 rgba(20, 6, 36, 0.72),
          0 2px 10px rgba(0, 0, 0, 0.88);
      }

      /* Outer heading keeps a rock-solid stationary neon laser bar (::after) that never tilts or wobbles! */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading] {
        position: relative !important;
        display: inline-block !important;
        margin: 6px 2px 10px 2px;
        padding: 0 6px 8px 1px;
        background: none !important;
        background-image: none !important;
        animation: none !important;
        transform: none !important;
        perspective: 620px;
      }

      /* Stationary dynamic Miami laser underline (pure GPU transform/opacity pulse, stays 100% level!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading]::after {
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
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading]::before {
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
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d::before,
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d::after {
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
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d::before {
        color: #2b0a4d;
        -webkit-text-fill-color: #2b0a4d;
        transform: translate3d(3px, 4px, -16px);
        text-shadow: 2px 3px 0 #120422, 0 8px 16px rgba(0, 0, 0, 0.85);
        z-index: -2;
      }
      /* Mid magenta-violet 3D bevel layer */
      html.ag-lbg-enabled.ag-lbg-txt-hotline .ag-lbg-h3d::after {
        color: #c026d3;
        -webkit-text-fill-color: #c026d3;
        transform: translate3d(1.5px, 2px, -8px);
        text-shadow: 1px 1px 0 #7e22ce;
        z-index: -1;
      }

      /* Pure GPU-composited 3D perspective float (ONLY transform — zero text-shadow repaint = locked 144fps!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway .ag-lbg-h3d {
        animation: agLbgReal3DFloat 5.6s ease-in-out infinite;
      }
      @keyframes agLbgReal3DFloat {
        0%, 100% { transform: rotateX(10deg) rotateY(-9deg) translate3d(0, 0px, 0); }
        50% { transform: rotateX(-6deg) rotateY(9deg) translate3d(0, -2.5px, 8px); }
      }

      /* Bold phrases: crisp sculpted 3D lilac-pink face + deep violet 3D extrusion — ZERO underline, zero animation repaint */
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b {
        display: inline;
        color: #fbe8ff !important;
        -webkit-text-fill-color: #fbe8ff !important;
        font-weight: 800 !important;
        letter-spacing: 0.015em;
        background: none !important;
        background-image: none !important;
        padding: 0 1px;
        -webkit-text-stroke: 0.35px rgba(24, 6, 40, 0.85);
        text-shadow:
          -0.6px -0.6px 0 rgba(126, 249, 255, 0.72),
          0.6px 0.9px 0 #d946ef,
          1.2px 1.8px 0 #9333ea,
          1.8px 2.7px 0 #4c1d95,
          2.4px 3.6px 0 #1a0630;
        transition: color 0.16s ease;
      }
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong:hover,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b:hover {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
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
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] > *,
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] [data-side],
      html.ag-lbg-enabled [data-floating-ui-portal] > div,
      html.ag-lbg-enabled [data-ag-lbg-popover="1"] {
        background: linear-gradient(135deg, rgba(16, 22, 38, 0.56) 0%, rgba(28, 16, 44, 0.62) 100%) !important;
        backdrop-filter: blur(calc(var(--lbg-glass-blur) + 6px)) saturate(1.85) !important;
        -webkit-backdrop-filter: blur(calc(var(--lbg-glass-blur) + 6px)) saturate(1.85) !important;
        border: 1px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 30%, rgba(255, 255, 255, 0.18)) !important;
        box-shadow:
          0 16px 44px rgba(0, 0, 0, 0.52),
          0 0 22px color-mix(in srgb, var(--hm-c2, #00f5ff) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-popover="1"] > *,
      html.ag-lbg-enabled [data-radix-popper-content-wrapper] > * > *,
      html.ag-lbg-enabled [data-floating-ui-portal] > div > * {
        background-color: transparent !important;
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
      #ag-lbg-media-wrap { position: absolute; inset: 0; overflow: hidden; opacity: var(--lbg-media-opacity); transition: opacity 0.3s ease; }
      #ag-lbg-img, #ag-lbg-video {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: none;
        /* Static filter — never recalculate 18px Gaussian blur per frame (144fps GPU lock!) */
        filter: blur(var(--lbg-media-blur)) saturate(var(--lbg-media-sat)) brightness(var(--lbg-media-bright));
        transform: translate3d(var(--lbg-px, 0px), var(--lbg-py, 0px), 0) scale(var(--lbg-media-scale));
        will-change: transform;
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
        opacity: 0.74;
      }
      /* Disabled fullscreen rotating soft-light conic-gradient (saved ~1 full 2560x1440 blend pass per frame!) */
      #ag-lbg-sheen {
        display: none !important;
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
      html.ag-lbg-paused * {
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

      html.ag-lbg-shaking body {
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
        filter: drop-shadow(-1px 0 0 var(--hm-c2, #00f5ff)) drop-shadow(1px 1px 0 var(--hm-c1, #ff2a85)) drop-shadow(0 2px 5px rgba(0, 0, 0, 0.85));
        animation: agLbgMaskBob 4.0s ease-in-out infinite alternate;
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
        animation: agLbgMaskBob 3.4s ease-in-out infinite alternate;
      }
      @keyframes agLbgMaskBob {
        0% { transform: rotate(-2.2deg) translateY(0px); }
        100% { transform: rotate(2.2deg) translateY(-2px); }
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
        top: 56px;
        right: 22px;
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
        left: 0; right: 0;
        height: 22%;
        background: linear-gradient(180deg, transparent, rgba(0, 245, 255, 0.18), rgba(255, 42, 133, 0.24), transparent);
        filter: blur(2px);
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
        0% { top: -24%; }
        100% { top: 112%; }
      }

      /* STAGE CLEAR Banner */
      #ag-lbg-hm-stage {
        position: fixed;
        top: 62px;
        left: 50%;
        z-index: 2147482760;
        pointer-events: none;
        text-align: center;
        opacity: 0;
        transform: translateX(-50%) perspective(500px) rotateX(12deg) rotateZ(-2deg) scale(0.8);
      }
      #ag-lbg-hm-stage.active {
        animation: agLbgStageClear 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .hm-stage-main {
        font-family: "Impact", "Arial Black", system-ui, sans-serif;
        font-size: 34px;
        letter-spacing: 0.12em;
        color: #ffffff;
        text-shadow:
          -2px -1px 0 #00f5ff,
          2px 2px 0 #ff2a85,
          4px 4px 0 #9333ea,
          6px 6px 0 #1e1038,
          0 0 26px rgba(255, 42, 133, 0.85),
          0 0 40px rgba(0, 245, 255, 0.55);
      }
      .hm-stage-sub {
        display: inline-block;
        margin-top: 3px;
        padding: 3px 12px;
        border-radius: 99px;
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.72), rgba(0, 224, 255, 0.72));
        border: 1px solid rgba(255, 255, 255, 0.45);
        font-family: "Consolas", system-ui, sans-serif;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #fff;
        box-shadow: 0 4px 18px rgba(255, 42, 133, 0.45);
      }
      @keyframes agLbgStageClear {
        0% { opacity: 0; transform: translateX(-50%) rotateZ(-2deg) scale(0.88) translateY(-10px); }
        16% { opacity: 1; transform: translateX(-50%) rotateZ(-1.1deg) scale(1.02) translateY(0); }
        52% { opacity: 1; transform: translateX(-50%) rotateZ(1.1deg) scale(1) translateY(-1.5px); }
        84% { opacity: 1; transform: translateX(-50%) rotateZ(-0.6deg) scale(1) translateY(0); }
        100% { opacity: 0; transform: translateX(-50%) rotateZ(0.8deg) scale(0.95) translateY(-6px); }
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
        transition: box-shadow 0.25s ease, border-color 0.25s ease, opacity 0.2s ease, padding 0.22s ease;
        user-select: none; -webkit-app-region: no-drag;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
      }
      #ag-liquid-bg-fab.compact { padding: 5px; width: 46px; justify-content: center; gap: 0; }
      #ag-liquid-bg-fab.dragging { cursor: grabbing; transition: none; box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65), 0 0 28px color-mix(in srgb, var(--hm-c2, #00f5ff) 48%, transparent); }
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
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      }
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
        transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
        user-select: none; -webkit-app-region: no-drag; cursor: grab; box-sizing: border-box;
      }
      #ag-lbg-mini-player.visible { opacity: 1; pointer-events: auto; transform: translateY(0) scale(1); backdrop-filter: blur(14px) saturate(1.6); -webkit-backdrop-filter: blur(14px) saturate(1.6); }
      #ag-lbg-mini-player.dragging { cursor: grabbing; transition: none; }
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
      #ag-lbg-mini-player:hover .lbg-mp-extra, #ag-lbg-mini-player.expanded .lbg-mp-extra { max-height: 82px; opacity: 1; margin-top: 9px; }
      .lbg-mp-scrub { width: 100%; height: 5px; border-radius: 999px; background: rgba(255, 255, 255, 0.14); cursor: pointer; overflow: hidden; margin-bottom: 4px; }
      .lbg-mp-fill { height: 100%; width: 0%; border-radius: 999px; background: linear-gradient(90deg, var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85)); transition: width 0.15s linear; }
      .lbg-mp-times { display: flex; justify-content: space-between; font-size: 9.5px; color: rgba(220, 232, 255, 0.58); margin-bottom: 6px; font-variant-numeric: tabular-nums; }
      .lbg-mp-ctrls { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
      .lbg-mp-btn {
        border: 1px solid rgba(255, 255, 255, 0.12); background: rgba(255, 255, 255, 0.06);
        color: #eef4ff; border-radius: 9px; height: 26px; padding: 0 8px;
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        font-size: 10.5px; font-weight: 600; cursor: pointer;
        transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.12s ease;
      }
      .lbg-mp-btn:hover { background: rgba(255, 255, 255, 0.16); border-color: rgba(255, 255, 255, 0.28); }
      .lbg-mp-btn:active { transform: scale(0.94); }
      .lbg-mp-btn.on { border-color: var(--hm-c2, #00f5ff); background: color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent); color: #fff; }

      /* === NATIVE IN-CHAT LIVE RUSSIAN THOUGHTS (Embedded inside agent-response, ZERO floating popup!) === */
      #ag-lbg-chat-thoughts {
        margin: 6px 0 10px 0;
        border-radius: 13px;
        border: 1px solid color-mix(in srgb, var(--hm-c2, #00f5ff) 28%, rgba(255, 255, 255, 0.14));
        border-left: 2.5px solid var(--hm-c1, #ff2a85);
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.01) 46%, rgba(0, 0, 0, 0.05) 100%),
          linear-gradient(132deg, rgba(14, 20, 38, 0.48) 0%, rgba(30, 14, 46, 0.46) 55%, rgba(10, 26, 42, 0.48) 100%);
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.18);
        overflow: hidden;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        color: rgba(236, 244, 255, 0.90);
        animation: agLbgTabReveal 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-chat-thoughts * { box-sizing: border-box; text-shadow: none !important; }
      .lbg-th-head {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 7px 11px; cursor: pointer; user-select: none;
        background: linear-gradient(90deg, rgba(255, 42, 133, 0.11), rgba(0, 245, 255, 0.08), transparent);
        transition: background-color 0.16s ease;
      }
      .lbg-th-head:hover { background-color: rgba(255, 255, 255, 0.05); }
      .lbg-th-left { display: inline-flex; align-items: center; gap: 7px; min-width: 0; }
      .lbg-th-dot {
        width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
        background: #34d399; box-shadow: 0 0 8px #34d399;
      }
      .lbg-th-dot.live {
        background: #ff2a85; box-shadow: 0 0 10px #ff2a85;
        animation: agLbgPulseDot 1.05s ease-in-out infinite;
      }
      .lbg-th-title {
        font-size: 11px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase;
        background: linear-gradient(90deg, #7ef9ff, #f5d0ff, #ff66b2);
        -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
      }
      .lbg-th-meta { font-size: 10.5px; color: rgba(208, 222, 248, 0.64); font-weight: 600; white-space: nowrap; }
      .lbg-th-ctrls { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; }
      .lbg-th-lang {
        border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(255, 255, 255, 0.08);
        color: #7ef9ff; border-radius: 7px; padding: 2px 7px; font-size: 10px; font-weight: 700; cursor: pointer;
        transition: transform 0.14s ease, background-color 0.15s ease, border-color 0.15s ease;
      }
      .lbg-th-lang:hover { background: rgba(0, 245, 255, 0.18); border-color: var(--hm-c2, #00f5ff); color: #fff; transform: scale(1.05); }
      .lbg-th-lang:active { transform: scale(0.93); }
      .lbg-th-chev {
        color: rgba(220, 232, 255, 0.70); font-size: 11px;
        transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-chev { transform: rotate(-90deg); }
      .lbg-th-wrap {
        display: grid; grid-template-rows: 1fr;
        transition: grid-template-rows 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
        opacity: 1;
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-wrap { grid-template-rows: 0fr; opacity: 0; }
      .lbg-th-body {
        overflow-y: auto; max-height: 290px; padding: 8px 12px 10px 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        display: flex; flex-direction: column; gap: 8px;
      }
      #ag-lbg-chat-thoughts.collapsed .lbg-th-body { padding-top: 0; padding-bottom: 0; border-top-color: transparent; overflow: hidden; }
      .lbg-th-body::-webkit-scrollbar { width: 4px; }
      .lbg-th-body::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.18); border-radius: 99px; }
      .lbg-th-item {
        font-size: 12.5px; line-height: 1.52; color: rgba(234, 242, 255, 0.88);
        white-space: pre-wrap; word-break: break-word;
        padding-left: 8px; border-left: 1.5px solid rgba(126, 249, 255, 0.34);
      }
      .lbg-th-item-tag {
        font-size: 9.5px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
        color: rgba(126, 249, 255, 0.65); margin-bottom: 2px;
      }

      /* Handcrafted Kinetic Liquid Glass Miami Studio Drawer (draggable + rich GPU animations!) */
      #ag-liquid-bg-studio {
        position: fixed; right: 22px; bottom: 72px; z-index: 2147483000;
        width: 396px; max-height: calc(100vh - 96px); overflow-y: auto;
        border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.20);
        background:
          linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, transparent 24%),
          linear-gradient(155deg, rgba(12, 15, 26, 0.90), rgba(22, 12, 34, 0.90));
        box-shadow:
          0 26px 68px rgba(0, 0, 0, 0.68),
          0 0 28px color-mix(in srgb, var(--hm-c2, #00f5ff) 14%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.26);
        color: #eef2ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 12px !important; padding: 14px; display: none; box-sizing: border-box;
        transition: border-color 0.22s ease, box-shadow 0.22s ease;
      }
      #ag-liquid-bg-studio:hover {
        border-color: color-mix(in srgb, var(--hm-c2, #00f5ff) 38%, rgba(255, 255, 255, 0.24));
      }
      #ag-liquid-bg-studio.open {
        display: block;
        backdrop-filter: blur(18px) saturate(1.7); -webkit-backdrop-filter: blur(18px) saturate(1.7);
        animation: agLbgDrawerIn 0.26s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #ag-liquid-bg-studio.dragging {
        cursor: grabbing !important;
        box-shadow: 0 32px 80px rgba(0, 0, 0, 0.78), 0 0 34px color-mix(in srgb, var(--hm-c1, #ff2a85) 32%, transparent);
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
      #ag-liquid-bg-studio * { box-sizing: border-box; text-shadow: none !important; }
      #ag-liquid-bg-studio::-webkit-scrollbar { width: 5px; }
      #ag-liquid-bg-studio::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.16); border-radius: 99px; }
      .lbg-head {
        display: flex; align-items: center; justify-content: space-between;
        margin-bottom: 10px; padding-bottom: 8px; gap: 6px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        cursor: grab; user-select: none;
      }
      .lbg-head:active { cursor: grabbing; }
      .lbg-title {
        display: inline-flex; align-items: center; gap: 6px;
        font-size: 12.5px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; white-space: nowrap;
        background: linear-gradient(90deg, #ffffff, #7ef9ff, #ff66b2);
        -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
      }
      .lbg-drag-dots {
        display: inline-flex; flex-direction: column; gap: 2px; opacity: 0.45;
        transition: opacity 0.18s ease, transform 0.18s ease;
      }
      .lbg-head:hover .lbg-drag-dots { opacity: 0.9; transform: scale(1.1); }
      .lbg-drag-dots i { display: block; width: 3px; height: 3px; border-radius: 50%; background: #7ef9ff; }
      #lbg-reload svg { transition: transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1); }
      #lbg-reload:hover svg { transform: rotate(180deg); }
      .lbg-tabs {
        display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px;
        background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.09);
        padding: 3px; border-radius: 12px; margin-bottom: 11px;
      }
      .lbg-tabs button {
        position: relative; overflow: hidden;
        border: none; background: transparent; color: rgba(226, 232, 240, 0.64);
        padding: 6px 2px; border-radius: 9px; font-size: 10px; font-weight: 600; cursor: pointer;
        transition: background-color 0.18s ease, color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease;
      }
      .lbg-tabs button:hover { color: #fff; background: rgba(255, 255, 255, 0.09); transform: translateY(-1px); }
      .lbg-tabs button:active { transform: scale(0.92); }
      .lbg-tabs button.active {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.36), rgba(0, 224, 255, 0.34));
        color: #fff;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 3px 12px color-mix(in srgb, var(--hm-c1, #ff2a85) 28%, transparent);
        transform: translateY(0) scale(1.02);
      }
      .lbg-section { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.09em; color: rgba(196, 214, 245, 0.60); margin: 9px 0 6px; }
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
      .lbg-presets, .lbg-toggles { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
      .lbg-chip {
        position: relative; overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.13); background: rgba(255, 255, 255, 0.055);
        color: #e2e8f0; border-radius: 10px; padding: 5px 10px; font-size: 11px; font-weight: 500; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.11);
        transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease, color 0.16s ease;
      }
      .lbg-chip::after {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.18) 50%, transparent 75%);
        transform: translateX(-130%); transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); pointer-events: none;
      }
      .lbg-chip:hover {
        background: rgba(255, 255, 255, 0.12); border-color: rgba(255, 255, 255, 0.28);
        transform: translateY(-1.5px) scale(1.02); color: #fff;
      }
      .lbg-chip:hover::after { transform: translateX(130%); }
      .lbg-chip:active { transform: translateY(0) scale(0.93); }
      .lbg-chip.active {
        border-color: color-mix(in srgb, var(--hm-c1, #ff2a85) 78%, rgba(255, 255, 255, 0.32));
        background: linear-gradient(135deg, color-mix(in srgb, var(--hm-c1, #ff2a85) 28%, transparent), color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent));
        color: #fff; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 0 14px color-mix(in srgb, var(--hm-c1, #ff2a85) 26%, transparent);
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
      .lbg-media-list { display: flex; flex-direction: column; gap: 4px; max-height: 110px; overflow-y: auto; margin-bottom: 8px; }
      .lbg-media-item {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 6px 9px; border-radius: 9px; background: rgba(255, 255, 255, 0.045);
        border: 1px solid rgba(255, 255, 255, 0.08); cursor: pointer;
        transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease;
      }
      .lbg-media-item:hover { background: rgba(255, 255, 255, 0.10); transform: translateX(2px); }
      .lbg-media-item.active { border-color: rgba(112, 200, 255, 0.72); background: rgba(112, 200, 255, 0.16); }
      .lbg-media-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }
      .lbg-btn-sm {
        position: relative; overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.15); background: rgba(255, 255, 255, 0.075);
        color: #f8fbff; border-radius: 9px; padding: 4px 8px; font-size: 11px; font-weight: 600; cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
      }
      .lbg-btn-sm:hover { background: rgba(255, 255, 255, 0.17); border-color: rgba(255, 255, 255, 0.30); transform: translateY(-1px); }
      .lbg-btn-sm:active { transform: scale(0.92); }
      .lbg-btn-sm.active-pill { border-color: #46f5c0; background: rgba(70, 245, 192, 0.24); color: #fff; box-shadow: 0 0 12px rgba(70, 245, 192, 0.26); }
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
      .lbg-ost-bar {
        display: flex; align-items: center; gap: 6px; padding: 8px; border-radius: 12px;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.16), rgba(0, 224, 255, 0.14));
        border: 1px solid rgba(255, 255, 255, 0.16); margin-bottom: 8px;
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
    if (!(el instanceof HTMLElement)) return;
    const rawTxt = (el.textContent || '').trim();
    if (!rawTxt) return;
    const existing = el.querySelector(':scope > .ag-lbg-h3d');
    if (existing) {
      if (existing.getAttribute('data-text') !== rawTxt) {
        existing.setAttribute('data-text', rawTxt);
      }
      return;
    }
    // Wrap children inside .ag-lbg-h3d so text moves in true 3D Z-space while outer heading's laser underline stays rock-steady!
    const wrap = document.createElement('span');
    wrap.className = 'ag-lbg-h3d';
    wrap.setAttribute('data-text', rawTxt);
    while (el.firstChild) {
      wrap.appendChild(el.firstChild);
    }
    el.appendChild(wrap);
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
    const isFloating = cs.position === 'fixed' || cs.position === 'absolute' || (!Number.isNaN(z) && z >= 20);
    if (!isFloating) return;

    const rad = parseFloat(cs.borderTopLeftRadius || '0');
    if (rad < 6) return;

    const parsed = parseRgba(cs.backgroundColor);
    if (!parsed || parsed.a < 0.55) return;
    const lum = parsed.r * 0.299 + parsed.g * 0.587 + parsed.b * 0.114;
    if (lum > 110) return;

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

    if (markers.length === 0) return;

    const classifyY = (y) => {
      let chosen = null;
      for (const m of markers) {
        if (y > m.y + 8) chosen = m.kind;
      }
      if (!chosen && pinnedY === null && markers.length > 0 && y < markers[0].y - 4) {
        chosen = 'pinned';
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
      if (lower === 'pinned' || lower === 'pinned conversations' || lower === 'projects' || lower === 'conversations' || lower === 'no conversations yet' || lower === 'settings' || lower.includes('new conversation')) {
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

      const kind = classifyY(rect.top);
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
        void pollUsageOnce();
        showToast('Quotas refreshed');
      });
    }
    if (badge.parentElement !== modelBtn.parentElement || badge.previousElementSibling !== modelBtn) {
      modelBtn.insertAdjacentElement('afterend', badge);
    }

    const q = usageData && usageData.quotas;
    let pct5h = null;
    let pctWk = null;
    let val5h = '--%';
    let valWk = '--%';

    if (q) {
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
    const tipParts = [];
    if (q && q.desc5h) tipParts.push(q.desc5h);
    if (q && q.descWeekly) tipParts.push(q.descWeekly);
    if (tipParts.length > 0) badge.title = tipParts.join('\n');

    badge.innerHTML = `
      <span class="lbg-iq-slot">
        <span class="lbg-iq-lbl">5h</span>
        <span class="lbg-iq-val ${clsFor(pct5h)}">${val5h}</span>
      </span>
      <span class="lbg-iq-dot"></span>
      <span class="lbg-iq-slot">
        <span class="lbg-iq-lbl">wk</span>
        <span class="lbg-iq-val ${clsFor(pctWk)}">${valWk}</span>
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

      if (el.classList.contains('md-code-surface') || el.classList.contains('files-changed-header') || el.classList.contains('surface-composer-card') || el.id === 'antigravity.agentSidePanelInputBox') {
        checkedSurfaceNodes.add(el);
        continue;
      }
      if (el.closest('[data-testid="system-message-row"], [data-testid="tool-group-collapsible"], [data-testid="changed-files-card"], [data-testid="step-plan"], .md-code-surface')) {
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

      scanWindowControls();
      scanPopovers();
      scanSidebarSections();
      scanChatTypography();
      scanComposerCard();
    } catch (err) {
      console.error('[LiquidBG] scanSurfaces error:', err);
    }
  }

  function scheduleScan(delayMs = 480) {
    if (scanTimer || scanRaf) return;
    scanTimer = setTimeout(() => {
      scanTimer = null;
      scanRaf = requestAnimationFrame(scanSurfaces);
    }, delayMs);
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
    docEl.classList.toggle('ag-lbg-sidebar-glow', cfg.sidebarGlow !== false);
    docEl.classList.toggle('ag-lbg-composer-always', cfg.composerAlwaysGlow !== false);
    docEl.classList.toggle('ag-lbg-scanlines', Boolean(cfg.hmScanlines));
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
        'ag-lbg-hotline-sway', 'ag-lbg-sidebar-glow', 'ag-lbg-composer-always', 'ag-lbg-scanlines',
        'ag-lbg-usage-hud', 'ag-lbg-hide-ext-um'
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
    renderInlineChatThoughts();
    if (studioOpen && shouldRerenderStudio && !isDraggingSlider) renderStudio();
  }

  async function savePatch(patch, immediate = true) {
    if (currentState && currentState.config) {
      currentState.config = { ...currentState.config, ...patch };
      applyCssVars(currentState.config);
    }
    pendingPatch = { ...pendingPatch, ...patch };
    if (immediate) {
      clearTimeout(saveDebounce);
      const toSend = pendingPatch;
      pendingPatch = {};
      const next = await api.saveConfig(toSend);
      if (next && next.config) applyState(next, true);
    } else {
      clearTimeout(saveDebounce);
      saveDebounce = setTimeout(async () => {
        const toSend = pendingPatch;
        pendingPatch = {};
        const next = await api.saveConfig(toSend);
        if (next && next.config) applyState(next, false);
      }, 60);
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

  async function pollUsageOnce() {
    if (document.hidden) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;
    if (cfg.usageHud !== true && cfg.inlineQuotaBar === false && cfg.inlineThoughtsEnabled === false && cfg.showAccountName === false) return;
    if (typeof api.getUsage !== 'function') return;
    try {
      const res = await api.getUsage();
      if (res && res.ok) {
        usageData = res;
        updateMaskVisuals();
        if (cfg.usageHud === true) renderUsageHud();
        renderInlineQuotaBar();
        if (cfg.inlineThoughtsEnabled !== false) void pollLiveThoughts(false);
        checkAutoProjectProfile(res.activeTitle || '');
      }
    } catch {}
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
      showToast(`Effort Slider updated to v${res.version}`);
    } finally {
      effortUpdateBusy = false;
      if (studioOpen) renderStudio();
    }
  }

  function startUsagePolling() {
    if (usagePollTimer) clearInterval(usagePollTimer);
    void pollUsageOnce();
    usagePollTimer = setInterval(() => { void pollUsageOnce(); }, 2500);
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
        showToast(`Updated to v${res.version} — patching & restarting...`);
        await api.relaunchAndPatch();
      } else {
        showToast(`Updated to v${res.version} — reloading UI...`);
        setTimeout(() => window.location.reload(), 650);
      }
    } finally {
      updateBusy = false;
      if (studioOpen) renderStudio();
    }
  }

  // --- Draggable Widget Engine (persists x/y, viewport-safe, distinguishes drag vs click) ---
  function clampWidgetPos(x, y, w, h) {
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    return {
      x: Math.max(8, Math.min(Math.max(8, vw - w - 8), Math.round(x))),
      y: Math.max(40, Math.min(Math.max(40, vh - h - 8), Math.round(y))),
    };
  }

  function applySavedPos(el, pos) {
    if (!el || !pos || typeof pos.x !== 'number' || typeof pos.y !== 'number') return;
    const rect = el.getBoundingClientRect();
    const w = rect.width || 160;
    const h = rect.height || 44;
    const c = clampWidgetPos(pos.x, pos.y, w, h);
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
      if (e.target instanceof HTMLElement && e.target.closest('button, input, .lbg-mp-scrub')) {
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
      }
      if (!moved) return;
      const rect = el.getBoundingClientRect();
      const c = clampWidgetPos(origLeft + dx, origTop + dy, rect.width, rect.height);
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
        const pos = { x: Math.round(rect.left), y: Math.round(rect.top) };
        void savePatch({ [posKey]: pos }, true);
        if (studioOpen && posKey === 'fabPos' && !(currentState && currentState.config && currentState.config.studioPos)) {
          positionStudioNearFab();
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
        <div class="lbg-mp-scrub" id="lbg-mp-scrub"><div class="lbg-mp-fill" id="lbg-mp-fill" style="width:${pct.toFixed(1)}%;"></div></div>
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
    mp.querySelector('#lbg-mp-scrub')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!ostAudioEl || !ostAudioEl.duration) return;
      const r = e.currentTarget.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      ostAudioEl.currentTime = ratio * ostAudioEl.duration;
    });
  }

  // --- Native In-Chat Real Russian Thoughts (Directly inside agent-response, zero floating popups!) ---
  function getActiveConvId() {
    const m = String(window.location.pathname || '').match(/\/c\/([a-zA-Z0-9_-]{8,80})/);
    return m ? m[1] : '';
  }

  function renderInlineChatThoughts() {
    const cfg = currentState && currentState.config;
    const existing = document.getElementById(CHAT_THOUGHTS_ID);
    if (!cfg || !cfg.enabled || cfg.inlineThoughtsEnabled === false) {
      if (existing) existing.remove();
      return;
    }
    const data = liveThoughtsData;
    if (!data || !data.ok || !Array.isArray(data.thoughts) || data.thoughts.length === 0) {
      if (existing) existing.remove();
      return;
    }

    const responses = document.querySelectorAll('[data-testid="agent-response"]');
    const targetResp = responses.length > 0 ? responses[responses.length - 1] : null;
    if (!targetResp) return;

    const stepList = targetResp.querySelector('[data-step-list="true"]') || targetResp;
    const wantRu = cfg.inlineThoughtsRu !== false;
    const isLive = Boolean(
      (usageData && usageData.isRunning) ||
      targetResp.querySelector('[data-testid="worked-for-collapsible"][aria-expanded="true"]')
    );
    const isCollapsed = thoughtCollapsedTurn === data.turnKey;

    let box = existing;
    if (!box) {
      box = document.createElement('div');
      box.id = CHAT_THOUGHTS_ID;
    }

    // Mount right below the "Worked for ..." header row inside the latest agent-response
    const workedBtn = targetResp.querySelector('[data-testid="worked-for-collapsible"]');
    const anchor = workedBtn ? (workedBtn.closest('div.relative') || workedBtn.parentElement) : null;
    if (anchor && anchor.parentElement === stepList) {
      if (box.previousElementSibling !== anchor) {
        anchor.insertAdjacentElement('afterend', box);
      }
    } else if (box.parentElement !== stepList) {
      stepList.insertBefore(box, stepList.firstChild);
    }

    box.classList.toggle('collapsed', isCollapsed);

    const stepLabel = data.thoughts.length === 1
      ? '1 шаг'
      : (data.thoughts.length < 5 ? `${data.thoughts.length} шага` : `${data.thoughts.length} шагов`);

    const itemsHtml = data.thoughts.map((th, idx) => {
      const bodyTxt = wantRu ? (th.ru || th.original) : th.original;
      return `
        <div class="lbg-th-item">
          <div class="lbg-th-item-tag">Ход #${idx + 1}</div>
          <div>${escHtml(bodyTxt)}</div>
        </div>
      `;
    }).join('');

    box.innerHTML = `
      <div class="lbg-th-head" id="lbg-th-toggle">
        <span class="lbg-th-left">
          <span class="lbg-th-dot ${isLive ? 'live' : ''}"></span>
          <span class="lbg-th-title">${isLive ? 'Мысли ИИ (Live)' : 'Мысли ИИ'}</span>
          <span class="lbg-th-meta">&bull; ${stepLabel}</span>
        </span>
        <span class="lbg-th-ctrls">
          <button class="lbg-th-lang" id="lbg-th-lang" title="Переключить RU / EN">${wantRu ? 'RU' : 'EN'}</button>
          <span class="lbg-th-chev">&#9662;</span>
        </span>
      </div>
      <div class="lbg-th-wrap">
        <div class="lbg-th-body" id="lbg-th-body">${itemsHtml}</div>
      </div>
    `;

    box.querySelector('#lbg-th-toggle')?.addEventListener('click', (e) => {
      if (e.target instanceof HTMLElement && e.target.closest('#lbg-th-lang')) return;
      playKeySound('ui');
      thoughtCollapsedTurn = (thoughtCollapsedTurn === data.turnKey) ? null : data.turnKey;
      box.classList.toggle('collapsed', thoughtCollapsedTurn === data.turnKey);
    });
    box.querySelector('#lbg-th-lang')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playKeySound('ui');
      const nextRu = cfg.inlineThoughtsRu === false;
      void savePatch({ inlineThoughtsRu: nextRu }, true).then(() => { void pollLiveThoughts(true); });
    });

    if (isLive && !isCollapsed) {
      const bodyEl = box.querySelector('#lbg-th-body');
      if (bodyEl) bodyEl.scrollTop = bodyEl.scrollHeight;
    }
  }

  async function pollLiveThoughts(force = false) {
    if (document.hidden || thoughtFetching) return;
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.inlineThoughtsEnabled === false) return;
    if (typeof api.getLiveThoughts !== 'function') return;

    const convId = getActiveConvId();
    if (convId && convId !== lastKnownConvId) {
      lastKnownConvId = convId;
      thoughtCollapsedTurn = null;
      force = true;
    }

    thoughtFetching = true;
    try {
      const res = await api.getLiveThoughts({
        convId,
        translateRu: cfg.inlineThoughtsRu !== false,
      });
      if (res && res.ok) {
        const changed = force || !liveThoughtsData || liveThoughtsData.updatedAt !== res.updatedAt || liveThoughtsData.turnKey !== res.turnKey || liveThoughtsData.count !== res.count;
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
      const activeRun = Boolean(
        (usageData && usageData.isRunning) ||
        document.querySelector('[data-testid="worked-for-collapsible"][aria-expanded="true"]') ||
        getActiveConvId() !== lastKnownConvId
      );
      if (activeRun || !liveThoughtsData) {
        void pollLiveThoughts(false);
      }
    }, 2400);
  }

  // --- Miami Chaos Engine (Organic Non-Intrusive Unpredictability, 100% Toggleable) ---
  const MIAMI_WHISPERS = [
    '50 BLESSINGS // SIGNAL LOCKED',
    'DO YOU LIKE WRITING CODE?',
    'NEON TIDE SHIFTING',
    'KEEP THE FLOW CLEAN',
    'VHS TRACKING SYNCED',
    'MIAMI FREQUENCY ACTIVE',
    'NIGHT SHIFT // STAY SHARP',
    'TAPE ROLLING — NO NOISE',
  ];

  function showMascotWhisper(text) {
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
    const left = Math.max(12, Math.min(vw - 230, fr.left + fr.width * 0.5 - 95));
    w.style.left = `${Math.round(left)}px`;
    w.style.top = `${Math.max(42, Math.round(fr.top - 36))}px`;
    w.classList.add('show');
    clearTimeout(mascotWhisperTimer);
    mascotWhisperTimer = setTimeout(() => w.classList.remove('show'), 2800);
  }

  function animateMascot(kind) {
    const fab = document.getElementById(FAB_ID);
    if (!fab) return;
    fab.classList.remove('anim-spin', 'anim-glitch', 'anim-pop');
    void fab.offsetWidth;
    fab.classList.add(`anim-${kind}`);
    clearTimeout(mascotAnimTimer);
    mascotAnimTimer = setTimeout(() => fab.classList.remove(`anim-${kind}`), 750);
  }

  function triggerChaosEvent(manual = false) {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled || cfg.focusMode || document.hidden) return;
    if (!manual && cfg.chaosMode === false) return;

    const roll = Math.floor(Math.random() * 4);
    if (roll === 0) {
      // Mascot playful animation + whisper
      const anims = ['spin', 'glitch', 'pop'];
      animateMascot(anims[Math.floor(Math.random() * anims.length)]);
      const line = MIAMI_WHISPERS[Math.floor(Math.random() * MIAMI_WHISPERS.length)];
      showMascotWhisper(line);
    } else if (roll === 1) {
      // Ambient liquid prism plume drifting organically across backdrop
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          addFluidSplash(vw * (0.18 + Math.random() * 0.64), vh * (0.18 + Math.random() * 0.64), (Math.random() - 0.5) * 28, (Math.random() - 0.5) * 22, 1.45);
        }, i * 160);
      }
      if (manual) showMascotWhisper('PRISM DRIFT');
    } else if (roll === 2) {
      // Temporary smooth neon horizon hue wash (melts back cleanly)
      const deg = (Math.random() > 0.5 ? 1 : -1) * (18 + Math.floor(Math.random() * 28));
      document.documentElement.style.setProperty('--lbg-chaos-hue', `${deg}deg`);
      clearTimeout(chaosHueTimer);
      chaosHueTimer = setTimeout(() => {
        document.documentElement.style.setProperty('--lbg-chaos-hue', '0deg');
      }, 6500);
      animateMascot('pop');
      if (manual) showMascotWhisper(`HORIZON SHIFT ${deg > 0 ? '+' : ''}${deg}deg`);
    } else {
      // Subtle VHS edge ripple along backdrop scrim
      document.documentElement.classList.remove('ag-lbg-chaos-ripple');
      void document.documentElement.offsetWidth;
      document.documentElement.classList.add('ag-lbg-chaos-ripple');
      setTimeout(() => document.documentElement.classList.remove('ag-lbg-chaos-ripple'), 420);
      animateMascot('glitch');
      if (manual) showMascotWhisper('TAPE RIPPLE');
    }
  }

  function scheduleNextChaos() {
    clearTimeout(chaosTimer);
    const delayMs = 42000 + Math.floor(Math.random() * 56000);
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
      fab.title = 'Liquid Glass Miami — Click: Studio | Drag: Move | Right-click: Compact | Double-click: Surprise (Ctrl+Shift+B)';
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
        const nextCompact = !(currentState && currentState.config && currentState.config.fabCompact);
        fab.classList.toggle('compact', nextCompact);
        void savePatch({ fabCompact: nextCompact }, true);
      });
      fab.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        triggerChaosEvent(true);
      });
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
    }
  }

  async function importDroppedFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const res = String(reader.result || '');
      const idx = res.indexOf(',');
      if (idx < 0) return;
      const base64 = res.slice(idx + 1);
      const out = await api.importMediaBytes({ name: file.name, base64 });
      if (out && out.state) applyState(out.state, true);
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
        <div class="lbg-drop" id="lbg-dropzone">
          <div style="font-weight:500;margin-bottom:3px;">Drop Photo / GIF / MP4 / WebM</div>
          <div style="opacity:0.65;font-size:11px;">or click to pick from disk</div>
        </div>
        ${mediaList.length > 0 ? `
          <div class="lbg-media-list">
            ${mediaList.map((m) => `
              <div class="lbg-media-item ${cfg.mediaFile === m.name ? 'active' : ''}" data-select-media="${escHtml(m.name)}">
                <span class="lbg-media-name">[${escHtml(m.type.toUpperCase())}] ${escHtml(m.name)}</span>
                <button class="lbg-btn-sm" data-del-media="${escHtml(m.name)}">Del</button>
              </div>
            `).join('')}
          </div>
        ` : ''}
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
          <button class="lbg-chip ${cfg.sidebarGlow !== false ? 'active' : ''}" id="lbg-fx-sidebar">Sidebar Prism</button>
          <button class="lbg-chip ${cfg.typingFx !== false ? 'active' : ''}" id="lbg-fx-typing">Typing Sparks</button>
          <button class="lbg-chip ${cfg.composerAlwaysGlow !== false ? 'active' : ''}" id="lbg-fx-comp-always">Glass Input Rim</button>
          <button class="lbg-chip ${cfg.audioReactive !== false ? 'active' : ''}" id="lbg-fx-audioreact">Music-Reactive</button>
          <button class="lbg-chip ${cfg.chaosMode !== false ? 'active' : ''}" id="lbg-fx-chaos">Chaos Engine</button>
          <button class="lbg-chip ${cfg.mascotWhispers !== false ? 'active' : ''}" id="lbg-fx-whispers">Mascot Whispers</button>
          <button class="lbg-chip ${cfg.hmReticle === true ? 'active' : ''}" id="lbg-fx-ripple">Click Ripple</button>
          <button class="lbg-btn-sm" id="lbg-fx-surprise">Surprise Me</button>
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
        <div class="lbg-section">Original Hotline Miami FX &amp; Audio</div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.hmCombo !== false ? 'active' : ''}" id="lbg-hm-combo">Combo &amp; Mask HUD</button>
          <button class="lbg-chip ${cfg.hmVhs !== false ? 'active' : ''}" id="lbg-hm-vhs">VHS Tape Switch</button>
          <button class="lbg-chip ${cfg.hmStageClear !== false ? 'active' : ''}" id="lbg-hm-stage">Stage Clear + GO!</button>
          <button class="lbg-chip ${cfg.hmBpmPulse !== false ? 'active' : ''}" id="lbg-hm-bpm">Typing BPM Pulse</button>
          <button class="lbg-chip ${cfg.hmShake !== false ? 'active' : ''}" id="lbg-hm-shake">Enter Shake</button>
          <button class="lbg-chip ${cfg.hmScanlines ? 'active' : ''}" id="lbg-hm-scan">CRT Scanlines</button>
        </div>
        <div class="lbg-toggles">
          <button class="lbg-btn-sm" id="lbg-hm-test-stage">Stage Clear SFX</button>
          <button class="lbg-btn-sm" id="lbg-hm-test-vhs">VHS SFX</button>
          <button class="lbg-btn-sm" id="lbg-hm-test-phone">50 Blessings Call</button>
        </div>
      `;
    } else if (activeTab === 'ost') {
      const tracks = getOstTracks();
      const curTrack = tracks[ostTrackIdx] || null;
      const ostVol = Number(cfg.ostVolume ?? 0.25);
      bodyHtml = `
        <div class="lbg-section">Miami Radio &amp; Floating Mini-Player</div>
        <div class="lbg-ost-bar">
          <button class="lbg-btn-sm" id="lbg-ost-prev" title="Previous"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,20 9,12 19,4"/><rect x="5" y="4" width="2.5" height="16"/></svg></button>
          <button class="lbg-btn-sm ${ostPlaying ? 'active-pill' : ''}" id="lbg-ost-play">${ostPlaying ? 'Pause' : 'Play'}</button>
          <button class="lbg-btn-sm" id="lbg-ost-next" title="Next"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16"/></svg></button>
          <span class="lbg-ost-title">${curTrack ? escHtml(curTrack.title) : 'No tracks'}</span>
          <button class="lbg-btn-sm ${ostShuffle ? 'active-pill' : ''}" id="lbg-ost-shuf" title="Shuffle">Shuf</button>
          <button class="lbg-btn-sm ${ostMuffled ? 'active-pill' : ''}" id="lbg-ost-muffle" title="Club Low-Pass Filter">Club</button>
        </div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.miniPlayerEnabled !== false ? 'active' : ''}" id="lbg-ost-mini">Floating Mini-Player</button>
          <button class="lbg-btn-sm" id="lbg-ost-pin-mp">${miniPlayerPinned ? 'Hide Player' : 'Show Player'}</button>
          <button class="lbg-chip ${cfg.autoProjectProfile ? 'active' : ''}" id="lbg-ost-autoproj">Auto-Profile by Project</button>
        </div>
        ${sliderHtml('ostVolume', 'Radio Volume', 0, 1.0, 0.02, ostVol)}
        <div class="lbg-ost-list">
          ${tracks.map((t, i) => `
            <div class="lbg-ost-row ${i === ostTrackIdx && ostPlaying ? 'active' : ''}" data-ost-idx="${i}">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${escHtml(t.title)}</span>
              <span style="opacity:0.55;font-size:10px;">${escHtml(t.game)}</span>
            </div>
          `).join('')}
        </div>
        <div class="lbg-section">Profile Slots (Ctrl+Alt+1..4) &amp; JSON Share</div>
        <div class="lbg-slot-grid">
          ${[1, 2, 3, 4].map((num) => {
            const p = (cfg.profiles && cfg.profiles[num]) || DEFAULT_PROFILES[num];
            const isAct = Number(cfg.activeSlot) === num;
            return `
              <div class="lbg-slot-card ${isAct ? 'active' : ''}">
                <div class="lbg-slot-head"><span>#${num} ${escHtml(p.name)}</span></div>
                <div class="lbg-slot-btns">
                  <button class="lbg-btn-sm" data-slot-load="${num}">Load</button>
                  <button class="lbg-btn-sm" data-slot-save="${num}">Save</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="lbg-toggles">
          <button class="lbg-btn-sm" id="lbg-preset-export">Export Preset JSON</button>
          <button class="lbg-btn-sm" id="lbg-preset-import">Import Preset JSON</button>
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
          <button class="lbg-chip" id="lbg-snd-test">Test Chord</button>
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

        <div class="lbg-section">Usage HUD, In-Chat RU Thoughts &amp; Bubble</div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.inlineQuotaBar !== false ? 'active' : ''}" id="lbg-hud-inline-q">Inline 5h/Wk Bar</button>
          <button class="lbg-chip ${cfg.inlineThoughtsEnabled !== false ? 'active' : ''}" id="lbg-hud-thoughts">In-Chat Thoughts</button>
          <button class="lbg-chip ${cfg.inlineThoughtsRu !== false ? 'active' : ''}" id="lbg-hud-thoughts-ru">Auto-RU Thoughts</button>
          <button class="lbg-chip ${cfg.usageHud === true ? 'active' : ''}" id="lbg-hud-en">Topbar Usage HUD</button>
          <button class="lbg-chip ${cfg.hideExternalUsageBar !== false ? 'active' : ''}" id="lbg-hud-hide-ext">Hide Old UM Bar</button>
          <button class="lbg-chip ${cfg.showAccountName !== false ? 'active' : ''}" id="lbg-hud-accname">Account on Bubble</button>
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
          <button class="lbg-chip ${cfg.hotlineSway !== false ? 'active' : ''}" id="lbg-fx-sway">Hotline Wave Sway</button>
          <button class="lbg-chip ${cfg.composerAlwaysGlow !== false ? 'active' : ''}" id="lbg-fx-comp-always">Flowing Chat Input</button>
        </div>
        ${sliderHtml('chatFontSize', 'Chat Text Size', 14, 26, 1, chatFontSize, 'px')}
        ${sliderHtml('scrimOpacity', 'Readability Dim', 0, 0.8, 0.02, cfg.scrimOpacity)}
        ${sliderHtml('glassBlur', 'Glass Blur', 0, 42, 1, cfg.glassBlur, 'px')}
        ${sliderHtml('surfaceOpacity', 'Panel Opacity', 0.12, 0.92, 0.02, cfg.surfaceOpacity)}
      `;
    }

    const headUpdBtn = updateStatus && updateStatus.updateAvailable
      ? `<button class="lbg-btn-sm upd-ready" id="lbg-head-upd" title="Click to install v${escHtml(updateStatus.remoteVersion)}">&#8679; v${escHtml(updateStatus.remoteVersion)}</button>`
      : `<button class="lbg-btn-sm" id="lbg-head-upd" title="Check GitHub updates">Upd</button>`;

    panel.innerHTML = `
      <div class="lbg-head" title="Drag to move Studio (position auto-saves)">
        <span class="lbg-title"><span class="lbg-drag-dots"><i></i><i></i><i></i></span>LIQUID GLASS MIAMI</span>
        <div style="display:flex;gap:4px;align-items:center;">
          ${headUpdBtn}
          <button class="lbg-btn-sm ${cfg.focusMode ? 'active-pill' : ''}" id="lbg-focus" title="Focus / Work Mode (Ctrl+Shift+H)">Focus</button>
          <button class="lbg-btn-sm" id="lbg-reload" title="Reload UI"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg></button>
          <button class="lbg-btn-sm" id="lbg-toggle-en">${cfg.enabled ? 'ON' : 'OFF'}</button>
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
    panel.querySelector('#lbg-hud-reset-pos')?.addEventListener('click', () => {
      playKeySound('ui');
      const fab = document.getElementById(FAB_ID);
      const mp = document.getElementById(MINI_PLAYER_ID);
      const st = document.getElementById(STUDIO_ID);
      if (fab) { fab.style.left = ''; fab.style.top = ''; fab.style.right = '22px'; fab.style.bottom = '20px'; }
      if (mp) { mp.style.left = '268px'; mp.style.top = ''; mp.style.right = ''; mp.style.bottom = '20px'; }
      if (st) { st.style.left = ''; st.style.top = ''; st.style.right = '22px'; st.style.bottom = '72px'; }
      void savePatch({ fabPos: null, playerPos: null, studioPos: null, fabCompact: false }, true);
      showToast('Widget positions reset');
    });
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
    panel.querySelector('#lbg-fx-typing')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ typingFx: cfg.typingFx === false }, true);
    });
    panel.querySelector('#lbg-fx-sway')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ hotlineSway: cfg.hotlineSway === false }, true);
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
        void savePatch({ preset: btn.getAttribute('data-preset'), enabled: true }, true);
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
      spawnTypingParticles(target, 12, true);
      registerComboHit(true);
      triggerScreenShake(1.0);
      boostBpmPulse(0.55);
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

  // --- Mouse Fluid Swirl Trail + Whisper-Smooth Miami Parallax ---
  function stepParallax() {
    parallaxX += (targetParallaxX - parallaxX) * 0.03;
    parallaxY += (targetParallaxY - parallaxY) * 0.03;
    document.documentElement.style.setProperty('--lbg-px', `${parallaxX.toFixed(2)}px`);
    document.documentElement.style.setProperty('--lbg-py', `${parallaxY.toFixed(2)}px`);
    if (Math.abs(targetParallaxX - parallaxX) > 0.04 || Math.abs(targetParallaxY - parallaxY) > 0.04) {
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
    const dist = Math.hypot(vx, vy);
    if (dist > 4) {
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
    const cfg = currentState && currentState.config;
    if (cfg && cfg.fabPos) applySavedPos(document.getElementById(FAB_ID), cfg.fabPos);
    if (cfg && cfg.playerPos) applySavedPos(document.getElementById(MINI_PLAYER_ID), cfg.playerPos);
    if (cfg && cfg.studioPos) applySavedPos(document.getElementById(STUDIO_ID), cfg.studioPos);
    scheduleScan(160);
  });

  // 144Hz throttled scroll scanner (max once per 120ms so scroll never drops a single frame!)
  let lastScrollScanTs = 0;
  window.addEventListener('scroll', () => {
    const now = performance.now();
    if (fastScrollRaf || now - lastScrollScanTs < 120) return;
    lastScrollScanTs = now;
    fastScrollRaf = requestAnimationFrame(() => {
      fastScrollRaf = 0;
      try {
        scanSidebarSections();
        scanChatTypography();
      } catch {}
    });
  }, { passive: true, capture: true });

  // Zero idle CPU/GPU when Antigravity is minimized or hidden
  document.addEventListener('visibilitychange', () => {
    document.documentElement.classList.toggle('ag-lbg-paused', document.hidden);
    if (!document.hidden && ostPlaying) startAudioVisualizer();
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
      if (tgt instanceof HTMLElement && tgt.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-lbg-inline-quota, #ag-usage-monitor-capsule, #ag-usage-monitor-portal')) {
        continue;
      }
      relevant = true;
      for (const node of m.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        if (node.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-lbg-mini-player, #ag-lbg-chat-thoughts, #ag-lbg-fab-whisper, #ag-lbg-inline-quota, #ag-usage-monitor-capsule, #ag-usage-monitor-portal')) continue;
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
    const state = await api.getState();
    applyState(state, true);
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
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(scheduleScan, 300);
    setTimeout(scheduleScan, 1200);
  }

  void boot();
})();
