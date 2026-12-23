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

