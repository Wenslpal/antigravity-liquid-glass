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

