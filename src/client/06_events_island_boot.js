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
