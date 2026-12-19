(() => {
  if (window.__agLiquidBgClientActive) return;
  window.__agLiquidBgClientActive = true;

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
    hm1: { label: 'HM1 Arcade', desc: 'Original HM1 letter, menu & confirm WAVs' },
    hm2: { label: 'HM2 Combat', desc: 'Original HM2 lock, punch, hit & shotgun' },
    thock: { label: 'Thock Pro', desc: 'Deep creamy mech + combo resonance' },
    glass: { label: 'Liquid Harp', desc: 'Harmonic glass drops climbing scale' },
    synth: { label: 'Neon Synth', desc: 'Velocity-sensitive analog pluck' },
    marimba: { label: 'Wood & Rain', desc: 'Organic kalimba + mist shimmer' },
    retro: { label: 'Model M', desc: 'Crisp buckling-spring + bell' },
    off: { label: 'Muted', desc: 'Silence' },
  };

  const TRAIL_MODES = {
    fluid: 'Liquid Ink',
    ripples: 'Water Ripples',
    aurora: 'Prism Mist',
    off: 'Off',
  };

  const TEXT_STYLES = {
    hotline: 'Hotline Miami',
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
        src.playbackRate.value = Math.max(0.55, Math.min(1.65, rate));
        const gain = ctx.createGain();
        // Soft, balanced master headroom so game WAVs never blast over music/voice
        gain.gain.value = Math.min(0.65, vol * volMult * 0.46);
        const out = makePanner(ctx, pan);
        src.connect(gain);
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

  // Usage Monitor HUD + GitHub Auto-Updater state (v8)
  let usageData = null;
  let usagePollTimer = null;
  let usageHoverOpen = false;
  let usageHoverCloseTimer = null;
  let updateStatus = null;
  let updateBusy = false;

  // --- Adaptive Stereo Web Audio Synthesizer ---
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

  function makePanner(ctx, pan) {
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.75, Math.min(0.75, pan));
      p.connect(ctx.destination);
      return p;
    }
    return ctx.destination;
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
    const vol = Math.max(0, Math.min(1, Number(cfg.soundVolume ?? 0.22)));
    if (vol <= 0.01) return;

    const nowMs = performance.now();
    if (kind === 'key' && nowMs - lastSoundTime < 18) return;
    lastSoundTime = nowMs;

    if (nowMs - lastKeyTs < 650) {
      typingCombo = Math.min(24, typingCombo + 1);
    } else {
      typingCombo = 0;
    }
    lastKeyTs = nowMs;

    const dynEnabled = cfg.dynamicAudio !== false;
    const comboNorm = dynEnabled ? typingCombo / 24 : 0;
    const pitchLift = 1 + comboNorm * 0.18;

    const ctx = getAudioCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const out = makePanner(ctx, dynEnabled ? keyPan(rawKey) : 0);
    const jitter = 0.94 + Math.random() * 0.12;
    const keyHash = rawKey ? (rawKey.charCodeAt(0) % 12) : Math.floor(Math.random() * 12);

    if (kind === 'ui') {
      if (cfg.uiSounds === false) return;
      if (playGameSfx('menuUp', 0.26, 0.96 + Math.random() * 0.1, 0)) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pack === 'thock' ? 240 : 680, t);
      osc.frequency.exponentialRampToValueAtTime(pack === 'thock' ? 110 : 960, t + 0.032);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol * 0.14, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.042);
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

    if (pack === 'hm1') {
      const pan = dynEnabled ? keyPan(rawKey) : 0;
      if (kind === 'back') {
        if (playGameSfx('menuBack', 0.52, 0.96 + Math.random() * 0.1, pan)) return;
      } else if (kind === 'space') {
        if (playGameSfx('menuDown', 0.52, 0.92 + Math.random() * 0.12, pan)) return;
      } else {
        if (playGameSfx('letter', 0.56, (0.94 + Math.random() * 0.12) * pitchLift, pan)) return;
      }
    } else if (pack === 'hm2') {
      const pan = dynEnabled ? keyPan(rawKey) : 0;
      if (kind === 'back') {
        if (playGameSfx('hit', 0.45, 0.95 + Math.random() * 0.12, pan)) return;
      } else if (kind === 'space') {
        if (playGameSfx('punch', 0.54, 0.94 + Math.random() * 0.12, pan)) return;
      } else {
        if (playGameSfx('lock', 0.48, (0.92 + Math.random() * 0.14) * pitchLift, pan)) return;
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
    const maskSrc = getHmSprite(`mask_${maskKey}`);

    const fab = document.getElementById(FAB_ID);
    if (fab && maskSrc) {
      fab.innerHTML = `<img src="${maskSrc}" alt="${maskKey}" class="hm-fab-mask" />`;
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

    // Trigger HUD much more rarely: only after 10+ consecutive fast keys, bumping only every 5 keys
    if (hmComboCount >= 10) {
      const tier =
        hmComboCount >= 55 ? 'GODLIKE!' :
        hmComboCount >= 35 ? 'EXECUTION!' :
        hmComboCount >= 22 ? 'BRUTAL!' : 'COMBO!';
      xEl.textContent = `x${hmComboCount}`;
      lblEl.textContent = tier;
      scoreEl.textContent = `${hmScore.toLocaleString('en-US')} PTS`;
      bonusEl.textContent = '';

      hud.classList.add('visible');
      if (hmComboCount === 10 || hmComboCount % 5 === 0) {
        hud.classList.remove('bump');
        void hud.offsetWidth;
        hud.classList.add('bump');
      }

      barEl.style.transition = 'none';
      barEl.style.transform = 'scaleX(1)';
      void barEl.offsetWidth;
      barEl.style.transition = 'transform 1.65s linear';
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
    if (!cfg || !cfg.enabled || cfg.hmReticle === false) return;
    const fxLayer = document.getElementById(FX_LAYER_ID);
    if (!fxLayer) return;

    const maskDef = HOTLINE_MASKS[cfg.hmMask || 'richard'];
    const c1 = (maskDef && maskDef.sparkA) || '#ff2a85';
    const c2 = (maskDef && maskDef.sparkB) || '#00f5ff';
    const crossSrc = getHmSprite('crosshair');

    if (crossSrc) {
      const img = document.createElement('img');
      img.src = crossSrc;
      img.className = 'ag-lbg-reticle-sprite';
      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
      img.style.setProperty('--ret-c1', c1);
      img.style.setProperty('--ret-c2', c2);
      fxLayer.appendChild(img);

      const ring = document.createElement('span');
      ring.className = 'ag-lbg-reticle-ring';
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.style.setProperty('--ret-c1', c1);
      ring.style.setProperty('--ret-c2', c2);
      fxLayer.appendChild(ring);

      if (cfg.uiSounds !== false) {
        playGameSfx('lock', 0.12, 1.05 + Math.random() * 0.14, ((x / (window.innerWidth || 1280)) - 0.5) * 0.9);
      }

      setTimeout(() => { img.remove(); ring.remove(); }, 380);
      return;
    }

    const el = document.createElement('div');
    el.className = 'ag-lbg-reticle';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--ret-c1', c1);
    el.style.setProperty('--ret-c2', c2);
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 360);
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

  function ensureOstAudio() {
    if (!ostAudioEl) {
      ostAudioEl = document.createElement('audio');
      ostAudioEl.crossOrigin = 'anonymous';
      ostAudioEl.preload = 'none';
      ostAudioEl.addEventListener('ended', () => ostPlayIndex(ostTrackIdx + 1, true));
      ostAudioEl.addEventListener('error', () => {
        ostPlaying = false;
        showToast('Restart Antigravity once to enable MP3 streaming');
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
        ostGainNode = ctx.createGain();
        ostGainNode.gain.value = Number((currentState && currentState.config && currentState.config.ostVolume) ?? 0.25);
        ostSourceNode.connect(ostFilterNode);
        ostFilterNode.connect(ostGainNode);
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
        void savePatch({ ostLastTrack: track.file }, false);
        showToast(`OST: ${track.title}`);
        if (studioOpen) renderStudio();
      }).catch(() => {
        ostPlaying = false;
        showToast('Audio playback blocked — click Play again');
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
    } else {
      const ctx = getAudioCtx();
      if (ctx && ctx.state === 'suspended') void ctx.resume();
      audio.play().then(() => {
        ostPlaying = true;
        if (studioOpen) renderStudio();
      }).catch(() => {});
    }
    if (studioOpen) renderStudio();
  }

  function ostToggleMuffle() {
    ostMuffled = !ostMuffled;
    applyOstAudioParams();
    showToast(ostMuffled ? 'OST: Hotline Club Muffle ON' : 'OST: Full Spectrum');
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

      html.ag-lbg-enabled [data-ag-lbg-surface="panel"] {
        background-color: rgba(var(--ag-lbg-rgb, 16, 18, 26), var(--lbg-surface-opacity)) !important;
        backdrop-filter: blur(var(--lbg-glass-blur)) saturate(var(--lbg-glass-sat)) !important;
        -webkit-backdrop-filter: blur(var(--lbg-glass-blur)) saturate(var(--lbg-glass-sat)) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09);
      }

      html.ag-lbg-enabled [data-ag-lbg-surface="subtle"] {
        background-color: rgba(var(--ag-lbg-rgb, 18, 20, 28), calc(var(--lbg-surface-opacity) * 0.65)) !important;
        backdrop-filter: blur(calc(var(--lbg-glass-blur) * 0.65)) saturate(var(--lbg-glass-sat)) !important;
        -webkit-backdrop-filter: blur(calc(var(--lbg-glass-blur) * 0.65)) saturate(var(--lbg-glass-sat)) !important;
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

      /* Chat collapsible/thinking/status bars (zero nested backdrop-filter lag!) */
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(120deg, rgba(22, 32, 56, 0.52) 0%, rgba(44, 22, 62, 0.48) 50%, rgba(16, 42, 58, 0.52) 100%) !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        border-radius: 12px !important;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
        transition: border-color 0.2s ease, box-shadow 0.2s ease, background-image 0.2s ease !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"]:hover {
        background-image: linear-gradient(120deg, rgba(0, 224, 255, 0.24) 0%, rgba(255, 42, 133, 0.24) 50%, rgba(168, 85, 247, 0.26) 100%) !important;
        border-color: rgba(110, 220, 255, 0.48) !important;
        box-shadow:
          0 6px 22px rgba(0, 0, 0, 0.3),
          0 0 14px rgba(0, 238, 255, 0.2),
          inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"] > *,
      html.ag-lbg-enabled [data-ag-lbg-chat-bar="1"]:hover > * {
        background-color: transparent !important;
        background-image: none !important;
      }

      /* User chat message bubbles: clean frosted Liquid Glass without nested blur lag */
      html.ag-lbg-enabled [data-ag-lbg-user-bubble="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(125deg, rgba(24, 38, 68, 0.58) 0%, rgba(52, 24, 68, 0.56) 52%, rgba(18, 48, 64, 0.58) 100%) !important;
        border: 1px solid rgba(120, 220, 255, 0.28) !important;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.34),
          0 0 14px rgba(0, 238, 255, 0.12),
          inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      }

      /* Chat code blocks: crisp translucent dark glass without nested blur lag */
      html.ag-lbg-enabled [data-ag-lbg-code="1"] {
        background-color: transparent !important;
        background-image: linear-gradient(135deg, rgba(12, 18, 34, 0.76) 0%, rgba(24, 14, 40, 0.78) 50%, rgba(10, 24, 38, 0.76) 100%) !important;
        border: 1px solid rgba(110, 210, 255, 0.24) !important;
        border-radius: 14px !important;
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.44),
          inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
      }
      html.ag-lbg-enabled [data-ag-lbg-code="1"] code {
        font-size: calc(var(--lbg-chat-font) * 0.86) !important;
        line-height: 1.55 !important;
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

      /* === HOTLINE MIAMI 2: WRONG NUMBER 3D SWINGING EXTRUSION TEXT MODE === */
      html.ag-lbg-enabled.ag-lbg-txt-hotline li[data-ag-lbg-chat-text="1"] {
        padding-left: 6px;
      }

      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] {
        color: #f8fbff !important;
        text-shadow:
          -0.6px 0 0 rgba(0, 245, 255, 0.28),
          0.9px 0.9px 0 rgba(255, 42, 133, 0.34),
          0 2px 8px rgba(0, 0, 0, 0.90);
      }

      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"][data-ag-lbg-heading] {
        display: inline-block;
        margin: 2px 4px;
        transform-style: preserve-3d;
        transform-origin: center 55%;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        font-weight: 800 !important;
        letter-spacing: 0.03em;
        background-image: linear-gradient(90deg, #ff2a85, #ffe600, #00f5ff, #c026d3, #ff2a85) !important;
        background-size: 260% 3px !important;
        background-repeat: repeat-x !important;
        background-position: 0% 100% !important;
        text-shadow:
          -1.5px -1px 0 rgba(0, 245, 255, 0.95),
          1px 1px 0 #ff2a85,
          2px 2px 0 #e11d74,
          3px 3px 0 #b81d7a,
          4px 4px 0 #7e22ce,
          5px 5px 0 #4c1d95,
          6px 6px 0 #1e1038,
          0 0 18px rgba(255, 42, 133, 0.72),
          0 0 30px rgba(0, 245, 255, 0.42);
        padding: 0 4px 6px 4px;
        animation: agLbgHotlineUnderline 2.8s linear infinite;
      }

      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] b {
        display: inline;
        color: #fff9ff !important;
        -webkit-text-fill-color: #fff9ff !important;
        font-weight: 800 !important;
        background-image: linear-gradient(90deg, #ff2a85 0%, #ffe600 35%, #00f5ff 70%, #ff2a85 100%) !important;
        background-size: 240% 2.5px !important;
        background-repeat: repeat-x !important;
        background-position: 0% 100% !important;
        padding: 0 1px 2px 1px;
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
        text-shadow:
          -1.2px -0.8px 0 rgba(0, 245, 255, 0.90),
          1px 1px 0 #ff2a85,
          2px 2px 0 #c026d3,
          3px 3px 0 #6b21a8,
          4px 4px 0 #240c45,
          0 0 14px rgba(255, 42, 133, 0.58),
          0 0 22px rgba(0, 245, 255, 0.34);
      }

      html.ag-lbg-enabled.ag-lbg-txt-hotline [data-ag-lbg-chat-text="1"] a {
        color: #9bf8ff !important;
        -webkit-text-fill-color: #9bf8ff !important;
        background-image: linear-gradient(90deg, #00f5ff 0%, #ff2a85 50%, #ffe600 100%) !important;
        background-size: 240% 2px !important;
        background-repeat: repeat-x !important;
        background-position: 0% 100% !important;
        padding-bottom: 2px;
        text-shadow:
          1px 1px 0 rgba(255, 42, 133, 0.72),
          2px 2px 0 rgba(88, 28, 135, 0.72),
          0 0 12px rgba(0, 245, 255, 0.55);
        animation: agLbgHotlineUnderline 3.2s linear infinite;
      }

      /* Authentic Hotline Miami slow hypnotic sway ONLY on headings (keeps 60fps smooth!) */
      html.ag-lbg-enabled.ag-lbg-txt-hotline.ag-lbg-hotline-sway [data-ag-lbg-chat-text="1"][data-ag-lbg-heading] {
        animation:
          agLbgHotlineUnderline 4.2s linear infinite,
          agLbgHm2Swing3DHeading 6.4s ease-in-out infinite;
      }

      @keyframes agLbgHotlineSlide {
        0% { background-position: 0% 50%; }
        100% { background-position: 260% 50%; }
      }
      @keyframes agLbgHotlineUnderline {
        0% { background-position: 0% 100%; }
        100% { background-position: 240% 100%; }
      }
      @keyframes agLbgHm2BodyDepth3D {
        0%, 100% {
          text-shadow:
            -0.6px 0 0 rgba(0, 245, 255, 0.24),
            0.8px 0.8px 0 rgba(255, 42, 133, 0.28),
            0 2px 8px rgba(0, 0, 0, 0.90);
        }
        50% {
          text-shadow:
            -0.8px 0 0 rgba(0, 245, 255, 0.34),
            1.1px 1px 0 rgba(255, 42, 133, 0.36),
            0 2px 8px rgba(0, 0, 0, 0.90);
        }
      }
      @keyframes agLbgHm2Swing3DHeading {
        0%, 100% {
          transform: rotateZ(-0.85deg) translateY(0px);
          text-shadow:
            -1.2px -0.6px 0 rgba(0, 245, 255, 0.92),
            1px 1px 0 #ff2a85,
            2px 2px 0 #c026d3,
            3px 3px 0 #6b21a8,
            4px 4px 0 #240c45,
            0 0 16px rgba(255, 42, 133, 0.62),
            0 0 26px rgba(0, 245, 255, 0.36);
        }
        50% {
          transform: rotateZ(0.85deg) translateY(-1.2px);
          text-shadow:
            1.2px -0.6px 0 rgba(255, 42, 133, 0.92),
            -1px 1px 0 #00f5ff,
            -2px 2px 0 #38bdf8,
            -3px 3px 0 #6b21a8,
            -4px 4px 0 #240c45,
            0 0 16px rgba(0, 245, 255, 0.62),
            0 0 26px rgba(255, 42, 133, 0.38);
        }
      }
      @keyframes agLbgHm2Shadow3DStrong {
        0%, 100% {
          text-shadow:
            -1.2px -0.8px 0 rgba(0, 245, 255, 0.92),
            1px 1px 0 #ff2a85,
            2px 2px 0 #c026d3,
            3px 3px 0 #6b21a8,
            4px 4px 0 #240c45,
            0 0 14px rgba(255, 42, 133, 0.58),
            0 0 22px rgba(0, 245, 255, 0.34);
        }
        25% {
          text-shadow:
            0 -1px 0 rgba(255, 230, 0, 0.82),
            0 1px 0 #ff2a85,
            0 2px 0 #c026d3,
            0 3px 0 #6b21a8,
            0 4px 0 #240c45,
            0 0 14px rgba(192, 38, 211, 0.55),
            0 0 22px rgba(0, 245, 255, 0.35);
        }
        50% {
          text-shadow:
            1.2px -0.8px 0 rgba(255, 42, 133, 0.92),
            -1px 1px 0 #00f5ff,
            -2px 2px 0 #38bdf8,
            -3px 3px 0 #6b21a8,
            -4px 4px 0 #240c45,
            0 0 14px rgba(0, 245, 255, 0.60),
            0 0 22px rgba(255, 42, 133, 0.36);
        }
        75% {
          text-shadow:
            0 -1px 0 rgba(0, 245, 255, 0.85),
            0 1px 0 #ff2a85,
            0 2px 0 #c026d3,
            0 3px 0 #6b21a8,
            0 4px 0 #240c45,
            0 0 14px rgba(255, 42, 133, 0.55),
            0 0 22px rgba(0, 245, 255, 0.35);
        }
      }

      /* === LIQUID GLASS SHIMMER TEXT MODE === */
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"][data-ag-lbg-heading],
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"] strong,
      html.ag-lbg-enabled.ag-lbg-txt-liquid [data-ag-lbg-chat-text="1"] b {
        background: linear-gradient(95deg, #ffffff 0%, #c8f1ff 30%, var(--lbg-accent) 50%, #f5d0ff 72%, #ffffff 100%);
        background-size: 240% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 0 10px color-mix(in srgb, var(--lbg-accent) 42%, transparent));
        animation: agLbgShimmer 5.5s ease-in-out infinite;
      }

      html.ag-lbg-enabled .ag-lbg-reveal {
        animation: agLbgTextIn 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      @keyframes agLbgTextIn {
        from { opacity: 0; transform: translateY(7px) scale(0.992); filter: blur(4px); }
        to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }

      @keyframes agLbgShimmer {
        0%, 100% { background-position: 0% center; }
        50% { background-position: 100% center; }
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

      /* Continuous Rotating Neon/Liquid Glass Border on Chat Composer (hollow masked ring — zero interior bleed!) */
      html.ag-lbg-enabled .ag-lbg-composer-card {
        position: relative !important;
        border-radius: 18px !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        background: rgba(14, 17, 26, 0.72) !important;
        background-image: none !important;
        transition: box-shadow 0.35s ease, border-color 0.3s ease !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        padding: 1.5px;
        background: conic-gradient(from var(--lbg-border-angle), var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85), #a855f7, #ffe600, var(--hm-c2, #00f5ff));
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: exclude;
        pointer-events: none;
        z-index: 2;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-focused,
      html.ag-lbg-enabled.ag-lbg-composer-always .ag-lbg-composer-card {
        border-color: transparent !important;
        box-shadow:
          0 0 16px color-mix(in srgb, var(--hm-c2, #00f5ff) 22%, transparent),
          0 0 26px color-mix(in srgb, var(--hm-c1, #ff2a85) 18%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-focused::before,
      html.ag-lbg-enabled.ag-lbg-composer-always .ag-lbg-composer-card::before {
        opacity: 0.92;
        animation: agLbgBorderSpin 4.2s linear infinite;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-typing {
        border-color: transparent !important;
        box-shadow:
          0 0 24px color-mix(in srgb, var(--hm-c2, #00f5ff) 44%, transparent),
          0 0 42px color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent),
          inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
      }

      html.ag-lbg-enabled .ag-lbg-composer-card.ag-lbg-composer-typing::before {
        opacity: 1;
        background: conic-gradient(from var(--lbg-border-angle), var(--hm-c2, #00f5ff), var(--hm-c1, #ff2a85), #ffe600, #a855f7, #38ef7d, var(--hm-c2, #00f5ff));
        animation: agLbgBorderSpin 1.5s linear infinite;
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

      /* Sidebar Iridescent Sections */
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head] {
        font-weight: 700 !important;
        letter-spacing: 0.04em !important;
        background-size: 240% auto !important;
        -webkit-background-clip: text !important;
        background-clip: text !important;
        -webkit-text-fill-color: transparent !important;
        animation: agLbgShimmer 6s ease-in-out infinite !important;
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="pinned"] {
        background-image: linear-gradient(90deg, #ffe29f 0%, #ffa99f 35%, #ff719a 65%, #ffe29f 100%) !important;
        filter: drop-shadow(0 0 5px rgba(255, 180, 110, 0.28));
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="projects"] {
        background-image: linear-gradient(90deg, #5efce8 0%, #38bdf8 45%, #818cf8 80%, #5efce8 100%) !important;
        filter: drop-shadow(0 0 5px rgba(56, 220, 248, 0.28));
      }
      html.ag-lbg-enabled.ag-lbg-sidebar-glow [data-ag-lbg-sec-head="chats"] {
        background-image: linear-gradient(90deg, #c084fc 0%, #818cf8 45%, #f472b6 80%, #c084fc 100%) !important;
        filter: drop-shadow(0 0 5px rgba(168, 112, 255, 0.28));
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
        animation: agLbgCardFlow 6s ease-in-out infinite !important;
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
        filter: blur(var(--lbg-media-blur)) saturate(calc(var(--lbg-media-sat) + var(--lbg-bpm-boost, 0) * 0.28)) brightness(calc(var(--lbg-media-bright) + var(--lbg-bpm-boost, 0) * 0.06));
        transform: translate3d(var(--lbg-px, 0px), var(--lbg-py, 0px), 0) scale(var(--lbg-media-scale));
        will-change: transform, filter;
      }
      #ag-lbg-orbs {
        position: absolute; inset: -16%; opacity: var(--lbg-iridescence);
        mix-blend-mode: screen; filter: blur(42px) saturate(1.4); transition: opacity 0.35s ease;
      }
      .ag-lbg-orb { position: absolute; border-radius: 50%; will-change: transform; }
      .ag-lbg-orb-1 { width: 66vmax; height: 66vmax; top: -14%; left: -10%; animation: agLbgDrift1 var(--lbg-anim-dur) ease-in-out infinite alternate; }
      .ag-lbg-orb-2 { width: 62vmax; height: 62vmax; bottom: -18%; right: -12%; animation: agLbgDrift2 calc(var(--lbg-anim-dur) * 1.21) ease-in-out infinite alternate; }
      .ag-lbg-orb-3 { width: 52vmax; height: 52vmax; top: 24%; left: 30%; animation: agLbgDrift3 calc(var(--lbg-anim-dur) * 0.85) ease-in-out infinite alternate; }

      #ag-lbg-fluid-canvas {
        position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
        mix-blend-mode: screen; filter: blur(20px) saturate(1.55); opacity: 0.68;
      }
      #ag-lbg-sheen {
        position: absolute; inset: -50%; opacity: calc(var(--lbg-iridescence) * 0.34);
        background: conic-gradient(from 0deg at 50% 50%, rgba(110, 215, 255, 0.24), rgba(195, 115, 255, 0.18), rgba(80, 255, 210, 0.2), rgba(255, 145, 210, 0.16), rgba(110, 215, 255, 0.24));
        mix-blend-mode: soft-light; animation: agLbgSpin calc(var(--lbg-anim-dur) * 2.0) linear infinite;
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

      /* === HOTLINE MIAMI v5 INTERACTIVE FX === */
      html.ag-lbg-enabled {
        --lbg-bpm-boost: 0;
        --lbg-shake-px: 1.8px;
      }
      html.ag-lbg-enabled #ag-lbg-orbs {
        filter: blur(46px) saturate(calc(1.35 + var(--lbg-bpm-boost) * 0.55)) brightness(calc(1 + var(--lbg-bpm-boost) * 0.16));
        transition: opacity 0.35s ease;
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
        gap: 5px;
        margin-bottom: 10px;
      }
      .lbg-mask-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 6px 2px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.05);
        color: #eef2ff;
        cursor: pointer;
        transition: transform 0.14s ease, border-color 0.14s ease, background 0.14s ease;
      }
      .lbg-mask-btn:hover {
        transform: translateY(-2px) scale(1.04);
        background: rgba(255, 255, 255, 0.12);
      }
      .lbg-mask-btn.active {
        border-color: #ff2a85;
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.28), rgba(0, 224, 255, 0.22));
        box-shadow: 0 0 14px rgba(255, 42, 133, 0.35);
      }
      .lbg-mask-btn img {
        width: 38px;
        height: 38px;
        object-fit: contain;
        image-rendering: pixelated;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.7));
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
      #ag-liquid-bg-fab {
        position: fixed; left: 112px; bottom: 8px; z-index: 2147482900;
        width: 36px; height: 36px; border-radius: 999px;
        border: 1.5px solid color-mix(in srgb, var(--hm-c1, #ff2a85) 65%, rgba(255, 255, 255, 0.3));
        background: linear-gradient(135deg, color-mix(in srgb, var(--hm-c1, #ff2a85) 36%, transparent), color-mix(in srgb, var(--hm-c2, #00f5ff) 36%, transparent));
        backdrop-filter: blur(14px) saturate(1.8); -webkit-backdrop-filter: blur(14px) saturate(1.8);
        box-shadow: 0 4px 18px color-mix(in srgb, var(--hm-c1, #ff2a85) 35%, rgba(0, 0, 0, 0.55)), inset 0 1px 0 rgba(255, 255, 255, 0.35);
        cursor: pointer; display: flex; align-items: center; justify-content: center;
        color: #fff; opacity: 0.94;
        transform: scale(calc(1 + var(--lbg-bpm-boost, 0) * 0.14));
        transition: opacity 0.2s ease, box-shadow 0.2s ease; user-select: none;
      }
      #ag-liquid-bg-fab:hover { opacity: 1; transform: scale(1.14); }

      /* Floating Studio Drawer v8 */
      #ag-liquid-bg-studio {
        position: fixed; left: 14px; bottom: 50px; z-index: 2147483000;
        width: 386px; max-height: calc(100vh - 76px); overflow-y: auto;
        border-radius: 18px; border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(14, 17, 26, 0.88);
        backdrop-filter: blur(28px) saturate(1.85); -webkit-backdrop-filter: blur(28px) saturate(1.85);
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.24);
        color: #eef2ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 12px !important; padding: 14px; display: none; box-sizing: border-box;
      }
      #ag-liquid-bg-studio.open { display: block; }
      #ag-liquid-bg-studio * { box-sizing: border-box; text-shadow: none !important; }
      .lbg-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; gap: 6px; }
      .lbg-title { font-size: 12.5px; font-weight: 700; white-space: nowrap; }
      .lbg-tabs {
        display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px;
        background: rgba(255, 255, 255, 0.06); padding: 3px; border-radius: 10px; margin-bottom: 10px;
      }
      .lbg-tabs button {
        border: none; background: transparent; color: rgba(255, 255, 255, 0.68);
        padding: 6px 2px; border-radius: 7px; font-size: 10px; font-weight: 600; cursor: pointer;
      }
      .lbg-tabs button.active {
        background: linear-gradient(135deg, rgba(255, 42, 133, 0.36), rgba(0, 224, 255, 0.36));
        color: #fff; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25);
      }
      .lbg-section { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(238, 242, 255, 0.55); margin: 8px 0 6px; }
      .lbg-seg {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
        background: rgba(255, 255, 255, 0.06); padding: 3px; border-radius: 10px; margin-bottom: 8px;
      }
      .lbg-seg.cols-4 { grid-template-columns: repeat(4, 1fr); }
      .lbg-seg button {
        border: none; background: transparent; color: rgba(255, 255, 255, 0.72);
        padding: 6px 4px; border-radius: 7px; font-size: 11px; font-weight: 500; cursor: pointer;
      }
      .lbg-seg button.active { background: rgba(110, 200, 255, 0.32); color: #fff; }
      .lbg-presets, .lbg-toggles { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }
      .lbg-chip {
        border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(255, 255, 255, 0.06);
        color: #e2e8f0; border-radius: 999px; padding: 5px 10px; font-size: 11px; cursor: pointer;
      }
      .lbg-chip.active { border-color: rgba(255, 96, 178, 0.85); background: rgba(255, 42, 133, 0.24); color: #fff; }
      .lbg-sound-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
      .lbg-sound-card {
        border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(255, 255, 255, 0.05);
        border-radius: 10px; padding: 8px; text-align: left; color: #eef2ff; cursor: pointer;
      }
      .lbg-sound-card.active { border-color: rgba(0, 238, 255, 0.85); background: rgba(0, 210, 255, 0.2); }
      .lbg-sound-card .sn { font-size: 12px; font-weight: 600; display: block; }
      .lbg-sound-card .sd { font-size: 10px; color: rgba(238, 242, 255, 0.62); display: block; margin-top: 2px; }
      .lbg-drop {
        border: 1px dashed rgba(255, 255, 255, 0.3); border-radius: 12px; padding: 9px;
        text-align: center; background: rgba(255, 255, 255, 0.04); margin-bottom: 8px; cursor: pointer;
      }
      .lbg-drop.dragover { border-color: #60c8ff; background: rgba(96, 200, 255, 0.16); }
      .lbg-slider { margin-bottom: 8px; }
      .lbg-slider label { display: flex; justify-content: space-between; color: rgba(238, 242, 255, 0.82); margin-bottom: 2px; font-size: 11px; }
      .lbg-slider input[type="range"] { width: 100%; accent-color: #ff4fa3; cursor: pointer; }
      .lbg-media-list { display: flex; flex-direction: column; gap: 4px; max-height: 110px; overflow-y: auto; margin-bottom: 8px; }
      .lbg-media-item {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 5px 8px; border-radius: 8px; background: rgba(255, 255, 255, 0.05);
        border: 1px solid transparent; cursor: pointer;
      }
      .lbg-media-item.active { border-color: rgba(112, 200, 255, 0.7); background: rgba(112, 200, 255, 0.18); }
      .lbg-media-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }
      .lbg-btn-sm {
        border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(255, 255, 255, 0.09);
        color: #fff; border-radius: 7px; padding: 4px 8px; font-size: 11px; cursor: pointer;
      }
      .lbg-btn-sm:hover { background: rgba(255, 255, 255, 0.18); }
      .lbg-btn-sm.active-pill { border-color: #46f5c0; background: rgba(70, 245, 192, 0.24); color: #fff; }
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

      /* Integrated Usage Hover Popover */
      #ag-lbg-usage-popover {
        position: fixed;
        top: 38px;
        right: 240px;
        z-index: 2147483050;
        width: 392px;
        border-radius: 16px;
        border: 1px solid rgba(110, 220, 255, 0.28);
        background: linear-gradient(135deg, rgba(13, 18, 32, 0.90), rgba(24, 14, 38, 0.92));
        backdrop-filter: blur(24px) saturate(1.85);
        -webkit-backdrop-filter: blur(24px) saturate(1.85);
        box-shadow: 0 20px 54px rgba(0, 0, 0, 0.62), 0 0 24px rgba(0, 245, 255, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        color: #eef2ff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
        font-size: 11.5px;
        padding: 12px 14px;
        display: none;
        box-sizing: border-box;
      }
      #ag-lbg-usage-popover.open { display: block; }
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
    document.querySelectorAll('[data-ag-lbg-surface], [data-ag-lbg-winbtn], [data-ag-lbg-actions], [data-ag-lbg-popover], [data-ag-lbg-chat-text], [data-ag-lbg-heading], [data-ag-lbg-code], [data-ag-lbg-chat-bar], [data-ag-lbg-user-bubble], [data-ag-lbg-pad], [data-ag-lbg-clear-bg]').forEach((el) => {
      el.removeAttribute('data-ag-lbg-surface');
      el.removeAttribute('data-ag-lbg-winbtn');
      el.removeAttribute('data-ag-lbg-actions');
      el.removeAttribute('data-ag-lbg-popover');
      el.removeAttribute('data-ag-lbg-chat-text');
      el.removeAttribute('data-ag-lbg-heading');
      el.removeAttribute('data-ag-lbg-code');
      el.removeAttribute('data-ag-lbg-chat-bar');
      el.removeAttribute('data-ag-lbg-user-bubble');
      el.removeAttribute('data-ag-lbg-pad');
      el.removeAttribute('data-ag-lbg-clear-bg');
      el.style.removeProperty('--ag-lbg-rgb');
    });
    document.querySelectorAll('[data-ag-lbg-item], [data-ag-lbg-sec-head]').forEach((el) => {
      el.removeAttribute('data-ag-lbg-item');
      el.removeAttribute('data-ag-lbg-sec-head');
      el.style.removeProperty('animation-delay');
    });
    checkedSurfaceNodes = new WeakSet();
    checkedBubbleNodes = new WeakSet();
  }

  function scanChatTypography() {
    const cfg = currentState && currentState.config;
    if (!cfg || !cfg.enabled) return;

    const textNodes = document.querySelectorAll('p, li, blockquote, h1, h2, h3');
    for (const el of textNodes) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"], aside, nav, header, button, [role="menu"], [role="listbox"], [role="tooltip"], [role="dialog"], [data-ag-lbg-popover], [data-ag-lbg-item]')) continue;
      if (el.hasAttribute('data-ag-lbg-chat-text')) {
        if (el.tagName === 'H1' && !el.hasAttribute('data-ag-lbg-heading')) el.setAttribute('data-ag-lbg-heading', '1');
        else if (el.tagName === 'H2' && !el.hasAttribute('data-ag-lbg-heading')) el.setAttribute('data-ag-lbg-heading', '2');
        else if (el.tagName === 'H3' && !el.hasAttribute('data-ag-lbg-heading')) el.setAttribute('data-ag-lbg-heading', '3');
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width < 120 || rect.height < 14) continue;
      if (rect.left < 200) continue; // skip left sidebar

      el.setAttribute('data-ag-lbg-chat-text', '1');
      if (el.tagName === 'H1') el.setAttribute('data-ag-lbg-heading', '1');
      else if (el.tagName === 'H2') el.setAttribute('data-ag-lbg-heading', '2');
      else if (el.tagName === 'H3') el.setAttribute('data-ag-lbg-heading', '3');
    }

    const codeBlocks = document.querySelectorAll('pre');
    for (const pre of codeBlocks) {
      if (!(pre instanceof HTMLElement)) continue;
      if (pre.hasAttribute('data-ag-lbg-code')) continue;
      if (pre.closest('#ag-liquid-bg-studio, aside, nav')) continue;
      const rect = pre.getBoundingClientRect();
      if (rect.width < 140 || rect.left < 200) continue;
      pre.setAttribute('data-ag-lbg-code', '1');
    }

    // Style wide collapsible/thinking/status bars in chat (e.g., "Worked for 10m >", "1 file changed")
    const chatBars = document.querySelectorAll('button, [role="button"], summary, div');
    const workedBarsFound = new Set();
    let latestWorkedText = '';
    for (const el of chatBars) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-studio, #ag-liquid-bg-fab, aside, nav, header, [role="menu"], [role="dialog"], [data-ag-lbg-popover], [data-ag-lbg-item], pre, .ag-lbg-composer-card')) continue;
      if (el.children.length > 6) continue;
      const rect = el.getBoundingClientRect();
      if (rect.left < 200 || rect.width < 140 || rect.height < 18 || rect.height > 58) continue;
      const txt = (el.textContent || '').trim();
      if (!txt || txt.length > 90) continue;
      if (/^worked for\s+\d+/i.test(txt)) {
        let bar = el;
        const p = el.parentElement;
        if (p instanceof HTMLElement && !p.closest('#ag-liquid-bg-studio, pre, .ag-lbg-composer-card')) {
          const pr = p.getBoundingClientRect();
          if (pr.height >= 18 && pr.height <= 58 && pr.width >= rect.width && pr.left >= 200 && p.children.length <= 4) {
            bar = p;
          }
        }
        workedBarsFound.add(bar);
        latestWorkedText = txt.split('\n')[0].slice(0, 32);
        if (!bar.hasAttribute('data-ag-lbg-chat-bar')) bar.setAttribute('data-ag-lbg-chat-bar', '1');
      } else if (!el.hasAttribute('data-ag-lbg-chat-bar') && /^(thought for|thinking|running|ran |\d+\s+file)/i.test(txt)) {
        let bar = el;
        const p = el.parentElement;
        if (p instanceof HTMLElement && !p.closest('#ag-liquid-bg-studio, pre, .ag-lbg-composer-card')) {
          const pr = p.getBoundingClientRect();
          if (pr.height >= 20 && pr.height <= 58 && pr.width >= rect.width && pr.left >= 200 && p.children.length <= 4) {
            bar = p;
          }
        }
        bar.setAttribute('data-ag-lbg-chat-bar', '1');
      }
    }

    // Reliably trigger STAGE CLEAR when a new "Worked for ..." finishes (works even on React in-place text updates!)
    const curWorkedCount = workedBarsFound.size;
    const nowTs = Date.now();
    if (hmKnownWorkedCount < 0 || nowTs - hmBootTs < 3500 || nowTs - hmLastVhsTs < 2500) {
      hmKnownWorkedCount = curWorkedCount;
    } else if (curWorkedCount > hmKnownWorkedCount) {
      hmKnownWorkedCount = curWorkedCount;
      triggerStageClear(latestWorkedText || 'FLOOR CLEARED');
    } else if (curWorkedCount < hmKnownWorkedCount) {
      hmKnownWorkedCount = curWorkedCount;
    }

    // Style right-aligned user message bubbles in chat as frosted Liquid Glass (cached with WeakSet to prevent lag)
    const vw = window.innerWidth || 1280;
    const bubbleCandidates = document.querySelectorAll('div');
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

  function tagIfPopover(el, vw, vh) {
    if (!(el instanceof HTMLElement)) return;
    if (el.id && (el.id.startsWith('ag-liquid-bg') || el.id.startsWith('ag-lbg-') || el.id.startsWith('ag-usage-monitor'))) return;
    if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"]')) return;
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

    // Scope queries to sidebar container when found (cuts ~3500 nodes -> ~120 nodes!)
    let sidebarScope = document.querySelector('aside, nav');
    if (sidebarScope) {
      const sr = sidebarScope.getBoundingClientRect();
      if (sr.width < 160 || sr.width > 420 || sr.height < vh * 0.5) sidebarScope = null;
    }
    const queryRoot = sidebarScope || document;

    const textEls = queryRoot.querySelectorAll('div, span, p, h2, h3, h4, button');
    for (const el of textEls) {
      if (!(el instanceof HTMLElement)) continue;
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-usage-hud, #ag-lbg-usage-popover')) continue;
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

      if (txt === 'pinned conversations' || txt === 'pinned') {
        if (pinnedY === null || rect.top < pinnedY) pinnedY = rect.top;
        el.setAttribute('data-ag-lbg-sec-head', 'pinned');
        seenHeads.add(el);
      } else if (txt === 'projects') {
        if (projectsY === null || rect.top < projectsY) projectsY = rect.top;
        el.setAttribute('data-ag-lbg-sec-head', 'projects');
        seenHeads.add(el);
      } else if (txt === 'conversations') {
        if (chatsY === null || rect.top < chatsY) chatsY = rect.top;
        el.setAttribute('data-ag-lbg-sec-head', 'chats');
        seenHeads.add(el);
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
      if (btn.closest('#ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"]')) continue;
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

  function scanComposerCard() {
    const input = document.querySelector('textarea:not(#ag-liquid-bg-studio *), [contenteditable="true"]:not(#ag-liquid-bg-studio *)');
    if (input instanceof HTMLElement) {
      const card = findOuterComposerCard(input);
      if (card) {
        card.classList.add('ag-lbg-composer-card');
        if (document.activeElement === input || card.contains(document.activeElement)) {
          card.classList.add('ag-lbg-composer-focused');
          activeComposerEl = card;
        }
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
      if (el.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-usage-monitor-capsule, #ag-usage-monitor-portal, [data-ag-overlay-host="1"], pre, code')) { checkedSurfaceNodes.add(el); continue; }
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

      const isInLeftSidebar = rect.left < 320 && rect.right <= 440;
      const isStickyHeader = cs.position === 'sticky' || (isInLeftSidebar && rect.height >= 18 && rect.height <= 46);
      const isTopTitleBar = rect.top <= 4 && rect.height <= 50;
      const isLargeCanvas = rect.width >= vw * 0.5 && rect.height >= vh * 0.5;
      const isFullRoot = rect.width >= vw * 0.92 && rect.height >= vh * 0.92;
      const isSidebar = isInLeftSidebar && rect.width >= 160 && rect.height >= vh * 0.5;

      el.style.setProperty('--ag-lbg-rgb', `${parsed.r}, ${parsed.g}, ${parsed.b}`);

      if (isFullRoot || isLargeCanvas || isStickyHeader || isTopTitleBar) {
        el.setAttribute('data-ag-lbg-surface', 'clear');
      } else if (isSidebar || (rect.width >= 160 && rect.height >= 80)) {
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
    const hudOn = cfg.usageHud !== false && typeof api.getUsage === 'function';
    docEl.classList.toggle('ag-lbg-usage-hud', hudOn);
    docEl.classList.toggle('ag-lbg-hide-ext-um', hudOn && cfg.hideExternalUsageBar !== false);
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

    const fab = document.getElementById(FAB_ID);
    if (fab) fab.style.display = cfg.showFab === false ? 'none' : 'flex';
    if (state.updateStatus) updateStatus = state.updateStatus;
    updateMaskVisuals();
    renderUsageHud();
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
        if (st) st.classList.add('open');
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
    if (!cfg || !cfg.enabled || cfg.usageHud === false) return;
    if (typeof api.getUsage !== 'function') return;
    try {
      const res = await api.getUsage();
      if (res && res.ok) {
        usageData = res;
        renderUsageHud();
      }
    } catch {}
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

  function ensureStudioUi() {
    if (!document.getElementById(FAB_ID)) {
      const fab = document.createElement('button');
      fab.id = FAB_ID;
      fab.title = 'Liquid Glass Studio v8 (Ctrl+Shift+B)';
      fab.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18"/><path d="M12 7a5 5 0 0 1 5 5"/></svg>`;
      fab.addEventListener('click', (e) => {
        e.stopPropagation();
        playKeySound('ui');
        studioOpen = !studioOpen;
        const st = document.getElementById(STUDIO_ID);
        if (st) st.classList.toggle('open', studioOpen);
        if (studioOpen) renderStudio();
      });
      document.body.appendChild(fab);
    }

    if (!document.getElementById(STUDIO_ID)) {
      const panel = document.createElement('div');
      panel.id = STUDIO_ID;
      document.body.appendChild(panel);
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

    const sliderHtml = (key, label, min, max, step, val, suffix = '') => `
      <div class="lbg-slider">
        <label><span>${label}</span><span data-val="${key}">${val}${suffix}</span></label>
        <input type="range" data-key="${key}" data-suf="${suffix}" min="${min}" max="${max}" step="${step}" value="${val}" />
      </div>
    `;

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

        <div class="lbg-section">Dynamic Glow Effects</div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.sidebarGlow !== false ? 'active' : ''}" id="lbg-fx-sidebar">Sidebar Prism</button>
          <button class="lbg-chip ${cfg.typingFx !== false ? 'active' : ''}" id="lbg-fx-typing">Typing Sparks</button>
          <button class="lbg-chip ${cfg.composerAlwaysGlow !== false ? 'active' : ''}" id="lbg-fx-comp-always">Always-Flow Input</button>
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
          ${Object.entries(HOTLINE_MASKS).map(([k, m]) => {
            const spr = getHmSprite(`mask_${k}`);
            return `
              <button class="lbg-mask-btn ${curMask === k ? 'active' : ''}" data-mask="${k}" title="${m.label} - ${m.role}">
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
          <button class="lbg-chip ${cfg.hmReticle !== false ? 'active' : ''}" id="lbg-hm-reticle">Pixel Crosshair</button>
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
        <div class="lbg-section">Hotline Miami Radio (Local OST Streaming)</div>
        <div class="lbg-ost-bar">
          <button class="lbg-btn-sm" id="lbg-ost-prev">&laquo;</button>
          <button class="lbg-btn-sm ${ostPlaying ? 'active-pill' : ''}" id="lbg-ost-play">${ostPlaying ? 'Pause' : 'Play'}</button>
          <button class="lbg-btn-sm" id="lbg-ost-next">&raquo;</button>
          <span class="lbg-ost-title">${curTrack ? escHtml(curTrack.title) : 'No tracks'}</span>
          <button class="lbg-btn-sm ${ostMuffled ? 'active-pill' : ''}" id="lbg-ost-muffle" title="Club Low-Pass Filter">Muffle</button>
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
        <div class="lbg-section">Saved Profile Slots (1-Click Switch)</div>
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
      `;
    } else if (activeTab === 'sound') {
      bodyHtml = `
        <div class="lbg-section">Dynamic Sound Packs (click to preview)</div>
        <div class="lbg-sound-grid">
          ${Object.entries(SOUND_PACKS).map(([k, info]) => `
            <button class="lbg-sound-card ${soundPack === k ? 'active' : ''}" data-sound="${k}">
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
      bodyHtml = `
        <div class="lbg-section">Integrated Usage Monitor HUD</div>
        <div class="lbg-toggles">
          <button class="lbg-chip ${cfg.usageHud !== false ? 'active' : ''}" id="lbg-hud-en">Liquid Usage HUD</button>
          <button class="lbg-chip ${cfg.hideExternalUsageBar !== false ? 'active' : ''}" id="lbg-hud-hide-ext">Hide Standalone UM Bar</button>
        </div>
        ${sliderHtml('usageWeeklyTokenBudgetM', 'Weekly Token Budget (Teams/Local)', 20, 500, 10, wkTokM, 'M')}
        ${sliderHtml('usageWeeklyCostBudget', 'Weekly Cost Budget ($)', 10, 500, 10, wkCost, '$')}
        <div style="font-size:10.5px;opacity:0.7;margin-bottom:10px;line-height:1.4;">
          When Google Teams Premium hides official G5h/Gw %, the HUD automatically tracks your real local 5h &amp; weekly tokens/cost against these budgets instead of showing --%.
        </div>

        <div class="lbg-section">GitHub Auto-Updater (1-Click)</div>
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
      <div class="lbg-head">
        <span class="lbg-title">Liquid Glass Studio v8</span>
        <div style="display:flex;gap:4px;align-items:center;">
          ${headUpdBtn}
          <button class="lbg-btn-sm ${cfg.focusMode ? 'active-pill' : ''}" id="lbg-focus" title="Focus / Work Mode (Ctrl+Shift+H)">Focus</button>
          <button class="lbg-btn-sm" id="lbg-reload" title="Reload UI">Reload</button>
          <button class="lbg-btn-sm" id="lbg-toggle-en">${cfg.enabled ? 'ON' : 'OFF'}</button>
          <button class="lbg-btn-sm" id="lbg-close">X</button>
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

      ${bodyHtml}
    `;

    panel.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        playKeySound('ui');
        activeTab = b.getAttribute('data-tab') || 'ui';
        renderStudio();
      });
    });

    panel.querySelector('#lbg-head-upd')?.addEventListener('click', () => {
      if (updateStatus && updateStatus.updateAvailable) {
        void runAutoUpdate(false);
      } else {
        activeTab = 'hud';
        renderStudio();
        void runCheckUpdate(true);
      }
    });
    panel.querySelector('#lbg-hud-en')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ usageHud: cfg.usageHud === false }, true).then(() => { void pollUsageOnce(); });
    });
    panel.querySelector('#lbg-hud-hide-ext')?.addEventListener('click', () => {
      playKeySound('ui');
      void savePatch({ hideExternalUsageBar: cfg.hideExternalUsageBar === false }, true);
    });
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
      return;
    }

    if (e.ctrlKey && e.shiftKey && (e.code === 'KeyH' || e.key.toLowerCase() === 'h' || e.key.toLowerCase() === 'р')) {
      e.preventDefault();
      toggleFocusMode();
      return;
    }

    if (e.ctrlKey && e.shiftKey && (e.code === 'KeyB' || e.key.toLowerCase() === 'b' || e.key.toLowerCase() === 'и')) {
      e.preventDefault();
      ensureStudioUi();
      studioOpen = !studioOpen;
      const st = document.getElementById(STUDIO_ID);
      if (st) st.classList.toggle('open', studioOpen);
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
    if (e.target instanceof HTMLElement && !e.target.closest('#ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-lbg-usage-hud, #ag-lbg-usage-popover')) {
      spawnClickReticle(e.clientX, e.clientY);
      const sidebarItem = e.target.closest('[data-ag-lbg-item]');
      const newConvBtn = e.target.closest('button');
      if (sidebarItem) {
        triggerVhsSwitch((sidebarItem.textContent || '').trim());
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
      }
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    resizeFluidCanvas();
    scheduleScan(200);
  });

  window.addEventListener('scroll', () => scheduleScan(240), { passive: true, capture: true });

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
      if (tgt instanceof HTMLElement && tgt.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-usage-monitor-capsule, #ag-usage-monitor-portal')) {
        continue;
      }
      relevant = true;
      for (const node of m.addedNodes) {
        if (!(node instanceof HTMLElement)) continue;
        if (node.closest('#ag-liquid-bg-root, #ag-liquid-bg-studio, #ag-liquid-bg-fab, #ag-liquid-bg-fx, #ag-lbg-hm-hud, #ag-lbg-hm-vhs, #ag-lbg-hm-stage, #ag-lbg-hm-scanlines, #ag-lbg-usage-hud, #ag-lbg-usage-popover, #ag-usage-monitor-capsule, #ag-usage-monitor-portal')) continue;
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
              if (node.tagName === 'H1') node.setAttribute('data-ag-lbg-heading', '1');
              else if (node.tagName === 'H2') node.setAttribute('data-ag-lbg-heading', '2');
              else if (node.tagName === 'H3') node.setAttribute('data-ag-lbg-heading', '3');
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
    startUsagePolling();
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(scheduleScan, 500);
    setTimeout(scheduleScan, 1600);
  }

  void boot();
})();
