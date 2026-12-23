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
