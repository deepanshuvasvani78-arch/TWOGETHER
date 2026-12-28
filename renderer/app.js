(() => {
  function uiIcon(name, size = 16, cls = '', fill = 'none') {
    return window.UsIcons ? window.UsIcons.svg(name, size, cls, fill) : '';
  }

  const BUCKET_ICONS = {
    Travel: 'plane',
    Food: 'utensils',
    Movies: 'film',
    'Little Things': 'sparkles'
  };

  const GALLERY_DEFAULT_CATS = ['Us Together', 'Dates', 'Trips', 'Selfies', 'Cozy Nights', 'Special'];
  const CHAT_REACTIONS = ['❤️', '🌸', '🥹', '😂', '🫶', '🌙'];
  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const DOW_SHORT = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const THEME_PRESETS = [
    {
      id: 'sakura-night',
      name: 'Sakura Night',
      vibe: 'Cute • Moonlit Petals',
      icon: '🌸',
      scene: 'sakura',
      bg: '#13091f',
      card: '#1d0f2e',
      accent: '#f49ac2',
      text: '#fdf5f9',
      petal: '#f49ac2'
    },
    {
      id: 'strawberry-milk',
      name: 'Strawberry Milk',
      vibe: 'Cute • Pastel Clouds',
      icon: '🍓',
      scene: 'clouds',
      bg: '#23101d',
      card: '#331729',
      accent: '#ff8fab',
      text: '#fff5f8',
      petal: '#ffb3c6'
    },
    {
      id: 'lavender-cloud',
      name: 'Lavender Cloud',
      vibe: 'Cute • Dreamy Glow',
      icon: '🧁',
      scene: 'clouds',
      bg: '#16112b',
      card: '#231b42',
      accent: '#d8b4fe',
      text: '#f8f5ff',
      petal: '#e9d5ff'
    },
    {
      id: 'aurora-midnight',
      name: 'Aurora Midnight',
      vibe: 'Bold • Northern Lights',
      icon: '🌌',
      scene: 'aurora',
      bg: '#06121e',
      card: '#0b1e30',
      accent: '#38bdf8',
      text: '#f0f9ff',
      petal: '#67e8f9'
    },
    {
      id: 'cyber-neon',
      name: 'Cyber Neon',
      vibe: 'Bold • Synthwave Grid',
      icon: '⚡',
      scene: 'neon',
      bg: '#09061a',
      card: '#130d30',
      accent: '#f472b6',
      text: '#fdf4ff',
      petal: '#22d3ee'
    },
    {
      id: 'crimson-velvet',
      name: 'Crimson Velvet',
      vibe: 'Bold • Ruby Sparkles',
      icon: '🔥',
      scene: 'sparkles',
      bg: '#14060c',
      card: '#280b18',
      accent: '#fb3768',
      text: '#fff4f6',
      petal: '#fb7185'
    },
    {
      id: 'cozy-fireplace',
      name: 'Cozy Fireplace',
      vibe: 'Cozy • Warm Embers',
      icon: '🪵',
      scene: 'fireplace',
      bg: '#1b0f09',
      card: '#2c1910',
      accent: '#f5b971',
      text: '#fdf6ee',
      petal: '#fb923c'
    },
    {
      id: 'rainy-cafe',
      name: 'Rainy Cafe',
      vibe: 'Cozy • Rain & Bokeh',
      icon: '☕',
      scene: 'rain',
      bg: '#141117',
      card: '#231d26',
      accent: '#e6b88a',
      text: '#fbf7f2',
      petal: '#cbd5e1'
    },
    {
      id: 'starlit-forest',
      name: 'Starlit Forest',
      vibe: 'Cozy • Fireflies',
      icon: '🌲',
      scene: 'fireflies',
      bg: '#0a1712',
      card: '#12261e',
      accent: '#86efac',
      text: '#f3fbf6',
      petal: '#fde047'
    },
    {
      id: 'obsidian-pearl',
      name: 'Obsidian Pearl',
      vibe: 'Luxury • Silk & Rose Gold',
      icon: '🪩',
      scene: 'sparkles',
      bg: '#0b0b10',
      card: '#16151e',
      accent: '#f2c5b8',
      text: '#f8f6f4',
      petal: '#e7d5ce'
    },
    {
      id: 'velvet-espresso',
      name: 'Velvet Espresso',
      vibe: 'Luxury • Champagne Night',
      icon: '🥂',
      scene: 'fireplace',
      bg: '#120b09',
      card: '#211411',
      accent: '#e8c391',
      text: '#fbf5ee',
      petal: '#f5dec0'
    },
    {
      id: 'kyoto-mist',
      name: 'Kyoto Mist',
      vibe: 'Luxury • Jade & Porcelain',
      icon: '🍵',
      scene: 'sakura',
      bg: '#0b1414',
      card: '#132221',
      accent: '#9adbc7',
      text: '#f2fbf8',
      petal: '#f3c6d8'
    },
    {
      id: 'midnight-botanical',
      name: 'Midnight Botanical',
      vibe: 'Luxury • Emerald Noir',
      icon: '🌿',
      scene: 'fireflies',
      bg: '#08120e',
      card: '#10211a',
      accent: '#6ee7b7',
      text: '#f1fcf7',
      petal: '#fef08a'
    },
    {
      id: 'porcelain-dawn',
      name: 'Porcelain Dawn',
      vibe: 'Light • Soft Cream & Rose Ink',
      icon: '🌷',
      scene: 'clouds',
      light: true,
      bg: '#f7f1ec',
      card: '#fffaf6',
      accent: '#c95d82',
      text: '#231726',
      petal: '#e99eb8'
    }
  ];

  function hexToRgbTuple(hex) {
    const clean = String(hex || '#13091f').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return [19, 9, 31];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function hexToRgba(hex, alpha) {
    const [r, g, b] = hexToRgbTuple(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function shiftHex(hex, delta) {
    const [r, g, b] = hexToRgbTuple(hex);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const toHex = (v) => clamp(v).toString(16).padStart(2, '0');
    return `#${toHex(r + delta)}${toHex(g + delta)}${toHex(b + delta)}`;
  }

  function applyTheme(cfg) {
    const themeId = cfg?.themeId || 'sakura-night';
    const preset = THEME_PRESETS.find((t) => t.id === themeId);
    const customCfg = cfg?.customTheme || {};
    const t =
      themeId === 'custom'
        ? {
            id: 'custom',
            name: 'Custom Theme',
            scene: customCfg.scene || 'sparkles',
            bg: customCfg.bg || '#13091f',
            card: customCfg.card || '#1d0f2e',
            accent: customCfg.accent || '#f49ac2',
            text: customCfg.text || '#fdf5f9',
            petal: customCfg.petal || '#f49ac2',
            bgImageUrl: customCfg.bgImageUrl || '',
            bgDim: customCfg.bgDim ?? 0.55,
            bgBlur: customCfg.bgBlur ?? 4
          }
        : { ...(preset || THEME_PRESETS[0]), bgImageUrl: '', bgDim: 0, bgBlur: 0 };

    const root = document.documentElement.style;
    const hr = new Date().getHours();
    let effectiveBg = t.bg;
    if (state.config?.livingSky !== false && themeId !== 'custom') {
      if (hr >= 5 && hr < 11) effectiveBg = shiftHex(t.bg, 8);
      else if (hr >= 17 && hr < 21) effectiveBg = shiftHex(t.bg, 5);
    }
    const isLight = Boolean(t.light);
    document.body.classList.toggle('light-theme', isLight);
    root.setProperty('--bg-deep', effectiveBg);
    root.setProperty('--bg-card', hexToRgba(t.card, isLight ? 0.82 : t.bgImageUrl ? 0.68 : 0.78));
    const tagEl = document.getElementById('titlebar-tagline');
    if (tagEl) tagEl.textContent = state.config?.titleTagline || 'Our Little World';
    root.setProperty('--bg-card-strong', hexToRgba(isLight ? t.card : shiftHex(t.card, 8), isLight ? 0.96 : 0.94));
    root.setProperty('--bg-input', hexToRgba(isLight ? '#ffffff' : t.bg, isLight ? 0.85 : 0.74));
    root.setProperty('--sakura', t.accent);
    root.setProperty('--sakura-soft', isLight ? shiftHex(t.accent, -16) : shiftHex(t.accent, 36));
    root.setProperty('--sakura-deep', shiftHex(t.accent, -28));
    root.setProperty('--border-rose', hexToRgba(t.accent, 0.26));
    root.setProperty('--border-rose-strong', hexToRgba(t.accent, 0.52));
    root.setProperty('--text-main', t.text);
    root.setProperty('--text-muted', hexToRgba(t.text, isLight ? 0.76 : 0.74));

    const bgLayer = document.getElementById('custom-bg-layer');
    const dimLayer = document.getElementById('custom-bg-dim');
    const hasWallpaper = Boolean(themeId === 'custom' && t.bgImageUrl);
    if (bgLayer && dimLayer) {
      if (hasWallpaper) {
        bgLayer.style.display = 'block';
        bgLayer.style.backgroundImage = `url("${t.bgImageUrl}")`;
        bgLayer.style.filter = `blur(${Number(t.bgBlur || 0)}px)`;
        dimLayer.style.display = 'block';
        dimLayer.style.opacity = String(Number(t.bgDim ?? 0.55));
      } else {
        bgLayer.style.display = 'none';
        bgLayer.style.backgroundImage = 'none';
        dimLayer.style.display = 'none';
      }
    }

    if (window.setSakuraThemePalette) {
      window.setSakuraThemePalette({
        scene: t.scene || 'sakura',
        hasWallpaper,
        isLight: Boolean(document.body.classList.contains('light-theme')),
        sky0: shiftHex(t.bg, -8),
        sky1: t.bg,
        sky2: shiftHex(t.bg, 16),
        sky3: shiftHex(t.bg, 26),
        petal: t.petal,
        petalSoft: shiftHex(t.petal, 30),
        petalPale: shiftHex(t.petal, 55)
      });
    }
    if (window.setSakuraIntensity && state?.config?.ambientIntensity !== undefined) {
      window.setSakuraIntensity(Number(state.config.ambientIntensity));
    }
  }

  const nowDate = new Date();

  const state = {
    config: null,
    data: null,
    activeTab: 'home',
    bucketFilter: 'All',
    memoryView: 'calendar', // 'calendar' | 'grid' | 'timeline'
    memoryFavOnly: false,
    calYear: nowDate.getFullYear(),
    calMonth: nowDate.getMonth(),
    memorySearch: '',
    chatSearch: '',
    galleryFilter: 'All',
    gallerySearch: '',
    loveCardIndex: 0,
    slideIndex: 0,
    slidePlaying: true,
    slideTimer: null,
    sleepEndsAt: 0,
    sleepInterval: null,
    activeGameKey: 'drawguess',
    activeMusicTrackId: null,
    pendingChatAttachment: null, // { type: 'media'|'doodle', media?, mediaType?, mediaUrl?, doodleData?, doodleTitle?, label }
    replyToChat: null,
    partnerTypingTimer: null,
    lastTypingSentAt: 0,
    seenChatIds: new Set(),
    chatBootstrapped: false,
    unreadChatCount: 0,
    tailscale: { available: false, self: null, peers: [], error: null },
    lanPeers: [],
    roomState: { connected: false, roomConfigured: false, partnerOnlineAt: 0, error: null },
    signalingServer: { listening: false, port: 45678, error: null },
    partnerPing: null
  };

  // --- Helpers ---
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg, kind = 'info', action = null) {
    const area = document.getElementById('toast-area');
    const el = document.createElement('div');
    el.className = 'toast';
    const iconName = kind === 'error' ? 'alert-circle' : kind === 'success' ? 'check-circle-2' : 'sparkles';
    el.innerHTML = `<span style="color:var(--sakura);display:inline-flex;">${uiIcon(iconName, 15)}</span><span>${escapeHtml(msg)}</span>${
      action?.label ? `<button type="button" class="btn btn-sm btn-primary" data-toast-act style="padding:2px 9px;font-size:11px;margin-left:4px;">${escapeHtml(action.label)}</button>` : ''
    }`;
    if (action?.onClick) {
      el.style.cursor = 'pointer';
      const btn = el.querySelector('[data-toast-act]');
      (btn || el).onclick = (e) => {
        e.stopPropagation();
        action.onClick();
        el.remove();
      };
    }
    area.appendChild(el);
    setTimeout(() => el.remove(), action?.label ? 5200 : 3400);
  }

  let musicLiveState = {
    source: 'ytm', // 'ytm' | 'mp3'
    title: '',
    artist: '',
    art: '',
    playing: false,
    paused: false,
    currentTime: 0,
    duration: 0,
    url: ''
  };

  function updateTitlebarLivePill() {
    const pill = document.getElementById('titlebar-live-pill');
    if (!pill) return;
    if (state.sleepEndsAt > Date.now()) {
      const rem = Math.max(0, Math.ceil((state.sleepEndsAt - Date.now()) / 1000));
      const m = Math.floor(rem / 60);
      const s = rem % 60;
      pill.classList.add('active');
      pill.innerHTML = `${uiIcon('moon', 12)} <span>Sleep ${m}:${String(s).padStart(2, '0')}</span>`;
      pill.onclick = openSleepTimerModal;
      return;
    }
    if (callState?.pc) {
      const t = document.getElementById('call-timer')?.textContent || '00:00';
      pill.classList.add('active');
      pill.innerHTML = `${uiIcon('phone', 12)} <span>Live ${t}</span>`;
      pill.onclick = () => document.getElementById('call-overlay')?.classList.add('open');
      return;
    }
    const activeTrack = (state.data?.music || []).find((t) => t.id === state.activeMusicTrackId) || state.tempMusicTrack;
    const isPlayingNow = Boolean(musicLiveState?.playing || (activeTrack && !musicLiveState?.paused));
    const audioChip = document.getElementById('titlebar-audio-chip');
    const audioLbl = document.getElementById('titlebar-audio-label');
    if (audioChip && audioLbl) {
      const showChip = Boolean(musicLiveState?.title || activeTrack) && isPlayingNow && state.activeTab !== 'music';
      audioChip.classList.toggle('show', showChip);
      if (showChip) {
        audioLbl.textContent = musicLiveState?.title || activeTrack?.title || 'Music';
      }
    }
    pill.classList.remove('active');
    pill.innerHTML = '';
  }

  function clearSleepTimer() {
    if (state.sleepInterval) {
      clearInterval(state.sleepInterval);
      state.sleepInterval = null;
    }
    state.sleepEndsAt = 0;
    const slLbl = document.getElementById('amb-sleep-label');
    if (slLbl) slLbl.textContent = 'Sleep Timer';
    applyEffectiveMusicVolume?.();
    updateTitlebarLivePill();
  }

  function startSleepTimer(minutes) {
    clearSleepTimer();
    if (!minutes || minutes <= 0) {
      showToast('Sleep timer cancelled');
      return;
    }
    state.sleepEndsAt = Date.now() + minutes * 60_000;
    updateTitlebarLivePill();
    showToast(`😴 Sleep Timer set for ${minutes} min`);
    state.sleepInterval = setInterval(async () => {
      const remMs = state.sleepEndsAt - Date.now();
      const slLbl = document.getElementById('amb-sleep-label');
      if (slLbl && remMs > 0) {
        const m = Math.floor(remMs / 60000);
        const s = Math.floor((remMs % 60000) / 1000);
        slLbl.textContent = `${m}:${String(s).padStart(2, '0')}`;
      }
      updateTitlebarLivePill();
      if (remMs <= 15_000 && remMs > 0) {
        const ratio = Math.max(0.05, remMs / 15_000);
        if (watchVideo && !watchVideo.paused) watchVideo.volume = Math.min(watchVideo.volume, ratio);
        applyEffectiveMusicVolume?.(ratio);
      }
      if (remMs <= 0) {
        clearSleepTimer();
        if (watchVideo && !watchVideo.paused) watchVideo.pause();
        pauseAllMusicPlayback?.();
        if (callState.pc) await cleanupCall(true);
        showToast('Goodnight! Music & calls faded out gently.');
      }
    }, 1000);
  }

  function openSleepTimerModal() {
    const remMin = state.sleepEndsAt > Date.now() ? Math.ceil((state.sleepEndsAt - Date.now()) / 60000) : 0;
    openModal(`
      <div class="card-header">
        <div class="card-title">${uiIcon('moon', 15)} Sleep Timer</div>
        <button class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div class="muted" style="margin-bottom:12px;">${remMin ? `Active: ~${remMin} min left. Smoothly fades music & calls before pausing.` : 'Gently fade out music & calls once you both drift off.'}</div>
      <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;margin-bottom:12px;">
        <button type="button" class="btn btn-primary" data-sleep-min="15">15 min</button>
        <button type="button" class="btn btn-primary" data-sleep-min="30">30 min</button>
        <button type="button" class="btn btn-primary" data-sleep-min="60">60 min</button>
      </div>
      ${remMin ? `<button type="button" id="btn-cancel-sleep" class="btn btn-danger" style="width:100%;">Cancel Sleep Timer</button>` : ''}
    `);
    document.getElementById('modal-close-btn').onclick = closeModal;
    modalBox.querySelectorAll('[data-sleep-min]').forEach((b) => {
      b.onclick = () => {
        startSleepTimer(Number(b.dataset.sleepMin));
        closeModal();
      };
    });
    document.getElementById('btn-cancel-sleep')?.addEventListener('click', () => {
      clearSleepTimer();
      closeModal();
    });
  }

  const contextMenuEl = document.getElementById('context-menu');
  function closeContextMenu() {
    if (contextMenuEl) {
      contextMenuEl.classList.remove('open');
      contextMenuEl.innerHTML = '';
    }
  }
  function openContextMenu(x, y, items) {
    if (!contextMenuEl || !items?.length) return;
    contextMenuEl.innerHTML = items
      .map((it, idx) => `<button type="button" class="ctx-item" data-ctx-idx="${idx}">${it.icon ? uiIcon(it.icon, 13) : ''}<span>${escapeHtml(it.label)}</span></button>`)
      .join('');
    contextMenuEl.classList.add('open');
    const rect = contextMenuEl.getBoundingClientRect();
    contextMenuEl.style.left = `${Math.min(window.innerWidth - rect.width - 10, Math.max(8, x))}px`;
    contextMenuEl.style.top = `${Math.min(window.innerHeight - rect.height - 10, Math.max(8, y))}px`;
    contextMenuEl.querySelectorAll('[data-ctx-idx]').forEach((b) => {
      b.onclick = () => {
        const it = items[Number(b.dataset.ctxIdx)];
        closeContextMenu();
        it?.run?.();
      };
    });
  }
  document.addEventListener('click', (e) => {
    if (contextMenuEl?.classList.contains('open') && !contextMenuEl.contains(e.target)) closeContextMenu();
  });

  function formatTime(ts) {
    if (!ts) return '';
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function formatDateTime(ts) {
    if (!ts) return '';
    return new Date(ts).toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function todayDateKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function daysUntilNextYearlyDate(isoDate) {
    if (!isoDate) return null;
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    const [origYear, month, day] = parts;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let next = new Date(now.getFullYear(), month - 1, day);
    if (next < today) {
      next = new Date(now.getFullYear() + 1, month - 1, day);
    }
    const daysUntil = Math.round((next - today) / 86400000);
    const start = new Date(origYear, month - 1, day);
    const daysTogether = Math.max(0, Math.round((today - start) / 86400000));
    const yearsTogether = Math.max(0, next.getFullYear() - origYear - (daysUntil > 0 ? 1 : 0));
    const yearProgress = daysUntil === 0 ? 1 : Math.max(0.03, Math.min(1, (365 - daysUntil) / 365));
    return { daysUntil, daysTogether, yearsTogether, nextYear: next.getFullYear(), yearProgress };
  }

  function daysUntilSingleDate(isoDate) {
    if (!isoDate) return null;
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    const [y, m, d] = parts;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(y, m - 1, d);
    return Math.round((target - today) / 86400000);
  }

  function activeRole() {
    return state.config?.activeRole === 'princess' ? 'princess' : 'mine';
  }

  function getActivePerson() {
    const r = activeRole();
    return (
      state.data?.people?.[r] || {
        role: r,
        name: r === 'mine' ? 'Mr Mine' : 'My Princess',
        avatar: r === 'mine' ? '🌙' : '🌸'
      }
    );
  }

  function getPartnerPerson() {
    const r = activeRole() === 'mine' ? 'princess' : 'mine';
    return (
      state.data?.people?.[r] || {
        role: r,
        name: r === 'mine' ? 'Mr Mine' : 'My Princess',
        avatar: r === 'mine' ? '🌙' : '🌸'
      }
    );
  }

  function getPartnerIp() {
    const manual = (state.config?.manualPartnerIp || '').trim();
    if (manual) return manual;
    const lan = (state.lanPeers || [])[0];
    if (lan?.ip) return lan.ip;
    const onlinePeer = (state.tailscale?.peers || []).find((p) => p.online && p.ip);
    if (onlinePeer) return onlinePeer.ip;
    const anyPeer = (state.tailscale?.peers || []).find((p) => p.ip);
    return anyPeer ? anyPeer.ip : '';
  }

  function hasPartnerRoute() {
    return Boolean(getPartnerIp() || (state.config?.coupleRoomCode || '').trim());
  }

  function sendPartnerSignal(payload, explicitIp = null) {
    const targetIp = explicitIp || getPartnerIp() || '';
    if (callState.dataChannel && callState.dataChannel.readyState === 'open') {
      try {
        callState.dataChannel.send(JSON.stringify({ __dc: true, payload }));
        if (payload?.type === 'doodle_stroke' || payload?.type === 'doodle_cursor' || payload?.type === 'game_reaction' || payload?.type === 'game_nudge' || payload?.type === 'watch_reaction' || payload?.type === 'watch_whisper' || payload?.type === 'watch_stream_meta') {
          return Promise.resolve({ ok: true, via: 'datachannel' });
        }
      } catch {}
    }
    return window.usApi.sendSignal(targetIp, getSignalingPort(), payload);
  }

  function getSignalingPort() {
    return Number(state.config?.signalingPort || 45678);
  }

  // --- WebAudio Chimes, Text Notification Sound & Call Ringtone ---
  let audioCtx = null;
  let ringInterval = null;
  let ringbackInterval = null;

  function playTone(freq, duration = 0.18, delay = 0, gainVal = 0.08, type = 'sine') {
    if (state.config?.soundEffects === false) return;
    const gainScale = Number(state.config?.chimeVolume ?? 0.8);
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      const start = audioCtx.currentTime + delay;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.002, gainVal * gainScale), start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.03);
    } catch {}
  }

  function playChime() {
    playTone(587.33, 0.16, 0, 0.055);
    playTone(880, 0.22, 0.08, 0.055);
  }

  function playTextNotificationSound() {
    // Warm sakura crystal 3-note chime for incoming partner text messages
    playTone(783.99, 0.18, 0, 0.08, 'triangle');
    playTone(987.77, 0.22, 0.1, 0.08, 'triangle');
    playTone(1318.51, 0.34, 0.2, 0.075, 'sine');
  }

  function startRingtone() {
    stopRingtone();
    const ringOnce = () => {
      playTone(659.25, 0.24, 0, 0.11, 'sine');
      playTone(880.0, 0.26, 0.16, 0.11, 'sine');
      playTone(1046.5, 0.3, 0.32, 0.11, 'sine');
      playTone(1318.51, 0.45, 0.48, 0.1, 'triangle');
    };
    ringOnce();
    ringInterval = setInterval(ringOnce, 2100);
  }

  function stopRingtone() {
    if (ringInterval) {
      clearInterval(ringInterval);
      ringInterval = null;
    }
    if (ringbackInterval) {
      clearInterval(ringbackInterval);
      ringbackInterval = null;
    }
  }

  function startRingback() {
    stopRingtone();
    const pulse = () => {
      playTone(523.25, 0.35, 0, 0.045, 'sine');
      playTone(659.25, 0.35, 0.12, 0.04, 'sine');
    };
    pulse();
    ringbackInterval = setInterval(pulse, 2700);
  }

  function playGameSfx(kind) {
    if (state.config?.soundEffects === false) return;
    if (kind === 'dice') {
      playTone(320, 0.06, 0, 0.05, 'triangle');
      playTone(460, 0.06, 0.05, 0.05, 'triangle');
      playTone(590, 0.08, 0.1, 0.05, 'sine');
    } else if (kind === 'card') {
      playTone(680, 0.07, 0, 0.05, 'sine');
      playTone(910, 0.11, 0.05, 0.045, 'triangle');
    } else if (kind === 'move' || kind === 'drop') {
      playTone(440, 0.07, 0, 0.04, 'sine');
      playTone(620, 0.09, 0.04, 0.04, 'sine');
    } else if (kind === 'ladder' || kind === 'buy') {
      playTone(523.25, 0.12, 0, 0.06, 'triangle');
      playTone(659.25, 0.14, 0.08, 0.06, 'triangle');
      playTone(783.99, 0.2, 0.16, 0.06, 'sine');
    } else if (kind === 'snake' || kind === 'uno') {
      playTone(520, 0.12, 0, 0.06, 'sawtooth');
      playTone(350, 0.18, 0.09, 0.05, 'triangle');
    } else if (kind === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => playTone(f, 0.26, idx * 0.09, 0.08, 'triangle'));
    } else {
      playTone(660, 0.08, 0, 0.04, 'sine');
    }
  }

  function fireConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const colors = ['#f49ac2', '#fde68a', '#93c5fd', '#86efac', '#fda4af', '#d8b4fe'];
    const parts = Array.from({ length: 78 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 6,
      vy: 3 + Math.random() * 5,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    const start = Date.now();
    const step = () => {
      const elapsed = Date.now() - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - elapsed / 2400);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (elapsed < 2400) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(step);
  }

  function showHeartbeatRipple(fromName) {
    const layer = document.getElementById('heartbeat-ripple-layer');
    if (layer) {
      const wave = document.createElement('div');
      wave.className = 'heartbeat-pulse-card';
      wave.innerHTML = `${uiIcon('heart', 16, '', 'currentColor')}<span>${escapeHtml(fromName ? `${fromName} sent you a heartbeat` : 'Heartbeat sent across the miles')}</span>`;
      layer.appendChild(wave);
      setTimeout(() => wave.remove(), 2500);
    }
    playTone(392, 0.18, 0, 0.08, 'sine');
    playTone(523.25, 0.26, 0.14, 0.085, 'sine');
  }

  async function sendHeartbeatPulse() {
    const me = getActivePerson();
    showHeartbeatRipple('');
    if (hasPartnerRoute()) {
      await sendPartnerSignal({ type: 'pulse_heart', fromRole: me.role, fromName: me.name, sentAt: Date.now() });
    }
    showToast('💓 Heartbeat pulse sent');
  }

  // --- Modals & Lightbox ---
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalBox = document.getElementById('modal-box');

  function openModal(html, maxWidth = '560px') {
    modalBox.style.maxWidth = maxWidth;
    modalBox.innerHTML = html;
    modalBackdrop.classList.add('open');
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalBox.innerHTML = '';
    modalBox.style.maxWidth = '560px';
  }

  let lightboxState = null;

  function openLightbox(src, title = '', subtitle = '', isVideo = false, itemsList = null, startIndex = 0) {
    const items = Array.isArray(itemsList) && itemsList.length
      ? itemsList
      : [{ src, title, subtitle, isVideo }];
    let idx = Math.max(0, Math.min(items.length - 1, startIndex));
    let zoom = 1;
    lightboxState = { items, idx };

    const renderLb = () => {
      zoom = 1;
      const cur = items[idx];
      const hasMulti = items.length > 1;
      openModal(
        `
        <div class="card-header" style="margin-bottom:10px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div class="card-title">${escapeHtml(cur.title || 'Photo Preview')}</div>
            <div class="muted">${escapeHtml(cur.subtitle || '')}${hasMulti ? `${cur.subtitle ? ' • ' : ''}${idx + 1} / ${items.length}` : ''}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${!cur.isVideo ? `<button class="btn btn-sm" id="lb-zoom-btn" title="Toggle Zoom">${uiIcon('search', 13)} 100%</button>` : ''}
            ${!cur.isVideo && cur.rawMedia ? `<button class="btn btn-sm" id="lb-save-copy" title="Save Copy to PC">${uiIcon('upload', 13)} Save Copy</button>` : ''}
            ${!cur.isVideo && cur.rawMedia ? `<button class="btn btn-sm" id="lb-set-bg" title="Use as Theme Wallpaper">${uiIcon('palette', 13)} Wallpaper</button>` : ''}
            <button class="btn btn-sm btn-icon" id="modal-close-btn">${uiIcon('x', 15)}</button>
          </div>
        </div>
        <div style="position:relative;text-align:center;background:#08080c;border-radius:12px;overflow:auto;max-height:74vh;border:1px solid var(--border-hairline);">
          ${!cur.isVideo ? `<div style="position:absolute;inset:0;background:url('${escapeHtml(cur.src)}') center/cover;filter:blur(26px) brightness(0.28);transform:scale(1.15);pointer-events:none;"></div>` : ''}
          <div style="position:relative;z-index:1;">
            ${
              cur.isVideo
                ? `<video src="${escapeHtml(cur.src)}" controls autoplay style="max-width:100%;max-height:72vh;"></video>`
                : `<img id="lb-active-img" src="${escapeHtml(cur.src)}" alt="" style="max-width:100%;max-height:72vh;object-fit:contain;display:block;margin:0 auto;cursor:zoom-in;transition:transform 0.2s ease;" />`
            }
          </div>
          ${hasMulti ? `<button type="button" id="lb-prev" class="slideshow-nav-btn" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);z-index:2;">${uiIcon('chevron-left', 18)}</button>` : ''}
          ${hasMulti ? `<button type="button" id="lb-next" class="slideshow-nav-btn" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);z-index:2;">${uiIcon('chevron-right', 18)}</button>` : ''}
        </div>
      `,
        '900px'
      );
      const applyZoom = (nextZoom) => {
        zoom = Math.max(1, Math.min(3, nextZoom));
        const img = document.getElementById('lb-active-img');
        const zb = document.getElementById('lb-zoom-btn');
        if (img) {
          img.style.transform = `scale(${zoom})`;
          img.style.transformOrigin = 'center center';
          img.style.cursor = zoom > 1 ? 'zoom-out' : 'zoom-in';
        }
        if (zb) zb.innerHTML = `${uiIcon('search', 13)} ${Math.round(zoom * 100)}%`;
      };
      document.getElementById('lb-zoom-btn')?.addEventListener('click', () => applyZoom(zoom > 1.2 ? 1 : 2));
      document.getElementById('lb-active-img')?.addEventListener('dblclick', () => applyZoom(zoom > 1.2 ? 1 : 2));
      document.getElementById('lb-save-copy')?.addEventListener('click', async () => {
        const res = await window.usApi.saveMediaCopy(cur.rawMedia, `${(cur.title || 'twogether_photo').replace(/[^a-z0-9_-]/gi, '_')}.png`);
        if (res?.ok) showToast('Saved copy cleanly!');
      });
      document.getElementById('lb-set-bg')?.addEventListener('click', async () => {
        const draft = getCustomThemeDraft();
        draft.bgImage = cur.rawMedia;
        draft.bgImageUrl = cur.src;
        await saveThemeChoice({ themeId: 'custom', customTheme: draft });
        showToast('Applied photo as Theme Background!');
      });
      document.getElementById('modal-close-btn').onclick = () => {
        lightboxState = null;
        closeModal();
      };
      document.getElementById('lb-prev')?.addEventListener('click', () => {
        idx = (idx - 1 + items.length) % items.length;
        lightboxState.idx = idx;
        renderLb();
      });
      document.getElementById('lb-next')?.addEventListener('click', () => {
        idx = (idx + 1) % items.length;
        lightboxState.idx = idx;
        renderLb();
      });
    };
    renderLb();
  }

  document.addEventListener('keydown', (e) => {
    if (lightboxState && modalBackdrop.classList.contains('open')) {
      if (e.key === 'ArrowLeft') {
        document.getElementById('lb-prev')?.click();
      } else if (e.key === 'ArrowRight') {
        document.getElementById('lb-next')?.click();
      } else if (e.key === 'Escape') {
        lightboxState = null;
        closeModal();
      }
    }
  });

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop && !callState.incomingOffer) {
      lightboxState = null;
      closeModal();
    }
  });

  // --- Navigation ---
  const ALL_LAZY_TABS = ['home', 'chat', 'bucket', 'doodle', 'memories', 'gallery', 'music', 'games', 'settings'];
  const dirtyTabs = new Set(ALL_LAZY_TABS);

  function renderTabView(tabName) {
    if (!state.config || !state.data) return;
    dirtyTabs.delete(tabName);
    switch (tabName) {
      case 'home':
        renderCoupleAndAnniversary();
        renderSlideshow();
        renderQuickStats();
        break;
      case 'chat':
        renderChat();
        break;
      case 'bucket':
        renderBucketList();
        renderDates();
        break;
      case 'doodle':
        renderDoodlesGallery();
        break;
      case 'memories':
        renderMemories();
        break;
      case 'gallery':
        renderGallery();
        break;
      case 'music':
        renderMusicAndAmbience();
        break;
      case 'games':
        renderGames();
        break;
      case 'settings':
        renderSettings();
        break;
    }
  }

  function syncRightRailVisibility() {
    if (typeof state.rightRailUserOverride === 'boolean') {
      document.body.classList.toggle('right-rail-collapsed', state.rightRailUserOverride);
      return;
    }
    const autoCollapse = state.activeTab === 'home' || state.activeTab === 'watch' || (state.activeTab === 'games' && state.activeGameKey === 'monopoly');
    document.body.classList.toggle('right-rail-collapsed', autoCollapse);
  }

  function formatRelativeTime(ts) {
    if (!ts) return '';
    const diff = Math.max(0, Date.now() - Number(ts));
    const min = Math.floor(diff / 60000);
    if (min < 1) return 'just now';
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    return `${Math.floor(hr / 24)}d ago`;
  }

  function renderRightCompanionRail() {
    const me = getActivePerson();
    const partner = getPartnerPerson();
    const pRole = partner?.role || (activeRole() === 'mine' ? 'princess' : 'mine');
    const pMood = state.data?.moods?.[pRole] || null;
    const pres = getPartnerPresenceState();
    const dotCls = pres === 'online' ? 'dot online' : pres === 'idle' ? 'dot idle' : 'dot offline';

    const meAvEl = document.getElementById('left-rail-me-avatar');
    if (meAvEl) {
      meAvEl.innerHTML = me.avatarImage ? `<img src="${escapeHtml(me.avatarImage)}" alt="" />` : escapeHtml(me.avatar || '🌙');
      meAvEl.title = `${me.name} • Profile & Appearance`;
    }

    const rDot = document.getElementById('rc-partner-dot');
    const rName = document.getElementById('rc-partner-name');
    const rAv = document.getElementById('rc-partner-avatar');
    const rStatus = document.getElementById('rc-partner-status-line');
    const rMood = document.getElementById('rc-partner-mood');
    if (rDot) rDot.className = dotCls;
    if (rName) rName.textContent = partner?.name || 'Partner';
    if (rAv) {
      rAv.innerHTML = partner?.avatarImage ? `<img src="${escapeHtml(partner.avatarImage)}" alt="" />` : escapeHtml(partner?.avatar || '🌸');
    }
    if (rStatus) {
      const listening = musicLiveState?.playing && musicLiveState?.title ? `Listening to ${musicLiveState.title}` : '';
      rStatus.textContent =
        pres === 'online'
          ? (listening || (state.partnerPing?.ok ? `Connected • ${state.partnerPing.latencyMs}ms` : 'Connected • Active now'))
          : pres === 'idle'
          ? (listening || 'Away / Standby')
          : 'Offline';
    }
    if (rMood) {
      if (pMood && (pMood.note || pMood.emoji)) {
        const ago = pMood.updatedAt ? ` • ${formatRelativeTime(pMood.updatedAt)}` : '';
        rMood.textContent = `${pMood.emoji || '🌙'} ${pMood.note || 'Under the same moon'}${ago}`;
      } else {
        rMood.textContent = '🌙 No mood yet';
      }
    }

    const tracks = state.data?.music || [];
    const activeTrack = tracks.find((t) => t.id === state.activeMusicTrackId) || state.tempMusicTrack || null;
    const liveTitle = musicLiveState?.title || activeTrack?.title || (tracks[0] ? tracks[0].title : 'No track playing');
    const liveArtist = musicLiveState?.artist || (activeTrack ? getMusicSourceBadge(activeTrack.url) : (tracks[0] ? `${tracks.length} saved ${tracks.length === 1 ? 'track' : 'tracks'}` : 'YouTube Music or MP3'));
    const livePlaying = Boolean(musicLiveState?.playing);
    const liveArt = musicLiveState?.art || '';
    const curSec = Number(musicLiveState?.currentTime || 0);
    const durSec = Number(musicLiveState?.duration || 0);

    const artImg = document.getElementById('rc-music-art');
    const vinylWrap = document.getElementById('rc-vinyl-wrap');
    const disc = document.getElementById('rc-vinyl-disc');
    const mTitle = document.getElementById('rc-music-title');
    const mMeta = document.getElementById('rc-music-meta');
    const mPlayBtn = document.getElementById('btn-rc-music-play');
    const pFill = document.getElementById('rc-progress-fill');
    const tCur = document.getElementById('rc-time-cur');
    const tDur = document.getElementById('rc-time-dur');
    const ltBtn = document.getElementById('btn-rc-listen-together');
    const volSlider = document.getElementById('rc-music-vol');
    const volVal = document.getElementById('rc-music-vol-val');

    if (artImg && vinylWrap) {
      if (liveArt) {
        artImg.src = liveArt;
        artImg.style.display = 'block';
        vinylWrap.style.display = 'none';
      } else {
        artImg.style.display = 'none';
        vinylWrap.style.display = 'flex';
      }
    }
    if (disc) disc.classList.toggle('spinning', livePlaying);
    if (mTitle) mTitle.textContent = liveTitle;
    if (mMeta) mMeta.textContent = state.musicListenTogether ? `🎧 Synced • ${liveArtist}` : liveArtist;
    if (mPlayBtn) {
      mPlayBtn.innerHTML = uiIcon(livePlaying ? 'pause' : 'play', 13);
      mPlayBtn.title = livePlaying ? 'Pause' : 'Play';
    }
    if (pFill) pFill.style.width = durSec > 0 ? `${Math.min(100, Math.round((curSec / durSec) * 100))}%` : '0%';
    if (tCur) tCur.textContent = formatAudioClock(curSec);
    if (tDur) tDur.textContent = formatAudioClock(durSec);
    if (ltBtn) ltBtn.classList.toggle('btn-primary', Boolean(state.musicListenTogether));
    const vPct = Math.round((state.musicVolume ?? 0.85) * 100);
    if (volSlider && document.activeElement !== volSlider) volSlider.value = vPct;
    if (volVal) volVal.textContent = `${vPct}%`;
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    syncRightRailVisibility();
    document.querySelectorAll('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-view').forEach((v) => v.classList.toggle('active', v.id === `tab-${tabName}`));
    if (dirtyTabs.has(tabName)) {
      renderTabView(tabName);
    }
    if (tabName === 'games') {
      document.getElementById('dock-games-turn-dot')?.classList.remove('show');
    } else {
      renderGamesSelectorBadges?.();
    }
    if (tabName === 'chat') {
      state.unreadChatCount = 0;
      renderChatUnreadBadge();
      const feed = document.getElementById('chat-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    }
    if (typeof callState !== 'undefined') {
      callState.miniOverride = null;
      syncCallOverlayLayout();
    }
    syncWatchCallDock();
    updateTitlebarLivePill();
    if (typeof updateWatchUiState === 'function') updateWatchUiState();
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  function openConfirmModal({ title = 'Are you sure?', message = '', confirmLabel = 'Confirm', danger = false, onConfirm }) {
    openModal(`
      <div class="card-header">
        <div class="card-title">${escapeHtml(title)}</div>
        <button type="button" class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      ${message ? `<div class="muted" style="margin-bottom:16px;font-size:13px;line-height:1.5;">${escapeHtml(message)}</div>` : ''}
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-sm" id="confirm-cancel-btn">Cancel</button>
        <button type="button" class="btn btn-sm ${danger ? 'btn-danger' : 'btn-primary'}" id="confirm-ok-btn">${escapeHtml(confirmLabel)}</button>
      </div>
    `, '400px');
    document.getElementById('modal-close-btn').onclick = closeModal;
    document.getElementById('confirm-cancel-btn').onclick = closeModal;
    document.getElementById('confirm-ok-btn').onclick = async () => {
      closeModal();
      if (onConfirm) await onConfirm();
    };
  }

  function openShortcutsModal() {
    const items = [
      ['Ctrl + K', 'Quick Search & Commands'],
      ['Ctrl + /', 'Keyboard Shortcuts Cheat Sheet'],
      ['Ctrl + F', 'Search Chat (inside Chat tab)'],
      ['Space', 'Roll dice / Draw card (Game Room)'],
      ['B / E', 'Buy property / End turn (Monopoly)'],
      ['F / M', 'Fullscreen / Mute stream (Watch Together)'],
      ['Esc', 'Close popup, palette, or exit fullscreen']
    ];
    openModal(`
      <div class="card-header">
        <div class="card-title">${uiIcon('keyboard', 16)} Keyboard Shortcuts</div>
        <button type="button" class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${items.map(([k, desc]) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 4px;border-bottom:1px solid var(--border-hairline);">
            <span style="font-size:12.5px;color:var(--text-main);">${escapeHtml(desc)}</span>
            <span class="kbd-chip">${escapeHtml(k)}</span>
          </div>
        `).join('')}
      </div>
    `, '440px');
    document.getElementById('modal-close-btn').onclick = closeModal;
  }

  document.getElementById('sidebar-role-btn').addEventListener('click', () => {
    const nextRole = activeRole() === 'mine' ? 'princess' : 'mine';
    const nextName = state.data?.people?.[nextRole]?.name || (nextRole === 'mine' ? 'Mr Mine' : 'My Princess');
    openConfirmModal({
      title: 'Switch active profile?',
      message: `Switch this device to "${nextName}"? You can switch back anytime from here or Settings.`,
      confirmLabel: `Switch to ${nextName}`,
      onConfirm: async () => {
        state.config = await window.usApi.saveConfig({ activeRole: nextRole });
        renderAll();
        showToast(`Switched active profile to ${getActivePerson().name}`);
      }
    });
  });

  function renderChatUnreadBadge() {
    const badge = document.getElementById('nav-chat-unread');
    if (!badge) return;
    if (state.unreadChatCount > 0) {
      badge.style.display = 'inline-grid';
      badge.textContent = String(state.unreadChatCount > 99 ? '99+' : state.unreadChatCount);
    } else {
      badge.style.display = 'none';
    }
  }

  function isPartnerLiveOnline() {
    const partnerIp = getPartnerIp();
    const onlineTs = (state.tailscale?.peers || []).some((p) => p.ip === partnerIp && p.online);
    const hasLan = (state.lanPeers || []).length > 0;
    const roomOnline = state.roomState?.partnerOnlineAt && (Date.now() - state.roomState.partnerOnlineAt < 180_000);
    return Boolean(state.partnerPing?.ok || onlineTs || hasLan || roomOnline);
  }

  function getPartnerPresenceState() {
    if (isPartnerLiveOnline()) return 'online';
    if (state.signalingServer?.listening && hasPartnerRoute()) return 'idle';
    if (state.signalingServer?.listening) return 'idle';
    return 'offline';
  }

  // --- Sidebar Footer & Titlebar Presence ---
  function renderSidebarFooter() {
    const me = getActivePerson();
    const partner = getPartnerPerson();
    document.getElementById('sidebar-role-label').textContent = `${me.avatar} ${me.name}`;

    const dot = document.getElementById('sidebar-signal-dot');
    const txt = document.getElementById('sidebar-signal-text');
    const tbDot = document.getElementById('titlebar-status-dot');
    const tbTxt = document.getElementById('titlebar-status-text');
    const pres = getPartnerPresenceState();
    const partnerOnline = pres === 'online';
    const paired = hasPartnerRoute();
    const dotCls = pres === 'online' ? 'dot online' : pres === 'idle' ? 'dot idle' : 'dot offline';

    if (partnerOnline) {
      dot.className = dotCls;
      txt.textContent = 'Partner online';
      if (tbDot) tbDot.className = dotCls;
      if (tbTxt) tbTxt.textContent = state.partnerPing?.ok ? `Online • ${state.partnerPing.latencyMs}ms` : 'Online';
    } else if (state.signalingServer.listening && paired) {
      dot.className = dotCls;
      txt.textContent = 'Away / idle';
      if (tbDot) tbDot.className = dotCls;
      if (tbTxt) tbTxt.textContent = 'Away';
    } else if (state.signalingServer.listening) {
      dot.className = dotCls;
      txt.textContent = 'Local mode';
      if (tbDot) tbDot.className = dotCls;
      if (tbTxt) tbTxt.textContent = 'Local mode';
    } else {
      dot.className = dotCls;
      txt.textContent = 'Offline';
      if (tbDot) tbDot.className = dotCls;
      if (tbTxt) tbTxt.textContent = 'Offline';
    }

    const pillDot = document.getElementById('companion-pill-dot');
    if (pillDot) pillDot.className = dotCls;

    const offBanner = document.getElementById('partner-offline-banner');
    const offTxt = document.getElementById('partner-offline-text');
    const showOffBanner = Boolean(state.networkCheckedOnce && paired && !partnerOnline && !state.offlineBannerDismissed);
    if (offBanner) offBanner.classList.toggle('show', showOffBanner);
    if (offTxt && showOffBanner) {
      offTxt.textContent = `${partner?.name || 'Partner'} is offline — new notes will sync automatically when they're back.`;
    }
    if (partnerOnline) state.offlineBannerDismissed = false;
    renderRightCompanionRail();
  }

  function updateHomePresencePill() {
    const presPill = document.getElementById('home-presence-pill');
    if (presPill) {
      const online = isPartnerLiveOnline();
      presPill.innerHTML = `${uiIcon(online ? 'wifi' : 'sparkles', 12)}<span>${online ? 'Partner Connected' : 'Synced Private Space'}</span>`;
    }
  }

  // --- Home Dashboard: Greeting, Couple, Circular Anniversary Ring, Slideshow, Dates, Quick Jump ---
  function renderCoupleAndAnniversary() {
    const { mine, princess } = state.data.people;
    const moods = state.data.moods;
    const me = activeRole();
    const myPerson = getActivePerson();
    const anniv = state.data.anniversary;
    const calc = daysUntilNextYearlyDate(anniv.date);

    const hr = new Date().getHours();
    const greetWord = hr < 5 ? 'Still up' : hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : hr < 21 ? 'Good evening' : 'Good night';
    const greetEl = document.getElementById('home-greeting-title');
    const greetSub = document.getElementById('home-greeting-sub');
    if (greetEl) {
      greetEl.classList.add('editorial-serif');
      greetEl.textContent = `${greetWord}, ${myPerson.name}`;
    }
    const sealLbl = document.getElementById('seal-note-btn-label');
    if (sealLbl) sealLbl.textContent = hr >= 20 || hr < 5 ? 'Goodnight Note' : 'Seal Morning Note';
    if (greetSub) {
      greetSub.textContent = calc
        ? `Day ${calc.daysTogether} together • ${state.data.memories?.length || 0} memories & ${state.data.gallery?.length || 0} gallery photos`
        : 'Your private space together';
    }
    // Highlight active quick mood pill matching my mood note
    const myNote = (moods?.[me]?.note || '').trim().toLowerCase();
    document.querySelectorAll('#home-checkin-row [data-checkin]').forEach((b) => {
      const [, note] = (b.dataset.checkin || '').split('|');
      b.classList.toggle('active', Boolean(myNote && note && myNote === note.trim().toLowerCase()));
    });
    updateHomePresencePill();

    const personHtml = (p, m, roleKey) => {
      const ago = m?.updatedAt ? formatRelativeTime(m.updatedAt) : '';
      const isMe = me === roleKey;
      const moodLabel = m?.note || (isMe ? 'Set mood...' : 'No mood yet');
      return `
      <div class="person-box">
        <div class="avatar-circle">${p.avatarImage ? `<img src="${escapeHtml(p.avatarImage)}" alt="" />` : escapeHtml(p.avatar)}</div>
        <div style="min-width:0;flex:1;">
          <div style="font-weight:700;font-size:14.5px;display:flex;align-items:center;gap:6px;">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(p.name)}</span>
            ${isMe ? '<span class="badge accent" style="font-size:10px;padding:1px 7px;">You</span>' : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px;">
            <div class="mood-pill" style="margin-top:0;" ${isMe ? `data-mood-role="${roleKey}" title="Click to update mood"` : `title="${escapeHtml(p.name)}'s mood"`}>
              ${m?.note ? `<span>${escapeHtml(m.emoji || '')}</span>` : ''}
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:130px;">${escapeHtml(moodLabel)}</span>
            </div>
            ${!isMe && !m?.note ? `<button type="button" class="btn btn-sm btn-ghost" data-nudge-mood="${roleKey}" style="padding:2px 7px;font-size:10.5px;" title="Send a gentle mood nudge">Nudge</button>` : ''}
            ${ago && m?.note ? `<span class="muted" style="font-size:10.5px;">${escapeHtml(ago)}</span>` : ''}
          </div>
        </div>
      </div>
    `;
    };

    const banner = document.getElementById('couple-banner');
    banner.innerHTML = `
      ${personHtml(mine, moods.mine, 'mine')}
      <div class="constellation-bridge"><span class="constellation-heart">${uiIcon('heart', 13, '', 'currentColor')}</span></div>
      ${personHtml(princess, moods.princess, 'princess')}
    `;

    window._renderCompanionView?.();
    renderRightCompanionRail();

    banner.querySelectorAll('[data-mood-role]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        openMoodPopover(el.dataset.moodRole, el);
      });
    });
    banner.querySelectorAll('[data-nudge-mood]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sendHeartbeatPulse();
        showToast('Sent a gentle nudge!');
      });
    });

    const annivCard = document.getElementById('anniversary-card');
    if (calc) {
      const r = 52;
      const circumference = 2 * Math.PI * r;
      const dashOffset = circumference * (1 - calc.yearProgress);
      const orbitRad = calc.yearProgress * 2 * Math.PI;
      const ox = 61 + r * Math.cos(orbitRad);
      const oy = 61 + r * Math.sin(orbitRad);
      const isMilestone = calc.daysUntil === 0 || calc.daysTogether === 100 || calc.daysTogether === 180 || calc.daysTogether === 200 || calc.daysTogether === 365;
      annivCard.innerHTML = `
        <div class="card-header" style="margin-bottom:8px;">
          <div class="card-title">${uiIcon('calendar', 15, '', 'none')} ${escapeHtml(anniv.title || 'Our Anniversary')}</div>
          <span class="badge tabular">${escapeHtml(anniv.date)}${isMilestone ? ' • ✨ Milestone' : ''}</span>
        </div>
        <div class="anniv-ring-layout">
          <div class="anniv-ring-wrap">
            <svg viewBox="0 0 122 122" class="anniv-ring-svg">
              <circle cx="61" cy="61" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" />
              <line x1="9" y1="61" x2="17" y2="61" stroke="rgba(255,255,255,0.38)" stroke-width="2" stroke-linecap="round" />
              <circle cx="61" cy="61" r="${r}" fill="none" stroke="var(--sakura)" stroke-width="6"
                stroke-linecap="round"
                stroke-dasharray="${circumference.toFixed(2)}"
                stroke-dashoffset="${dashOffset.toFixed(2)}" />
              <circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="4.5" fill="#fff" stroke="var(--sakura)" stroke-width="2" />
            </svg>
            <div class="anniv-ring-center">
              <div class="anniv-days editorial-serif tabular">${calc.daysUntil === 0 ? 'Today' : calc.daysUntil}</div>
              <div class="muted" style="font-size:11px;">${calc.daysUntil === 0 ? 'Happy Day' : 'days left'}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            <div style="font-size:15.5px;font-weight:700;color:var(--text-main);" class="editorial-serif tabular">
              ${calc.daysTogether} Days Together
            </div>
            <div class="muted">${calc.daysTogether < 365 ? `${Math.max(1, Math.floor(calc.daysTogether / 30))} month${Math.floor(calc.daysTogether / 30) === 1 ? '' : 's'} together` : `${calc.yearsTogether}+ years of memories`}</div>
            <div class="muted">${(() => {
              const dt = anniv.date ? new Date(`${anniv.date}T00:00:00`) : null;
              if (!dt || isNaN(dt)) return `Next milestone: ${calc.nextYear}`;
              const labelDate = `${dt.getDate()} ${dt.toLocaleString('en-US', { month: 'short' })} ${calc.nextYear}`;
              return `${calc.yearsTogether + 1} Year — ${labelDate}`;
            })()}</div>
          </div>
        </div>
      `;
    } else {
      annivCard.innerHTML = `<div class="muted">Set your anniversary date in Settings.</div>`;
    }

    // Editorial Hero Cover ambient photo
    const heroBg = document.getElementById('hero-cover-bg');
    if (heroBg) {
      const heroSlides = getSlideshowItems();
      const firstPhoto = heroSlides[state.slideIndex % Math.max(1, heroSlides.length)] || heroSlides[0];
      heroBg.style.backgroundImage = firstPhoto?.src ? `url("${firstPhoto.src}")` : 'none';
    }

    // Morning Check-In Pills
    document.querySelectorAll('#home-checkin-row [data-checkin]').forEach((btn) => {
      btn.onclick = async () => {
        const [emoji, note] = btn.dataset.checkin.split('|');
        await window.usApi.saveMood(activeRole(), { emoji, note });
        if (hasPartnerRoute()) {
          sendPartnerSignal({ type: 'chat_typing', fromName: `${getActivePerson().name}: ${emoji} ${note}` });
        }
        await refreshData();
        playChime();
        showToast(`Mood shared: ${emoji} ${note}`, 'success');
      };
    });

    renderMorningEnvelope();
    renderHomeMosaic();
  }

  function openSealEnvelopeModal() {
    let voiceMedia = '';
    let recording = false;
    let recStream = null;
    let recorder = null;
    let chunks = [];
    openModal(`
      <div class="card-header">
        <div class="card-title">${uiIcon('sparkles', 16)} Seal a Morning Note</div>
        <button class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div class="muted" style="margin-bottom:10px;">Write a sweet letter or record a whispered voice message — sealed behind a wax stamp until opened!</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <input id="env-title" class="input" value="A Morning Note for You 💌" placeholder="Envelope title..." />
        <textarea id="env-msg" class="textarea" rows="3" placeholder="Good morning my love..."></textarea>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" id="btn-env-rec" class="btn btn-sm">${uiIcon('mic', 13)} Record Voice Note</button>
          <span id="env-voice-status" class="muted">Optional whispered voice message</span>
        </div>
        <button type="button" id="btn-env-save" class="btn btn-primary">Seal with Wax Stamp ❤️</button>
      </div>
    `);
    const cleanupRec = () => {
      try { if (recorder && recorder.state !== 'inactive') recorder.stop(); } catch {}
      if (recStream) {
        recStream.getTracks().forEach((t) => t.stop());
        recStream = null;
      }
    };
    document.getElementById('modal-close-btn').onclick = () => {
      cleanupRec();
      closeModal();
    };
    document.getElementById('btn-env-rec').onclick = async () => {
      const st = document.getElementById('env-voice-status');
      const btn = document.getElementById('btn-env-rec');
      if (!recording) {
        try {
          recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          chunks = [];
          recorder = new MediaRecorder(recStream);
          recorder.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
          recorder.onstop = async () => {
            const blob = new Blob(chunks, { type: 'audio/webm' });
            const reader = new FileReader();
            reader.onload = async () => {
              const saved = await window.usApi.saveMediaBuffer({
                ext: 'webm',
                base64: reader.result,
                prefix: 'voice_env',
                explicitType: 'audio'
              });
              voiceMedia = saved.media;
              if (st) st.textContent = 'Voice note sealed inside! ✅';
            };
            reader.readAsDataURL(blob);
          };
          recorder.start();
          recording = true;
          btn.classList.add('btn-danger');
          btn.innerHTML = `${uiIcon('square', 12)} Stop Recording`;
          if (st) st.textContent = 'Recording your whisper...';
        } catch (err) {
          showToast(`Mic error: ${err.message}`, 'error');
        }
      } else {
        recording = false;
        btn.classList.remove('btn-danger');
        btn.innerHTML = `${uiIcon('mic', 13)} Re-record Voice`;
        cleanupRec();
      }
    };
    document.getElementById('btn-env-save').onclick = async () => {
      const title = document.getElementById('env-title').value.trim() || 'A Morning Note for You';
      const message = document.getElementById('env-msg').value.trim();
      if (!message && !voiceMedia) {
        showToast('Write a message or record a voice note first!');
        return;
      }
      const me = getActivePerson();
      await window.usApi.saveEnvelope({ title, message, voiceMedia, author: me.role, authorName: me.name, opened: false });
      cleanupRec();
      closeModal();
      await refreshData();
      playChime();
      showToast('💌 Morning Envelope sealed and waiting!');
    };
  }
  document.getElementById('btn-open-envelope-seal')?.addEventListener('click', openSealEnvelopeModal);

  function renderMorningEnvelope() {
    const slot = document.getElementById('morning-envelope-slot');
    if (!slot) return;
    const envs = state.data?.envelopes || [];
    const latest = envs[0];
    if (!latest) {
      slot.innerHTML = '';
      return;
    }
    if (!latest.opened) {
      slot.innerHTML = `
        <div class="morning-envelope-card">
          <div>
            <div style="font-size:15px;font-weight:700;color:#fff;">💌 ${escapeHtml(latest.title)}</div>
            <div class="muted">From ${escapeHtml(latest.authorName)} • Sealed and waiting for you</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="wax-seal-btn" id="btn-break-wax-seal">Break Wax Seal ✨</button>
            <button type="button" class="btn btn-sm btn-ghost btn-icon" id="btn-del-latest-env" title="Delete">${uiIcon('trash-2', 13)}</button>
          </div>
        </div>
      `;
      document.getElementById('btn-break-wax-seal').onclick = async () => {
        await window.usApi.saveEnvelope({ id: latest.id, opened: true, openedAt: Date.now() });
        fireConfetti();
        playTextNotificationSound();
        await refreshData();
      };
      document.getElementById('btn-del-latest-env').onclick = async () => {
        await window.usApi.deleteEnvelope(latest.id);
        await refreshData();
      };
    } else {
      slot.innerHTML = `
        <div class="morning-envelope-card">
          <div style="min-width:0;flex:1;">
            <div style="font-size:13.5px;font-weight:700;color:var(--sakura);margin-bottom:4px;">💌 ${escapeHtml(latest.title)} • From ${escapeHtml(latest.authorName)}</div>
            ${latest.message ? `<div class="editorial-serif" style="font-size:15px;line-height:1.5;color:#fff;margin-bottom:6px;">"${escapeHtml(latest.message)}"</div>` : ''}
            ${latest.voiceUrl ? `<div class="voice-note-pill"><audio src="${escapeHtml(latest.voiceUrl)}" controls></audio></div>` : ''}
          </div>
          <button type="button" class="btn btn-sm btn-ghost btn-icon" id="btn-del-latest-env" title="Dismiss Note">${uiIcon('x', 14)}</button>
        </div>
      `;
      document.getElementById('btn-del-latest-env').onclick = async () => {
        await window.usApi.deleteEnvelope(latest.id);
        await refreshData();
      };
    }
  }

  function renderHomeMosaic() {
    const deckEl = document.getElementById('home-lovecard-widget');
    if (deckEl) {
      const cards = state.data?.lovecards || [];
      const cur = cards.length ? cards[state.loveCardIndex % cards.length] : null;
      deckEl.innerHTML = `
        <div class="card-header" style="margin-bottom:10px;">
          <div class="card-title">${uiIcon('heart', 15)} Love Cards Deck</div>
          <button type="button" class="btn btn-sm" id="btn-add-lovecard">${uiIcon('plus', 13)} Add</button>
        </div>
        <div class="stacked-deck-wrap">
          ${!cur ? '<div class="stacked-deck-ghost g1"></div><div class="stacked-deck-ghost g2"></div>' : ''}
          <div class="love-card-face" id="love-card-flip" title="${cur ? 'Click to draw another card' : 'Click to add your first Love Card'}">
            ${
              cur
                ? `<div style="font-size:14.5px;line-height:1.48;color:var(--text-main);font-weight:500;">"${escapeHtml(cur.text)}"</div>
                   <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                     <span class="muted" style="font-size:11px;">— ${escapeHtml(cur.authorName || 'With Love')}</span>
                     <span class="badge" style="font-size:10px;">${(state.loveCardIndex % cards.length) + 1} / ${cards.length} • Tap</span>
                   </div>`
                : `<div class="muted" style="text-align:center;margin:auto;">Write sweet "Reasons I Love You" notes to shuffle &amp; pull anytime! <div style="margin-top:6px;color:var(--sakura);font-weight:600;font-size:12px;">+ Tap to add your first card</div></div>`
            }
          </div>
        </div>
      `;
      document.getElementById('love-card-flip')?.addEventListener('click', () => {
        if (!cards.length) {
          document.getElementById('btn-add-lovecard')?.click();
          return;
        }
        state.loveCardIndex = (state.loveCardIndex + 1) % cards.length;
        playGameSfx('card');
        renderHomeMosaic();
      });
      document.getElementById('btn-add-lovecard')?.addEventListener('click', () => {
        openModal(`
          <div class="card-header"><div class="card-title">❤️ Add a Love Card</div><button class="btn btn-sm" id="modal-close-btn">✕</button></div>
          <textarea id="lc-text" class="textarea" rows="3" placeholder="One thing I adore about you..."></textarea>
          <button id="lc-save" class="btn btn-primary" style="margin-top:10px;width:100%;">Add to Our Deck</button>
        `);
        document.getElementById('modal-close-btn').onclick = closeModal;
        document.getElementById('lc-save').onclick = async () => {
          const text = document.getElementById('lc-text').value.trim();
          if (!text) return;
          await window.usApi.saveLoveCard({ text, author: activeRole(), authorName: getActivePerson().name });
          closeModal();
          await refreshData();
          playChime();
        };
      });
    }

    const otdEl = document.getElementById('home-onthisday-widget');
    if (otdEl) {
      const mems = state.data?.memories || [];
      const md = todayDateKey().slice(5);
      const exactMatch = mems.find((m) => m.date && m.date.slice(5) === md);
      const favPick = mems.find((m) => m.favorite) || mems[0];
      const highlight = exactMatch || favPick;
      otdEl.innerHTML = `
        <div class="card-header" style="margin-bottom:10px;">
          <div class="card-title">${uiIcon('sparkles', 15)} ${exactMatch ? 'On This Day' : 'Memory Spotlight'}</div>
          <button type="button" class="btn btn-sm" id="btn-otd-open">Open</button>
        </div>
        ${
          highlight
            ? `<div style="display:flex;gap:12px;align-items:center;">
                 ${highlight.mediaUrl && highlight.mediaType !== 'video' ? `<img src="${escapeHtml(highlight.mediaUrl)}" style="width:76px;height:76px;border-radius:12px;object-fit:cover;flex-shrink:0;" alt="" />` : ''}
                 <div style="min-width:0;">
                   <span class="badge tabular" style="font-size:10px;margin-bottom:4px;">${escapeHtml(highlight.date || '')}</span>
                   <div style="font-size:14px;font-weight:600;color:var(--text-main);">${escapeHtml(highlight.caption || 'Sweet moment')}</div>
                 </div>
               </div>`
            : `<div class="muted">Your favorite saved memories will sparkle here automatically.</div>`
        }
      `;
      document.getElementById('btn-otd-open')?.addEventListener('click', () => switchTab('memories'));
    }

    const pinEl = document.getElementById('home-pinned-doodle-widget');
    if (pinEl) {
      const pinnedId = state.data?.pinnedMeta?.pinnedDoodleId;
      const doodle = (state.data?.doodles || []).find((d) => d.id === pinnedId) || (state.data?.doodles || [])[0];
      pinEl.innerHTML = `
        <div class="card-header" style="margin-bottom:10px;">
          <div class="card-title">${uiIcon('pen-tool', 15)} ${pinnedId ? 'Pinned Sketch' : 'Latest Doodle'}</div>
          <button type="button" class="btn btn-sm" id="btn-home-draw-go">Draw</button>
        </div>
        ${
          doodle?.pngData
            ? `<img src="${escapeHtml(doodle.pngData)}" id="home-pinned-doodle-img" style="width:100%;height:105px;object-fit:cover;border-radius:12px;border:1px solid var(--border-hairline);cursor:pointer;" alt="" />`
            : `<div class="muted">Draw a quick morning note in Doodle Atelier and pin it here!</div>`
        }
      `;
      document.getElementById('btn-home-draw-go')?.addEventListener('click', () => switchTab('doodle'));
      document.getElementById('home-pinned-doodle-img')?.addEventListener('click', () => openLightbox(doodle.pngData, doodle.title || 'Pinned Sketch', doodle.author || ''));
    }
  }

  function closeMoodPopover() {
    document.getElementById('mood-popover')?.classList.remove('open');
  }

  function openMoodPopover(roleKey = activeRole(), anchorEl = null) {
    const pop = document.getElementById('mood-popover');
    if (!pop) return;
    const current = state.data.moods[roleKey] || { emoji: '🌸', note: '' };
    const person = state.data.people[roleKey];
    const presets = ['🌸', '🌙', '💖', '🥰', '☕', '😴', '✨', '🎮', '🍜', '🫶'];

    pop.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="font-size:13px;">Mood — ${escapeHtml(person.name)}</strong>
        <button type="button" class="btn btn-sm btn-ghost btn-icon" id="mood-pop-close">${uiIcon('x', 14)}</button>
      </div>
      <div class="pill-row" id="mood-preset-row" style="margin-bottom:0;">
        ${presets.map((em) => `<button type="button" class="pill-btn ${current.emoji === em ? 'active' : ''}" style="padding:4px 8px;" data-em="${em}">${em}</button>`).join('')}
      </div>
      <input id="mood-note-input" class="input" value="${escapeHtml(current.note)}" placeholder="Short status note..." />
      <div style="display:flex;gap:6px;">
        <input id="mood-emoji-input" class="input" style="width:64px;text-align:center;" value="${escapeHtml(current.emoji)}" />
        <button id="mood-save-btn" class="btn btn-primary btn-sm" style="flex:1;">Save Mood</button>
      </div>
    `;

    if (anchorEl) {
      const rect = anchorEl.getBoundingClientRect();
      pop.style.left = `${Math.min(window.innerWidth - 296, Math.max(12, rect.left))}px`;
      pop.style.top = `${Math.min(window.innerHeight - 230, rect.bottom + 8)}px`;
    } else {
      pop.style.left = '50%';
      pop.style.top = '140px';
    }
    pop.classList.add('open');

    document.getElementById('mood-pop-close').onclick = closeMoodPopover;
    pop.querySelectorAll('#mood-preset-row .pill-btn').forEach((btn) => {
      btn.onclick = () => {
        document.getElementById('mood-emoji-input').value = btn.dataset.em;
        pop.querySelectorAll('#mood-preset-row .pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
      };
    });
    document.getElementById('mood-save-btn').onclick = async () => {
      const emoji = document.getElementById('mood-emoji-input').value.trim() || '🌸';
      const note = document.getElementById('mood-note-input').value.trim();
      await window.usApi.saveMood(roleKey, { emoji, note });
      closeMoodPopover();
      await refreshData();
      playChime();
      showToast('Mood updated', 'success');
    };
  }

  document.addEventListener('click', (e) => {
    const pop = document.getElementById('mood-popover');
    if (pop?.classList.contains('open') && !pop.contains(e.target) && !e.target.closest('#btn-edit-my-mood') && !e.target.closest('[data-mood-role]')) {
      closeMoodPopover();
    }
  });

  document.getElementById('btn-edit-my-mood').addEventListener('click', (e) => {
    e.stopPropagation();
    openMoodPopover(activeRole(), e.currentTarget);
  });

  // --- Creative Dashboard Slideshow (Memories + Our Gallery) ---
  function getSlideshowItems() {
    const showPolaroids = Boolean(state.config?.showCallPolaroidsInSlideshow);
    const isPolaroid = (title, category) =>
      category === 'Call Polaroid' || /^call polaroid/i.test(String(title || '').trim());

    const memSlides = (state.data?.memories || [])
      .filter((m) => m.mediaUrl && m.mediaType !== 'video' && (showPolaroids || !isPolaroid(m.caption, '')))
      .map((m) => ({
        src: m.mediaUrl,
        source: 'Memories',
        tag: m.location ? `📍 ${m.location}` : '📸 Memory',
        title: m.caption || 'Sweet Memory',
        date: m.date || ''
      }));

    const galSlides = (state.data?.gallery || [])
      .filter((g) => g.mediaUrl && (showPolaroids || !isPolaroid(g.title, g.category)))
      .map((g) => ({
        src: g.mediaUrl,
        source: 'Our Gallery',
        tag: `🖼️ ${g.category || 'Us Together'}`,
        title: g.title || g.category || 'Gallery Moment',
        date: g.createdAt ? new Date(g.createdAt).toISOString().slice(0, 10) : ''
      }));

    // Interleave memories & gallery photos nicely
    const combined = [];
    const maxLen = Math.max(memSlides.length, galSlides.length);
    for (let i = 0; i < maxLen; i++) {
      if (memSlides[i]) combined.push(memSlides[i]);
      if (galSlides[i]) combined.push(galSlides[i]);
    }
    return combined;
  }

  function renderSlideshow() {
    const stage = document.getElementById('home-slideshow-stage');
    const slides = getSlideshowItems();
    const playBtn = document.getElementById('btn-slide-play');
    if (playBtn) playBtn.innerHTML = uiIcon(state.slidePlaying ? 'pause' : 'play', 14);
    const slideCtrls = document.getElementById('home-slide-ctrls');
    if (slideCtrls) slideCtrls.style.display = slides.length > 0 ? 'flex' : 'none';

    if (!slides.length) {
      stage.innerHTML = `
        <div class="slideshow-frame empty-state" style="cursor:default;">
          <div class="empty-state-icon">${uiIcon('images', 20)}</div>
          <div style="font-weight:700;color:var(--text-main);">Moments Slideshow Ready</div>
          <div class="muted" style="max-width:300px;">Add photos in Memories or Our Gallery to feature them here.</div>
          <div style="display:flex;gap:8px;margin-top:4px;">
            <button class="btn btn-sm btn-primary" id="btn-slide-go-mem">Open Memories</button>
            <button class="btn btn-sm" id="btn-slide-go-gal">Open Gallery</button>
          </div>
        </div>
      `;
      document.getElementById('btn-slide-go-mem').onclick = () => switchTab('memories');
      document.getElementById('btn-slide-go-gal').onclick = () => switchTab('gallery');
      return;
    }

    if (state.slideIndex >= slides.length) state.slideIndex = 0;
    if (state.slideIndex < 0) state.slideIndex = slides.length - 1;
    const active = slides[state.slideIndex];

    const dotsHtml = slides
      .slice(0, 18)
      .map((_, i) => `<button type="button" class="slideshow-dot ${i === state.slideIndex ? 'active' : ''}" data-slide-idx="${i}"></button>`)
      .join('');

    stage.innerHTML = `
      <div class="slideshow-frame" id="slideshow-open-lightbox" title="Click to zoom">
        <img class="slideshow-img ken-burns-img" src="${escapeHtml(active.src)}" alt="" />
        <div class="slideshow-overlay">
          <div style="display:flex;justify-content:flex-start;align-items:center;gap:6px;padding-right:118px;flex-wrap:wrap;">
            <span class="badge" style="background:rgba(10,10,16,0.78);color:#fff;border-color:rgba(255,255,255,0.22);">${escapeHtml(active.tag.replace(/^[^\w\s]+\s*/, ''))}</span>
            ${active.date ? `<span class="badge tabular" style="background:rgba(10,10,16,0.78);color:#fff;border-color:rgba(255,255,255,0.22);">${escapeHtml(active.date)}</span>` : ''}
          </div>
          <div>
            <div class="editorial-serif" style="font-size:20px;font-weight:700;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,0.9);">${escapeHtml(active.title)}</div>
            <div class="muted" style="color:rgba(255,255,255,0.82);">${escapeHtml(active.source)} • ${state.slideIndex + 1} / ${slides.length}</div>
            <div class="slideshow-dots" style="justify-content:flex-start;margin-top:8px;">${dotsHtml}</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('slideshow-open-lightbox').onclick = (e) => {
      if (e.target.closest('#slide-hov-prev') || e.target.closest('#slide-hov-next')) return;
      const lbItems = slides.map((s) => ({ src: s.src, title: s.title, subtitle: `${s.source}${s.date ? ' • ' + s.date : ''}` }));
      openLightbox(active.src, active.title, `${active.source}${active.date ? ' • ' + active.date : ''}`, false, lbItems, state.slideIndex);
    };
    document.getElementById('slide-hov-prev')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.slideIndex = (state.slideIndex - 1 + slides.length) % slides.length;
      renderSlideshow();
    });
    document.getElementById('slide-hov-next')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.slideIndex = (state.slideIndex + 1) % slides.length;
      renderSlideshow();
    });

    stage.querySelectorAll('[data-slide-idx]').forEach((dot) => {
      dot.onclick = () => {
        state.slideIndex = Number(dot.dataset.slideIdx);
        renderSlideshow();
      };
    });
  }

  function resetSlideshowTimer() {
    if (state.slideTimer) clearInterval(state.slideTimer);
    if (!state.slidePlaying) return;
    state.slideTimer = setInterval(() => {
      const slides = getSlideshowItems();
      if (slides.length > 1 && state.activeTab === 'home') {
        state.slideIndex = (state.slideIndex + 1) % slides.length;
        renderSlideshow();
      }
    }, 5500);
  }

  document.getElementById('btn-slide-prev').addEventListener('click', () => {
    const slides = getSlideshowItems();
    if (!slides.length) return;
    state.slideIndex = (state.slideIndex - 1 + slides.length) % slides.length;
    renderSlideshow();
  });

  document.getElementById('btn-slide-next').addEventListener('click', () => {
    const slides = getSlideshowItems();
    if (!slides.length) return;
    state.slideIndex = (state.slideIndex + 1) % slides.length;
    renderSlideshow();
  });

  document.getElementById('btn-slide-play').addEventListener('click', () => {
    state.slidePlaying = !state.slidePlaying;
    resetSlideshowTimer();
    renderSlideshow();
  });

  function renderQuickStats() {
    const el = document.getElementById('home-quick-stats');
    const bucketAll = state.data.bucket || [];
    const bucketDone = bucketAll.filter((b) => b.completed).length;
    const lastMsg = (state.data.chat || []).slice(-1)[0];
    const memCount = (state.data.memories || []).length;
    const galCount = (state.data.gallery || []).length;

    const lastPreview = lastMsg
      ? `${lastMsg.sender === activeRole() ? 'You: ' : ''}${lastMsg.text || (lastMsg.mediaType === 'audio' ? 'Voice note' : 'Sent attachment')} • ${formatTime(lastMsg.createdAt)}`
      : 'Say hello together';
    const bPct = bucketAll.length ? Math.round((bucketDone / bucketAll.length) * 100) : 0;

    el.innerHTML = `
      <button class="quick-stat-tile" data-jump="chat">
        <div style="font-weight:650;font-size:13px;display:flex;align-items:center;gap:7px;">
          <span style="color:var(--sakura);">${uiIcon('message-circle', 14)}</span><span>Chat</span>
        </div>
        <div class="muted" style="margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
          ${escapeHtml(lastPreview)}
        </div>
      </button>
      <button class="quick-stat-tile" data-jump="bucket">
        <div style="font-weight:650;font-size:13px;display:flex;align-items:center;gap:7px;">
          <span style="color:var(--sakura);">${uiIcon('list-checks', 14)}</span><span>Bucket List</span>
        </div>
        <div class="muted tabular" style="margin-top:4px;">${bucketDone} / ${bucketAll.length} completed</div>
        <div style="height:3px;background:rgba(255,255,255,0.08);border-radius:99px;margin-top:6px;overflow:hidden;"><div style="height:100%;width:${bPct}%;background:var(--sakura);"></div></div>
      </button>
      <button class="quick-stat-tile" data-jump="memories">
        <div style="font-weight:650;font-size:13px;display:flex;align-items:center;gap:7px;">
          <span style="color:var(--sakura);">${uiIcon('camera', 14)}</span><span>Memories</span>
        </div>
        <div class="muted tabular" style="margin-top:4px;">${memCount} captured days</div>
      </button>
      <button class="quick-stat-tile" data-jump="gallery">
        <div style="font-weight:650;font-size:13px;display:flex;align-items:center;gap:7px;">
          <span style="color:var(--sakura);">${uiIcon('images', 14)}</span><span>Our Gallery</span>
        </div>
        <div class="muted tabular" style="margin-top:4px;">${galCount} photos</div>
      </button>
    `;

    el.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.onclick = () => switchTab(btn.dataset.jump);
    });
  }

  // --- Partner Call Strip (Zero technical terms outside Settings) ---
  function renderCallStrip() {
    const badge = document.getElementById('home-tailscale-badge');
    const partnerRole = activeRole() === 'mine' ? 'princess' : 'mine';
    const partnerPerson = state.data.people[partnerRole];
    const online = isPartnerLiveOnline();
    const paired = hasPartnerRoute();

    const labelText = partnerPerson.name || 'Partner';
    let statusText = 'Pair your private room in Settings';
    if (state.partnerPing?.ok) {
      statusText = `Connected • ${state.partnerPing.latencyMs}ms`;
    } else if (online) {
      statusText = 'Active now';
    } else if (paired) {
      statusText = 'Private room paired • Standby';
    }

    document.getElementById('call-partner-label').textContent = labelText;
    document.getElementById('call-partner-ip').textContent = statusText;
    const hcl = document.getElementById('home-call-label');
    const hci = document.getElementById('home-call-ip');
    if (hcl) hcl.textContent = labelText;
    if (hci) hci.textContent = statusText;

    if (online) {
      badge.textContent = state.partnerPing?.ok ? `Online • ${state.partnerPing.latencyMs}ms` : 'Online';
    } else if (paired) {
      badge.textContent = 'Ready';
    } else {
      badge.textContent = 'Setup Needed';
    }
  }

  // --- Grouped Chat (Replies, Date Dividers, Typing Pulse) ---
  function renderPendingChatBar() {
    const bar = document.getElementById('chat-pending-bar');
    const label = document.getElementById('chat-pending-label');
    if (state.pendingChatAttachment) {
      bar.classList.add('open');
      label.textContent = `Attached: ${state.pendingChatAttachment.label}`;
    } else {
      bar.classList.remove('open');
      label.textContent = '';
    }
  }

  function renderReplyBar() {
    const bar = document.getElementById('chat-reply-bar');
    const label = document.getElementById('chat-reply-label');
    if (!bar || !label) return;
    if (state.replyToChat) {
      bar.classList.add('open');
      label.innerHTML = `${uiIcon('reply', 13)} Replying to <strong>${escapeHtml(state.replyToChat.senderName)}</strong>: ${escapeHtml(state.replyToChat.text || 'Attachment')}`;
    } else {
      bar.classList.remove('open');
      label.textContent = '';
    }
  }

  document.getElementById('btn-chat-cancel-reply')?.addEventListener('click', () => {
    state.replyToChat = null;
    renderReplyBar();
  });

  function formatDayDivider(ts) {
    const d = new Date(ts);
    const today = new Date();
    const yest = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    const key = d.toDateString();
    if (key === today.toDateString()) return 'Today';
    if (key === yest.toDateString()) return 'Yesterday';
    return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: d.getFullYear() !== today.getFullYear() ? 'numeric' : undefined });
  }

  function renderChat() {
    const feed = document.getElementById('chat-feed');
    const me = activeRole();
    const pinnedBar = document.getElementById('chat-pinned-bar');
    const pinnedChat = state.data?.pinnedMeta?.pinnedChat;
    if (pinnedBar) {
      if (pinnedChat?.text) {
        pinnedBar.classList.add('open');
        pinnedBar.innerHTML = `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📌 <strong>Pinned:</strong> ${escapeHtml(pinnedChat.text)}</span><button type="button" id="btn-unpin-chat" class="btn btn-sm btn-ghost">${uiIcon('x', 13)}</button>`;
        document.getElementById('btn-unpin-chat').onclick = async () => {
          await window.usApi.savePinnedMeta({ pinnedChat: null });
          await refreshData();
        };
      } else {
        pinnedBar.classList.remove('open');
        pinnedBar.innerHTML = '';
      }
    }

    const q = (state.chatSearch || '').trim().toLowerCase();
    const filterMode = state.chatSearchMode || 'all';
    const rawMsgs = (state.data.chat || []).slice(-240);
    const msgs = rawMsgs.filter((m) => {
      if (filterMode === 'media' && !(m.mediaUrl && m.mediaType !== 'audio')) return false;
      if (filterMode === 'doodles' && !m.doodleData) return false;
      if (filterMode === 'links' && !/https?:\/\//i.test(m.text || '')) return false;
      if (q && !((m.text || '').toLowerCase().includes(q) || (m.senderName || '').toLowerCase().includes(q))) return false;
      return true;
    }).slice(-160);
    const allReacts = state.data.reactions || [];

    if (!msgs.length) {
      feed.innerHTML = `
        <div class="empty-state" style="margin:auto;">
          <div class="empty-state-icon">${uiIcon('message-circle', 20)}</div>
          <div style="font-weight:600;color:var(--text-main);">${q ? 'No matching messages' : 'No messages yet'}</div>
          <div class="muted">${q ? 'Try a different keyword.' : 'Send a note, photo, doodle, or voice love note to start.'}</div>
        </div>`;
      return;
    }

    const reactionsByMsg = new Map();
    for (const r of allReacts) {
      if (!reactionsByMsg.has(r.messageId)) reactionsByMsg.set(r.messageId, []);
      reactionsByMsg.get(r.messageId).push(r);
    }

    let prevDay = '';
    let prevSender = '';
    let prevTs = 0;

    feed.innerHTML = msgs
      .map((m) => {
        const isSelf = m.sender === me;
        const senderObj = state.data.people[m.sender] || { name: m.senderName || m.sender };
        const dayStr = formatDayDivider(m.createdAt);
        const showDivider = dayStr !== prevDay;
        const grouped = !showDivider && prevSender === m.sender && Math.abs((m.createdAt || 0) - prevTs) < 5 * 60 * 1000;
        prevDay = dayStr;
        prevSender = m.sender;
        prevTs = m.createdAt || 0;

        let mediaHtml = '';
        if (m.doodleData) {
          mediaHtml += `<img class="chat-attachment-img" style="filter:brightness(0.92);background:#1b1224;padding:4px;border-radius:12px;" src="${escapeHtml(m.doodleData)}" data-lightbox-src="${escapeHtml(m.doodleData)}" data-lightbox-title="${escapeHtml(m.doodleTitle || 'Doodle')}" alt="Doodle" />`;
        } else if (m.mediaUrl) {
          if (m.mediaType === 'audio') {
            mediaHtml += `<div class="voice-note-pill">${uiIcon('mic', 14)}<audio src="${escapeHtml(m.mediaUrl)}" controls preload="metadata"></audio></div>`;
          } else if (m.mediaType === 'video') {
            mediaHtml += `<video class="chat-attachment-video" src="${escapeHtml(m.mediaUrl)}" controls preload="metadata"></video>`;
          } else {
            mediaHtml += `<img class="chat-attachment-img" src="${escapeHtml(m.mediaUrl)}" data-lightbox-src="${escapeHtml(m.mediaUrl)}" data-lightbox-raw="${escapeHtml(m.media || '')}" data-lightbox-title="Chat Photo" alt="Photo" />`;
          }
        }

        const msgReacts = reactionsByMsg.get(m.id) || [];
        const groupedMap = new Map();
        for (const r of msgReacts) {
          if (!groupedMap.has(r.emoji)) groupedMap.set(r.emoji, []);
          groupedMap.get(r.emoji).push(r.actor);
        }

        const chipsHtml = Array.from(groupedMap.entries())
          .map(([emoji, actors]) => {
            const mine = actors.includes(me);
            return `<button type="button" class="react-chip ${mine ? 'mine' : ''}" data-react-msg="${m.id}" data-react-emoji="${escapeHtml(emoji)}">${escapeHtml(emoji)} ${actors.length}</button>`;
          })
          .join('');

        const pickerHtml = `
          <span class="react-picker">
            ${CHAT_REACTIONS.map((em) => `<button type="button" class="react-btn" data-react-msg="${m.id}" data-react-emoji="${em}">${em}</button>`).join('')}
            <button type="button" class="react-btn" data-reply-msg="${m.id}" title="Reply">${uiIcon('reply', 13)}</button>
            ${m.text ? `<button type="button" class="react-btn" data-copy-msg="${m.id}" title="Copy">${uiIcon('copy', 12)}</button>` : ''}
            <button type="button" class="react-btn" data-del-msg="${m.id}" title="Delete">${uiIcon('trash-2', 12)}</button>
          </span>
        `;

        const quoteHtml = m.replyTo
          ? `<div class="chat-reply-quote"><strong>${escapeHtml(m.replyTo.senderName)}:</strong> ${escapeHtml(m.replyTo.text || 'Attachment')}</div>`
          : '';

        return `
          ${showDivider ? `<div class="chat-date-divider">${escapeHtml(dayStr)}</div>` : ''}
          <div class="chat-msg-wrap ${isSelf ? 'self' : 'partner'} ${grouped ? 'grouped' : ''}" data-ctx-msg="${m.id}">
            <div class="chat-msg ${isSelf ? 'self' : 'partner'}">
              ${quoteHtml}
              ${mediaHtml}
              ${m.text ? `<div style="white-space:pre-wrap;">${escapeHtml(m.text)}</div>` : ''}
              <div class="chat-meta" style="display:flex;align-items:center;justify-content:flex-end;gap:5px;font-size:10px;opacity:0.68;">
                ${!grouped ? `<span>${escapeHtml(senderObj.name)} •</span>` : ''}
                <span class="tabular">${formatTime(m.createdAt)}</span>
                ${isSelf ? `<span title="Saved &amp; synced">${uiIcon('check-check', 11)}</span>` : ''}
              </div>
            </div>
            <div class="chat-reactions-bar">
              ${chipsHtml}
              ${pickerHtml}
            </div>
          </div>
        `;
      })
      .join('');

    feed.querySelectorAll('[data-lightbox-src]').forEach((img) => {
      img.onclick = () => openLightbox(img.dataset.lightboxSrc, img.dataset.lightboxTitle, '', false, [{ src: img.dataset.lightboxSrc, title: img.dataset.lightboxTitle, rawMedia: img.dataset.lightboxRaw || '' }], 0);
    });

    feed.querySelectorAll('[data-ctx-msg]').forEach((wrap) => {
      wrap.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const m = msgs.find((x) => x.id === wrap.dataset.ctxMsg);
        if (!m) return;
        const senderObj = state.data.people[m.sender] || { name: m.senderName || 'Partner' };
        const items = [
          {
            icon: 'reply',
            label: 'Reply to Message',
            run: () => {
              state.replyToChat = { id: m.id, senderName: senderObj.name, text: (m.text || 'Attachment').slice(0, 90) };
              renderReplyBar();
              document.getElementById('chat-input')?.focus();
            }
          }
        ];
        if (m.text) {
          items.push({
            icon: 'sparkles',
            label: 'Pin Note to Chat Top',
            run: async () => {
              await window.usApi.savePinnedMeta({ pinnedChat: { id: m.id, text: `${senderObj.name}: ${m.text.slice(0, 120)}` } });
              await refreshData();
              showToast('Message pinned!');
            }
          });
        }
        if (m.media) {
          items.push({
            icon: 'upload',
            label: 'Save Attachment Copy',
            run: () => window.usApi.saveMediaCopy(m.media, `twogether_${m.id}`)
          });
        }
        openContextMenu(e.clientX, e.clientY, items);
      });
    });

    feed.querySelectorAll('[data-react-msg]').forEach((btn) => {
      btn.onclick = async () => {
        const person = getActivePerson();
        await window.usApi.toggleChatReaction({
          messageId: btn.dataset.reactMsg,
          emoji: btn.dataset.reactEmoji,
          actor: person.role,
          actorName: person.name
        });
        await refreshData();
      };
    });

    feed.querySelectorAll('[data-reply-msg]').forEach((btn) => {
      btn.onclick = () => {
        const target = msgs.find((x) => x.id === btn.dataset.replyMsg);
        if (!target) return;
        const senderObj = state.data.people[target.sender] || { name: target.senderName || 'Partner' };
        state.replyToChat = { id: target.id, senderName: senderObj.name, text: (target.text || 'Photo/Doodle').slice(0, 90) };
        renderReplyBar();
        document.getElementById('chat-input')?.focus();
      };
    });

    feed.querySelectorAll('[data-copy-msg]').forEach((btn) => {
      btn.onclick = () => {
        const target = msgs.find((x) => x.id === btn.dataset.copyMsg);
        if (!target?.text) return;
        navigator.clipboard?.writeText(target.text).then(() => showToast('Message copied!')).catch(() => {});
      };
    });

    feed.querySelectorAll('[data-del-msg]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.delMsg;
        openConfirmModal({
          title: 'Delete message?',
          message: 'Remove this message from Private Chat?',
          confirmLabel: 'Delete',
          danger: true,
          onConfirm: async () => {
            await window.usApi.deleteChatMessage?.(id);
            await refreshData();
            showToast('Message removed');
          }
        });
      };
    });

    feed.scrollTop = feed.scrollHeight;
    document.getElementById('btn-chat-jump-bottom')?.classList.remove('show');
  }

  (() => {
    const feed = document.getElementById('chat-feed');
    const jumpBtn = document.getElementById('btn-chat-jump-bottom');
    if (!feed || !jumpBtn) return;
    feed.addEventListener('scroll', () => {
      const dist = feed.scrollHeight - feed.scrollTop - feed.clientHeight;
      jumpBtn.classList.toggle('show', dist > 90);
    });
    jumpBtn.addEventListener('click', () => {
      feed.scrollTo({ top: feed.scrollHeight, behavior: 'smooth' });
      jumpBtn.classList.remove('show');
    });
  })();

  document.getElementById('btn-chat-photo').addEventListener('click', async () => {
    const picked = await window.usApi.pickChatMedia();
    if (picked && !picked.canceled) {
      state.pendingChatAttachment = {
        type: 'media',
        media: picked.media,
        mediaType: picked.mediaType,
        mediaUrl: picked.mediaUrl,
        label: picked.originalName || 'Photo/Video'
      };
      renderPendingChatBar();
    }
  });

  document.getElementById('btn-chat-doodle').addEventListener('click', () => {
    const doodles = state.data.doodles || [];
    if (!doodles.length) {
      showToast('No saved doodles yet — create one in the Doodle tab!');
      return;
    }
    openModal(`
      <div class="card-header">
        <div class="card-title">🎨 Send a Saved Doodle</div>
        <button class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:10px;max-height:55vh;overflow-y:auto;">
        ${doodles
          .map(
            (d) => `
          <div class="list-row" style="flex-direction:column;align-items:stretch;gap:6px;cursor:pointer;" data-pick-doodle="${d.id}">
            ${d.pngData ? `<img src="${escapeHtml(d.pngData)}" style="width:100%;border-radius:8px;border:1px solid var(--border-rose);" alt="" />` : ''}
            <div style="font-weight:700;font-size:12.5px;">${escapeHtml(d.title)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `);
    document.getElementById('modal-close-btn').onclick = closeModal;
    modalBox.querySelectorAll('[data-pick-doodle]').forEach((card) => {
      card.onclick = () => {
        const d = doodles.find((item) => item.id === card.dataset.pickDoodle);
        if (!d) return;
        state.pendingChatAttachment = {
          type: 'doodle',
          doodleData: d.pngData,
          doodleTitle: d.title,
          label: `Doodle: ${d.title}`
        };
        closeModal();
        renderPendingChatBar();
      };
    });
  });

  document.getElementById('btn-chat-clear-attach').addEventListener('click', () => {
    state.pendingChatAttachment = null;
    renderPendingChatBar();
  });

  const toggleChatSearch = (force) => {
    const bar = document.getElementById('chat-search-bar');
    if (!bar) return;
    const open = force !== undefined ? force : !bar.classList.contains('open');
    bar.classList.toggle('open', open);
    if (open) document.getElementById('chat-search-input')?.focus();
    else {
      state.chatSearch = '';
      const inp = document.getElementById('chat-search-input');
      if (inp) inp.value = '';
      renderChat();
    }
  };
  document.getElementById('btn-chat-search-toggle')?.addEventListener('click', () => toggleChatSearch());
  document.getElementById('btn-chat-search-close')?.addEventListener('click', () => toggleChatSearch(false));
  document.getElementById('chat-search-input')?.addEventListener('input', (e) => {
    state.chatSearch = e.target.value;
    renderChat();
  });
  document.querySelectorAll('#chat-search-tabs [data-chat-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chatSearchMode = btn.dataset.chatFilter;
      document.querySelectorAll('#chat-search-tabs [data-chat-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderChat();
    });
  });

  document.getElementById('chat-input')?.addEventListener('paste', (e) => {
    const items = Array.from(e.clipboardData?.items || []);
    const imgItem = items.find((it) => it.type?.startsWith('image/'));
    if (!imgItem) return;
    const file = imgItem.getAsFile();
    if (!file) return;
    e.preventDefault();
    const reader = new FileReader();
    reader.onload = async () => {
      const saved = await window.usApi.saveMediaBuffer({
        ext: 'png',
        base64: reader.result,
        prefix: 'paste',
        explicitType: 'image'
      });
      state.pendingChatAttachment = {
        type: 'media',
        media: saved.media,
        mediaType: 'image',
        mediaUrl: saved.mediaUrl,
        label: 'Pasted Image'
      };
      renderPendingChatBar();
      showToast('Screenshot attached!');
    };
    reader.readAsDataURL(file);
  });

  (() => {
    const voiceBtn = document.getElementById('btn-chat-voice');
    if (!voiceBtn) return;
    let rec = null;
    let stream = null;
    let chunks = [];
    let active = false;
    voiceBtn.addEventListener('click', async () => {
      if (!active) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          chunks = [];
          rec = new MediaRecorder(stream);
          rec.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
          rec.onstop = () => {
            const blob = new Blob(chunks, { type: 'audio/webm' });
            const reader = new FileReader();
            reader.onload = async () => {
              const saved = await window.usApi.saveMediaBuffer({
                ext: 'webm',
                base64: reader.result,
                prefix: 'voice',
                explicitType: 'audio'
              });
              const me = getActivePerson();
              await window.usApi.sendChatMessage({
                sender: me.role,
                senderName: me.name,
                text: '',
                media: saved.media,
                mediaType: 'audio'
              });
              await refreshData();
              playChime();
              showToast('🎙️ Voice Love Note sent!');
            };
            reader.readAsDataURL(blob);
          };
          rec.start();
          active = true;
          voiceBtn.classList.add('btn-danger');
          voiceBtn.innerHTML = uiIcon('square', 14);
          showToast('🎙️ Recording voice note — click Stop when done');
        } catch (err) {
          showToast(`Mic error: ${err.message}`, 'error');
        }
      } else {
        active = false;
        voiceBtn.classList.remove('btn-danger');
        voiceBtn.innerHTML = uiIcon('mic', 15);
        try { if (rec && rec.state !== 'inactive') rec.stop(); } catch {}
        if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
      }
    });
  })();

  document.getElementById('chat-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      document.getElementById('chat-form')?.requestSubmit();
    }
  });
  document.getElementById('chat-input').addEventListener('input', (e) => {
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(110, Math.max(36, e.target.scrollHeight))}px`;
    const now = Date.now();
    if (now - state.lastTypingSentAt < 1800) return;
    if (!hasPartnerRoute()) return;
    state.lastTypingSentAt = now;
    sendPartnerSignal({
      type: 'chat_typing',
      fromName: getActivePerson().name
    });
  });

  document.getElementById('chat-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    const att = state.pendingChatAttachment;
    const reply = state.replyToChat;
    if (!text && !att) return;
    input.value = '';
    state.pendingChatAttachment = null;
    state.replyToChat = null;
    renderPendingChatBar();
    renderReplyBar();

    const me = getActivePerson();
    await window.usApi.sendChatMessage({
      sender: me.role,
      senderName: me.name,
      text,
      media: att?.media || null,
      mediaType: att?.mediaType || 'none',
      doodleData: att?.doodleData || null,
      doodleTitle: att?.doodleTitle || '',
      replyTo: reply || null
    });
    await refreshData();
    playChime();
  });

  // Quick Emoji Picker inside Chat Composer
  document.getElementById('btn-chat-emoji')?.addEventListener('click', () => {
    const emojis = ['❤️', '🥺', '🥰', '😂', '😭', '✨', '🌙', '🌸', '🫂', '😘', '🔥', '🎉', '☕', '🍿', '💤', '💖'];
    openModal(`
      <div class="card-header">
        <div class="card-title">Insert Emoji</div>
        <button type="button" class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:6px 0;">
        ${emojis.map((em) => `<button type="button" class="btn" data-ins-em="${em}" style="font-size:20px;padding:6px 10px;">${em}</button>`).join('')}
      </div>
    `, '360px');
    document.getElementById('modal-close-btn').onclick = closeModal;
    document.querySelectorAll('[data-ins-em]').forEach((b) => {
      b.onclick = () => {
        const inp = document.getElementById('chat-input');
        if (inp) {
          inp.value = `${inp.value || ''}${b.dataset.insEm}`;
          inp.focus();
        }
        closeModal();
      };
    });
  });

  // --- Shared Bucket List (Color-Coded Categories, Counts, Edit, Shuffle, Done Together) ---
  const BUCKET_COLORS = {
    Travel: '#38bdf8',
    Food: '#fbbf24',
    Movies: '#c084fc',
    'Little Things': '#f49ac2'
  };

  function renderBucketList() {
    const cats = ['All', 'Travel', 'Food', 'Movies', 'Little Things'];
    const all = state.data.bucket || [];
    const filtersEl = document.getElementById('bucket-filters');
    filtersEl.innerHTML = cats
      .map((c) => {
        const iconName = c === 'All' ? 'sparkles' : BUCKET_ICONS[c] || 'sparkles';
        const cnt = c === 'All' ? all.length : all.filter((b) => (b.category || 'Little Things') === c).length;
        return `<button type="button" class="pill-btn ${state.bucketFilter === c ? 'active' : ''}" data-cat="${c}">${uiIcon(iconName, 13)} <span>${c}</span> <span class="tabular" style="font-size:10.5px;opacity:0.78;">(${cnt})</span></button>`;
      })
      .join('');
    filtersEl.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.onclick = () => {
        state.bucketFilter = btn.dataset.cat;
        renderBucketList();
      };
    });

    const doneCount = all.filter((b) => b.completed).length;
    const remCount = all.length - doneCount;
    const pct = all.length ? Math.round((doneCount / all.length) * 100) : 0;
    document.getElementById('bucket-progress-label').textContent = `${doneCount} / ${all.length} (${pct}%)`;
    const sumEl = document.getElementById('bucket-progress-summary');
    if (sumEl) sumEl.textContent = all.length ? `${doneCount} down, ${remCount} to go` : '';
    const progressFill = document.getElementById('bucket-progress-fill');
    if (progressFill && progressFill.parentElement) {
      progressFill.style.width = `${pct}%`;
      const breakdown = ['Travel', 'Food', 'Movies', 'Little Things'].map((c) => {
        const n = all.filter((b) => b.completed && (b.category || 'Little Things') === c).length;
        return n ? `${c}: ${n}` : '';
      }).filter(Boolean).join(' • ');
      progressFill.parentElement.title = breakdown || `${doneCount} completed`;
      progressFill.style.display = 'flex';
      progressFill.innerHTML = ['Travel', 'Food', 'Movies', 'Little Things'].map((c) => {
        const n = all.filter((b) => b.completed && (b.category || 'Little Things') === c).length;
        if (!n || !doneCount) return '';
        return `<span style="display:block;height:100%;flex:${n};background:${BUCKET_COLORS[c]};"></span>`;
      }).join('');
    }

    const todoAll = all.filter((b) => !b.completed);
    const spotEl = document.getElementById('bucket-spotlight-card');
    if (spotEl) {
      const nextTodo = (state.bucketSpotId && todoAll.find((b) => b.id === state.bucketSpotId)) || todoAll.find((b) => b.starred) || todoAll[0];
      const sc = nextTodo ? (BUCKET_COLORS[nextTodo.category] || '#f49ac2') : '#f49ac2';
      spotEl.innerHTML = nextTodo
        ? `<div class="list-row" style="background:linear-gradient(120deg, ${sc}1c, rgba(255,255,255,0.025));border-color:${sc}48;padding:12px 14px;">
             <div style="min-width:0;flex:1;">
               <div class="muted" style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">Next Adventure Spotlight</div>
               <div style="font-size:15.5px;font-weight:700;color:var(--text-main);margin-top:2px;">${escapeHtml(nextTodo.title)}</div>
             </div>
             <div style="display:flex;align-items:center;gap:6px;">
               <span class="badge" style="color:${sc};border-color:${sc}55;background:${sc}16;">${escapeHtml(nextTodo.category)}</span>
               ${todoAll.length > 1 ? `<button type="button" class="btn btn-sm" id="btn-bucket-shuffle" title="Pick another">${uiIcon('shuffle', 12)} Shuffle</button>` : ''}
             </div>
           </div>`
        : '';
      document.getElementById('btn-bucket-shuffle')?.addEventListener('click', () => {
        const pool = todoAll.filter((b) => b.id !== nextTodo?.id);
        if (pool.length) {
          state.bucketSpotId = pool[Math.floor(Math.random() * pool.length)].id;
          renderBucketList();
        }
      });
    }

    const shown = state.bucketFilter === 'All' ? all : all.filter((b) => b.category === state.bucketFilter);
    const activeRows = shown.filter((b) => !b.completed);
    const doneRows = shown.filter((b) => b.completed);
    const listEl = document.getElementById('bucket-list');
    if (!shown.length) {
      listEl.innerHTML = `
        <div class="empty-state" style="padding:24px;">
          <div class="empty-state-icon">${uiIcon('list-checks', 18)}</div>
          <div class="muted">No items in this category yet.</div>
        </div>`;
      return;
    }

    const rowHtml = (item) => {
      const cat = item.category || 'Little Things';
      const iconName = BUCKET_ICONS[cat] || 'sparkles';
      const color = BUCKET_COLORS[cat] || '#f49ac2';
      const doneDate = item.completedAt ? new Date(item.completedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';
      const authorDotColor = /bhum|princess/i.test(item.createdBy || '') ? '#f49ac2' : '#60a5fa';
      const isExpanded = state.bucketExpandedId === item.id;
      return `
        <div class="list-row ${item.completed ? 'done' : ''}" style="flex-direction:column;align-items:stretch;gap:6px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">
              <input type="checkbox" class="us-check" ${item.completed ? 'checked' : ''} data-toggle-bucket="${item.id}" />
              <span style="color:${color};display:inline-flex;flex-shrink:0;" title="${escapeHtml(cat)}">${uiIcon(iconName, 15)}</span>
              <span class="row-text" data-expand-bucket="${item.id}" style="font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;flex:1;" title="Click for details">${escapeHtml(item.title)}</span>
              <span style="width:6px;height:6px;border-radius:50%;background:${authorDotColor};opacity:0.75;flex-shrink:0;" title="Added by ${escapeHtml(item.createdBy || 'Us')}"></span>
            </div>
            <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
              ${doneDate ? `<span class="muted" style="font-size:10.5px;">${escapeHtml(doneDate)}</span>` : ''}
              ${item.completed ? `<button type="button" class="btn btn-sm btn-ghost" data-bucket-to-mem="${item.id}" style="padding:2px 6px;font-size:10.5px;" title="Add photo to Memories">+ Memory</button>` : `<button type="button" class="btn btn-sm btn-ghost btn-icon" style="width:26px;height:26px;color:${item.starred ? 'var(--warm-gold)' : 'var(--text-muted)'};" data-star-bucket="${item.id}" title="Pin as Next Adventure Spotlight">${uiIcon('star', 12, '', item.starred ? 'currentColor' : 'none')}</button>`}
              <button type="button" class="badge" data-rebadge-bucket="${item.id}" style="cursor:pointer;font-size:10.5px;color:${color};border-color:${color}44;background:${color}14;" title="Click to change category">${escapeHtml(cat)}</button>
              <button type="button" class="btn btn-sm btn-ghost btn-icon" style="width:26px;height:26px;" data-edit-bucket="${item.id}" title="Edit">${uiIcon('pencil', 12)}</button>
              <button type="button" class="btn btn-sm btn-ghost btn-icon" style="width:26px;height:26px;" data-del-bucket="${item.id}" title="Remove">${uiIcon('trash-2', 12)}</button>
            </div>
          </div>
          ${isExpanded ? `<div style="padding:6px 0 2px 28px;font-size:12px;color:var(--text-muted);display:flex;flex-wrap:wrap;gap:10px;border-top:1px solid var(--border-hairline);">
            ${item.notes ? `<span>${escapeHtml(item.notes)}</span>` : '<span>No notes yet — click pencil to add details, budget, or map link.</span>'}
            ${item.budget ? `<span class="badge">${escapeHtml(item.budget)}</span>` : ''}
            ${item.mapUrl ? `<button type="button" class="btn btn-sm btn-ghost" data-open-map="${escapeHtml(item.mapUrl)}" style="padding:1px 6px;font-size:11px;">${uiIcon('map-pin', 11)} Open Map</button>` : ''}
          </div>` : ''}
        </div>
      `;
    };

    listEl.innerHTML = [
      ...activeRows.map(rowHtml),
      doneRows.length
        ? `<details style="margin-top:10px;" ${state.bucketShowDone ? 'open' : ''} id="bucket-done-details">
             <summary class="muted" style="cursor:pointer;font-size:12px;font-weight:600;padding:6px 4px;">Done together (${doneRows.length})</summary>
             <div style="display:flex;flex-direction:column;gap:7px;margin-top:6px;">${doneRows.map(rowHtml).join('')}</div>
           </details>`
        : ''
    ].join('');

    document.getElementById('bucket-done-details')?.addEventListener('toggle', (e) => {
      state.bucketShowDone = Boolean(e.currentTarget.open);
    });

    listEl.querySelectorAll('[data-expand-bucket]').forEach((el) => {
      el.onclick = () => {
        state.bucketExpandedId = state.bucketExpandedId === el.dataset.expandBucket ? null : el.dataset.expandBucket;
        renderBucketList();
      };
    });
    listEl.querySelectorAll('[data-open-map]').forEach((b) => {
      b.onclick = () => window.usApi.openExternal?.(b.dataset.openMap);
    });
    listEl.querySelectorAll('[data-bucket-to-mem]').forEach((b) => {
      b.onclick = () => {
        const item = (state.data.bucket || []).find((x) => x.id === b.dataset.bucketToMem);
        switchTab('memories');
        openMemoryModal({ caption: item?.title || '', date: todayDateKey() });
      };
    });
    listEl.querySelectorAll('[data-star-bucket]').forEach((b) => {
      b.onclick = async () => {
        const item = (state.data.bucket || []).find((x) => x.id === b.dataset.starBucket);
        if (!item) return;
        const nextStar = !item.starred;
        await window.usApi.saveBucketItem({ id: item.id, starred: nextStar });
        state.bucketSpotId = nextStar ? item.id : null;
        await refreshData();
        showToast(nextStar ? 'Pinned to Spotlight!' : 'Unpinned');
      };
    });
    listEl.querySelectorAll('[data-rebadge-bucket]').forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        const item = (state.data.bucket || []).find((x) => x.id === b.dataset.rebadgeBucket);
        if (!item) return;
        openContextMenu(e.clientX, e.clientY, ['Travel', 'Food', 'Movies', 'Little Things'].map((cat) => ({
          icon: BUCKET_ICONS[cat] || 'sparkles',
          label: `Move to ${cat}`,
          run: async () => {
            await window.usApi.saveBucketItem({ id: item.id, category: cat });
            await refreshData();
            showToast(`Moved to ${cat}`);
          }
        })));
      };
    });

    listEl.querySelectorAll('[data-edit-bucket]').forEach((btn) => {
      btn.onclick = () => {
        const item = (state.data.bucket || []).find((b) => b.id === btn.dataset.editBucket);
        if (!item) return;
        openModal(`
          <div class="card-header">
            <div class="card-title">Edit Bucket Item</div>
            <button type="button" class="btn btn-sm" id="modal-close-btn">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <input id="eb-title" class="input" value="${escapeHtml(item.title)}" />
            <select id="eb-cat" class="select">
              ${['Travel', 'Food', 'Movies', 'Little Things'].map((c) => `<option value="${c}" ${(item.category || 'Little Things') === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
            <textarea id="eb-notes" class="textarea" rows="2" placeholder="Optional note or place...">${escapeHtml(item.notes || '')}</textarea>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <input id="eb-budget" class="input" placeholder="Rough budget (optional)" value="${escapeHtml(item.budget || '')}" />
              <input id="eb-map" class="input" placeholder="Map URL (optional)" value="${escapeHtml(item.mapUrl || '')}" />
            </div>
            <button type="button" id="eb-save" class="btn btn-primary">Save Changes</button>
          </div>
        `, '440px');
        document.getElementById('modal-close-btn').onclick = closeModal;
        document.getElementById('eb-save').onclick = async () => {
          const title = document.getElementById('eb-title').value.trim();
          if (!title) return;
          await window.usApi.saveBucketItem({
            id: item.id,
            title,
            category: document.getElementById('eb-cat').value,
            notes: document.getElementById('eb-notes').value.trim(),
            budget: document.getElementById('eb-budget').value.trim(),
            mapUrl: document.getElementById('eb-map').value.trim()
          });
          closeModal();
          await refreshData();
          showToast('Saved!');
        };
      };
    });

    listEl.querySelectorAll('[data-toggle-bucket]').forEach((cb) => {
      cb.onchange = async () => {
        const target = state.data.bucket.find((b) => b.id === cb.dataset.toggleBucket);
        if (!target) return;
        const me = getActivePerson();
        await window.usApi.saveBucketItem({
          id: target.id,
          completed: cb.checked,
          completedAt: cb.checked ? Date.now() : null,
          completedBy: cb.checked ? me.name : null
        });
        await refreshData();
        if (cb.checked) {
          playChime();
          fireConfetti();
        }
      };
    });

    listEl.querySelectorAll('[data-del-bucket]').forEach((btn) => {
      btn.onclick = async () => {
        const backup = (state.data.bucket || []).find((b) => b.id === btn.dataset.delBucket);
        await window.usApi.deleteBucketItem(btn.dataset.delBucket);
        await refreshData();
        if (backup) {
          showToast('Dream removed', 'info', {
            label: 'Undo',
            onClick: async () => {
              await window.usApi.saveBucketItem(backup);
              await refreshData();
              showToast('Restored!');
            }
          });
        }
      };
    });
  }

  document.getElementById('bucket-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const titleEl = document.getElementById('bucket-title-input');
    const title = titleEl.value.trim();
    if (!title) return;
    const category = document.getElementById('bucket-cat-select').value;
    titleEl.value = '';
    await window.usApi.saveBucketItem({ title, category, createdBy: getActivePerson().name });
    await refreshData();
    playChime();
  });

  // --- Upcoming Special Dates ---
  function renderDates() {
    const el = document.getElementById('dates-list');
    const dates = state.data.dates || [];
    if (!dates.length) {
      el.innerHTML = `<button type="button" id="btn-empty-add-date" class="list-row" style="width:100%;justify-content:center;cursor:pointer;border-style:dashed;color:var(--text-muted);padding:16px;">+ Add your next special date, trip, or celebration</button>`;
      document.getElementById('btn-empty-add-date')?.addEventListener('click', () => document.getElementById('btn-add-date')?.click());
      return;
    }
    el.innerHTML = dates
      .map((d) => {
        const diff = daysUntilSingleDate(d.date);
        const badgeText =
          diff === null ? d.date : diff === 0 ? 'Today!' : diff > 0 ? `in ${diff}d` : `${Math.abs(diff)}d ago`;
        return `
          <div class="list-row">
            <div style="min-width:0;">
              <div style="font-weight:600;font-size:13.5px;">${escapeHtml(d.title)}</div>
              <div class="muted">${escapeHtml(d.date)} ${d.note ? '• ' + escapeHtml(d.note) : ''}</div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="badge">${escapeHtml(badgeText)}</span>
              <button class="btn btn-sm btn-danger" data-del-date="${d.id}">✕</button>
            </div>
          </div>
        `;
      })
      .join('');

    el.querySelectorAll('[data-del-date]').forEach((btn) => {
      btn.onclick = async () => {
        await window.usApi.deleteDateItem(btn.dataset.delDate);
        await refreshData();
      };
    });
  }

  document.getElementById('btn-add-date').addEventListener('click', () => {
    openModal(`
      <div class="card-header">
        <div class="card-title">📅 Add Special Date</div>
        <button class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <input id="date-title" class="input" placeholder="e.g. Tokyo Trip, Movie Marathon..." />
        <input id="date-val" type="date" class="input" value="${todayDateKey()}" />
        <input id="date-note" class="input" placeholder="Optional sweet note..." />
        <button id="date-save-btn" class="btn btn-primary">Save Date</button>
      </div>
    `);
    document.getElementById('modal-close-btn').onclick = closeModal;
    document.getElementById('date-save-btn').onclick = async () => {
      const title = document.getElementById('date-title').value.trim();
      const date = document.getElementById('date-val').value;
      const note = document.getElementById('date-note').value.trim();
      if (!title || !date) return;
      await window.usApi.saveDateItem({ title, date, note, createdBy: getActivePerson().name });
      closeModal();
      await refreshData();
      playChime();
    };
  });

  // --- Direct Tailscale WebRTC Voice & Video Calls ---
  const callState = {
    pc: null,
    dataChannel: null,
    localStream: null,
    rawMicStream: null,
    whisperCtx: null,
    whisperGain: null,
    remoteStream: null,
    screenStream: null,
    callId: null,
    callMode: 'voice',
    partnerIp: null,
    timerInterval: null,
    startedAt: 0,
    muted: false,
    camEnabled: false,
    screenSharing: false,
    whisperMode: false,
    nightBoost: false,
    warmFilm: false,
    splitView: false,
    videoQuality: '1080p',
    iceRestarted: false,
    idleHideTimer: null,
    duckRestoreTimer: null,
    expanded: false,
    poppedOut: false,
    miniOverride: null,
    audioRaf: null,
    audioCtx: null,
    offerSent: false,
    outgoingIceQueue: [],
    incomingOffer: null,
    pendingCandidates: []
  };

  function isCallMiniMode() {
    if (callState.expanded || callState.poppedOut) return false;
    return callState.miniOverride !== null ? callState.miniOverride : state.activeTab === 'games';
  }

  function syncCallVoiceStage() {
    const stage = document.getElementById('call-voice-stage');
    const localVid = document.getElementById('local-video');
    if (!stage) return;
    const hasRemoteVideo = Boolean(
      callState.remoteStream &&
      callState.remoteStream.getVideoTracks().some((t) => t.readyState === 'live' && t.enabled !== false)
    );
    stage.classList.toggle('hidden', hasRemoteVideo);
    if (localVid) {
      localVid.style.display = callState.camEnabled || callState.screenSharing ? 'block' : 'none';
    }
    const partnerRole = activeRole() === 'mine' ? 'princess' : 'mine';
    const partner = state.data?.people?.[partnerRole];
    const av = document.getElementById('call-voice-avatar');
    const nm = document.getElementById('call-voice-name');
    if (av && partner) {
      av.innerHTML = partner.avatarImage
        ? `<img src="${escapeHtml(partner.avatarImage)}" style="width:100%;height:100%;object-fit:cover;" alt="" />`
        : escapeHtml(partner.avatar || '💞');
    }
    if (nm && partner) nm.textContent = partner.name || 'Partner';
  }

  function stopCallVoiceVisualizer() {
    if (callState.audioRaf) {
      cancelAnimationFrame(callState.audioRaf);
      callState.audioRaf = null;
    }
    if (callState.audioCtx) {
      try { callState.audioCtx.close(); } catch {}
      callState.audioCtx = null;
    }
    document.getElementById('call-overlay')?.classList.remove('speaking');
  }

  function startCallVoiceVisualizer(stream) {
    stopCallVoiceVisualizer();
    if (!stream || !stream.getAudioTracks().length) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 32;
      src.connect(analyser);
      callState.audioCtx = ctx;
      const data = new Uint8Array(analyser.frequencyBinCount);
      const bars = Array.from(document.querySelectorAll('#call-eq-bars .call-eq-bar'));
      const overlay = document.getElementById('call-overlay');

      const tick = () => {
        if (!callState.pc) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < bars.length; i++) {
          const val = data[i % data.length] || 0;
          sum += val;
          const h = Math.max(4, Math.min(18, Math.round((val / 255) * 18) + 3));
          bars[i].style.height = `${h}px`;
        }
        const avg = bars.length ? sum / bars.length : 0;
        const isSpeaking = avg > 22;
        overlay?.classList.toggle('speaking', isSpeaking);
        document.querySelector('.watch-call-video-wrap')?.classList.toggle('speaking', isSpeaking);

        // Auto Audio-Ducking in Watch Together when partner speaks/whispers
        if (watchVideo && state.activeTab === 'watch' && !watchVideo.paused && !watchVideo.muted) {
          const baseVol = Math.max(0, Math.min(1, Number(document.getElementById('watch-vol')?.value ?? 100) / 100));
          if (isSpeaking) {
            clearTimeout(callState.duckRestoreTimer);
            callState.duckRestoreTimer = null;
            const ducked = Math.min(baseVol, Math.max(0.08, baseVol * 0.32));
            if (Math.abs(watchVideo.volume - ducked) > 0.03) watchVideo.volume = ducked;
          } else if (!callState.duckRestoreTimer && Math.abs(watchVideo.volume - baseVol) > 0.03) {
            callState.duckRestoreTimer = setTimeout(() => {
              callState.duckRestoreTimer = null;
              if (watchVideo && !(state.sleepEndsAt > Date.now() && state.sleepEndsAt - Date.now() < 20_000)) {
                watchVideo.volume = Math.max(0, Math.min(1, Number(document.getElementById('watch-vol')?.value ?? 100) / 100));
              }
            }, 900);
          }
        }
        callState.audioRaf = requestAnimationFrame(tick);
      };
      tick();
    } catch {}
  }

  function syncCallOverlayLayout() {
    const overlay = document.getElementById('call-overlay');
    if (!overlay) return;
    const mini = isCallMiniMode();
    overlay.classList.toggle('mini-pip', mini);
    updateCallControlButtons();
    syncCallVoiceStage();
  }

  function openCallOverlay(title, mode) {
    const overlay = document.getElementById('call-overlay');
    document.getElementById('call-status-title').textContent = title;
    document.getElementById('call-mode-badge').textContent = mode === 'video' ? 'Video' : 'Voice';
    callState.expanded = false;
    overlay.classList.remove('expanded');
    overlay.classList.add('open');
    syncCallOverlayLayout();
  }

  function startCallTimer() {
    stopRingtone();
    if (callState.timerInterval) clearInterval(callState.timerInterval);
    callState.startedAt = Date.now();
    const timerEl = document.getElementById('call-timer');
    timerEl.textContent = '00:00';
    callState.timerInterval = setInterval(() => {
      const sec = Math.floor((Date.now() - callState.startedAt) / 1000);
      const mm = String(Math.floor(sec / 60)).padStart(2, '0');
      const ss = String(sec % 60).padStart(2, '0');
      timerEl.textContent = `${mm}:${ss}`;
    }, 1000);
  }

  function getVideoConstraintsForQuality(q) {
    const mode = q || state.config?.videoQuality || '1080p';
    if (mode === '480p') return { width: { ideal: 854 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 30 } };
    if (mode === '720p') return { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 30 } };
    return { width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 30, max: 30 } };
  }

  function buildIceServers() {
    const servers = [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' }
    ];
    const turnUrl = (state.config?.turnUrl || '').trim();
    if (turnUrl) {
      const entry = { urls: turnUrl };
      if (state.config?.turnUser) entry.username = state.config.turnUser;
      if (state.config?.turnPass) entry.credential = state.config.turnPass;
      servers.push(entry);
    }
    return servers;
  }

  function disposeWhisperPipeline() {
    if (callState.whisperCtx) {
      try { callState.whisperCtx.close(); } catch {}
      callState.whisperCtx = null;
      callState.whisperGain = null;
    }
    if (callState.rawMicStream) {
      callState.rawMicStream.getTracks().forEach((t) => t.stop());
      callState.rawMicStream = null;
    }
  }

  function buildProcessedAudioTrack(rawAudioStream, whisperOn) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 48000 });
      const src = ctx.createMediaStreamSource(rawAudioStream);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = whisperOn ? 85 : 50;
      const presence = ctx.createBiquadFilter();
      presence.type = 'peaking';
      presence.frequency.value = 3000;
      presence.Q.value = 1.1;
      presence.gain.value = whisperOn ? 4.5 : 0;
      const gain = ctx.createGain();
      gain.gain.value = whisperOn ? 2.55 : 1.0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = whisperOn ? -28 : -16;
      comp.knee.value = 18;
      comp.ratio.value = whisperOn ? 6 : 2.5;
      comp.attack.value = 0.004;
      comp.release.value = 0.12;
      const dest = ctx.createMediaStreamDestination();
      src.connect(hp);
      hp.connect(presence);
      presence.connect(gain);
      gain.connect(comp);
      comp.connect(dest);
      callState.whisperCtx = ctx;
      callState.whisperGain = gain;
      return dest.stream.getAudioTracks()[0] || rawAudioStream.getAudioTracks()[0];
    } catch {
      return rawAudioStream.getAudioTracks()[0];
    }
  }

  async function applyVideoSenderTuning() {
    if (!callState.pc) return;
    const q = callState.videoQuality || state.config?.videoQuality || '1080p';
    const maxBitrate = q === '480p' ? 900_000 : q === '720p' ? 2_000_000 : 3_800_000;
    const sender = callState.pc.getSenders().find((s) => s.track && s.track.kind === 'video');
    if (sender) {
      try {
        const params = sender.getParameters();
        if (!params.encodings || !params.encodings.length) params.encodings = [{}];
        params.encodings[0].maxBitrate = maxBitrate;
        params.encodings[0].maxFramerate = q === '480p' ? 24 : 30;
        await sender.setParameters(params);
      } catch {}
    }
    const camTrack = callState.localStream?.getVideoTracks?.()[0];
    if (camTrack && !callState.screenSharing && camTrack.applyConstraints) {
      camTrack.applyConstraints(getVideoConstraintsForQuality(q)).catch(() => {});
    }
  }

  async function acquireCallMedia(wantVideo) {
    callState.whisperMode = Boolean(state.config?.whisperMode);
    callState.nightBoost = Boolean(state.config?.nightBoost);
    callState.videoQuality = state.config?.videoQuality || '1080p';
    const audioConstraints = callState.whisperMode
      ? { echoCancellation: true, noiseSuppression: false, autoGainControl: false, channelCount: 1 }
      : { echoCancellation: true, noiseSuppression: true, autoGainControl: true };

    if (wantVideo) {
      try {
        const raw = await navigator.mediaDevices.getUserMedia({
          audio: audioConstraints,
          video: getVideoConstraintsForQuality(callState.videoQuality)
        });
        callState.rawMicStream = new MediaStream(raw.getAudioTracks());
        const procTrack = buildProcessedAudioTrack(callState.rawMicStream, callState.whisperMode);
        const outStream = new MediaStream();
        if (procTrack) outStream.addTrack(procTrack);
        raw.getVideoTracks().forEach((t) => outStream.addTrack(t));
        return { stream: outStream, hasVideo: true, hasAudio: Boolean(procTrack) };
      } catch (vidErr) {
        try {
          const rawAud = await navigator.mediaDevices.getUserMedia({ audio: audioConstraints, video: false });
          callState.rawMicStream = rawAud;
          const procTrack = buildProcessedAudioTrack(rawAud, callState.whisperMode);
          showToast('Camera unavailable/busy — joined with audio (you can still see partner)');
          return { stream: new MediaStream(procTrack ? [procTrack] : []), hasVideo: false, hasAudio: Boolean(procTrack) };
        } catch {
          showToast(`Mic & camera unavailable (${vidErr.message}) — receive-only mode`);
          return { stream: new MediaStream(), hasVideo: false, hasAudio: false };
        }
      }
    }
    try {
      const rawAud = await navigator.mediaDevices.getUserMedia({ audio: audioConstraints, video: false });
      callState.rawMicStream = rawAud;
      const procTrack = buildProcessedAudioTrack(rawAud, callState.whisperMode);
      return { stream: new MediaStream(procTrack ? [procTrack] : []), hasVideo: false, hasAudio: Boolean(procTrack) };
    } catch (audErr) {
      showToast(`Microphone unavailable (${audErr.message}) — listen-only mode`);
      return { stream: new MediaStream(), hasVideo: false, hasAudio: false };
    }
  }

  function wirePeerDataChannel(dc) {
    callState.dataChannel = dc;
    dc.onmessage = async (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg?.__dc && msg.payload) {
          if (msg.payload.type === 'sync_push' && Array.isArray(msg.payload.files)) {
            const res = await window.usApi.applyIncomingSyncItems(msg.payload.files);
            if (res?.applied > 0) await refreshData();
          } else {
            await handleIncomingSignalPayload({ ...msg.payload, remoteAddress: callState.partnerIp || '' });
          }
        }
      } catch {}
    };
    dc.onopen = () => {
      runNativeSync(true).catch(() => {});
    };
  }

  async function createPeerConnection(partnerIp, isCaller = false) {
    const pc = new RTCPeerConnection({ iceServers: buildIceServers() });
    callState.pc = pc;
    callState.iceRestarted = false;
    callState.remoteStream = new MediaStream();
    const remoteVid = document.getElementById('remote-video');
    remoteVid.srcObject = callState.remoteStream;
    remoteVid.classList.toggle('night-boost', Boolean(callState.nightBoost));

    if (isCaller) {
      try {
        wirePeerDataChannel(pc.createDataChannel('us-sync'));
      } catch {}
    } else {
      pc.ondatachannel = (ev) => {
        if (ev.channel) wirePeerDataChannel(ev.channel);
      };
    }

    pc.onicecandidate = (e) => {
      if (!e.candidate) return;
      const candPayload = {
        type: 'ice',
        callId: callState.callId,
        candidate: e.candidate.toJSON()
      };
      if (callState.offerSent) {
        window.usApi.sendSignal(partnerIp, getSignalingPort(), candPayload);
      } else {
        callState.outgoingIceQueue.push(candPayload);
      }
    };

    pc.ontrack = (e) => {
      if (!callState.remoteStream) callState.remoteStream = new MediaStream();
      if (!callState.remoteStream.getTracks().some((t) => t.id === e.track.id)) {
        callState.remoteStream.addTrack(e.track);
      }
      remoteVid.srcObject = callState.remoteStream;
      remoteVid.play().catch(() => {});
      if (e.track.kind === 'audio') {
        startCallVoiceVisualizer(callState.remoteStream);
      }
      e.track.onmute = () => syncCallVoiceStage();
      e.track.onunmute = () => syncCallVoiceStage();
      syncCallVoiceStage();
    };

    pc.onconnectionstatechange = async () => {
      if (pc.connectionState === 'connected') {
        stopRingtone();
        callState.iceRestarted = false;
        const partnerRole = activeRole() === 'mine' ? 'princess' : 'mine';
        document.getElementById('call-status-title').textContent = state.data?.people?.[partnerRole]?.name || 'Connected';
        if (!callState.timerInterval) startCallTimer();
        applyVideoSenderTuning().catch(() => {});
        syncCallVoiceStage();
      } else if (pc.connectionState === 'failed' || pc.connectionState === 'disconnected') {
        if (!callState.iceRestarted && callState.pc === pc && partnerIp !== undefined) {
          callState.iceRestarted = true;
          try {
            const offer = await pc.createOffer({ iceRestart: true });
            await pc.setLocalDescription(offer);
            await window.usApi.sendSignal(partnerIp || '', getSignalingPort(), {
              type: 'offer',
              callId: callState.callId,
              callMode: callState.callMode,
              fromRole: getActivePerson().role,
              fromName: getActivePerson().name,
              sdp: offer
            });
            showToast('Re-stabilizing call connection...');
            return;
          } catch {}
        }
        if (pc.connectionState === 'failed') {
          showToast('Call could not connect — check Couple Room or Network Details in Settings', 'error');
        }
      }
    };

    return pc;
  }

  async function flushOutgoingIce(partnerIp) {
    callState.offerSent = true;
    const queue = callState.outgoingIceQueue.splice(0);
    for (const item of queue) {
      window.usApi.sendSignal(partnerIp, getSignalingPort(), item);
    }
  }

  async function cleanupCall(notifyRemote = false) {
    stopRingtone();
    stopCallVoiceVisualizer();
    disposeWhisperPipeline();
    if (callState.dataChannel) {
      try { callState.dataChannel.close(); } catch {}
      callState.dataChannel = null;
    }
    if (notifyRemote && callState.callId && (callState.partnerIp || hasPartnerRoute())) {
      window.usApi.sendSignal(callState.partnerIp || '', getSignalingPort(), {
        type: 'hangup',
        callId: callState.callId
      });
    }
    if (callState.timerInterval) {
      clearInterval(callState.timerInterval);
      callState.timerInterval = null;
    }
    if (callState.pc) {
      try {
        callState.pc.close();
      } catch {}
      callState.pc = null;
    }
    window.UsVcAr?.cleanup?.();
    applyEffectiveMusicVolume?.();
    if (callState.localStream) {
      callState.localStream.getTracks().forEach((t) => t.stop());
      callState.localStream = null;
    }
    if (callState.screenStream) {
      callState.screenStream.getTracks().forEach((t) => t.stop());
      callState.screenStream = null;
    }
    callState.remoteStream = null;
    document.getElementById('local-video').srcObject = null;
    document.getElementById('remote-video').srcObject = null;
    const overlay = document.getElementById('call-overlay');
    if (document.fullscreenElement === overlay) {
      document.exitFullscreen().catch(() => {});
    }
    overlay.classList.remove('open', 'expanded', 'mini-pip');
    overlay.style.left = '';
    overlay.style.top = '';
    overlay.style.right = '';
    overlay.style.bottom = '';
    document.getElementById('call-timer').textContent = '00:00';
    callState.callId = null;
    callState.offerSent = false;
    callState.outgoingIceQueue = [];
    callState.incomingOffer = null;
    callState.pendingCandidates = [];
    callState.muted = false;
    callState.camEnabled = false;
    callState.screenSharing = false;
    callState.expanded = false;
    callState.miniOverride = null;
    if (callState.poppedOut) {
      callState.poppedOut = false;
      document.body.classList.remove('call-popout-mode');
      window.usApi.setCallPopout(false);
    }
    if (callState.pipWindow) {
      try { callState.pipWindow.close(); } catch {}
      callState.pipWindow = null;
    }
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(() => {});
    }
    updateCallControlButtons();
    syncWatchCallDock();
    updateTitlebarLivePill();
    if (typeof updateWatchUiState === 'function') updateWatchUiState();
  }

  function updateCallControlButtons() {
    const mini = isCallMiniMode();
    const muteBtn = document.getElementById('btn-call-mute');
    const camBtn = document.getElementById('btn-call-cam');
    const scrBtn = document.getElementById('btn-call-screen');
    const expBtn = document.getElementById('btn-call-expand');
    const popBtn = document.getElementById('btn-call-popout');
    const endBtn = document.getElementById('btn-call-end');
    const watchBtn = document.getElementById('btn-call-watch');
    const miniBtn = document.getElementById('btn-call-mini');
    const whispBtn = document.getElementById('btn-call-whisper');
    const nightBtn = document.getElementById('btn-call-night');
    const warmBtn = document.getElementById('btn-call-warm');
    const layoutBtn = document.getElementById('btn-call-layout');
    const qualBtn = document.getElementById('btn-call-quality');

    if (muteBtn) {
      muteBtn.innerHTML = uiIcon(callState.muted ? 'mic-off' : 'mic', 14);
      muteBtn.classList.toggle('active', callState.muted);
    }
    if (whispBtn) {
      whispBtn.innerHTML = uiIcon('ear', 14);
      whispBtn.classList.toggle('active', Boolean(callState.whisperMode));
      whispBtn.title = callState.whisperMode ? 'Whisper Mode: ON (Soft Voice Boosted)' : 'Whisper Mode: OFF';
    }
    if (warmBtn) {
      warmBtn.classList.toggle('active', Boolean(callState.warmFilm));
      document.getElementById('remote-video')?.classList.toggle('warm-film', Boolean(callState.warmFilm));
    }
    if (layoutBtn) {
      layoutBtn.classList.toggle('active', Boolean(callState.splitView));
      document.getElementById('call-overlay')?.classList.toggle('split-view', Boolean(callState.splitView));
    }
    if (nightBtn) {
      nightBtn.innerHTML = uiIcon('moon', 14);
      nightBtn.classList.toggle('active', Boolean(callState.nightBoost));
      nightBtn.title = callState.nightBoost ? 'Night Light Boost: ON' : 'Low-Light Night Boost';
      document.getElementById('remote-video')?.classList.toggle('night-boost', Boolean(callState.nightBoost));
    }
    if (qualBtn) {
      qualBtn.textContent = callState.videoQuality || state.config?.videoQuality || '1080p';
      qualBtn.title = 'Cycle Video Quality (1080p / 720p / 480p)';
    }
    if (camBtn) {
      camBtn.innerHTML = uiIcon(callState.camEnabled ? 'video' : 'video-off', 14);
      camBtn.classList.toggle('active', callState.camEnabled);
    }
    if (scrBtn) {
      scrBtn.innerHTML = uiIcon('monitor-up', 14);
      scrBtn.classList.toggle('active', callState.screenSharing);
    }
    if (watchBtn) watchBtn.innerHTML = uiIcon('clapperboard', 14);
    if (expBtn) expBtn.innerHTML = uiIcon(callState.expanded ? 'minimize-2' : 'maximize-2', 14);
    if (popBtn) {
      popBtn.innerHTML = uiIcon('external-link', 14);
      popBtn.classList.toggle('active', callState.poppedOut);
      popBtn.title = callState.poppedOut ? 'Dock Back' : 'Pop Out Window';
    }
    if (endBtn) endBtn.innerHTML = uiIcon('phone-off', 14);
    if (miniBtn) {
      miniBtn.innerHTML = uiIcon(mini ? 'maximize-2' : 'picture-in-picture-2', 14);
      miniBtn.title = mini ? 'Expand Call Window' : 'Compact Mini PiP';
    }
    document.getElementById('local-video').classList.toggle('mirrored', !callState.screenSharing);
    syncCallVoiceStage();
  }

  async function startOutgoingCall(mode) {
    const partnerIp = getPartnerIp();
    if (!hasPartnerRoute()) {
      showToast('Pair with your Couple Room Code or Network link in Settings first', 'error');
      return;
    }
    if (callState.pc) {
      showToast('A call is already active');
      return;
    }

    try {
      const isVideo = mode === 'video';
      const { stream, hasVideo, hasAudio } = await acquireCallMedia(isVideo);
      callState.localStream = stream;
      callState.callId = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      callState.callMode = mode;
      callState.partnerIp = partnerIp || '';
      callState.camEnabled = hasVideo;
      callState.offerSent = false;
      callState.outgoingIceQueue = [];

      const localVid = document.getElementById('local-video');
      localVid.srcObject = stream;
      localVid.play().catch(() => {});

      const pc = await createPeerConnection(partnerIp || '', true);
      applyEffectiveMusicVolume?.();
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));
      if (!hasAudio) pc.addTransceiver('audio', { direction: 'recvonly' });
      if (isVideo && !hasVideo) pc.addTransceiver('video', { direction: 'recvonly' });

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      const me = getActivePerson();
      openCallOverlay(`Calling ${partnerIp || 'Partner Room'}...`, mode);
      updateCallControlButtons();
      startRingback();

      const res = await window.usApi.sendSignal(partnerIp || '', getSignalingPort(), {
        type: 'offer',
        callId: callState.callId,
        callMode: mode,
        fromRole: me.role,
        fromName: me.name,
        sdp: offer
      });

      if (!res.ok) {
        showToast(`Partner unreachable right now (${res.error || 'offline'})`);
        await cleanupCall(false);
        return;
      }

      await flushOutgoingIce(partnerIp || '');
      syncWatchCallDock();
    } catch (err) {
      showToast(`Media/Call error: ${err.message}`);
      await cleanupCall(false);
    }
  }

  async function pingPartnerNow() {
    const ip = getPartnerIp();
    if (!ip) {
      showToast('No partner IP found');
      return;
    }
    const res = await window.usApi.pingPartner(ip, getSignalingPort());
    state.partnerPing = res;
    renderCallStrip();
    if (res.ok) {
      showToast(`Partner ${res.data?.name || ip} online (${res.latencyMs}ms)`);
    } else {
      showToast(`Ping failed: ${res.error || 'unreachable'}`);
    }
  }

  document.getElementById('btn-voice-call').addEventListener('click', () => startOutgoingCall('voice'));
  document.getElementById('btn-video-call').addEventListener('click', () => startOutgoingCall('video'));
  document.getElementById('btn-ping-partner').addEventListener('click', pingPartnerNow);
  document.getElementById('btn-home-voice')?.addEventListener('click', () => startOutgoingCall('voice'));
  document.getElementById('btn-home-video')?.addEventListener('click', () => startOutgoingCall('video'));
  document.getElementById('btn-home-ping')?.addEventListener('click', pingPartnerNow);

  async function toggleCallFullscreen() {
    const overlay = document.getElementById('call-overlay');
    callState.expanded = !callState.expanded;
    overlay.classList.toggle('expanded', callState.expanded);
    try {
      if (callState.expanded && document.fullscreenElement !== overlay) {
        await overlay.requestFullscreen();
      } else if (!callState.expanded && document.fullscreenElement === overlay) {
        await document.exitFullscreen();
      }
    } catch {}
    syncCallOverlayLayout();
    syncWatchCallDock();
    updateTitlebarLivePill();
    if (typeof updateWatchUiState === 'function') updateWatchUiState();
  }

  document.getElementById('btn-call-expand').addEventListener('click', toggleCallFullscreen);
  document.getElementById('btn-call-watch').addEventListener('click', () => switchTab('watch'));
  document.getElementById('btn-call-mini')?.addEventListener('click', () => {
    callState.miniOverride = !isCallMiniMode();
    syncCallOverlayLayout();
  });

  // Magnetic corner-snapping drag for the FaceTime-style floating PiP
  (() => {
    const overlay = document.getElementById('call-overlay');
    const header = document.getElementById('call-overlay-header');
    if (!overlay || !header) return;
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    function snapToNearestCorner() {
      const rect = overlay.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const margin = 16;
      const topSafe = 54;
      const snapLeft = cx < window.innerWidth / 2 ? margin : Math.max(margin, window.innerWidth - rect.width - margin);
      const snapTop = cy < window.innerHeight / 2 ? topSafe : Math.max(topSafe, window.innerHeight - rect.height - margin);
      overlay.style.left = `${snapLeft}px`;
      overlay.style.top = `${snapTop}px`;
      overlay.style.right = 'auto';
      overlay.style.bottom = 'auto';
    }

    header.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || callState.expanded || callState.poppedOut) return;
      const rect = overlay.getBoundingClientRect();
      dragging = true;
      overlay.classList.add('dragging');
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      header.setPointerCapture(e.pointerId);
    });
    header.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = overlay.getBoundingClientRect();
      const maxX = Math.max(8, window.innerWidth - rect.width - 8);
      const maxY = Math.max(48, window.innerHeight - rect.height - 8);
      const nextX = Math.min(maxX, Math.max(8, e.clientX - offsetX));
      const nextY = Math.min(maxY, Math.max(48, e.clientY - offsetY));
      overlay.style.left = `${nextX}px`;
      overlay.style.top = `${nextY}px`;
      overlay.style.right = 'auto';
      overlay.style.bottom = 'auto';
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      overlay.classList.remove('dragging');
      snapToNearestCorner();
    };
    header.addEventListener('pointerup', endDrag);
    header.addEventListener('pointercancel', endDrag);
  })();

  async function toggleCallPopout() {
    if (callState.expanded) {
      await toggleCallFullscreen();
    }
    callState.poppedOut = !callState.poppedOut;
    document.body.classList.toggle('call-popout-mode', callState.poppedOut);
    await window.usApi.setCallPopout(callState.poppedOut);
    syncCallOverlayLayout();
  }

  document.getElementById('btn-call-popout').addEventListener('click', toggleCallPopout);
  document.getElementById('remote-video').addEventListener('dblclick', toggleCallFullscreen);
  document.addEventListener('fullscreenchange', () => {
    const overlay = document.getElementById('call-overlay');
    if (!document.fullscreenElement && callState.expanded) {
      callState.expanded = false;
      overlay.classList.remove('expanded');
      syncCallOverlayLayout();
    }
  });

  document.getElementById('btn-call-mute').addEventListener('click', () => {
    if (!callState.localStream) return;
    callState.muted = !callState.muted;
    callState.localStream.getAudioTracks().forEach((t) => {
      t.enabled = !callState.muted;
    });
    updateCallControlButtons();
  });

  document.getElementById('btn-call-warm')?.addEventListener('click', () => {
    callState.warmFilm = !callState.warmFilm;
    updateCallControlButtons();
    showToast(callState.warmFilm ? 'Warm Film Glow ON' : 'Warm Film Glow OFF');
  });

  document.getElementById('btn-call-layout')?.addEventListener('click', () => {
    callState.splitView = !callState.splitView;
    updateCallControlButtons();
  });

  document.getElementById('btn-call-sleep')?.addEventListener('click', openSleepTimerModal);

  let polaroidBusy = false;
  document.getElementById('btn-call-snap')?.addEventListener('click', async () => {
    if (polaroidBusy) {
      showToast('Already saving Polaroid moment...');
      return;
    }
    polaroidBusy = true;
    const snapBtn = document.getElementById('btn-call-snap');
    if (snapBtn) snapBtn.disabled = true;
    try {
    const remVid = document.getElementById('remote-video');
    const locVid = document.getElementById('local-video');
    const c = document.createElement('canvas');
    c.width = 960;
    c.height = 640;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fdf8fa';
    ctx.fillRect(0, 0, c.width, c.height);
    // Photo window inside Polaroid frame
    ctx.fillStyle = '#120d1a';
    ctx.fillRect(36, 36, 888, 496);
    if (remVid && remVid.readyState >= 2) {
      try {
        ctx.drawImage(remVid, 36, 36, 888, 496);
      } catch {}
    }
    if (locVid && locVid.readyState >= 2 && callState.camEnabled) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 4;
      ctx.strokeRect(676, 344, 224, 164);
      ctx.translate(676 + 224, 344);
      ctx.scale(-1, 1);
      ctx.drawImage(locVid, 0, 0, 224, 164);
      ctx.restore();
    }
    ctx.fillStyle = '#23172b';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText('Twogether Call Moment', 42, 586);
    ctx.fillStyle = '#7c647e';
    ctx.font = '600 18px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(todayDateKey(), 918, 586);

    const pngUrl = c.toDataURL('image/png');
    const saved = await window.usApi.saveMediaBuffer({
      ext: 'png',
      base64: pngUrl,
      prefix: 'polaroid',
      explicitType: 'image'
    });
    const cap = `Call Polaroid (${todayDateKey()})`;
    await window.usApi.saveGalleryItem({
      title: cap,
      category: 'Us Together',
      media: saved.media,
      mediaType: 'image',
      favorite: true,
      author: getActivePerson().name
    });
    await window.usApi.saveMemory({
      date: todayDateKey(),
      caption: cap,
      location: 'Video Call',
      media: saved.media,
      mediaType: 'image',
      favorite: true,
      author: getActivePerson().name
    });
    playChime();
    fireConfetti();
    await refreshData();
    showToast('📸 Polaroid captured & saved to Memories and Gallery!', 'success');
    } finally {
      setTimeout(() => {
        polaroidBusy = false;
        if (snapBtn) snapBtn.disabled = false;
      }, 1500);
    }
  });

  // Auto-hide Call Controls after 3s mouse stillness during active call
  (() => {
    const overlay = document.getElementById('call-overlay');
    if (!overlay) return;
    const kickIdle = () => {
      overlay.classList.remove('call-controls-idle');
      clearTimeout(callState.idleHideTimer);
      if (callState.pc) {
        callState.idleHideTimer = setTimeout(() => {
          if (callState.pc) overlay.classList.add('call-controls-idle');
        }, 3200);
      }
    };
    overlay.addEventListener('mousemove', kickIdle);
    overlay.addEventListener('mousedown', kickIdle);
    overlay.addEventListener('mouseleave', () => clearTimeout(callState.idleHideTimer));
  })();

  document.getElementById('btn-call-whisper')?.addEventListener('click', async () => {
    callState.whisperMode = !callState.whisperMode;
    try {
      const constraints = callState.whisperMode
        ? { echoCancellation: true, noiseSuppression: false, autoGainControl: false, channelCount: 1 }
        : { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
      const freshAud = await navigator.mediaDevices.getUserMedia({ audio: constraints, video: false });
      disposeWhisperPipeline();
      callState.rawMicStream = freshAud;
      const newTrack = buildProcessedAudioTrack(freshAud, callState.whisperMode);
      if (newTrack) {
        newTrack.enabled = !callState.muted;
        const oldAud = callState.localStream?.getAudioTracks?.() || [];
        oldAud.forEach((t) => callState.localStream.removeTrack(t));
        callState.localStream?.addTrack(newTrack);
        const sender = callState.pc?.getSenders().find((s) => s.track && s.track.kind === 'audio');
        if (sender) await sender.replaceTrack(newTrack);
      }
      showToast(callState.whisperMode ? 'Whisper Mode ON — soft voices boosted cleanly' : 'Whisper Mode OFF');
    } catch (err) {
      showToast(`Whisper toggle failed: ${err.message}`);
    }
    updateCallControlButtons();
  });

  document.getElementById('btn-call-night')?.addEventListener('click', () => {
    callState.nightBoost = !callState.nightBoost;
    updateCallControlButtons();
    showToast(callState.nightBoost ? 'Night Light Boost ON' : 'Night Light Boost OFF');
  });

  document.getElementById('btn-call-quality')?.addEventListener('click', async () => {
    const order = ['1080p', '720p', '480p'];
    const cur = callState.videoQuality || state.config?.videoQuality || '1080p';
    callState.videoQuality = order[(order.indexOf(cur) + 1) % order.length];
    await applyVideoSenderTuning();
    updateCallControlButtons();
    showToast(`Video quality set to ${callState.videoQuality}`);
  });

  async function sendRenegotiationOffer() {
    if (!callState.pc || !callState.partnerIp) return;
    const offer = await callState.pc.createOffer();
    await callState.pc.setLocalDescription(offer);
    await window.usApi.sendSignal(callState.partnerIp, getSignalingPort(), {
      type: 'offer',
      callId: callState.callId,
      callMode: 'video',
      fromRole: getActivePerson().role,
      fromName: getActivePerson().name,
      sdp: offer
    });
  }

  async function attachOutgoingVideoTrack(track, streamForTrack) {
    const videoTransceiver = callState.pc
      .getTransceivers()
      .find((tr) => tr.receiver?.track?.kind === 'video' || tr.sender?.track?.kind === 'video');

    if (videoTransceiver) {
      if (videoTransceiver.direction === 'recvonly' || videoTransceiver.direction === 'inactive') {
        videoTransceiver.direction = 'sendrecv';
      }
      await videoTransceiver.sender.replaceTrack(track);
      await sendRenegotiationOffer();
    } else {
      callState.pc.addTrack(track, streamForTrack);
      await sendRenegotiationOffer();
    }
  }

  document.getElementById('btn-call-cam').addEventListener('click', async () => {
    if (!callState.localStream || !callState.pc) return;
    const videoTracks = callState.localStream.getVideoTracks();
    if (videoTracks.length) {
      callState.camEnabled = !callState.camEnabled;
      videoTracks.forEach((t) => {
        t.enabled = callState.camEnabled;
      });
    } else {
      try {
        const camStream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } }
        });
        const track = camStream.getVideoTracks()[0];
        callState.localStream.addTrack(track);
        callState.camEnabled = true;
        const localVid = document.getElementById('local-video');
        localVid.srcObject = callState.localStream;
        localVid.play().catch(() => {});
        await attachOutgoingVideoTrack(track, callState.localStream);
      } catch (err) {
        showToast(`Camera unavailable: ${err.message}`);
      }
    }
    updateCallControlButtons();
  });

  document.getElementById('btn-call-screen').addEventListener('click', async () => {
    if (!callState.pc) return;
    const localVid = document.getElementById('local-video');
    if (callState.screenSharing && callState.screenStream) {
      callState.screenStream.getTracks().forEach((t) => t.stop());
      callState.screenStream = null;
      callState.screenSharing = false;
      const camTrack = callState.localStream?.getVideoTracks()?.[0] || null;
      const sender = callState.pc.getSenders().find((s) => s.track && s.track.kind === 'video');
      if (sender) await sender.replaceTrack(camTrack);
      localVid.srcObject = callState.localStream;
      updateCallControlButtons();
      return;
    }

    try {
      const screen = await navigator.mediaDevices.getDisplayMedia({ video: true });
      const screenTrack = screen.getVideoTracks()[0];
      callState.screenStream = screen;
      callState.screenSharing = true;
      screenTrack.onended = () => {
        if (callState.screenSharing) document.getElementById('btn-call-screen').click();
      };

      await attachOutgoingVideoTrack(screenTrack, screen);
      localVid.srcObject = screen;
      localVid.play().catch(() => {});
      updateCallControlButtons();
    } catch (err) {
      showToast(`Screen share cancelled: ${err.message}`);
    }
  });

  document.getElementById('btn-call-end').addEventListener('click', () => cleanupCall(true));

  function cleanRemoteIp(remoteAddress) {
    if (!remoteAddress) return '';
    return remoteAddress.replace(/^::ffff:/, '');
  }

  async function handleIncomingSignalPayload(payload) {
    const manualIp = (state.config?.manualPartnerIp || '').trim();
    const rawSender = cleanRemoteIp(payload.remoteAddress);
    const senderIp = manualIp || (rawSender && rawSender !== '127.0.0.1' ? rawSender : getPartnerIp()) || '';

    if (payload.type === 'pulse_heart') {
      showHeartbeatRipple(payload.fromName || 'Partner');
      return;
    }

    if (payload.type === 'doodle_cursor') {
      if (payload.target === 'drawguess') {
        const cur = document.getElementById('dg-partner-cursor');
        if (cur) {
          cur.style.left = `${payload.x * 100}%`;
          cur.style.top = `${payload.y * 100}%`;
          cur.classList.add('visible');
          clearTimeout(cur._hideTimer);
          cur._hideTimer = setTimeout(() => cur.classList.remove('visible'), 1800);
        }
      } else {
        const cur = document.getElementById('doodle-partner-cursor');
        if (cur) {
          const pRole = activeRole() === 'mine' ? 'princess' : 'mine';
          const pName = state.data?.people?.[pRole]?.name || 'Partner';
          cur.innerHTML = `<span style="font-size:10px;color:var(--sakura);">↖</span><span>${escapeHtml(pName)}</span>`;
          cur.style.left = `${payload.x * 100}%`;
          cur.style.top = `${payload.y * 100}%`;
          cur.classList.add('visible');
          clearTimeout(cur._hideTimer);
          cur._hideTimer = setTimeout(() => cur.classList.remove('visible'), 1800);
        }
      }
      return;
    }

    if (payload.type === 'doodle_stroke') {
      if (payload.target === 'drawguess') {
        const dgCanvas = document.getElementById('dg-canvas');
        if (dgCanvas) {
          const ctx = dgCanvas.getContext('2d');
          if (payload.clear) {
            ctx.fillStyle = '#1b0c2e';
            ctx.fillRect(0, 0, dgCanvas.width, dgCanvas.height);
          } else if (typeof payload.x0 === 'number') {
            ctx.strokeStyle = payload.color || '#f49ac2';
            ctx.lineWidth = payload.size || 5;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(payload.x0 * dgCanvas.width, payload.y0 * dgCanvas.height);
            ctx.lineTo(payload.x1 * dgCanvas.width, payload.y1 * dgCanvas.height);
            ctx.stroke();
          }
        }
      } else {
        if (payload.clear) {
          clearDoodleCanvas(false);
        } else if (typeof payload.x0 === 'number') {
          dctx.strokeStyle = payload.color || '#f49ac2';
          dctx.lineWidth = payload.size || 4;
          dctx.lineCap = 'round';
          dctx.lineJoin = 'round';
          dctx.beginPath();
          dctx.moveTo(payload.x0 * doodleCanvas.width, payload.y0 * doodleCanvas.height);
          dctx.lineTo(payload.x1 * doodleCanvas.width, payload.y1 * doodleCanvas.height);
          dctx.stroke();
        }
      }
      return;
    }

    if (payload.type === 'game_reaction' && payload.emoji) {
      const root = document.getElementById('game-board-root');
      if (root && window.UsGames?.spawnArcadeReaction) {
        window.UsGames.spawnArcadeReaction(root, payload.emoji);
      }
      return;
    }

    if (payload.type === 'game_nudge') {
      playChime();
      showToast(`🔔 ${payload.fromName || 'Partner'} nudged you — your turn in ${payload.gameKey === 'monopoly' ? 'Monopoly' : 'Arcade'}!`);
      return;
    }

    if (payload.type === 'sync_push' && Array.isArray(payload.files)) {
      const res = await window.usApi.applyIncomingSyncItems(payload.files);
      if (res?.applied > 0) await refreshData();
      return;
    }

    if (payload.type === 'offer') {
      if (callState.pc && callState.callId === payload.callId) {
        await callState.pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
        const answer = await callState.pc.createAnswer();
        await callState.pc.setLocalDescription(answer);
        await window.usApi.sendSignal(callState.partnerIp || senderIp, getSignalingPort(), {
          type: 'answer',
          callId: callState.callId,
          sdp: answer
        });
        return;
      }

      if (callState.pc) {
        await window.usApi.sendSignal(senderIp, getSignalingPort(), {
          type: 'reject',
          callId: payload.callId,
          reason: 'busy'
        });
        return;
      }

      callState.pendingCandidates = [];
      callState.incomingOffer = { ...payload, senderIp };
      startRingtone();
      try {
        if (document.hidden && Notification.permission === 'granted') {
          const n = new Notification(`Incoming ${payload.callMode === 'video' ? 'Video' : 'Voice'} Call`, {
            body: `${payload.fromName || 'Your Partner'} is calling you`
          });
          n.onclick = () => { window.usApi.showWindow?.(); };
        }
      } catch {}

      const partnerRole = activeRole() === 'mine' ? 'princess' : 'mine';
      const partnerPerson = state.data?.people?.[partnerRole];
      const haloAvatar = partnerPerson?.avatarImage
        ? `<img src="${escapeHtml(partnerPerson.avatarImage)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" alt="" />`
        : escapeHtml(partnerPerson?.avatar || (payload.callMode === 'video' ? '🎥' : '📞'));

      openModal(`
        <div class="halo-call-wrap">
          <div class="halo-ring">${haloAvatar}</div>
          <div class="editorial-serif" style="font-size:22px;font-weight:700;color:#fff;margin-bottom:6px;">${escapeHtml(payload.fromName || 'Your Partner')}</div>
          <p class="muted" style="margin-bottom:22px;">Incoming ${payload.callMode === 'video' ? 'Video' : 'Voice'} Call</p>
          <div style="display:flex;justify-content:center;gap:12px;">
            <button id="btn-accept-call" class="btn btn-primary" style="border-radius:99px;padding:9px 24px;">${uiIcon(payload.callMode === 'video' ? 'video' : 'phone', 14)} Accept</button>
            <button id="btn-decline-call" class="btn btn-danger" style="border-radius:99px;padding:9px 22px;">Decline</button>
          </div>
        </div>
      `, '420px');

      document.getElementById('btn-decline-call').onclick = async () => {
        stopRingtone();
        const inc = callState.incomingOffer;
        callState.incomingOffer = null;
        closeModal();
        if (inc) {
          await window.usApi.sendSignal(inc.senderIp, getSignalingPort(), {
            type: 'reject',
            callId: inc.callId
          });
        }
      };

      document.getElementById('btn-accept-call').onclick = async () => {
        stopRingtone();
        const inc = callState.incomingOffer;
        callState.incomingOffer = null;
        closeModal();
        if (!inc) return;
        try {
          const isVideo = inc.callMode === 'video';
          const { stream, hasVideo, hasAudio } = await acquireCallMedia(isVideo);
          callState.localStream = stream;
          callState.callId = inc.callId;
          callState.callMode = inc.callMode;
          callState.partnerIp = inc.senderIp;
          callState.camEnabled = hasVideo;
          callState.offerSent = true;
          callState.outgoingIceQueue = [];

          const localVid = document.getElementById('local-video');
          localVid.srcObject = stream;
          localVid.play().catch(() => {});

          const pc = await createPeerConnection(inc.senderIp || '', false);
          stream.getTracks().forEach((track) => pc.addTrack(track, stream));
          await pc.setRemoteDescription(new RTCSessionDescription(inc.sdp));

          if (!hasAudio) {
            const audTr = pc.getTransceivers().find((tr) => tr.receiver?.track?.kind === 'audio');
            if (audTr) audTr.direction = 'recvonly';
          }
          if (isVideo && !hasVideo) {
            const vidTr = pc.getTransceivers().find((tr) => tr.receiver?.track?.kind === 'video');
            if (vidTr) vidTr.direction = 'recvonly';
          }

          for (const cand of callState.pendingCandidates) {
            try {
              await pc.addIceCandidate(new RTCIceCandidate(cand));
            } catch {}
          }
          callState.pendingCandidates = [];

          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          await window.usApi.sendSignal(inc.senderIp, getSignalingPort(), {
            type: 'answer',
            callId: inc.callId,
            sdp: answer
          });

          openCallOverlay(`In call with ${inc.fromName || 'Partner'}`, inc.callMode);
          updateCallControlButtons();
          startCallTimer();
          syncWatchCallDock();
        } catch (err) {
          showToast(`Failed to accept call: ${err.message}`);
          await cleanupCall(true);
        }
      };
      return;
    }

    if (payload.type === 'chat_typing') {
      const bar = document.getElementById('chat-typing-bar');
      const txt = document.getElementById('chat-typing-text');
      if (bar && txt) {
        txt.textContent = `${payload.fromName || 'Partner'} is typing...`;
        bar.classList.add('open');
        clearTimeout(state.partnerTypingTimer);
        state.partnerTypingTimer = setTimeout(() => bar.classList.remove('open'), 2600);
      }
      return;
    }

    if (payload.type === 'answer' && callState.pc && payload.callId === callState.callId) {
      stopRingtone();
      await callState.pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
      for (const cand of callState.pendingCandidates) {
        try {
          await callState.pc.addIceCandidate(new RTCIceCandidate(cand));
        } catch {}
      }
      callState.pendingCandidates = [];
      const partnerRole = activeRole() === 'mine' ? 'princess' : 'mine';
      document.getElementById('call-status-title').textContent = state.data?.people?.[partnerRole]?.name || 'Connected';
      startCallTimer();
      syncWatchCallDock();
      syncCallVoiceStage();
      return;
    }

    if (payload.type === 'watch_sync') {
      handleIncomingWatchSync(payload);
      return;
    }
    if (payload.type === 'watch_offer') {
      handleIncomingWatchOffer(payload, senderIp);
      return;
    }
    if (payload.type === 'watch_answer') {
      handleIncomingWatchAnswer(payload);
      return;
    }
    if (payload.type === 'watch_ice') {
      handleIncomingWatchIce(payload);
      return;
    }
    if (payload.type === 'watch_stop') {
      stopWatchStream(false);
      return;
    }
    if (payload.type === 'watch_reaction' && payload.emoji) {
      spawnWatchReaction(payload.emoji);
      return;
    }
    if (payload.type === 'watch_whisper' && payload.text) {
      appendWatchWhisper(payload.fromName || 'Partner', payload.text, false);
      return;
    }
    if (payload.type === 'watch_stream_meta') {
      handleIncomingWatchMeta(payload);
      return;
    }
    if (payload.type === 'music_sync') {
      handleIncomingMusicSync(payload);
      return;
    }
    if (payload.type === 'music_queue_sync' && Array.isArray(payload.queue)) {
      state.musicQueue = payload.queue;
      renderMusicAndAmbience();
      return;
    }
    if (window.UsVcAr?.handleIncomingSignal?.(payload)) {
      return;
    }
    if (payload.type === 'game_sync' && payload.gameKey && payload.state) {
      if (state.data) {
        state.data.games = state.data.games || {};
        state.data.games[payload.gameKey] = payload.state;
        const turnOwner = window.UsGames?.getTurnOwner?.(payload.gameKey, payload.state);
        if (state.activeTab === 'games' && state.activeGameKey === payload.gameKey) {
          renderGames();
        } else {
          renderGamesSelectorBadges?.();
          if (turnOwner === activeRole()) {
            const cat = (window.UsGames?.GAMES_CATALOG || []).find((g) => g.key === payload.gameKey);
            showToast(`🎲 Your turn in ${cat?.label || payload.gameKey}!`, 'info', {
              label: 'Play',
              onClick: () => {
                state.activeGameKey = payload.gameKey;
                switchTab('games');
                renderGames();
              }
            });
            playChime();
          }
        }
      }
      return;
    }

    if (payload.type === 'ice' && payload.candidate) {
      if (callState.pc && callState.pc.remoteDescription && payload.callId === callState.callId) {
        try {
          await callState.pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
        } catch {}
      } else if (
        (callState.incomingOffer && payload.callId === callState.incomingOffer.callId) ||
        (callState.callId && payload.callId === callState.callId)
      ) {
        callState.pendingCandidates.push(payload.candidate);
      }
      return;
    }

    if (payload.type === 'hangup' || payload.type === 'reject') {
      if (callState.incomingOffer) {
        callState.incomingOffer = null;
        closeModal();
      }
      await cleanupCall(false);
      showToast(payload.type === 'reject' ? 'Call declined' : 'Call ended');
    }
  }

  window.usApi.onSignal(handleIncomingSignalPayload);

  // --- Doodle Studio ---
  const doodleCanvas = document.getElementById('doodle-canvas');
  const dctx = doodleCanvas.getContext('2d');
  const DOODLE_COLORS = ['#f49ac2', '#fdf5f9', '#fde68a', '#c4b5fd', '#93c5fd', '#86efac', '#fb7185', '#fb923c'];
  const DOODLE_STICKERS = ['🌸', '💖', '🌙', '✨', '🐾', '🎀', '🍓', '⭐'];

  const doodleState = {
    color: '#f49ac2',
    eraser: false,
    stickerMode: null,
    drawing: false,
    history: [],
    placedStickers: []
  };

  function getDoodleBgColor() {
    return doodleState.lightPaper ? '#fff8fa' : '#1b0c2e';
  }

  function drawDoodleGuideOverlay() {
    const mode = doodleState.guideMode || 'none';
    if (mode === 'none') return;
    dctx.save();
    dctx.strokeStyle = doodleState.lightPaper ? 'rgba(140, 80, 100, 0.22)' : 'rgba(255, 255, 255, 0.14)';
    dctx.fillStyle = doodleState.lightPaper ? 'rgba(140, 80, 100, 0.24)' : 'rgba(255, 255, 255, 0.18)';
    const w = doodleCanvas.width;
    const h = doodleCanvas.height;
    if (mode === 'dots') {
      for (let x = 36; x < w; x += 36) {
        for (let y = 36; y < h; y += 36) {
          dctx.beginPath();
          dctx.arc(x, y, 1.5, 0, Math.PI * 2);
          dctx.fill();
        }
      }
    } else if (mode === 'heart') {
      dctx.setLineDash([7, 7]);
      dctx.lineWidth = 2;
      dctx.beginPath();
      dctx.moveTo(w / 2, h * 0.78);
      dctx.bezierCurveTo(w * 0.2, h * 0.56, w * 0.24, h * 0.18, w / 2, h * 0.34);
      dctx.bezierCurveTo(w * 0.76, h * 0.18, w * 0.8, h * 0.56, w / 2, h * 0.78);
      dctx.stroke();
    } else if (mode === 'comic') {
      dctx.lineWidth = 2;
      dctx.strokeRect(24, 24, w / 2 - 36, h / 2 - 36);
      dctx.strokeRect(w / 2 + 12, 24, w / 2 - 36, h / 2 - 36);
      dctx.strokeRect(24, h / 2 + 12, w - 48, h / 2 - 36);
    }
    dctx.restore();
  }

  function clearDoodleCanvas(broadcast = false) {
    dctx.fillStyle = getDoodleBgColor();
    dctx.fillRect(0, 0, doodleCanvas.width, doodleCanvas.height);
    if (doodleState.bgImageObj) {
      try { dctx.drawImage(doodleState.bgImageObj, 0, 0, doodleCanvas.width, doodleCanvas.height); } catch {}
    }
    drawDoodleGuideOverlay();
    doodleState.placedStickers = [];
    doodleState.dirty = false;
    const dirtyEl = document.getElementById('doodle-dirty-dot');
    if (dirtyEl) dirtyEl.style.display = 'none';
    if (broadcast && hasPartnerRoute()) {
      sendPartnerSignal({ type: 'doodle_stroke', target: 'studio', clear: true });
    }
  }

  function pushDoodleSnapshot() {
    doodleState.history = doodleState.history || [];
    doodleState.redoStack = doodleState.redoStack || [];
    if (doodleState.history.length > 25) doodleState.history.shift();
    doodleState.history.push(dctx.getImageData(0, 0, doodleCanvas.width, doodleCanvas.height));
    doodleState.redoStack = [];
    doodleState.dirty = true;
    const dirtyEl = document.getElementById('doodle-dirty-dot');
    if (dirtyEl) dirtyEl.style.display = 'inline-flex';
  }

  function initDoodleStudio() {
    clearDoodleCanvas();
    doodleState.history = [];
    doodleState.redoStack = [];
    doodleState.dirty = false;
    const dirtyEl = document.getElementById('doodle-dirty-dot');
    if (dirtyEl) dirtyEl.style.display = 'none';

    const swatches = document.getElementById('doodle-swatches');
    swatches.innerHTML = DOODLE_COLORS.map(
      (c) => `<button type="button" class="color-swatch ${doodleState.color === c ? 'active' : ''}" data-dc="${c}" style="background:${c};"></button>`
    ).join('');
    swatches.querySelectorAll('.color-swatch').forEach((btn) => {
      btn.onclick = () => {
        doodleState.color = btn.dataset.dc;
        doodleState.eraser = false;
        doodleState.stickerMode = null;
        document.getElementById('doodle-custom-color').value = doodleState.color;
        swatches.querySelectorAll('.color-swatch').forEach((b) => b.classList.toggle('active', b === btn));
        updateDoodleToolButtons();
      };
    });

    const stickerBar = document.getElementById('doodle-sticker-bar');
    stickerBar.innerHTML =
      '<span class="muted" style="font-size:11px;margin-right:3px;">Stickers:</span>' +
      DOODLE_STICKERS.map((s) => `<button type="button" class="pill-btn" style="padding:3px 7px;font-size:14px;filter:${s === '🐾' ? 'brightness(1.35) saturate(1.2)' : 'none'};" data-sticker="${s}" title="Click canvas to stamp">${s}</button>`).join('');
    stickerBar.querySelectorAll('[data-sticker]').forEach((btn) => {
      btn.onclick = () => {
        doodleState.stickerMode = doodleState.stickerMode === btn.dataset.sticker ? null : btn.dataset.sticker;
        updateDoodleToolButtons();
      };
    });
  }

  function updateDoodleToolButtons() {
    document.getElementById('btn-doodle-eraser')?.classList.toggle('active', Boolean(doodleState.eraser));
    document.querySelectorAll('[data-brush-style]').forEach((b) => {
      b.classList.toggle('active', !doodleState.eraser && b.dataset.brushStyle === (doodleState.brushStyle || 'pen'));
    });
    document.querySelectorAll('#doodle-sticker-bar [data-sticker]').forEach((b) => {
      b.classList.toggle('active', b.dataset.sticker === doodleState.stickerMode);
    });
    document.getElementById('btn-doodle-mirror')?.classList.toggle('btn-primary', Boolean(doodleState.mirror));
  }

  function canvasCoords(e) {
    const rect = doodleCanvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * doodleCanvas.width,
      y: ((e.clientY - rect.top) / rect.height) * doodleCanvas.height
    };
  }

  let lastDoodlePt = null;
  let lastDoodleCursorAt = 0;

  doodleCanvas.addEventListener('pointerdown', (e) => {
    const pt = canvasCoords(e);
    pushDoodleSnapshot();

    if (doodleState.stickerMode) {
      dctx.save();
      dctx.font = '38px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
      dctx.textAlign = 'center';
      dctx.textBaseline = 'middle';
      dctx.fillText(doodleState.stickerMode, pt.x, pt.y);
      dctx.restore();
      doodleState.placedStickers.push({ emoji: doodleState.stickerMode, x: Math.round(pt.x), y: Math.round(pt.y) });
      return;
    }

    doodleState.drawing = true;
    lastDoodlePt = pt;
    doodleCanvas.setPointerCapture(e.pointerId);
    const styleMode = doodleState.brushStyle || 'pen';
    dctx.beginPath();
    dctx.moveTo(pt.x, pt.y);
    dctx.lineCap = styleMode === 'calligraphy' ? 'butt' : 'round';
    dctx.lineJoin = 'round';
    dctx.strokeStyle = doodleState.eraser ? getDoodleBgColor() : doodleState.color;
    dctx.lineWidth = Number(document.getElementById('doodle-brush-size').value || 6) * (styleMode === 'calligraphy' ? 1.35 : 1);
    dctx.shadowColor = !doodleState.eraser && styleMode === 'neon' ? doodleState.color : 'transparent';
    dctx.shadowBlur = !doodleState.eraser && styleMode === 'neon' ? 14 : 0;
  });

  doodleCanvas.addEventListener('pointermove', (e) => {
    const pt = canvasCoords(e);
    const now = Date.now();
    if (now - lastDoodleCursorAt > 45 && hasPartnerRoute()) {
      lastDoodleCursorAt = now;
      sendPartnerSignal({
        type: 'doodle_cursor',
        target: 'studio',
        x: pt.x / doodleCanvas.width,
        y: pt.y / doodleCanvas.height
      });
    }
    if (!doodleState.drawing) return;
    if (doodleState.mirror && lastDoodlePt) {
      const mx0 = doodleCanvas.width - lastDoodlePt.x;
      const mx1 = doodleCanvas.width - pt.x;
      dctx.beginPath();
      dctx.moveTo(lastDoodlePt.x, lastDoodlePt.y);
      dctx.lineTo(pt.x, pt.y);
      dctx.stroke();
      dctx.beginPath();
      dctx.moveTo(mx0, lastDoodlePt.y);
      dctx.lineTo(mx1, pt.y);
      dctx.stroke();
    } else {
      dctx.lineTo(pt.x, pt.y);
      dctx.stroke();
    }
    if (lastDoodlePt && hasPartnerRoute()) {
      sendPartnerSignal({
        type: 'doodle_stroke',
        target: 'studio',
        x0: lastDoodlePt.x / doodleCanvas.width,
        y0: lastDoodlePt.y / doodleCanvas.height,
        x1: pt.x / doodleCanvas.width,
        y1: pt.y / doodleCanvas.height,
        color: doodleState.eraser ? getDoodleBgColor() : doodleState.color,
        size: Number(document.getElementById('doodle-brush-size').value || 6)
      });
    }
    lastDoodlePt = pt;
  });

  doodleCanvas.addEventListener('pointerup', () => {
    doodleState.drawing = false;
    lastDoodlePt = null;
    dctx.shadowBlur = 0;
  });

  document.querySelectorAll('[data-brush-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      doodleState.brushStyle = btn.dataset.brushStyle;
      doodleState.eraser = false;
      doodleState.stickerMode = null;
      document.querySelectorAll('[data-brush-style]').forEach((b) => b.classList.toggle('active', b === btn));
      updateDoodleToolButtons();
    });
  });

  document.getElementById('btn-doodle-pin-home')?.addEventListener('click', async () => {
    const title = document.getElementById('doodle-title-input').value.trim() || 'Morning Sketch';
    const pngData = doodleCanvas.toDataURL('image/png');
    const saved = await window.usApi.saveDoodle({
      title,
      author: getActivePerson().name,
      pngData,
      stickers: doodleState.placedStickers
    });
    await window.usApi.savePinnedMeta({ pinnedDoodleId: saved.id });
    await refreshData();
    playChime();
    showToast('📌 Sketch saved & pinned onto Home!');
  });

  document.getElementById('doodle-custom-color').addEventListener('input', (e) => {
    doodleState.color = e.target.value;
    doodleState.eraser = false;
    doodleState.stickerMode = null;
    updateDoodleToolButtons();
  });

  document.getElementById('btn-doodle-eraser').addEventListener('click', () => {
    doodleState.eraser = !doodleState.eraser;
    doodleState.stickerMode = null;
    updateDoodleToolButtons();
  });

  document.getElementById('btn-doodle-undo').addEventListener('click', () => {
    if (!doodleState.history.length) return;
    doodleState.redoStack = doodleState.redoStack || [];
    doodleState.redoStack.push(dctx.getImageData(0, 0, doodleCanvas.width, doodleCanvas.height));
    const img = doodleState.history.pop();
    dctx.putImageData(img, 0, 0);
  });
  document.getElementById('btn-doodle-redo')?.addEventListener('click', () => {
    if (!doodleState.redoStack?.length) return;
    doodleState.history.push(dctx.getImageData(0, 0, doodleCanvas.width, doodleCanvas.height));
    const img = doodleState.redoStack.pop();
    dctx.putImageData(img, 0, 0);
  });
  document.getElementById('btn-doodle-paper')?.addEventListener('click', () => {
    doodleState.lightPaper = !doodleState.lightPaper;
    clearDoodleCanvas();
    showToast(doodleState.lightPaper ? 'Light sketch paper' : 'Dark sketch paper');
  });
  document.getElementById('btn-doodle-guide')?.addEventListener('click', () => {
    const modes = ['none', 'dots', 'heart', 'comic'];
    const cur = modes.indexOf(doodleState.guideMode || 'none');
    doodleState.guideMode = modes[(cur + 1) % modes.length];
    clearDoodleCanvas();
    showToast(`Guide: ${doodleState.guideMode === 'none' ? 'Off' : doodleState.guideMode}`);
  });
  document.getElementById('btn-doodle-mirror')?.addEventListener('click', () => {
    doodleState.mirror = !doodleState.mirror;
    updateDoodleToolButtons();
    showToast(doodleState.mirror ? 'Symmetry brush ON' : 'Symmetry brush OFF');
  });
  document.getElementById('btn-doodle-bgphoto')?.addEventListener('click', async () => {
    const picked = await window.usApi.pickMediaFile();
    if (!picked || picked.canceled || !picked.mediaUrl) return;
    const img = new Image();
    img.onload = () => {
      pushDoodleSnapshot();
      doodleState.bgImageObj = img;
      clearDoodleCanvas();
      showToast('Photo backdrop added!');
    };
    img.src = picked.mediaUrl;
  });

  document.getElementById('doodle-brush-size')?.addEventListener('input', (e) => {
    const dot = document.getElementById('doodle-size-dot');
    const sz = Math.max(4, Math.min(22, Number(e.target.value || 6)));
    if (dot) { dot.style.width = `${sz}px`; dot.style.height = `${sz}px`; }
  });

  document.getElementById('btn-doodle-download')?.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = doodleCanvas.toDataURL('image/png');
    a.download = `${(document.getElementById('doodle-title-input')?.value || 'twogether-doodle').trim().replace(/[^a-z0-9_-]+/gi, '-')}.png`;
    a.click();
    showToast('Downloaded doodle PNG!');
  });

  document.getElementById('btn-doodle-send-chat')?.addEventListener('click', async () => {
    const title = document.getElementById('doodle-title-input').value.trim() || 'Sketch';
    const pngData = doodleCanvas.toDataURL('image/png');
    const saved = await window.usApi.saveDoodle({ title, author: getActivePerson().name, pngData, stickers: doodleState.placedStickers });
    const me = getActivePerson();
    await window.usApi.sendChatMessage({ sender: me.role, senderName: me.name, text: title, doodleId: saved.id, media: saved.media, mediaType: 'image' });
    await refreshData();
    playChime();
    showToast('Sent sketch to Private Chat!');
  });

  document.getElementById('btn-doodle-clear').addEventListener('click', () => {
    openConfirmModal({
      title: 'Clear canvas?',
      message: 'This erases your current sketch. You can still Undo right after or save first.',
      confirmLabel: 'Clear',
      danger: true,
      onConfirm: () => {
        pushDoodleSnapshot();
        clearDoodleCanvas(true);
      }
    });
  });

  document.getElementById('btn-save-doodle').addEventListener('click', async () => {
    const title = document.getElementById('doodle-title-input').value.trim() || 'Sakura Doodle';
    const pngData = doodleCanvas.toDataURL('image/png');
    await window.usApi.saveDoodle({
      title,
      author: getActivePerson().name,
      pngData,
      stickers: doodleState.placedStickers
    });
    doodleState.dirty = false;
    const dirtyEl = document.getElementById('doodle-dirty-dot');
    if (dirtyEl) dirtyEl.style.display = 'none';
    await refreshData();
    playChime();
    showToast('Saved!');
  });

  function renderDoodlesGallery() {
    const doodles = state.data.doodles || [];
    document.getElementById('doodle-count-badge').textContent = String(doodles.length);
    const el = document.getElementById('doodle-gallery');
    if (!doodles.length) {
      el.innerHTML = `<div class="muted">No saved doodles yet. Draw something cute!</div>`;
      return;
    }
    el.innerHTML = doodles
      .map(
        (d) => `
        <div class="list-row" style="flex-direction:column;align-items:stretch;gap:8px;">
          ${d.pngData ? `<img src="${escapeHtml(d.pngData)}" alt="" style="width:100%;border-radius:10px;border:1px solid var(--border-rose);" />` : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-weight:700;font-size:13px;">${escapeHtml(d.title)}</div>
              <div class="muted">${escapeHtml(d.author)} • ${formatDateTime(d.createdAt)}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-sm" data-load-doodle="${d.id}">Load</button>
              <button class="btn btn-sm btn-danger" data-del-doodle="${d.id}">✕</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    el.querySelectorAll('[data-load-doodle]').forEach((btn) => {
      btn.onclick = () => {
        const d = doodles.find((item) => item.id === btn.dataset.loadDoodle);
        if (!d || !d.pngData) return;
        const img = new Image();
        img.onload = () => {
          pushDoodleSnapshot();
          clearDoodleCanvas();
          dctx.drawImage(img, 0, 0, doodleCanvas.width, doodleCanvas.height);
          showToast(`Loaded "${d.title}"`);
        };
        img.src = d.pngData;
      };
    });

    el.querySelectorAll('[data-del-doodle]').forEach((btn) => {
      btn.onclick = async () => {
        await window.usApi.deleteDoodle(btn.dataset.delDoodle);
        await refreshData();
      };
    });
  }

  // --- Memories (Calendar Journey + Grid) ---
  function getFilteredMemories() {
    const q = state.memorySearch.trim().toLowerCase();
    return (state.data.memories || []).filter((m) => {
      if (state.memoryFavOnly && !m.favorite) return false;
      return (
        !q ||
        (m.caption || '').toLowerCase().includes(q) ||
        (m.location || '').toLowerCase().includes(q) ||
        (m.date || '').includes(q)
      );
    });
  }

  function renderMemoriesCalendar() {
    const wrap = document.getElementById('memories-calendar-wrap');
    const year = state.calYear;
    const month = state.calMonth;
    const todayKey = todayDateKey();

    const filtered = getFilteredMemories();
    const byDate = new Map();
    for (const m of filtered) {
      const dk = (m.date || '').slice(0, 10);
      if (!dk) continue;
      if (!byDate.has(dk)) byDate.set(dk, []);
      byDate.get(dk).push(m);
    }

    const monFirst = Boolean(state.calMondayFirst);
    const rawFirst = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
    const firstDayDow = monFirst ? (rawFirst + 6) % 7 : rawFirst;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    const monthEntries = (state.data.memories || []).filter((m) => (m.date || '').startsWith(monthPrefix));
    const monthPhotos = monthEntries.filter((m) => m.mediaUrl).length;
    const monthsWithEntries = new Set(
      (state.data.memories || [])
        .filter((m) => (m.date || '').startsWith(`${year}-`))
        .map((m) => Number((m.date || '').slice(5, 7)) - 1)
    );
    const latestMem = [...(state.data.memories || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''))[0];

    let cellsHtml = '';
    for (let i = 0; i < firstDayDow; i++) {
      cellsHtml += `<div class="cal-day-cell empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = dateStr === todayKey;
      const dow = new Date(year, month, day).getDay();
      const isWeekend = dow === 0 || dow === 6;
      const dayMemories = byDate.get(dateStr) || [];
      const dowLabel = DOW_SHORT[dow];

      if (dayMemories.length > 0) {
        const primary = dayMemories.find((m) => m.mediaUrl) || dayMemories[0];
        let mediaBg = '';
        if (primary.mediaUrl) {
          mediaBg =
            primary.mediaType === 'video'
              ? `<video class="cal-day-media" src="${escapeHtml(primary.mediaUrl)}" muted preload="metadata"></video>`
              : `<img class="cal-day-media" src="${escapeHtml(primary.mediaUrl)}" alt="" loading="lazy" />`;
        } else {
          mediaBg = `<div class="cal-day-media" style="background:linear-gradient(135deg,#3b1a5e,#68285b);display:grid;place-items:center;font-size:20px;">🌸</div>`;
        }

        cellsHtml += `
          <div class="cal-day-cell ${isToday ? 'today' : ''} ${isWeekend ? 'weekend' : ''}" data-cal-date="${dateStr}" title="${escapeHtml(primary.caption || dateStr)}">
            ${mediaBg}
            <div class="cal-day-scrim"></div>
            <span class="cal-day-badge-num">${day}</span>
            <span class="cal-day-badge-dow">${dowLabel}</span>
            ${dayMemories.length > 1 ? `<span class="cal-day-count">+${dayMemories.length - 1}</span>` : ''}
            ${primary.mediaType === 'video' ? `<span class="cal-day-play">▶</span>` : ''}
          </div>
        `;
      } else {
        cellsHtml += `
          <div class="cal-day-cell ${isToday ? 'today' : ''} ${isWeekend ? 'weekend' : ''}" data-cal-date="${dateStr}" title="Add memory on ${dateStr}">
            <span class="cal-day-num-plain">${day}</span>
            <span class="cal-day-hover-plus">+</span>
          </div>
        `;
      }
    }

    const weekdayLabels = monFirst
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const searchActive = Boolean((state.memorySearch || '').trim());

    wrap.innerHTML = `
      <div class="cal-journey-shell">
        <div class="cal-top-bar" style="flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;">
            <div class="cal-journey-title">Your ${year} Journey</div>
            <span class="muted tabular" style="font-size:11.5px;">${(state.data.memories || []).length} days saved • This month: ${monthEntries.length} ${monthEntries.length === 1 ? 'memory' : 'memories'}${monthPhotos ? ` • ${monthPhotos} photos` : ''}</span>
            ${searchActive ? `<span class="badge accent" style="font-size:10.5px;">${filtered.length} matching</span>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-ghost" id="cal-toggle-mon" title="Toggle Monday-first calendar">${monFirst ? 'Mon–Sun' : 'Sun–Sat'}</button>
            ${latestMem ? `<button type="button" class="btn btn-sm btn-ghost" id="cal-jump-latest" title="Jump to most recent saved memory">Latest</button>` : ''}
            <button type="button" class="btn btn-sm" id="cal-jump-today">Today</button>
            <div class="cal-year-pill">
              <button type="button" id="cal-prev-year" style="background:none;border:none;color:inherit;cursor:pointer;display:inline-grid;place-items:center;">${uiIcon('chevron-left', 14)}</button>
              <span class="tabular">${year}</span>
              <button type="button" id="cal-next-year" style="background:none;border:none;color:inherit;cursor:pointer;display:inline-grid;place-items:center;">${uiIcon('chevron-right', 14)}</button>
            </div>
          </div>
        </div>

        <div class="cal-month-nav" style="margin-bottom:10px;position:relative;">
          <button type="button" class="cal-arrow-btn" id="cal-prev-month">${uiIcon('chevron-left', 16)}</button>
          <button type="button" id="cal-month-picker-btn" class="cal-month-heading" style="background:none;border:none;cursor:pointer;font-size:23px;" title="Click to jump to any month">${MONTH_NAMES[month]} ▾</button>
          <button type="button" class="cal-arrow-btn" id="cal-next-month">${uiIcon('chevron-right', 16)}</button>
          <div id="cal-month-dropdown" style="display:none;position:absolute;top:100%;left:50%;transform:translateX(-50%);z-index:30;background:var(--bg-card-strong);border:1px solid var(--border-strong);border-radius:12px;padding:8px;grid-template-columns:repeat(3,1fr);gap:5px;box-shadow:0 18px 40px rgba(0,0,0,0.65);min-width:250px;">
            ${MONTH_NAMES.map((mn, idx) => `<button type="button" class="pill-btn ${idx === month ? 'active' : ''}" data-pick-month="${idx}" style="justify-content:center;font-size:11.5px;padding:5px 8px;">${mn.slice(0, 3)}${monthsWithEntries.has(idx) ? ' <span class="cal-month-dot"></span>' : ''}</button>`).join('')}
          </div>
        </div>

        <div class="cal-weekdays">
          ${weekdayLabels.map((w) => `<span>${w}</span>`).join('')}
        </div>

        <div class="cal-grid">${cellsHtml}</div>
      </div>
    `;

    document.getElementById('cal-toggle-mon')?.addEventListener('click', () => {
      state.calMondayFirst = !state.calMondayFirst;
      renderMemoriesCalendar();
    });
    document.getElementById('cal-jump-latest')?.addEventListener('click', () => {
      if (!latestMem?.date) return;
      const d = new Date(`${latestMem.date}T00:00:00`);
      if (!isNaN(d)) {
        state.calYear = d.getFullYear();
        state.calMonth = d.getMonth();
        renderMemoriesCalendar();
      }
    });
    document.getElementById('cal-month-picker-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = document.getElementById('cal-month-dropdown');
      if (dd) dd.style.display = dd.style.display === 'grid' ? 'none' : 'grid';
    });
    wrap.querySelectorAll('[data-pick-month]').forEach((b) => {
      b.onclick = () => {
        state.calMonth = Number(b.dataset.pickMonth);
        renderMemoriesCalendar();
      };
    });

    document.getElementById('cal-jump-today')?.addEventListener('click', () => {
      const now = new Date();
      state.calYear = now.getFullYear();
      state.calMonth = now.getMonth();
      renderMemoriesCalendar();
    });
    document.getElementById('cal-prev-year').onclick = () => {
      state.calYear -= 1;
      renderMemoriesCalendar();
    };
    document.getElementById('cal-next-year').onclick = () => {
      state.calYear += 1;
      renderMemoriesCalendar();
    };
    document.getElementById('cal-prev-month').onclick = () => {
      state.calMonth -= 1;
      if (state.calMonth < 0) {
        state.calMonth = 11;
        state.calYear -= 1;
      }
      renderMemoriesCalendar();
    };
    document.getElementById('cal-next-month').onclick = () => {
      state.calMonth += 1;
      if (state.calMonth > 11) {
        state.calMonth = 0;
        state.calYear += 1;
      }
      renderMemoriesCalendar();
    };

    wrap.querySelectorAll('[data-cal-date]').forEach((cell) => {
      cell.onclick = () => {
        const dk = cell.dataset.calDate;
        const items = byDate.get(dk) || [];
        if (items.length) {
          openDayMemoriesModal(dk, items);
        } else {
          openMemoryModal(null, dk);
        }
      };
    });
  }

  function openDayMemoriesModal(dateStr, items) {
    openModal(
      `
      <div class="card-header">
        <div>
          <div class="card-title">📸 Memories on ${escapeHtml(dateStr)}</div>
          <div class="muted">${items.length} ${items.length === 1 ? 'moment' : 'moments'} saved</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm btn-primary" id="day-add-mem">+ Add</button>
          <button class="btn btn-sm" id="modal-close-btn">✕</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        ${items
          .map(
            (m) => `
          <div class="glass-card" style="padding:12px;">
            ${
              m.mediaUrl
                ? m.mediaType === 'video'
                  ? `<video src="${escapeHtml(m.mediaUrl)}" controls style="width:100%;max-height:260px;border-radius:10px;margin-bottom:8px;"></video>`
                  : `<img src="${escapeHtml(m.mediaUrl)}" alt="" style="width:100%;max-height:280px;object-fit:cover;border-radius:10px;margin-bottom:8px;cursor:pointer;" data-day-lb="${escapeHtml(m.mediaUrl)}" data-day-cap="${escapeHtml(m.caption || dateStr)}" />`
                : ''
            }
            <div style="font-size:14px;margin-bottom:6px;">${escapeHtml(m.caption || 'Untitled memory')}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="muted">${m.location ? '📍 ' + escapeHtml(m.location) : ''}</span>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-sm" data-day-edit="${m.id}">Edit</button>
                <button class="btn btn-sm btn-danger" data-day-del="${m.id}">Delete</button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `,
      '640px'
    );

    document.getElementById('modal-close-btn').onclick = closeModal;
    document.getElementById('day-add-mem').onclick = () => openMemoryModal(null, dateStr);
    modalBox.querySelectorAll('[data-day-lb]').forEach((img) => {
      img.onclick = () => openLightbox(img.dataset.dayLb, img.dataset.dayCap, dateStr);
    });
    modalBox.querySelectorAll('[data-day-edit]').forEach((btn) => {
      btn.onclick = () => {
        const mem = items.find((m) => m.id === btn.dataset.dayEdit);
        if (mem) openMemoryModal(mem);
      };
    });
    modalBox.querySelectorAll('[data-day-del]').forEach((btn) => {
      btn.onclick = async () => {
        await window.usApi.deleteMemory(btn.dataset.dayDel);
        closeModal();
        await refreshData();
        showToast('Memory removed');
      };
    });
  }

  function renderMemories() {
    const calWrap = document.getElementById('memories-calendar-wrap');
    const grid = document.getElementById('memories-grid');
    const tlWrap = document.getElementById('memories-timeline-wrap');
    document.getElementById('btn-mem-view-cal').classList.toggle('active', state.memoryView === 'calendar');
    document.getElementById('btn-mem-view-grid').classList.toggle('active', state.memoryView === 'grid');
    document.getElementById('btn-mem-view-timeline')?.classList.toggle('active', state.memoryView === 'timeline');
    document.getElementById('btn-mem-fav-filter')?.classList.toggle('active', state.memoryFavOnly);

    if (state.memoryView === 'calendar') {
      calWrap.style.display = 'block';
      grid.style.display = 'none';
      if (tlWrap) tlWrap.style.display = 'none';
      renderMemoriesCalendar();
      return;
    }

    if (state.memoryView === 'timeline' && tlWrap) {
      calWrap.style.display = 'none';
      grid.style.display = 'none';
      tlWrap.style.display = 'block';
      const list = getFilteredMemories();
      if (!list.length) {
        tlWrap.innerHTML = `<div class="empty-state"><div class="empty-state-icon">${uiIcon('camera', 20)}</div><div class="muted">No memories yet for your story timeline.</div></div>`;
        return;
      }
      tlWrap.innerHTML = `<div class="timeline-list">${list
        .map(
          (m) => `
          <div class="timeline-item" data-tl-mem="${m.id}" style="cursor:pointer;">
            ${m.mediaUrl && m.mediaType !== 'video' ? `<img src="${escapeHtml(m.mediaUrl)}" style="width:76px;height:76px;border-radius:12px;object-fit:cover;flex-shrink:0;" alt="" />` : ''}
            <div style="min-width:0;flex:1;">
              <div style="display:flex;gap:8px;align-items:center;margin-bottom:4px;">
                <span class="badge tabular">${escapeHtml(m.date || '')}</span>
                ${m.location ? `<span class="muted">${escapeHtml(m.location)}</span>` : ''}
              </div>
              <div class="editorial-serif" style="font-size:15px;color:#fff;">${escapeHtml(m.caption || 'Sweet moment')}</div>
            </div>
          </div>`
        )
        .join('')}</div>`;
      tlWrap.querySelectorAll('[data-tl-mem]').forEach((el) => {
        el.onclick = () => {
          const m = list.find((x) => x.id === el.dataset.tlMem);
          if (m?.mediaUrl && m.mediaType !== 'video') {
            openLightbox(m.mediaUrl, m.caption || 'Memory', `${m.date}${m.location ? ' • ' + m.location : ''}`, false, [{ src: m.mediaUrl, title: m.caption || 'Memory', subtitle: m.date, rawMedia: m.media }], 0);
          } else if (m) openMemoryModal(m);
        };
      });
      return;
    }

    calWrap.style.display = 'none';
    if (tlWrap) tlWrap.style.display = 'none';
    grid.style.display = 'grid';

    const list = getFilteredMemories();
    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <div class="empty-state-icon">${uiIcon('camera', 20)}</div>
          <div style="font-weight:600;color:var(--text-main);">No memories match</div>
          <div class="muted">${state.memoryFavOnly ? 'No favorited memories yet.' : 'Click "Add Memory" to capture your favorite days.'}</div>
        </div>`;
      return;
    }

    const photoItems = list.filter((m) => m.mediaUrl && m.mediaType !== 'video').map((m) => ({
      id: m.id,
      src: m.mediaUrl,
      rawMedia: m.media,
      title: m.caption || 'Memory',
      subtitle: `${m.date}${m.location ? ' • ' + m.location : ''}`
    }));

    grid.innerHTML = list
      .map(
        (m) => `
        <div class="memory-card">
          <div class="memory-media" data-mem-lb="${m.id}">
            <button type="button" class="fav-heart-btn ${m.favorite ? 'active' : ''}" data-fav-mem="${m.id}" title="Favorite">${uiIcon('heart', 14, '', m.favorite ? 'currentColor' : 'none')}</button>
            <div class="memory-actions-hover">
              <button class="btn btn-sm" data-edit-memory="${m.id}">${uiIcon('pencil', 12)}</button>
              <button class="btn btn-sm btn-ghost btn-icon" data-del-memory="${m.id}" title="Delete">${uiIcon('trash-2', 13)}</button>
            </div>
            ${
              m.mediaUrl
                ? m.mediaType === 'video'
                  ? `<video src="${escapeHtml(m.mediaUrl)}" controls preload="metadata"></video>`
                  : `<img src="${escapeHtml(m.mediaUrl)}" alt="${escapeHtml(m.caption)}" loading="lazy" />`
                : `<div class="muted">${uiIcon('sparkles', 16)} Note Memory</div>`
            }
            <div class="memory-mag-overlay">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                <span class="badge tabular" style="font-size:10px;background:rgba(13,6,22,0.72);">${escapeHtml(m.date || 'No date')}</span>
                ${m.location ? `<span class="muted" style="font-size:10.5px;display:inline-flex;align-items:center;gap:3px;color:#fff;">${uiIcon('map-pin', 10)} ${escapeHtml(m.location)}</span>` : ''}
              </div>
              <div class="editorial-serif" style="font-size:14.5px;line-height:1.35;color:#fff;">${escapeHtml(m.caption || 'Untitled memory')}</div>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    grid.querySelectorAll('[data-fav-mem]').forEach((btn) => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const mem = list.find((m) => m.id === btn.dataset.favMem);
        if (!mem) return;
        await window.usApi.saveMemory({ id: mem.id, favorite: !mem.favorite });
        await refreshData();
      };
    });

    grid.querySelectorAll('[data-mem-lb]').forEach((el) => {
      el.onclick = (e) => {
        if (e.target.closest('[data-fav-mem]') || e.target.closest('.memory-actions-hover')) return;
        const mem = list.find((m) => m.id === el.dataset.memLb);
        if (mem?.mediaUrl && mem.mediaType !== 'video') {
          const idx = photoItems.findIndex((p) => p.id === mem.id);
          openLightbox(mem.mediaUrl, mem.caption || 'Memory', `${mem.date}${mem.location ? ' • ' + mem.location : ''}`, false, photoItems, Math.max(0, idx));
        }
      };
    });

    grid.querySelectorAll('[data-edit-memory]').forEach((btn) => {
      btn.onclick = () => {
        const mem = list.find((m) => m.id === btn.dataset.editMemory);
        if (mem) openMemoryModal(mem);
      };
    });

    grid.querySelectorAll('[data-del-memory]').forEach((btn) => {
      btn.onclick = async () => {
        const backup = list.find((m) => m.id === btn.dataset.delMemory);
        await window.usApi.deleteMemory(btn.dataset.delMemory);
        await refreshData();
        showToast('Memory removed', 'info', backup ? {
          label: 'Undo',
          onClick: async () => {
            await window.usApi.saveMemory(backup);
            await refreshData();
            showToast('Memory restored!');
          }
        } : null);
      };
    });

    grid.querySelectorAll('.memory-card').forEach((card) => {
      card.addEventListener('contextmenu', (e) => {
        const lb = card.querySelector('[data-mem-lb]');
        const m = lb && list.find((x) => x.id === lb.dataset.memLb);
        if (!m) return;
        e.preventDefault();
        const items = [
          { icon: 'heart', label: m.favorite ? 'Remove Favorite' : 'Favorite Memory', run: async () => { await window.usApi.saveMemory({ id: m.id, favorite: !m.favorite }); await refreshData(); } },
          { icon: 'pencil', label: 'Edit Memory', run: () => openMemoryModal(m) }
        ];
        if (m.media) {
          items.push({ icon: 'upload', label: 'Save Photo Copy', run: () => window.usApi.saveMediaCopy(m.media, `memory_${m.date || m.id}.png`) });
          if (m.mediaType !== 'video') {
            items.push({
              icon: 'palette',
              label: 'Set as Theme Background',
              run: async () => {
                const draft = getCustomThemeDraft();
                draft.bgImage = m.media;
                draft.bgImageUrl = m.mediaUrl;
                await saveThemeChoice({ themeId: 'custom', customTheme: draft });
                showToast('Background updated!');
              }
            });
          }
        }
        openContextMenu(e.clientX, e.clientY, items);
      });
    });
  }

  function openMemoryModal(existing = null, defaultDate = null) {
    let media = existing?.media || '';
    let mediaType = existing?.mediaType || 'none';

    openModal(`
      <div class="card-header">
        <div class="card-title">${existing ? 'Edit Memory' : '📸 New Memory'}</div>
        <button class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;gap:8px;align-items:center;">
          <button id="mem-pick-media" class="btn">Choose Photo / Video</button>
          <span id="mem-media-label" class="muted">${media ? escapeHtml(media) : 'No file selected'}</span>
        </div>
        <input id="mem-date" type="date" class="input" value="${escapeHtml(existing?.date || defaultDate || todayDateKey())}" />
        <input id="mem-location" class="input" placeholder="Location (optional)" value="${escapeHtml(existing?.location || '')}" />
        <textarea id="mem-caption" class="textarea" rows="3" placeholder="Write the story behind this moment...">${escapeHtml(existing?.caption || '')}</textarea>
        <button id="mem-save-btn" class="btn btn-primary">${existing ? 'Save Changes' : 'Save Memory'}</button>
      </div>
    `);

    document.getElementById('modal-close-btn').onclick = closeModal;
    document.getElementById('mem-pick-media').onclick = async () => {
      const picked = await window.usApi.pickMediaFile();
      if (picked && !picked.canceled) {
        media = picked.media;
        mediaType = picked.mediaType;
        document.getElementById('mem-media-label').textContent = media;
      }
    };
    document.getElementById('mem-save-btn').onclick = async () => {
      await window.usApi.saveMemory({
        id: existing?.id,
        date: document.getElementById('mem-date').value,
        location: document.getElementById('mem-location').value.trim(),
        caption: document.getElementById('mem-caption').value.trim(),
        media,
        mediaType,
        author: getActivePerson().name
      });
      closeModal();
      await refreshData();
      playChime();
      showToast(existing ? 'Memory updated' : 'Memory saved!');
    };
  }

  document.getElementById('btn-mem-view-cal').addEventListener('click', () => {
    state.memoryView = 'calendar';
    renderMemories();
  });
  document.getElementById('btn-mem-view-grid').addEventListener('click', () => {
    state.memoryView = 'grid';
    renderMemories();
  });
  document.getElementById('btn-mem-view-timeline')?.addEventListener('click', () => {
    state.memoryView = 'timeline';
    renderMemories();
  });
  document.getElementById('btn-mem-fav-filter')?.addEventListener('click', () => {
    state.memoryFavOnly = !state.memoryFavOnly;
    if (state.memoryFavOnly && state.memoryView === 'calendar') state.memoryView = 'grid';
    renderMemories();
  });
  document.getElementById('btn-add-memory').addEventListener('click', () => openMemoryModal(null));
  document.getElementById('memory-search').addEventListener('input', (e) => {
    state.memorySearch = e.target.value;
    renderMemories();
  });

  // --- Our Gallery (All Photos + Categorization) ---
  function getAllGalleryCategories() {
    const set = new Set(GALLERY_DEFAULT_CATS);
    for (const g of state.data?.gallery || []) {
      if (g.category) set.add(g.category);
    }
    return Array.from(set);
  }

  function findGalleryDuplicateIds(all) {
    const seen = new Set();
    const dupIds = [];
    for (const g of all) {
      const bucketKey = `${(g.title || '').trim().toLowerCase()}|${Math.floor((g.createdAt || 0) / 10000)}`;
      if (g.title && seen.has(bucketKey)) dupIds.push(g.id);
      else seen.add(bucketKey);
    }
    return dupIds;
  }

  function renderGallery() {
    const all = state.data.gallery || [];
    const searchEl = document.getElementById('gallery-search');
    const sortEl = document.getElementById('gallery-sort');
    const filterBar = document.getElementById('gallery-cat-filters');
    const multiBtn = document.getElementById('btn-gallery-multiselect');
    const dedupeBtn = document.getElementById('btn-gallery-dedupe');
    const batchBar = document.getElementById('gallery-batch-bar');
    const subEl = document.getElementById('gallery-subtitle');
    if (subEl) subEl.textContent = all.length ? `${all.length} ${all.length === 1 ? 'photo' : 'photos'} archived together` : 'Shared photo archive organized by category';

    if (searchEl) searchEl.style.display = all.length ? '' : 'none';
    if (sortEl) sortEl.style.display = all.length ? '' : 'none';
    if (filterBar) filterBar.style.display = all.length ? '' : 'none';
    if (multiBtn) {
      multiBtn.style.display = all.length ? '' : 'none';
      multiBtn.classList.toggle('btn-primary', Boolean(state.gallerySelectMode));
      multiBtn.textContent = state.gallerySelectMode ? 'Done' : 'Select';
    }
    const dupIds = findGalleryDuplicateIds(all);
    if (dedupeBtn) {
      dedupeBtn.style.display = dupIds.length ? '' : 'none';
      dedupeBtn.textContent = `Clean ${dupIds.length} duplicate${dupIds.length === 1 ? '' : 's'}`;
    }

    state.gallerySelected = state.gallerySelected || new Set();
    if (batchBar) {
      batchBar.style.display = state.gallerySelectMode ? 'flex' : 'none';
      if (state.gallerySelectMode) {
        const cnt = state.gallerySelected.size;
        batchBar.innerHTML = `
          <span class="tabular" style="font-size:12.5px;font-weight:600;">${cnt} selected</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="gal-batch-fav" ${cnt ? '' : 'disabled'}>Favorite</button>
            <button type="button" class="btn btn-sm" id="gal-batch-cat" ${cnt ? '' : 'disabled'}>Move Album</button>
            <button type="button" class="btn btn-sm btn-danger" id="gal-batch-del" ${cnt ? '' : 'disabled'}>Delete</button>
          </div>
        `;
        document.getElementById('gal-batch-fav')?.addEventListener('click', async () => {
          for (const id of state.gallerySelected) await window.usApi.saveGalleryItem({ id, favorite: true });
          state.gallerySelected.clear();
          await refreshData();
          showToast('Favorited selected photos!');
        });
        document.getElementById('gal-batch-cat')?.addEventListener('click', (e) => {
          openContextMenu(e.clientX, e.clientY, getAllGalleryCategories().map((cat) => ({
            icon: 'tag',
            label: `Move to ${cat}`,
            run: async () => {
              for (const id of state.gallerySelected) await window.usApi.saveGalleryItem({ id, category: cat });
              state.gallerySelected.clear();
              await refreshData();
              showToast(`Moved to ${cat}`);
            }
          })));
        });
        document.getElementById('gal-batch-del')?.addEventListener('click', () => {
          openConfirmModal({
            title: `Delete ${cnt} selected photos?`,
            message: 'This will remove the selected photos from Our Gallery.',
            confirmLabel: 'Delete',
            danger: true,
            onConfirm: async () => {
              for (const id of state.gallerySelected) await window.usApi.deleteGalleryItem(id);
              state.gallerySelected.clear();
              state.gallerySelectMode = false;
              await refreshData();
              showToast('Deleted selected photos');
            }
          });
        });
      }
    }

    const cats = ['All', 'Favorites', ...getAllGalleryCategories()];
    filterBar.innerHTML =
      cats
        .map((c) => `<button type="button" class="pill-btn ${state.galleryFilter === c ? 'active' : ''}" data-gal-cat="${escapeHtml(c)}">${c === 'Favorites' ? uiIcon('heart', 12) + ' ' : ''}${escapeHtml(c)}</button>`)
        .join('') +
      `<button type="button" class="pill-btn" id="btn-gal-new-album" title="Create custom album">+ Album</button>`;
    filterBar.querySelectorAll('[data-gal-cat]').forEach((btn) => {
      btn.onclick = () => {
        state.galleryFilter = btn.dataset.galCat;
        renderGallery();
      };
    });
    document.getElementById('btn-gal-new-album')?.addEventListener('click', () => {
      openModal(`
        <div class="card-header"><div class="card-title">New Album Category</div><button class="btn btn-sm" id="modal-close-btn">✕</button></div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <input id="gal-new-album-inp" class="input" placeholder="e.g. Anniversary Trip, Late Night Calls..." />
          <button id="gal-new-album-save" class="btn btn-primary">Add Album &amp; Pick Photos</button>
        </div>
      `, '380px');
      document.getElementById('modal-close-btn').onclick = closeModal;
      document.getElementById('gal-new-album-save').onclick = () => {
        const name = document.getElementById('gal-new-album-inp').value.trim();
        if (!name) return;
        state.galleryFilter = name;
        closeModal();
        document.getElementById('btn-add-gallery')?.click();
      };
    });

    const q = state.gallerySearch.trim().toLowerCase();
    let shown = all.filter((g) => {
      const catOk =
        state.galleryFilter === 'All' ||
        (state.galleryFilter === 'Favorites' ? Boolean(g.favorite) : g.category === state.galleryFilter);
      const searchOk =
        !q ||
        (g.title || '').toLowerCase().includes(q) ||
        (g.category || '').toLowerCase().includes(q);
      return catOk && searchOk;
    });
    const sortMode = state.gallerySort || 'newest';
    if (sortMode === 'oldest') shown = [...shown].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    else if (sortMode === 'random') shown = [...shown].sort(() => Math.random() - 0.5);
    else shown = [...shown].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    const grid = document.getElementById('gallery-grid');
    if (!shown.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;min-height:calc(100vh - 300px);">
          <div class="empty-state-icon" style="width:58px;height:58px;">${uiIcon('images', 26)}</div>
          <div style="font-weight:600;color:var(--text-main);font-size:15.5px;">${all.length ? 'No matching photos' : 'Your shared archive awaits'}</div>
          <div class="muted">${state.galleryFilter === 'Favorites' ? 'Tap the heart on any photo to favorite it.' : 'Save favorite moments together — or drop photos anywhere here.'}</div>
          ${!all.length ? `<button type="button" class="btn btn-primary" id="btn-gal-empty-add" style="margin-top:8px;">${uiIcon('plus', 14)} Add Photos</button>` : ''}
        </div>`;
      document.getElementById('btn-gal-empty-add')?.addEventListener('click', () => document.getElementById('btn-add-gallery')?.click());
      return;
    }

    const lbItems = shown.filter((g) => g.mediaUrl).map((g) => ({
      id: g.id,
      src: g.mediaUrl,
      rawMedia: g.media,
      title: g.title || 'Our Gallery',
      subtitle: g.category
    }));

    grid.innerHTML = shown
      .map(
        (g) => {
          const isSel = state.gallerySelected.has(g.id);
          return `
        <div class="memory-card" style="${isSel ? 'border-color:var(--sakura);box-shadow:0 0 0 2px rgba(244,154,194,0.35);' : ''}">
          <div class="memory-media" data-gal-lb="${g.id}">
            ${state.gallerySelectMode ? `<input type="checkbox" class="us-check" data-gal-sel="${g.id}" ${isSel ? 'checked' : ''} style="position:absolute;top:10px;left:10px;z-index:6;background:rgba(12,12,18,0.82);" />` : ''}
            <button type="button" class="fav-heart-btn ${g.favorite ? 'active' : ''}" data-gal-fav="${g.id}" title="Favorite">${uiIcon('heart', 14, '', g.favorite ? 'currentColor' : 'none')}</button>
            ${!state.gallerySelectMode ? `<div class="memory-actions-hover">
              <button class="btn btn-sm" data-gal-edit="${g.id}" title="Edit">${uiIcon('pencil', 12)}</button>
              <button class="btn btn-sm btn-ghost btn-icon" data-gal-del="${g.id}" title="Delete">${uiIcon('trash-2', 13)}</button>
            </div>` : ''}
            ${g.mediaUrl ? `<img src="${escapeHtml(g.mediaUrl)}" alt="${escapeHtml(g.title)}" loading="lazy" />` : `<div class="muted">No image</div>`}
            <div class="memory-mag-overlay">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;min-width:0;">
                <button type="button" class="badge" style="cursor:pointer;font-size:10px;background:rgba(13,6,22,0.8);color:#f8fafc;border-color:rgba(255,255,255,0.2);flex-shrink:0;" data-gal-edit="${g.id}" title="Change category">${escapeHtml(g.category)}</button>
                <span class="tabular" style="font-size:10px;color:rgba(255,255,255,0.82);white-space:nowrap;">${formatDateTime(g.createdAt)}</span>
              </div>
              <div class="memory-mag-title">${escapeHtml(g.title || 'Untitled Photo')}</div>
            </div>
          </div>
        </div>
      `;
        }
      )
      .join('');

    grid.querySelectorAll('[data-gal-sel]').forEach((cb) => {
      cb.onchange = (e) => {
        e.stopPropagation();
        if (cb.checked) state.gallerySelected.add(cb.dataset.galSel);
        else state.gallerySelected.delete(cb.dataset.galSel);
        renderGallery();
      };
    });

    grid.querySelectorAll('[data-gal-fav]').forEach((btn) => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const item = shown.find((g) => g.id === btn.dataset.galFav);
        if (!item) return;
        await window.usApi.saveGalleryItem({ id: item.id, favorite: !item.favorite });
        await refreshData();
      };
    });

    grid.querySelectorAll('[data-gal-lb]').forEach((el) => {
      el.onclick = (e) => {
        if (e.target.closest('[data-gal-fav]') || e.target.closest('.memory-actions-hover') || e.target.closest('[data-gal-edit]') || e.target.closest('[data-gal-sel]')) return;
        if (state.gallerySelectMode) {
          const id = el.dataset.galLb;
          if (state.gallerySelected.has(id)) state.gallerySelected.delete(id);
          else state.gallerySelected.add(id);
          renderGallery();
          return;
        }
        const item = shown.find((g) => g.id === el.dataset.galLb);
        if (item?.mediaUrl) {
          const idx = lbItems.findIndex((x) => x.id === item.id);
          openLightbox(item.mediaUrl, item.title || 'Our Gallery', item.category, false, lbItems, Math.max(0, idx));
        }
      };
    });

    grid.querySelectorAll('[data-gal-edit]').forEach((btn) => {
      btn.onclick = () => {
        const item = shown.find((g) => g.id === btn.dataset.galEdit);
        if (!item) return;
        const allCats = getAllGalleryCategories();
        openModal(`
          <div class="card-header">
            <div class="card-title">🏷️ Categorize Photo</div>
            <button class="btn btn-sm" id="modal-close-btn">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <input id="gal-edit-title" class="input" placeholder="Photo title / caption..." value="${escapeHtml(item.title)}" />
            <div class="pill-row" id="gal-cat-pills">
              ${allCats.map((c) => `<button type="button" class="pill-btn ${item.category === c ? 'active' : ''}" data-c="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
            </div>
            <input id="gal-edit-cat" class="input" placeholder="Or type custom category..." value="${escapeHtml(item.category)}" />
            <button id="gal-edit-save" class="btn btn-primary">Save</button>
          </div>
        `);
        document.getElementById('modal-close-btn').onclick = closeModal;
        modalBox.querySelectorAll('#gal-cat-pills .pill-btn').forEach((p) => {
          p.onclick = () => {
            document.getElementById('gal-edit-cat').value = p.dataset.c;
            modalBox.querySelectorAll('#gal-cat-pills .pill-btn').forEach((b) => b.classList.toggle('active', b === p));
          };
        });
        document.getElementById('gal-edit-save').onclick = async () => {
          await window.usApi.saveGalleryItem({
            id: item.id,
            title: document.getElementById('gal-edit-title').value.trim(),
            category: document.getElementById('gal-edit-cat').value.trim() || 'Us Together'
          });
          closeModal();
          await refreshData();
          playChime();
        };
      };
    });

    grid.querySelectorAll('[data-gal-del]').forEach((btn) => {
      btn.onclick = async () => {
        const backup = shown.find((g) => g.id === btn.dataset.galDel);
        await window.usApi.deleteGalleryItem(btn.dataset.galDel);
        await refreshData();
        showToast('Photo removed from gallery', 'info', backup ? {
          label: 'Undo',
          onClick: async () => {
            await window.usApi.saveGalleryItem(backup);
            await refreshData();
            showToast('Photo restored!');
          }
        } : null);
      };
    });

    grid.querySelectorAll('.memory-card').forEach((card) => {
      card.addEventListener('contextmenu', (e) => {
        const lb = card.querySelector('[data-gal-lb]');
        const g = lb && shown.find((x) => x.id === lb.dataset.galLb);
        if (!g) return;
        e.preventDefault();
        const items = [
          { icon: 'heart', label: g.favorite ? 'Remove Favorite' : 'Favorite Photo', run: async () => { await window.usApi.saveGalleryItem({ id: g.id, favorite: !g.favorite }); await refreshData(); } },
          { icon: 'upload', label: 'Save Photo Copy', run: () => g.media && window.usApi.saveMediaCopy(g.media, `${(g.title || 'gallery').replace(/[^a-z0-9_-]/gi, '_')}.png`) },
          {
            icon: 'palette',
            label: 'Set as Theme Background',
            run: async () => {
              if (!g.media) return;
              const draft = getCustomThemeDraft();
              draft.bgImage = g.media;
              draft.bgImageUrl = g.mediaUrl;
              await saveThemeChoice({ themeId: 'custom', customTheme: draft });
              showToast('Theme background updated!');
            }
          }
        ];
        openContextMenu(e.clientX, e.clientY, items);
      });
    });
  }

  document.getElementById('btn-add-gallery').addEventListener('click', async () => {
    const picked = await window.usApi.pickGalleryPhotos();
    if (!picked || picked.canceled || !picked.items?.length) return;

    const allCats = getAllGalleryCategories();
    const defaultCat = state.galleryFilter !== 'All' ? state.galleryFilter : 'Us Together';
    openModal(`
      <div class="card-header">
        <div class="card-title">🖼️ Add ${picked.items.length} ${picked.items.length === 1 ? 'Photo' : 'Photos'} to Our Gallery</div>
        <button class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="muted">Choose a category for ${picked.items.length === 1 ? 'this photo' : 'these photos'}:</div>
        <div class="pill-row" id="gal-add-pills">
          ${allCats.map((c) => `<button type="button" class="pill-btn ${defaultCat === c ? 'active' : ''}" data-c="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
        </div>
        <input id="gal-add-cat" class="input" placeholder="Category (or type a custom one)..." value="${escapeHtml(defaultCat)}" />
        <input id="gal-add-title" class="input" placeholder="Optional caption / title..." value="${picked.items.length === 1 ? escapeHtml(picked.items[0].originalName || '') : ''}" />
        <button id="gal-add-save" class="btn btn-primary">Save to Our Gallery</button>
      </div>
    `);
    document.getElementById('modal-close-btn').onclick = closeModal;
    modalBox.querySelectorAll('#gal-add-pills .pill-btn').forEach((p) => {
      p.onclick = () => {
        document.getElementById('gal-add-cat').value = p.dataset.c;
        modalBox.querySelectorAll('#gal-add-pills .pill-btn').forEach((b) => b.classList.toggle('active', b === p));
      };
    });
    document.getElementById('gal-add-save').onclick = async () => {
      const category = document.getElementById('gal-add-cat').value.trim() || 'Us Together';
      const customTitle = document.getElementById('gal-add-title').value.trim();
      const author = getActivePerson().name;
      for (const item of picked.items) {
        await window.usApi.saveGalleryItem({
          title: customTitle || item.originalName || '',
          category,
          media: item.media,
          mediaType: item.mediaType,
          author
        });
      }
      closeModal();
      await refreshData();
      playChime();
      showToast(`Added ${picked.items.length} ${picked.items.length === 1 ? 'photo' : 'photos'} to ${category}`);
    };
  });

  document.getElementById('gallery-search').addEventListener('input', (e) => {
    state.gallerySearch = e.target.value;
    renderGallery();
  });
  document.getElementById('gallery-sort')?.addEventListener('change', (e) => {
    state.gallerySort = e.target.value;
    renderGallery();
  });
  document.getElementById('btn-gallery-multiselect')?.addEventListener('click', () => {
    state.gallerySelectMode = !state.gallerySelectMode;
    if (!state.gallerySelectMode) state.gallerySelected?.clear();
    renderGallery();
  });
  document.getElementById('btn-gallery-dedupe')?.addEventListener('click', () => {
    const dupIds = findGalleryDuplicateIds(state.data.gallery || []);
    if (!dupIds.length) return;
    openConfirmModal({
      title: `Remove ${dupIds.length} duplicate${dupIds.length === 1 ? '' : 's'}?`,
      message: 'Keeps the first copy of each identical timestamp/title snapshot and removes extra copies.',
      confirmLabel: 'Clean duplicates',
      danger: true,
      onConfirm: async () => {
        for (const id of dupIds) await window.usApi.deleteGalleryItem(id);
        await refreshData();
        showToast(`Cleaned ${dupIds.length} duplicate${dupIds.length === 1 ? '' : 's'}!`);
      }
    });
  });

  // --- Settings ---
  function renderSettings() {
    document.getElementById('settings-data-dir').value = state.config.dataDir || '';
    const mineBtn = document.getElementById('btn-role-mine');
    const prinBtn = document.getElementById('btn-role-princess');
    if (mineBtn) {
      mineBtn.classList.toggle('btn-primary', activeRole() === 'mine');
      mineBtn.textContent = `${state.data.people.mine.name || 'Mr Mine'} (Mr Mine)`;
    }
    if (prinBtn) {
      prinBtn.classList.toggle('btn-primary', activeRole() === 'princess');
      prinBtn.textContent = `${state.data.people.princess.name || 'My Princess'} (My Princess)`;
    }
    const resetSurpBtn = document.getElementById('btn-reset-surprise');
    if (resetSurpBtn) resetSurpBtn.textContent = `Show again for ${state.data.people.princess.name || 'partner'}`;

    document.getElementById('set-mine-name').value = state.data.people.mine.name;
    document.getElementById('set-mine-avatar').value = state.data.people.mine.avatar;
    document.getElementById('set-princess-name').value = state.data.people.princess.name;
    document.getElementById('set-princess-avatar').value = state.data.people.princess.avatar;

    document.getElementById('set-anniv-title').value = state.data.anniversary.title || '';
    document.getElementById('set-anniv-date').value = state.data.anniversary.date || '';

    document.getElementById('settings-manual-ip').value = state.config.manualPartnerIp || '';
    document.getElementById('settings-port').value = getSignalingPort();
    document.getElementById('settings-minimize-tray').checked = state.config.minimizeToTray !== false;
    document.getElementById('settings-reduced-motion').checked = Boolean(state.config.reducedMotion);
    const cpCb = document.getElementById('settings-show-call-polaroids');
    if (cpCb) cpCb.checked = Boolean(state.config.showCallPolaroidsInSlideshow);
    document.getElementById('settings-sound-fx').checked = state.config.soundEffects !== false;
    const tagInp = document.getElementById('settings-tagline');
    const skyInp = document.getElementById('settings-living-sky');
    const surpInp = document.getElementById('settings-surprise-msg');
    if (tagInp && document.activeElement !== tagInp) tagInp.value = state.config.titleTagline || 'Our Little World';
    if (skyInp) skyInp.checked = state.config.livingSky !== false;
    if (surpInp && document.activeElement !== surpInp) surpInp.value = state.config.surpriseMessage || '';
    const surpCnt = document.getElementById('surprise-char-count');
    if (surpCnt && surpInp) surpCnt.textContent = `${surpInp.value.length} characters`;
    const annivPrev = document.getElementById('anniv-words-preview');
    if (annivPrev && state.data.anniversary?.date) {
      const dObj = new Date(`${state.data.anniversary.date}T00:00:00`);
      if (!isNaN(dObj)) annivPrev.textContent = dObj.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    }
    const seenPill = document.getElementById('surprise-seen-pill');
    if (seenPill) {
      const seen = Boolean(state.config.surpriseSeenPrincess);
      seenPill.textContent = seen ? 'Seen by partner' : 'Waiting for her';
      seenPill.className = `badge ${seen ? '' : 'accent'}`;
    }
    const sfxOn = state.config.soundEffects !== false;
    const tr = document.getElementById('btn-test-ringtone');
    const tc = document.getElementById('btn-test-textsound');
    if (tr) { tr.disabled = !sfxOn; tr.style.opacity = sfxOn ? '1' : '0.45'; }
    if (tc) { tc.disabled = !sfxOn; tc.style.opacity = sfxOn ? '1' : '0.45'; }
    const cvEl = document.getElementById('settings-chime-vol');
    const cvVal = document.getElementById('settings-chime-vol-val');
    const cvPct = Math.round(Number(state.config.chimeVolume ?? 0.8) * 100);
    if (cvEl) cvEl.value = cvPct;
    if (cvVal) cvVal.textContent = `${cvPct}%`;
    const winStartCb = document.getElementById('settings-start-windows');
    if (winStartCb && window.usApi.getLoginItem) {
      window.usApi.getLoginItem().then((r) => { winStartCb.checked = Boolean(r?.openAtLogin); }).catch(() => {});
    }
    const fsEl = document.getElementById('settings-folder-size');
    if (fsEl && window.usApi.getFolderStats) {
      window.usApi.getFolderStats().then((st) => {
        const mb = ((st?.sizeBytes || 0) / (1024 * 1024)).toFixed(1);
        fsEl.textContent = `${mb} MB used (${st?.fileCount || 0} files)`;
      }).catch(() => {});
    }
    const healthEl = document.getElementById('settings-health-strip');
    if (healthEl) {
      const pOn = isPartnerLiveOnline();
      healthEl.innerHTML = `
        <div class="health-item"><span class="dot online"></span><span>Sync folder OK</span></div>
        <div class="health-item"><span class="dot ${pOn ? 'online' : 'idle'}"></span><span>${pOn ? 'Partner online' : 'Partner away'}</span></div>
        <div class="health-item"><span class="dot online"></span><span>Audio ready</span></div>
        <div class="health-item"><span class="dot online"></span><span>v9.5.0 Local</span></div>
      `;
    }
    if (navigator.mediaDevices?.enumerateDevices) {
      navigator.mediaDevices.enumerateDevices().then((devs) => {
        const fill = (id, kind, fallback) => {
          const sel = document.getElementById(id);
          if (!sel || sel.options.length > 0) return;
          const items = devs.filter((d) => d.kind === kind);
          sel.innerHTML = items.length
            ? items.map((d, i) => `<option value="${escapeHtml(d.deviceId)}">${escapeHtml(d.label || `${fallback} ${i + 1}`)}</option>`).join('')
            : `<option value="default">Default ${fallback}</option>`;
        };
        fill('settings-mic-device', 'audioinput', 'Microphone');
        fill('settings-spk-device', 'audiooutput', 'Speaker');
        fill('settings-cam-device', 'videoinput', 'Camera');
      }).catch(() => {});
    }

    const whispEl = document.getElementById('settings-whisper-default');
    const nightEl = document.getElementById('settings-night-boost');
    const qualEl = document.getElementById('settings-video-quality');
    const roomEl = document.getElementById('settings-room-code');
    const roomStEl = document.getElementById('settings-room-status');
    const turnUrlEl = document.getElementById('settings-turn-url');
    const turnUserEl = document.getElementById('settings-turn-user');
    const turnPassEl = document.getElementById('settings-turn-pass');

    if (whispEl) whispEl.checked = Boolean(state.config.whisperMode);
    if (nightEl) nightEl.checked = Boolean(state.config.nightBoost);
    if (qualEl) qualEl.value = state.config.videoQuality || '1080p';
    if (roomEl && document.activeElement !== roomEl) roomEl.value = state.config.coupleRoomCode || '';
    const cloudRelayEl = document.getElementById('settings-cloud-relay');
    if (cloudRelayEl && document.activeElement !== cloudRelayEl) cloudRelayEl.value = state.config.cloudRelayUrl || '';
    if (turnUrlEl && document.activeElement !== turnUrlEl) turnUrlEl.value = state.config.turnUrl || '';
    if (turnUserEl && document.activeElement !== turnUserEl) turnUserEl.value = state.config.turnUser || '';
    if (turnPassEl && document.activeElement !== turnPassEl) turnPassEl.value = state.config.turnPass || '';

    if (roomStEl) {
      const rs = state.roomState || {};
      const partnerRecent = rs.partnerOnlineAt && (Date.now() - rs.partnerOnlineAt < 180_000);
      roomStEl.textContent = !rs.roomConfigured
        ? 'Not Paired'
        : partnerRecent
          ? 'Partner Online in Room'
          : rs.connected
            ? 'Room Ready'
            : rs.error || 'Connecting...';
      roomStEl.className = `badge ${partnerRecent ? 'accent' : ''}`;
    }

    const srvEl = document.getElementById('settings-server-status');
    srvEl.innerHTML = `
      <div>
        <div style="font-weight:700;">Local HTTP Signaling Server</div>
        <div class="muted">${
          state.signalingServer.listening
            ? `Listening on 0.0.0.0:${state.signalingServer.port} (/ping & /signal)`
            : `Not listening: ${escapeHtml(state.signalingServer.error || 'unknown error')}`
        }</div>
      </div>
      <span class="badge">${state.signalingServer.listening ? 'Active' : 'Offline'}</span>
    `;

    const peersEl = document.getElementById('tailscale-peers-list');
    if (!state.tailscale.available) {
      peersEl.innerHTML = `<div class="muted" style="padding:8px;">${escapeHtml(state.tailscale.error || 'Tailscale not detected')}</div>`;
    } else if (!state.tailscale.peers.length) {
      peersEl.innerHTML = `<div class="muted" style="padding:8px;">Tailscale online (${escapeHtml(state.tailscale.self?.ip || '')}), no peers listed.</div>`;
    } else {
      peersEl.innerHTML = state.tailscale.peers
        .map(
          (p) => `
          <div class="list-row">
            <div>
              <div style="font-weight:600;font-size:13px;">${escapeHtml(p.hostName)} <span class="muted">(${escapeHtml(p.os || 'device')})</span></div>
              <div class="muted">${escapeHtml(p.ip)} • ${p.online ? 'Online' : 'Offline'}</div>
            </div>
            <button class="btn btn-sm" data-use-peer="${escapeHtml(p.ip)}">Use IP</button>
          </div>
        `
        )
        .join('');
      peersEl.querySelectorAll('[data-use-peer]').forEach((btn) => {
        btn.onclick = () => {
          document.getElementById('settings-manual-ip').value = btn.dataset.usePeer;
        };
      });
    }

    renderThemeSettings();
  }

  function getEffectiveThemeConfig() {
    if (state.config?.syncThemeTogether !== false && state.data?.sharedTheme) {
      return state.data.sharedTheme;
    }
    return state.config;
  }

  async function saveThemeChoice(themePatch) {
    const syncTogether = state.config?.syncThemeTogether !== false;
    state.config = await window.usApi.saveConfig(themePatch);
    if (syncTogether) {
      const merged = {
        themeId: state.config.themeId,
        customTheme: state.config.customTheme,
        updatedBy: getActivePerson().name
      };
      const savedShared = await window.usApi.saveSharedTheme(merged);
      if (state.data) state.data.sharedTheme = savedShared;
    }
    applyTheme(getEffectiveThemeConfig());
    renderThemeSettings();
  }

  function getCustomThemeDraft() {
    const effective = getEffectiveThemeConfig();
    const existing = effective?.customTheme || state.config?.customTheme || {};
    return {
      bg: document.getElementById('custom-theme-bg')?.value || existing.bg || '#13091f',
      card: document.getElementById('custom-theme-card')?.value || existing.card || '#1d0f2e',
      accent: document.getElementById('custom-theme-accent')?.value || existing.accent || '#f49ac2',
      text: document.getElementById('custom-theme-text')?.value || existing.text || '#fdf5f9',
      petal: document.getElementById('custom-theme-petal')?.value || existing.petal || '#f49ac2',
      scene: document.getElementById('custom-theme-scene')?.value || existing.scene || 'sparkles',
      bgImage: existing.bgImage || '',
      bgImageUrl: existing.bgImageUrl || '',
      bgDim: Number(document.getElementById('custom-theme-dim')?.value ?? 55) / 100,
      bgBlur: Number(document.getElementById('custom-theme-blur')?.value ?? 4)
    };
  }

  function renderThemeSettings() {
    const syncOn = state.config?.syncThemeTogether !== false;
    const syncCb = document.getElementById('settings-sync-theme');
    if (syncCb) syncCb.checked = syncOn;

    const effective = getEffectiveThemeConfig() || state.config;
    const activeId = effective?.themeId || 'sakura-night';
    const custom = {
      bg: '#13091f',
      card: '#1d0f2e',
      accent: '#f49ac2',
      text: '#fdf5f9',
      petal: '#f49ac2',
      scene: 'sparkles',
      bgImage: '',
      bgImageUrl: '',
      bgDim: 0.55,
      bgBlur: 4,
      ...(effective?.customTheme || {})
    };

    const badge = document.getElementById('settings-active-theme-badge');
    const found = THEME_PRESETS.find((t) => t.id === activeId);
    const label = found ? `${found.icon} ${found.name}` : '✨ Custom Theme';
    if (badge) badge.textContent = syncOn ? `${label} • Synced` : label;

    const grid = document.getElementById('theme-presets-grid');
    if (grid) {
      grid.innerHTML = THEME_PRESETS.map(
        (t) => `
        <button type="button" class="list-row" data-pick-theme="${t.id}" style="cursor:pointer;text-align:left;padding:10px 12px;border-color:${activeId === t.id ? t.accent : 'var(--border-hairline)'};background:${activeId === t.id ? hexToRgba(t.accent, 0.16) : 'var(--surface-subtle)'};">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;width:100%;">
            <span style="width:36px;height:36px;border-radius:10px;flex-shrink:0;background:linear-gradient(135deg, ${t.bg} 45%, ${t.accent} 100%);border:1px solid rgba(255,255,255,0.22);display:grid;place-items:center;font-size:15px;">${t.icon}</span>
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:5px;">
                <span style="font-weight:700;font-size:13px;color:var(--text-main);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(t.name)}</span>
                ${t.light ? '<span class="badge" style="font-size:9.5px;padding:0 5px;">Light</span>' : ''}
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:2px;">
                <span class="muted" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${t.vibe}</span>
                <span style="display:inline-flex;gap:3px;flex-shrink:0;">
                  <i style="width:7px;height:7px;border-radius:50%;background:${t.bg};border:1px solid rgba(255,255,255,0.25);"></i>
                  <i style="width:7px;height:7px;border-radius:50%;background:${t.card};border:1px solid rgba(255,255,255,0.25);"></i>
                  <i style="width:7px;height:7px;border-radius:50%;background:${t.accent};"></i>
                </span>
              </div>
            </div>
          </div>
        </button>
      `
      ).join('');

      grid.querySelectorAll('[data-pick-theme]').forEach((btn) => {
        btn.onclick = async () => {
          await saveThemeChoice({ themeId: btn.dataset.pickTheme });
          playChime();
          const chosen = THEME_PRESETS.find((t) => t.id === btn.dataset.pickTheme);
          if (chosen) showToast(`Theme: ${chosen.name}`);
        };
      });
    }

    document.getElementById('custom-theme-bg').value = custom.bg;
    document.getElementById('custom-theme-card').value = custom.card;
    document.getElementById('custom-theme-accent').value = custom.accent;
    document.getElementById('custom-theme-text').value = custom.text;
    document.getElementById('custom-theme-petal').value = custom.petal;
    document.getElementById('custom-theme-scene').value = custom.scene || 'sparkles';
    const dimPct = Math.round(Number(custom.bgDim ?? 0.55) * 100);
    const blurPx = Number(custom.bgBlur ?? 4);
    const intensityPct = Number(state.config?.ambientIntensity ?? 65);
    const intEl = document.getElementById('custom-theme-intensity');
    const intVal = document.getElementById('custom-intensity-val');
    if (intEl) intEl.value = intensityPct;
    if (intVal) intVal.textContent = `${intensityPct}%`;
    document.getElementById('custom-theme-dim').value = dimPct;
    document.getElementById('custom-dim-val').textContent = `${dimPct}%`;
    document.getElementById('custom-theme-blur').value = blurPx;
    document.getElementById('custom-blur-val').textContent = `${blurPx}px`;
    const hasWp = Boolean(custom.bgImageUrl);
    const clearImgBtn = document.getElementById('btn-clear-theme-img');
    const dimWrap = document.getElementById('wrap-custom-dim');
    const blurWrap = document.getElementById('wrap-custom-blur');
    if (clearImgBtn) clearImgBtn.style.display = hasWp ? '' : 'none';
    if (dimWrap) dimWrap.style.display = hasWp ? 'flex' : 'none';
    if (blurWrap) blurWrap.style.display = hasWp ? 'flex' : 'none';
    document.getElementById('custom-theme-img-label').textContent = hasWp
      ? 'Custom background photo active'
      : 'No background photo selected';
    const prevEl = document.getElementById('theme-mini-preview');
    if (prevEl) {
      prevEl.style.background = custom.card;
      prevEl.style.color = custom.text;
      prevEl.style.borderColor = hexToRgba(custom.accent, 0.45);
    }
  }

  document.getElementById('settings-sync-theme').addEventListener('change', async (e) => {
    const syncThemeTogether = e.target.checked;
    state.config = await window.usApi.saveConfig({ syncThemeTogether });
    if (syncThemeTogether && !state.data?.sharedTheme) {
      await saveThemeChoice({ themeId: state.config.themeId, customTheme: state.config.customTheme });
    } else {
      applyTheme(getEffectiveThemeConfig());
      renderThemeSettings();
    }
    showToast(syncThemeTogether ? 'Themes synced together via Syncthing!' : 'Themes set to local PC only');
  });

  document.getElementById('btn-pick-theme-img').addEventListener('click', async () => {
    const picked = await window.usApi.pickThemeBackground();
    if (!picked || picked.canceled) return;
    const customTheme = { ...getCustomThemeDraft(), bgImage: picked.media, bgImageUrl: picked.mediaUrl };
    await saveThemeChoice({ themeId: 'custom', customTheme });
    playChime();
    showToast('Custom background photo applied!');
  });

  document.getElementById('btn-clear-theme-img').addEventListener('click', async () => {
    const customTheme = { ...getCustomThemeDraft(), bgImage: '', bgImageUrl: '' };
    await saveThemeChoice({ customTheme });
    showToast('Removed custom background photo');
  });

  document.getElementById('custom-theme-dim').addEventListener('input', (e) => {
    document.getElementById('custom-dim-val').textContent = `${e.target.value}%`;
    const effective = getEffectiveThemeConfig();
    if (effective?.themeId === 'custom') {
      applyTheme({ ...effective, customTheme: getCustomThemeDraft() });
    }
  });

  document.getElementById('custom-theme-blur').addEventListener('input', (e) => {
    document.getElementById('custom-blur-val').textContent = `${e.target.value}px`;
    const effective = getEffectiveThemeConfig();
    if (effective?.themeId === 'custom') {
      applyTheme({ ...effective, customTheme: getCustomThemeDraft() });
    }
  });

  document.getElementById('btn-apply-custom-theme').addEventListener('click', async () => {
    const customTheme = getCustomThemeDraft();
    await saveThemeChoice({ themeId: 'custom', customTheme });
    playChime();
    showToast('Applied your custom theme!');
  });

  document.getElementById('btn-browse-folder').addEventListener('click', async () => {
    const res = await window.usApi.selectDataFolder();
    if (!res.canceled) {
      state.config = res.config;
      state.chatBootstrapped = false;
      state.seenChatIds.clear();
      await refreshData();
      showToast(`Data folder set to ${res.config.dataDir}`);
    }
  });

  document.getElementById('btn-open-folder').addEventListener('click', () => window.usApi.openDataFolder());

  document.getElementById('btn-role-mine').addEventListener('click', async () => {
    state.config = await window.usApi.saveConfig({ activeRole: 'mine' });
    renderAll();
  });
  document.getElementById('btn-role-princess').addEventListener('click', async () => {
    state.config = await window.usApi.saveConfig({ activeRole: 'princess' });
    renderAll();
  });

  document.getElementById('btn-save-mine').addEventListener('click', async () => {
    await window.usApi.savePerson('mine', {
      name: document.getElementById('set-mine-name').value.trim() || 'Mr Mine',
      avatar: document.getElementById('set-mine-avatar').value.trim() || '🌙'
    });
    await refreshData();
    showToast('Updated Mr Mine profile');
  });

  document.getElementById('btn-save-princess').addEventListener('click', async () => {
    await window.usApi.savePerson('princess', {
      name: document.getElementById('set-princess-name').value.trim() || 'My Princess',
      avatar: document.getElementById('set-princess-avatar').value.trim() || '🌸'
    });
    await refreshData();
    showToast('Updated My Princess profile');
  });

  document.getElementById('btn-save-anniv').addEventListener('click', async () => {
    await window.usApi.saveAnniversary({
      title: document.getElementById('set-anniv-title').value.trim() || 'Our Anniversary',
      date: document.getElementById('set-anniv-date').value
    });
    await refreshData();
    showToast('Anniversary updated');
  });

  document.getElementById('btn-refresh-tailscale').addEventListener('click', async () => {
    await refreshNetworkState();
    showToast('Tailscale status refreshed');
  });

  document.getElementById('btn-save-network').addEventListener('click', async () => {
    state.config = await window.usApi.saveConfig({
      manualPartnerIp: document.getElementById('settings-manual-ip').value.trim(),
      signalingPort: Number(document.getElementById('settings-port').value || 45678)
    });
    state.signalingServer = await window.usApi.getSignalingState();
    renderAll();
    showToast('Network settings saved');
  });

  document.getElementById('settings-minimize-tray').addEventListener('change', async (e) => {
    state.config = await window.usApi.saveConfig({ minimizeToTray: e.target.checked });
  });

  document.getElementById('settings-reduced-motion').addEventListener('change', async (e) => {
    state.config = await window.usApi.saveConfig({ reducedMotion: e.target.checked });
    if (window.setSakuraReducedMotion) window.setSakuraReducedMotion(e.target.checked);
  });

  document.getElementById('settings-show-call-polaroids')?.addEventListener('change', async (e) => {
    state.config = await window.usApi.saveConfig({ showCallPolaroidsInSlideshow: e.target.checked });
    renderSlideshow();
    showToast(e.target.checked ? 'Call Polaroids included in Home slideshow' : 'Call Polaroids hidden from Home slideshow');
  });

  document.getElementById('settings-sound-fx').addEventListener('change', async (e) => {
    state.config = await window.usApi.saveConfig({ soundEffects: e.target.checked });
  });

  document.querySelectorAll('#settings-tabs-bar [data-set-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.setTab;
      document.querySelectorAll('#settings-tabs-bar [data-set-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.settings-panel').forEach((p) => p.classList.toggle('active', p.id === `settings-panel-${target}`));
    });
  });

  document.getElementById('btn-save-tagline')?.addEventListener('click', async () => {
    const titleTagline = document.getElementById('settings-tagline')?.value.trim() || 'Our Little World';
    state.config = await window.usApi.saveConfig({ titleTagline });
    applyTheme(getEffectiveThemeConfig());
    showToast('Titlebar tagline updated!');
  });

  document.getElementById('settings-living-sky')?.addEventListener('change', async (e) => {
    state.config = await window.usApi.saveConfig({ livingSky: e.target.checked });
    applyTheme(getEffectiveThemeConfig());
  });

  document.getElementById('btn-save-surprise-msg')?.addEventListener('click', async () => {
    const surpriseMessage = document.getElementById('settings-surprise-msg')?.value.trim() || '';
    state.config = await window.usApi.saveConfig({ surpriseMessage });
    showToast('Morning surprise reveal letter saved!');
  });
  document.getElementById('settings-surprise-msg')?.addEventListener('input', (e) => {
    const cnt = document.getElementById('surprise-char-count');
    if (cnt) cnt.textContent = `${(e.target.value || '').length} characters`;
  });
  document.getElementById('btn-copy-folder')?.addEventListener('click', () => {
    const p = document.getElementById('settings-data-dir')?.value || '';
    if (!p) return;
    navigator.clipboard?.writeText(p).then(() => showToast('Folder path copied!')).catch(() => {});
  });
  document.getElementById('btn-toggle-room-vis')?.addEventListener('click', (e) => {
    const inp = document.getElementById('settings-room-code');
    if (!inp) return;
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    e.currentTarget.innerHTML = uiIcon(show ? 'eye-off' : 'eye', 14);
  });
  document.getElementById('btn-toggle-turn-vis')?.addEventListener('click', (e) => {
    const inp = document.getElementById('settings-turn-pass');
    if (!inp) return;
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    e.currentTarget.innerHTML = uiIcon(show ? 'eye-off' : 'eye', 13);
  });

  document.getElementById('btn-preview-surprise')?.addEventListener('click', () => openSurpriseCurtain(true));
  document.getElementById('btn-reset-surprise')?.addEventListener('click', async () => {
    state.config = await window.usApi.saveConfig({ surpriseSeenPrincess: false });
    showToast('Surprise curtain reset — ready for her next launch!');
  });
  document.getElementById('btn-replay-onboarding')?.addEventListener('click', () => openOnboardingWizard(true));

  document.getElementById('settings-whisper-default')?.addEventListener('change', async (e) => {
    state.config = await window.usApi.saveConfig({ whisperMode: e.target.checked });
    showToast(e.target.checked ? 'Whisper Mode enabled by default' : 'Whisper Mode default OFF');
  });

  document.getElementById('settings-night-boost')?.addEventListener('change', async (e) => {
    state.config = await window.usApi.saveConfig({ nightBoost: e.target.checked });
    showToast(e.target.checked ? 'Low-light boost enabled by default' : 'Low-light boost OFF');
  });

  document.getElementById('settings-video-quality')?.addEventListener('change', async (e) => {
    state.config = await window.usApi.saveConfig({ videoQuality: e.target.value });
    showToast(`Default video quality set to ${e.target.value}`);
  });

  document.getElementById('btn-save-room-code')?.addEventListener('click', async () => {
    const code = document.getElementById('settings-room-code')?.value.trim() || '';
    state.config = await window.usApi.saveConfig({ coupleRoomCode: code });
    state.roomState = await window.usApi.getRoomState();
    renderAll();
    showToast(code ? 'Encrypted Couple Room paired! Zero extra apps needed.' : 'Couple Room cleared');
  });

  document.getElementById('btn-save-cloud-relay')?.addEventListener('click', async () => {
    const url = document.getElementById('settings-cloud-relay')?.value.trim().replace(/\/+$/, '') || '';
    state.config = await window.usApi.saveConfig({ cloudRelayUrl: url });
    state.roomState = await window.usApi.getRoomState();
    renderAll();
    showToast(url ? 'Cloud Relay saved — Windows & Mobile will sync!' : 'Cloud Relay cleared');
  });

  document.getElementById('btn-save-turn')?.addEventListener('click', async () => {
    state.config = await window.usApi.saveConfig({
      turnUrl: document.getElementById('settings-turn-url')?.value.trim() || '',
      turnUser: document.getElementById('settings-turn-user')?.value.trim() || '',
      turnPass: document.getElementById('settings-turn-pass')?.value.trim() || ''
    });
    showToast('Optional TURN relay saved');
  });

  document.getElementById('btn-wake-tailscale')?.addEventListener('click', async () => {
    showToast('Waking Tailscale...');
    const res = await window.usApi.wakeTailscale();
    if (res.ok) {
      await refreshNetworkState();
      showToast('Tailscale awake!');
    } else {
      showToast(res.error || 'Could not wake Tailscale', 'error');
    }
  });

  document.getElementById('btn-sync-now')?.addEventListener('click', async () => {
    showToast('Syncing memories, chats & gallery with partner...');
    const res = await runNativeSync(true);
    if (res?.synced) showToast('Everything synced seamlessly!');
    else showToast(res?.reason || 'Partner not reachable for direct sync right now');
  });

  document.getElementById('btn-test-ringtone').addEventListener('click', () => {
    startRingtone();
    setTimeout(stopRingtone, 2200);
  });

  document.getElementById('btn-test-textsound').addEventListener('click', () => {
    playTextNotificationSound();
  });

  // --- Watch Together (Pure Discord-Style Go Live Screen / Window / Tab Streaming) ---
  const watchState = {
    streamPc: null,
    localStream: null,
    remoteStream: null,
    isStreamingHost: false,
    isReceivingStream: false,
    streamPaused: false,
    streamSourceName: '',
    partnerName: '',
    resolution: '1080p',
    fps: 60,
    shareAudio: true,
    ambilight: true,
    railOpen: false,
    railTab: 'whispers',
    unreadWhispers: 0,
    pipSize: 'md',
    statsTimer: null,
    idleTimer: null,
    osdTimer: null,
    partnerJoinDismissed: false
  };

  const watchVideo = document.getElementById('watch-video');
  const watchShell = document.getElementById('watch-theater-shell');
  const watchCallDock = document.getElementById('watch-call-dock');
  const watchPaneCall = document.getElementById('wt-pane-call');

  function boostWatchOpusSdp(sdp) {
    if (!sdp || typeof sdp !== 'string') return sdp;
    return sdp.replace(/a=fmtp:(\d+) ([^\r\n]*minptime=[^\r\n]*)/gi, (_m, pt, params) => {
      if (params.includes('maxaveragebitrate=')) return `a=fmtp:${pt} ${params}`;
      return `a=fmtp:${pt} ${params};stereo=1;sprop-stereo=1;maxaveragebitrate=128000`;
    });
  }

  function getWatchConstraints(res, fps, shareAudio) {
    const dims = res === '720p'
      ? { width: { ideal: 1280, max: 1280 }, height: { ideal: 720, max: 720 } }
      : res === '1080p'
      ? { width: { ideal: 1920, max: 1920 }, height: { ideal: 1080, max: 1080 } }
      : {};
    return {
      video: {
        ...dims,
        frameRate: { ideal: Number(fps) || 60, max: Number(fps) || 60 }
      },
      audio: shareAudio
        ? { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
        : false
    };
  }

  async function tuneWatchVideoSender(pc, res, fps) {
    const bitrate = res === '720p' ? 2800000 : res === '1080p' ? 6000000 : 9000000;
    const senders = pc.getSenders().filter((s) => s.track && s.track.kind === 'video');
    for (const s of senders) {
      try { s.track.contentHint = 'motion'; } catch {}
      try {
        const params = s.getParameters() || {};
        if (!params.encodings || !params.encodings.length) params.encodings = [{}];
        params.encodings[0].maxBitrate = bitrate;
        params.encodings[0].maxFramerate = Number(fps) || 60;
        await s.setParameters(params);
      } catch {}
    }
  }

  function setWatchStatusText(fileText, badgeText) {
    if (fileText !== null) {
      const label = document.getElementById('watch-file-label');
      if (label) label.textContent = fileText;
      const fsTitle = document.getElementById('watch-fs-title');
      if (fsTitle) fsTitle.textContent = fileText;
    }
    if (badgeText !== null) {
      const badge = document.getElementById('watch-sync-badge');
      if (badge) badge.textContent = badgeText;
    }
  }

  function showWatchOsd(iconName, text) {
    const el = document.getElementById('watch-osd');
    if (!el) return;
    el.innerHTML = `${uiIcon(iconName, 18)}<span>${escapeHtml(text)}</span>`;
    el.classList.add('show');
    clearTimeout(watchState.osdTimer);
    watchState.osdTimer = setTimeout(() => el.classList.remove('show'), 900);
  }

  function updatePresetHint() {
    const hint = document.getElementById('wt-lobby-preset-hint');
    if (hint) {
      const q = watchState.resolution === 'source' ? 'Source' : watchState.resolution;
      hint.textContent = `Default: ${q} • ${watchState.fps}fps • System Audio ${watchState.shareAudio ? 'ON' : 'OFF'}`;
    }
    const partnerNm = document.getElementById('wt-partner-name-copy');
    if (partnerNm && state.data?.people) {
      const pRole = activeRole() === 'mine' ? 'princess' : 'mine';
      partnerNm.textContent = state.data.people[pRole]?.name || 'your partner';
    }
    document.querySelectorAll('#wt-lobby-preset-pills [data-wt-q]').forEach((b) => {
      b.classList.toggle('active', b.dataset.wtQ === watchState.resolution);
    });
    document.querySelectorAll('#wt-lobby-preset-pills [data-wt-fps]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.wtFps) === Number(watchState.fps));
    });
    const audBtn = document.getElementById('btn-wt-lobby-audio');
    if (audBtn) {
      audBtn.classList.toggle('active', Boolean(watchState.shareAudio));
      audBtn.textContent = `System Audio ${watchState.shareAudio ? 'ON' : 'OFF'}`;
    }
    const recentWrap = document.getElementById('wt-recent-apps');
    if (recentWrap) {
      let recents = [];
      try { recents = JSON.parse(localStorage.getItem('wt-recent-apps') || '[]').slice(0, 2); } catch {}
      recentWrap.innerHTML = recents.map((name) => `<button type="button" class="pill-btn" data-wt-relaunch="${escapeHtml(name)}" style="padding:3px 9px;font-size:11px;">↻ ${escapeHtml(name)}</button>`).join('');
      recentWrap.querySelectorAll('[data-wt-relaunch]').forEach((b) => {
        b.onclick = () => document.getElementById('btn-watch-hero-live')?.click();
      });
    }
  }

  document.querySelectorAll('#wt-lobby-preset-pills [data-wt-q]').forEach((b) => {
    b.addEventListener('click', () => { watchState.resolution = b.dataset.wtQ; updatePresetHint(); });
  });
  document.querySelectorAll('#wt-lobby-preset-pills [data-wt-fps]').forEach((b) => {
    b.addEventListener('click', () => { watchState.fps = Number(b.dataset.wtFps); updatePresetHint(); });
  });
  document.getElementById('btn-wt-lobby-audio')?.addEventListener('click', () => {
    watchState.shareAudio = !watchState.shareAudio;
    updatePresetHint();
  });
  document.getElementById('btn-wt-unmute-overlay')?.addEventListener('click', () => {
    if (watchVideo) {
      watchVideo.muted = false;
      if (watchVideo.volume === 0) watchVideo.volume = 1;
      updateWatchUiState();
    }
  });
  document.getElementById('btn-wt-pip-back')?.addEventListener('click', () => switchTab('watch'));
  document.getElementById('btn-wt-pip-close')?.addEventListener('click', () => {
    state.wtGlobalPipHidden = true;
    document.getElementById('wt-global-pip')?.classList.remove('show');
  });

  function updateWatchJoinBanner() {
    const banner = document.getElementById('watch-live-join-banner');
    const txt = document.getElementById('wt-join-banner-text');
    const lobbyBtn = document.getElementById('btn-wt-lobby-join');
    const showGlobal = watchState.isReceivingStream && state.activeTab !== 'watch' && !watchState.partnerJoinDismissed;
    if (banner) {
      banner.classList.toggle('show', showGlobal);
      if (txt && watchState.isReceivingStream) {
        txt.textContent = `${watchState.partnerName || 'Partner'} is Live${watchState.streamSourceName ? ` — ${watchState.streamSourceName}` : ''}`;
      }
    }
    if (lobbyBtn) {
      lobbyBtn.style.display = watchState.isReceivingStream ? 'inline-flex' : 'none';
    }
  }

  function updateWatchUiState() {
    const hasStream = Boolean(watchState.isStreamingHost || watchState.isReceivingStream);
    const hero = document.getElementById('watch-empty-hero');
    if (hero) hero.style.display = hasStream ? 'none' : 'flex';
    document.getElementById('watch-hud')?.classList.toggle('wt-idle', !hasStream);
    const unmuteOv = document.getElementById('btn-wt-unmute-overlay');
    if (unmuteOv) unmuteOv.style.display = watchState.isReceivingStream && watchVideo?.muted ? 'inline-flex' : 'none';
    const gPip = document.getElementById('wt-global-pip');
    const gPipVid = document.getElementById('wt-global-pip-video');
    const showGlobalPip = Boolean(watchState.isReceivingStream && state.activeTab !== 'watch' && !state.wtGlobalPipHidden);
    if (gPip) gPip.classList.toggle('show', showGlobalPip);
    if (showGlobalPip && gPipVid && watchVideo?.srcObject && gPipVid.srcObject !== watchVideo.srcObject) {
      gPipVid.srcObject = watchVideo.srcObject;
      gPipVid.play().catch(() => {});
    }

    const goLiveBtn = document.getElementById('btn-watch-go-live');
    const switchBtn = document.getElementById('btn-watch-switch-win');
    const pauseBtn = document.getElementById('btn-watch-pause-share');
    const stopBtn = document.getElementById('btn-watch-stop-stream');
    const hudLive = document.getElementById('wt-hud-live-pill');
    const hudPause = document.getElementById('btn-wt-hud-pause');
    const hudSwitch = document.getElementById('btn-wt-hud-switch');
    const fsTop = document.getElementById('watch-fs-top');

    if (goLiveBtn) goLiveBtn.style.display = 'none';
    if (switchBtn) switchBtn.style.display = watchState.isStreamingHost ? 'inline-flex' : 'none';
    if (pauseBtn) {
      pauseBtn.style.display = watchState.isStreamingHost ? 'inline-flex' : 'none';
      pauseBtn.innerHTML = `${uiIcon(watchState.streamPaused ? 'play' : 'pause', 13)} ${watchState.streamPaused ? 'Resume' : 'Pause'}`;
    }
    if (stopBtn) stopBtn.style.display = watchState.isStreamingHost ? 'inline-flex' : 'none';
    if (hudLive) hudLive.style.display = hasStream ? 'inline-flex' : 'none';
    if (hudPause) {
      hudPause.style.display = watchState.isStreamingHost ? 'inline-flex' : 'none';
      hudPause.innerHTML = `${uiIcon(watchState.streamPaused ? 'play' : 'pause', 13)} ${watchState.streamPaused ? 'Resume' : 'Pause'}`;
    }
    if (hudSwitch) hudSwitch.style.display = watchState.isStreamingHost ? 'inline-flex' : 'none';
    if (fsTop) fsTop.classList.toggle('live-hover', hasStream);

    const pausedOv = document.getElementById('watch-paused-overlay');
    const pausedTxt = document.getElementById('watch-paused-text');
    const resumeBtn = document.getElementById('btn-watch-resume-overlay');
    if (pausedOv) pausedOv.classList.toggle('show', hasStream && watchState.streamPaused);
    if (pausedTxt) pausedTxt.textContent = watchState.isStreamingHost ? 'Your stream is paused' : `${watchState.partnerName || 'Partner'} paused the stream`;
    if (resumeBtn) resumeBtn.style.display = watchState.isStreamingHost ? 'inline-flex' : 'none';

    const muteBtn = document.getElementById('btn-watch-mute');
    const volPct = document.getElementById('watch-vol-pct');
    const volSlider = document.getElementById('watch-vol');
    if (muteBtn) {
      const mIcon = watchVideo.muted || watchVideo.volume === 0 ? 'volume-x' : watchVideo.volume < 0.5 ? 'volume-1' : 'volume-2';
      muteBtn.innerHTML = uiIcon(mIcon, 14);
    }
    if (volPct) volPct.textContent = `${watchVideo.muted ? 0 : Math.round((watchVideo.volume ?? 1) * 100)}%`;
    if (volSlider && document.activeElement !== volSlider) {
      volSlider.value = String(watchVideo.muted ? 0 : Math.round((watchVideo.volume ?? 1) * 100));
    }

    const box = document.getElementById('watch-video-box');
    if (box) box.classList.toggle('ambilight-on', watchState.ambilight);
    const ambiBtn = document.getElementById('btn-watch-ambilight');
    if (ambiBtn) ambiBtn.innerHTML = `${uiIcon('sparkles', 13)} Ambilight Glow: ${watchState.ambilight ? 'ON' : 'OFF'}`;

    updatePresetHint();
    updateWatchJoinBanner();
  }

  function applyWatchRailState() {
    if (!watchShell) return;
    watchShell.classList.toggle('rail-open', watchState.railOpen);
    document.querySelectorAll('.wt-rail-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.wtTab === watchState.railTab);
    });
    document.getElementById('wt-pane-whispers')?.classList.toggle('active', watchState.railTab === 'whispers');
    document.getElementById('wt-pane-call')?.classList.toggle('active', watchState.railTab === 'call');
    if (watchState.railOpen && watchState.railTab === 'whispers') {
      watchState.unreadWhispers = 0;
    }
    const dotTab = document.getElementById('wt-whisper-unread');
    const dotBtn = document.getElementById('wt-rail-btn-dot');
    if (dotTab) dotTab.classList.toggle('show', watchState.unreadWhispers > 0);
    if (dotBtn) dotBtn.style.display = watchState.unreadWhispers > 0 ? 'inline-block' : 'none';
    syncWatchCallDock();
    updateTitlebarLivePill();
    if (typeof updateWatchUiState === 'function') updateWatchUiState();
  }

  function positionWatchCallDock() {
    if (!watchCallDock || !watchPaneCall || !watchShell) return;
    const isFs = isWatchCinemaFullscreen();
    const hasCall = Boolean(callState.pc);
    if (!hasCall) {
      watchCallDock.style.display = 'none';
      watchCallDock.classList.remove('fs-pip', 'pip-sm', 'pip-lg');
      if (watchCallDock.parentElement !== watchPaneCall) watchPaneCall.appendChild(watchCallDock);
      return;
    }
    const sizeBtn = document.getElementById('btn-wt-pip-size');
    if (isFs) {
      if (watchCallDock.parentElement !== watchShell) watchShell.appendChild(watchCallDock);
      watchCallDock.classList.add('fs-pip');
      watchCallDock.classList.toggle('pip-sm', watchState.pipSize === 'sm');
      watchCallDock.classList.toggle('pip-lg', watchState.pipSize === 'lg');
      watchCallDock.style.display = 'flex';
      if (sizeBtn) {
        sizeBtn.style.display = 'inline-flex';
        sizeBtn.textContent = watchState.pipSize === 'sm' ? 'S' : watchState.pipSize === 'lg' ? 'L' : 'M';
      }
    } else {
      if (watchCallDock.parentElement !== watchPaneCall) watchPaneCall.insertBefore(watchCallDock, watchPaneCall.firstChild);
      watchCallDock.classList.remove('fs-pip', 'pip-sm', 'pip-lg');
      watchCallDock.style.left = '';
      watchCallDock.style.top = '';
      watchCallDock.style.right = '';
      watchCallDock.style.bottom = '';
      watchCallDock.style.display = 'flex';
      if (sizeBtn) sizeBtn.style.display = 'none';
    }
  }

  function syncWatchCallDock() {
    const noCallCard = document.getElementById('watch-no-call-card');
    if (!watchCallDock) return;
    const hasCall = Boolean(callState.pc);
    const dockActive = Boolean(hasCall && state.activeTab === 'watch' && !callState.poppedOut && !callState.expanded);
    document.body.classList.toggle('watch-dock-active', dockActive);
    if (noCallCard) noCallCard.style.display = hasCall ? 'none' : 'flex';
    positionWatchCallDock();

    if (hasCall) {
      const rem = document.getElementById('watch-call-remote');
      const loc = document.getElementById('watch-call-local');
      if (rem && rem.srcObject !== callState.remoteStream) {
        rem.srcObject = callState.remoteStream;
        rem.play().catch(() => {});
      }
      if (loc && loc.srcObject !== callState.localStream) {
        loc.srcObject = callState.localStream;
        loc.play().catch(() => {});
      }
      const timerEl = document.getElementById('watch-call-timer');
      if (timerEl) timerEl.textContent = document.getElementById('call-timer')?.textContent || '00:00';
      const muteBtn = document.getElementById('btn-watch-call-mute');
      if (muteBtn) muteBtn.innerHTML = `${uiIcon(callState.muted ? 'mic-off' : 'mic', 12)} ${callState.muted ? 'Unmute' : 'Mute'}`;
      const ww = document.getElementById('btn-watch-call-whisper');
      if (ww) {
        ww.classList.toggle('btn-primary', Boolean(callState.whisperMode));
        ww.innerHTML = `${uiIcon('sparkles', 12)} ${callState.whisperMode ? 'Whisper ON' : 'Whisper'}`;
      }
      const camBtn = document.getElementById('btn-watch-call-cam');
      if (camBtn) camBtn.innerHTML = `${uiIcon(callState.camEnabled ? 'video' : 'video-off', 12)} ${callState.camEnabled ? 'Cam Off' : 'Cam On'}`;
      if (rem) {
        rem.classList.toggle('night-boost', Boolean(callState.nightBoost));
        rem.classList.toggle('warm-film', Boolean(callState.warmFilm));
      }
    }
    updateWatchJoinBanner();
  }

  // Draggable PiP in fullscreen
  (() => {
    const handle = document.getElementById('wt-pip-drag-handle');
    if (!handle || !watchCallDock) return;
    let dragging = false, offX = 0, offY = 0;
    handle.addEventListener('mousedown', (e) => {
      if (!watchCallDock.classList.contains('fs-pip') || e.target.closest('button')) return;
      dragging = true;
      const rect = watchCallDock.getBoundingClientRect();
      offX = e.clientX - rect.left;
      offY = e.clientY - rect.top;
      e.preventDefault();
    });
    document.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const x = Math.max(8, Math.min(window.innerWidth - watchCallDock.offsetWidth - 8, e.clientX - offX));
      const y = Math.max(8, Math.min(window.innerHeight - watchCallDock.offsetHeight - 8, e.clientY - offY));
      watchCallDock.style.left = `${x}px`;
      watchCallDock.style.top = `${y}px`;
      watchCallDock.style.right = 'auto';
      watchCallDock.style.bottom = 'auto';
    });
    document.addEventListener('mouseup', () => { dragging = false; });
  })();

  document.getElementById('btn-wt-pip-size')?.addEventListener('click', () => {
    const order = ['sm', 'md', 'lg'];
    watchState.pipSize = order[(order.indexOf(watchState.pipSize) + 1) % order.length];
    positionWatchCallDock();
  });

  setInterval(() => {
    if (callState.pc && state.activeTab === 'watch') {
      const t = document.getElementById('call-timer')?.textContent;
      const el = document.getElementById('watch-call-timer');
      if (t && el) el.textContent = t;
    }
    updateTitlebarLivePill();
  }, 1000);

  document.getElementById('btn-watch-call-whisper')?.addEventListener('click', () => {
    document.getElementById('btn-call-whisper')?.click();
    setTimeout(syncWatchCallDock, 200);
  });
  document.getElementById('btn-watch-call-mute')?.addEventListener('click', () => {
    document.getElementById('btn-call-mute')?.click();
    syncWatchCallDock();
    updateTitlebarLivePill();
    if (typeof updateWatchUiState === 'function') updateWatchUiState();
  });
  document.getElementById('btn-watch-call-cam')?.addEventListener('click', () => {
    document.getElementById('btn-call-cam')?.click();
    setTimeout(syncWatchCallDock, 250);
  });
  document.getElementById('btn-watch-call-end')?.addEventListener('click', () => cleanupCall(true));
  document.getElementById('btn-watch-start-voice')?.addEventListener('click', () => startOutgoingCall('voice'));
  document.getElementById('btn-watch-start-video')?.addEventListener('click', () => startOutgoingCall('video'));

  document.getElementById('btn-watch-rail-toggle')?.addEventListener('click', () => {
    watchState.railOpen = !watchState.railOpen;
    applyWatchRailState();
  });
  document.getElementById('btn-wt-fs-rail')?.addEventListener('click', () => {
    watchState.railOpen = !watchState.railOpen;
    applyWatchRailState();
  });
  document.querySelectorAll('.wt-rail-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      watchState.railTab = btn.dataset.wtTab || 'whispers';
      watchState.railOpen = true;
      applyWatchRailState();
    });
  });

  // Compact Options Menu popover
  const wtMenuPop = document.getElementById('wt-menu-popover');
  document.getElementById('btn-watch-menu')?.addEventListener('click', (e) => {
    e.stopPropagation();
    wtMenuPop?.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.wt-menu-wrap')) wtMenuPop?.classList.remove('open');
  });
  document.getElementById('btn-watch-ambilight')?.addEventListener('click', () => {
    watchState.ambilight = !watchState.ambilight;
    updateWatchUiState();
    wtMenuPop?.classList.remove('open');
  });
  document.getElementById('btn-watch-lights')?.addEventListener('click', (e) => {
    const off = document.body.classList.toggle('watch-lights-off');
    e.currentTarget.innerHTML = `${uiIcon(off ? 'sun' : 'moon', 13)} ${off ? 'Lights On' : 'Dim Lights'}`;
    wtMenuPop?.classList.remove('open');
  });
  document.getElementById('btn-watch-sleep')?.addEventListener('click', () => {
    wtMenuPop?.classList.remove('open');
    openSleepTimerModal();
  });
  document.getElementById('btn-music-sleep')?.addEventListener('click', openSleepTimerModal);

  // Global Join Banner controls
  document.getElementById('btn-wt-join-banner')?.addEventListener('click', () => {
    watchState.partnerJoinDismissed = true;
    switchTab('watch');
    watchVideo.muted = false;
    watchVideo.play().catch(() => {});
    updateWatchUiState();
  });
  document.getElementById('btn-wt-join-dismiss')?.addEventListener('click', () => {
    watchState.partnerJoinDismissed = true;
    updateWatchJoinBanner();
  });
  document.getElementById('btn-wt-lobby-join')?.addEventListener('click', () => {
    watchVideo.muted = false;
    watchVideo.play().catch(() => {});
    updateWatchUiState();
  });

  // Safe no-op for legacy clients sending watch_sync
  function handleIncomingWatchSync() {}

  watchVideo.addEventListener('volumechange', updateWatchUiState);
  watchVideo.addEventListener('dblclick', () => toggleWatchFullscreen());

  document.getElementById('btn-watch-mute')?.addEventListener('click', () => {
    watchVideo.muted = !watchVideo.muted;
    updateWatchUiState();
  });
  document.getElementById('watch-vol')?.addEventListener('input', (e) => {
    watchVideo.muted = false;
    watchVideo.volume = Math.max(0, Math.min(1, Number(e.target.value) / 100));
    updateWatchUiState();
  });
  document.getElementById('btn-watch-fit')?.addEventListener('click', (e) => {
    const filled = watchVideo.classList.toggle('zoom-fill');
    e.currentTarget.textContent = filled ? 'Zoom' : 'Fit';
  });

  // Keyboard shortcuts (M = Mute Stream, F = Fullscreen)
  document.addEventListener('keydown', (e) => {
    if (state.activeTab !== 'watch') return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.code === 'KeyM' && (watchState.isStreamingHost || watchState.isReceivingStream)) {
      watchVideo.muted = !watchVideo.muted;
      updateWatchUiState();
      showWatchOsd(watchVideo.muted ? 'volume-x' : 'volume-2', watchVideo.muted ? 'Stream Muted' : 'Stream Unmuted');
    } else if (e.code === 'KeyF') {
      toggleWatchFullscreen();
    } else if (e.code === 'Escape' && isWatchCinemaFullscreen()) {
      toggleWatchFullscreen(false);
    }
  });

  function spawnWatchReaction(emoji) {
    const layer = document.getElementById('watch-reactions-layer');
    if (!layer) return;
    const span = document.createElement('span');
    span.className = 'watch-float-emoji';
    span.textContent = emoji;
    span.style.left = `${14 + Math.random() * 72}%`;
    layer.appendChild(span);
    setTimeout(() => span.remove(), 2500);
  }

  document.querySelectorAll('[data-watch-react]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const emoji = btn.getAttribute('data-watch-react');
      if (!emoji) return;
      spawnWatchReaction(emoji);
      if (hasPartnerRoute()) {
        sendPartnerSignal({ type: 'watch_reaction', emoji, fromName: getActivePerson().name });
      }
    });
  });

  function showWatchFsBubble(fromName, text) {
    const container = document.getElementById('watch-fs-bubbles');
    if (!container) return;
    const bubble = document.createElement('div');
    bubble.className = 'wt-fs-bubble';
    bubble.innerHTML = `<span style="color:var(--sakura);font-weight:700;">${escapeHtml(fromName)}:</span> ${escapeHtml(text)}`;
    container.appendChild(bubble);
    while (container.children.length > 3) container.removeChild(container.firstChild);
    setTimeout(() => bubble.remove(), 6000);
  }

  function appendWatchWhisper(fromName, text, isSelf) {
    const feed = document.getElementById('watch-whisper-feed');
    if (feed) {
      const row = document.createElement('div');
      row.style.cssText = 'font-size:12.5px;padding:5px 8px;border-radius:8px;margin-bottom:4px;word-break:break-word;' +
        (isSelf ? 'background:rgba(244,154,194,0.18);text-align:right;' : 'background:rgba(255,255,255,0.06);');
      row.innerHTML = `<span style="color:var(--sakura);font-weight:700;">${escapeHtml(fromName)}:</span> ${escapeHtml(text)}`;
      feed.appendChild(row);
      while (feed.children.length > 80) feed.removeChild(feed.firstChild);
      feed.scrollTop = feed.scrollHeight;
    }
    if (!isSelf && (!watchState.railOpen || watchState.railTab !== 'whispers')) {
      watchState.unreadWhispers++;
      applyWatchRailState();
      if (state.activeTab === 'watch') showWatchFsBubble(fromName, text);
    }
  }

  (() => {
    const feed = document.getElementById('chat-feed');
    const jumpBtn = document.getElementById('btn-chat-jump-bottom');
    if (!feed || !jumpBtn) return;
    feed.addEventListener('scroll', () => {
      const dist = feed.scrollHeight - feed.scrollTop - feed.clientHeight;
      jumpBtn.classList.toggle('show', dist > 90);
    });
    jumpBtn.addEventListener('click', () => {
      feed.scrollTo({ top: feed.scrollHeight, behavior: 'smooth' });
      jumpBtn.classList.remove('show');
    });
  })();

  document.getElementById('watch-whisper-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('watch-whisper-input');
    const text = (input?.value || '').trim();
    if (!text) return;
    input.value = '';
    const me = getActivePerson().name;
    appendWatchWhisper(me, text, true);
    if (hasPartnerRoute()) {
      sendPartnerSignal({ type: 'watch_whisper', text, fromName: me });
    }
  });

  function isWatchCinemaFullscreen() {
    return Boolean(
      document.body.classList.contains('watch-cinema-fs') ||
      document.fullscreenElement === watchShell ||
      watchShell?.classList.contains('cinema-fs')
    );
  }

  function updateFullscreenButtons() {
    const isFs = isWatchCinemaFullscreen();
    const btnMain = document.getElementById('btn-watch-full');
    const btnHud = document.getElementById('btn-watch-hud-full');
    if (btnMain) btnMain.innerHTML = `${uiIcon(isFs ? 'minimize-2' : 'maximize-2', 13)} ${isFs ? 'Exit Fullscreen' : 'Fullscreen (F)'}`;
    if (btnHud) btnHud.innerHTML = uiIcon(isFs ? 'minimize-2' : 'maximize-2', 14);
    if (!isFs && watchShell) {
      clearTimeout(watchState.idleTimer);
      watchShell.classList.remove('cinema-idle');
    }
    positionWatchCallDock();
  }

  function kickCinemaIdleTimer() {
    if (!watchShell) return;
    watchShell.classList.remove('cinema-idle');
    clearTimeout(watchState.idleTimer);
    if (isWatchCinemaFullscreen() && (watchState.isStreamingHost || watchState.isReceivingStream)) {
      watchState.idleTimer = setTimeout(() => {
        if (isWatchCinemaFullscreen()) watchShell.classList.add('cinema-idle');
      }, 2800);
    }
  }

  async function toggleWatchFullscreen(forceState = null) {
    if (!watchShell) return;
    const enter = forceState !== null ? Boolean(forceState) : !isWatchCinemaFullscreen();
    wtMenuPop?.classList.remove('open');
    document.body.classList.toggle('watch-cinema-fs', enter);
    watchShell.classList.toggle('cinema-fs', enter);
    if (window.usApi?.setWindowFullscreen) {
      try { await window.usApi.setWindowFullscreen(enter); } catch {}
    } else {
      try {
        if (enter && document.fullscreenElement !== watchShell) await watchShell.requestFullscreen();
        else if (!enter && document.fullscreenElement) await document.exitFullscreen();
      } catch {}
    }
    updateFullscreenButtons();
    kickCinemaIdleTimer();
  }

  document.getElementById('btn-watch-full')?.addEventListener('click', () => toggleWatchFullscreen());
  document.getElementById('btn-watch-hud-full')?.addEventListener('click', () => toggleWatchFullscreen());
  document.getElementById('watch-fs-exit-btn')?.addEventListener('click', () => toggleWatchFullscreen(false));
  document.addEventListener('fullscreenchange', updateFullscreenButtons);
  watchShell?.addEventListener('mousemove', kickCinemaIdleTimer);
  watchShell?.addEventListener('mousedown', kickCinemaIdleTimer);

  // Live Stats Polling (~2s while actively streaming)
  function stopWatchStatsPolling() {
    clearInterval(watchState.statsTimer);
    watchState.statsTimer = null;
    const el = document.getElementById('watch-fs-stats');
    if (el) el.style.display = 'none';
  }

  function startWatchStatsPolling() {
    stopWatchStatsPolling();
    watchState.statsTimer = setInterval(async () => {
      if (!watchState.streamPc || (!watchState.isStreamingHost && !watchState.isReceivingStream)) return;
      try {
        const stats = await watchState.streamPc.getStats();
        let h = 0, fps = 0, rttMs = null;
        stats.forEach((rep) => {
          if (rep.type === (watchState.isStreamingHost ? 'outbound-rtp' : 'inbound-rtp') && rep.kind === 'video') {
            h = rep.frameHeight || h;
            fps = rep.framesPerSecond ? Math.round(rep.framesPerSecond) : fps;
          }
          if (rep.type === 'candidate-pair' && rep.state === 'succeeded' && Number.isFinite(rep.currentRoundTripTime)) {
            rttMs = Math.round(rep.currentRoundTripTime * 1000);
          }
        });
        const parts = [];
        if (h) parts.push(`${h}p`);
        if (fps) parts.push(`${fps}fps`);
        if (rttMs !== null) parts.push(`${rttMs}ms`);
        const summary = parts.join(' • ');
        const el = document.getElementById('watch-fs-stats');
        if (el && summary) {
          el.textContent = summary;
          el.style.display = 'inline-flex';
        }
        if (summary && !watchState.streamPaused) {
          setWatchStatusText(null, `${watchState.isStreamingHost ? 'LIVE' : 'Watching'} • ${summary}`);
        }
      } catch {}
    }, 2000);
  }

  function toggleHostStreamPause() {
    if (!watchState.isStreamingHost || !watchState.localStream) return;
    watchState.streamPaused = !watchState.streamPaused;
    watchState.localStream.getTracks().forEach((tr) => { tr.enabled = !watchState.streamPaused; });
    showWatchOsd(watchState.streamPaused ? 'pause' : 'play', watchState.streamPaused ? 'Stream Paused' : 'Stream Resumed');
    setWatchStatusText(null, watchState.streamPaused ? 'Paused' : 'LIVE');
    if (hasPartnerRoute()) {
      sendPartnerSignal({ type: 'watch_stream_meta', paused: watchState.streamPaused, sourceName: watchState.streamSourceName });
    }
    updateWatchUiState();
  }

  document.getElementById('btn-watch-pause-share')?.addEventListener('click', toggleHostStreamPause);
  document.getElementById('btn-wt-hud-pause')?.addEventListener('click', toggleHostStreamPause);
  document.getElementById('btn-watch-resume-overlay')?.addEventListener('click', toggleHostStreamPause);

  function handleIncomingWatchMeta(payload) {
    if (payload.paused !== undefined) {
      watchState.streamPaused = Boolean(payload.paused);
    }
    if (payload.sourceName) {
      watchState.streamSourceName = payload.sourceName;
      setWatchStatusText(payload.sourceName, watchState.streamPaused ? 'Paused by Host' : 'LIVE');
    }
    updateWatchUiState();
  }

  // Discord-Style Go Live Picker Modal (Screens / Windows + Quality + FPS + Share Audio)
  async function openGoLiveModal(isSwitchMode = false) {
    if (!hasPartnerRoute()) {
      showToast('Pair your Couple Room or Network link in Settings first', 'error');
      return;
    }
    const sources = await window.usApi.listDisplaySources();
    if (!sources.length) {
      showToast('No open windows or screens found to share', 'error');
      return;
    }
    let activeFilter = 'window';
    if (!sources.some((s) => s.kind === 'window')) activeFilter = 'screen';
    let pickedSource = sources.find((s) => s.kind === activeFilter) || sources[0];

    const renderPickerModal = () => {
      const filtered = sources.filter((s) => s.kind === activeFilter);
      openModal(`
        <div class="card-header">
          <div class="card-title">${uiIcon('monitor-up', 16)} ${isSwitchMode ? 'Switch Shared Window' : 'Go Live — Screen Share'}</div>
          <button class="btn btn-sm" id="modal-close-btn">✕</button>
        </div>
        <div class="gl-tabs">
          <button type="button" class="pill-btn ${activeFilter === 'window' ? 'active' : ''}" data-gl-tab="window">Windows &amp; Apps (${sources.filter((s) => s.kind === 'window').length})</button>
          <button type="button" class="pill-btn ${activeFilter === 'screen' ? 'active' : ''}" data-gl-tab="screen">Screens (${sources.filter((s) => s.kind === 'screen').length})</button>
        </div>
        <div class="gl-source-grid">
          ${filtered.map((s) => `
            <button type="button" class="gl-source-card ${pickedSource?.id === s.id ? 'selected' : ''}" data-gl-pick="${escapeHtml(s.id)}">
              ${s.thumb ? `<img src="${escapeHtml(s.thumb)}" style="width:100%;height:112px;object-fit:cover;border-radius:7px;background:#09090f;" alt="" />` : '<div style="width:100%;height:112px;border-radius:7px;background:#09090f;display:grid;place-items:center;" class="muted">No preview</div>'}
              <div style="display:flex;align-items:center;gap:6px;min-width:0;">
                ${s.icon ? `<img src="${escapeHtml(s.icon)}" style="width:15px;height:15px;flex-shrink:0;" alt="" />` : ''}
                <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(s.name)}</span>
              </div>
            </button>
          `).join('') || '<div class="muted" style="grid-column:1/-1;padding:18px;text-align:center;">No sources in this category.</div>'}
        </div>
        <div class="gl-settings-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <select id="gl-res" class="select" style="width:105px;padding:5px 8px;font-size:12px;">
              <option value="720p" ${watchState.resolution === '720p' ? 'selected' : ''}>720p HD</option>
              <option value="1080p" ${watchState.resolution === '1080p' ? 'selected' : ''}>1080p Full</option>
              <option value="source" ${watchState.resolution === 'source' ? 'selected' : ''}>Source</option>
            </select>
            <select id="gl-fps" class="select" style="width:88px;padding:5px 8px;font-size:12px;">
              <option value="30" ${watchState.fps === 30 ? 'selected' : ''}>30 fps</option>
              <option value="60" ${watchState.fps === 60 ? 'selected' : ''}>60 fps</option>
            </select>
            <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;" title="Uses Windows system audio — wear headphones during calls to prevent voice echo">
              <input type="checkbox" id="gl-audio" ${watchState.shareAudio ? 'checked' : ''} />
              <span>Share Audio</span>
            </label>
          </div>
          <button type="button" id="btn-gl-start" class="btn btn-primary" ${pickedSource ? '' : 'disabled'}>${uiIcon('radio', 13)} ${isSwitchMode ? 'Switch Stream' : 'Go Live'}</button>
        </div>
        <div class="muted" style="font-size:10.5px;margin-top:6px;">Tip: Electron shares Windows system audio — keep headphones on or toggle Share Audio off to avoid echoing call voices.</div>
      `, '680px');

      document.getElementById('modal-close-btn').onclick = closeModal;
      modalBox.querySelectorAll('[data-gl-tab]').forEach((tab) => {
        tab.onclick = () => {
          activeFilter = tab.dataset.glTab;
          const first = sources.find((s) => s.kind === activeFilter);
          if (first) pickedSource = first;
          renderPickerModal();
        };
      });
      modalBox.querySelectorAll('[data-gl-pick]').forEach((card) => {
        card.onclick = () => {
          pickedSource = sources.find((s) => s.id === card.dataset.glPick) || pickedSource;
          modalBox.querySelectorAll('.gl-source-card').forEach((n) => n.classList.toggle('selected', n.dataset.glPick === pickedSource?.id));
        };
      });
      document.getElementById('btn-gl-start')?.addEventListener('click', async () => {
        if (!pickedSource) return;
        const res = document.getElementById('gl-res')?.value || '1080p';
        const fps = Number(document.getElementById('gl-fps')?.value || 60);
        const shareAudio = Boolean(document.getElementById('gl-audio')?.checked);
        watchState.resolution = res;
        watchState.fps = fps;
        watchState.shareAudio = shareAudio;
        closeModal();
        await startOrSwitchGoLive(pickedSource, res, fps, shareAudio, isSwitchMode);
      });
    };
    renderPickerModal();
  }

  async function startOrSwitchGoLive(source, res, fps, shareAudio, isSwitchMode) {
    try {
      await window.usApi.setDisplaySource({ sourceId: source.id, shareAudio });
      const newStream = await navigator.mediaDevices.getDisplayMedia(getWatchConstraints(res, fps, shareAudio));
      const vTrack = newStream.getVideoTracks()[0];
      if (!vTrack) throw new Error('No video track captured');
      vTrack.contentHint = 'motion';
      vTrack.onended = () => stopWatchStream(true);

      if (isSwitchMode && watchState.isStreamingHost && watchState.streamPc) {
        const oldStream = watchState.localStream;
        const vSender = watchState.streamPc.getSenders().find((s) => s.track && s.track.kind === 'video');
        if (vSender) await vSender.replaceTrack(vTrack);
        const aTrack = newStream.getAudioTracks()[0] || null;
        const aSender = watchState.streamPc.getSenders().find((s) => s.track && s.track.kind === 'audio');
        if (aSender && aTrack) await aSender.replaceTrack(aTrack);
        else if (aSender && !aTrack) await aSender.replaceTrack(null);
        await tuneWatchVideoSender(watchState.streamPc, res, fps);
        watchState.localStream = newStream;
        watchState.streamPaused = false;
        watchState.streamSourceName = source.name;
        watchVideo.srcObject = newStream;
        watchVideo.muted = true;
        watchVideo.play().catch(() => {});
        if (oldStream) oldStream.getTracks().forEach((t) => t.stop());
        sendPartnerSignal({ type: 'watch_stream_meta', paused: false, sourceName: source.name });
        try {
        const prev = JSON.parse(localStorage.getItem('wt-recent-apps') || '[]').filter((n) => n !== source.name);
        localStorage.setItem('wt-recent-apps', JSON.stringify([source.name, ...prev].slice(0, 2)));
      } catch {}
      setWatchStatusText(source.name, `LIVE • ${res === 'source' ? 'Source' : res} • ${fps}fps`);
        updateWatchUiState();
        showToast(`Switched stream to ${source.name}`);
        return;
      }

      stopWatchStream(false);
      const pc = new RTCPeerConnection({ iceServers: buildIceServers() });
      watchState.streamPc = pc;
      watchState.localStream = newStream;
      watchState.isStreamingHost = true;
      watchState.streamPaused = false;
      watchState.streamSourceName = source.name;

      watchVideo.src = '';
      watchVideo.srcObject = newStream;
      watchVideo.muted = true; // prevent local echo of own shared window
      watchVideo.play().catch(() => {});

      pc.onicecandidate = (e) => {
        if (e.candidate) {
          sendPartnerSignal({ type: 'watch_ice', candidate: e.candidate.toJSON() });
        }
      };
      newStream.getTracks().forEach((tr) => pc.addTrack(tr, newStream));
      await tuneWatchVideoSender(pc, res, fps);

      const rawOffer = await pc.createOffer();
      const offer = { type: rawOffer.type, sdp: boostWatchOpusSdp(rawOffer.sdp) };
      await pc.setLocalDescription(offer);

      const resp = await sendPartnerSignal({
        type: 'watch_offer',
        sdp: offer,
        sourceName: source.name,
        resolution: res,
        fps,
        fromName: getActivePerson().name
      });
      if (resp && resp.ok === false) {
        showToast(`Could not reach partner (${resp.error || 'offline'})`, 'error');
        stopWatchStream(false);
        return;
      }
      try {
        const prev = JSON.parse(localStorage.getItem('wt-recent-apps') || '[]').filter((n) => n !== source.name);
        localStorage.setItem('wt-recent-apps', JSON.stringify([source.name, ...prev].slice(0, 2)));
      } catch {}
      setWatchStatusText(source.name, `LIVE • ${res === 'source' ? 'Source' : res} • ${fps}fps`);
      startWatchStatsPolling();
      updateWatchUiState();
      showToast(`🔴 Live! Sharing "${source.name}"`);
    } catch (err) {
      showToast(`Go Live failed: ${err.message}`, 'error');
      if (!isSwitchMode) stopWatchStream(false);
    }
  }

  document.getElementById('btn-watch-go-live')?.addEventListener('click', () => openGoLiveModal(false));
  document.getElementById('btn-watch-hero-live')?.addEventListener('click', () => openGoLiveModal(false));
  document.getElementById('btn-watch-switch-win')?.addEventListener('click', () => openGoLiveModal(true));
  document.getElementById('btn-wt-hud-switch')?.addEventListener('click', () => openGoLiveModal(true));

  function stopWatchStream(notifyRemote = false) {
    if (notifyRemote && hasPartnerRoute()) {
      sendPartnerSignal({ type: 'watch_stop' });
    }
    stopWatchStatsPolling();
    if (watchState.streamPc) {
      try { watchState.streamPc.close(); } catch {}
      watchState.streamPc = null;
    }
    if (watchState.localStream) {
      try { watchState.localStream.getTracks().forEach((t) => t.stop()); } catch {}
      watchState.localStream = null;
    }
    if (watchState.isStreamingHost || watchState.isReceivingStream) {
      watchVideo.srcObject = null;
      watchVideo.muted = false;
    }
    watchState.isStreamingHost = false;
    watchState.isReceivingStream = false;
    watchState.streamPaused = false;
    watchState.streamSourceName = '';
    watchState.partnerName = '';
    watchState.partnerJoinDismissed = false;
    setWatchStatusText('Share any screen, tab, or app live', 'Not live');
    updateWatchUiState();
  }

  document.getElementById('btn-watch-stop-stream')?.addEventListener('click', () => stopWatchStream(true));

  // Cinema Ambilight edge glow sampler (~7fps while actively streaming)
  (() => {
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 16;
    sampleCanvas.height = 9;
    const sctx = sampleCanvas.getContext('2d', { willReadFrequently: true });
    setInterval(() => {
      if (!watchState.ambilight || state.activeTab !== 'watch' || watchVideo.paused || watchVideo.ended || watchVideo.readyState < 2) return;
      const box = document.getElementById('watch-video-box');
      if (!box) return;
      try {
        sctx.drawImage(watchVideo, 0, 0, 16, 9);
        const px = sctx.getImageData(0, 0, 16, 9).data;
        let r = 0, g = 0, b = 0, n = 0;
        for (let i = 0; i < px.length; i += 16) {
          r += px[i]; g += px[i + 1]; b += px[i + 2]; n++;
        }
        if (n > 0) box.style.setProperty('--ambilight-rgb', `${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)}`);
      } catch {}
    }, 150);
  })();

  async function handleIncomingWatchOffer(payload, senderIp) {
    try {
      stopWatchStream(false);
      const pc = new RTCPeerConnection({ iceServers: buildIceServers() });
      watchState.streamPc = pc;
      watchState.isReceivingStream = true;
      watchState.remoteStream = new MediaStream();
      watchState.partnerName = payload.fromName || 'Partner';
      watchState.streamSourceName = payload.sourceName || 'Live Stream';
      watchState.streamPaused = false;
      watchState.partnerJoinDismissed = false;

      pc.onicecandidate = (e) => {
        if (e.candidate) {
          sendPartnerSignal({ type: 'watch_ice', candidate: e.candidate.toJSON() });
        }
      };
      pc.ontrack = (e) => {
        watchState.remoteStream.addTrack(e.track);
        watchVideo.src = '';
        watchVideo.srcObject = watchState.remoteStream;
        watchVideo.muted = state.activeTab !== 'watch';
        watchVideo.play().catch(() => {});
        updateWatchUiState();
      };

      await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
      const rawAnswer = await pc.createAnswer();
      const answer = { type: rawAnswer.type, sdp: boostWatchOpusSdp(rawAnswer.sdp) };
      await pc.setLocalDescription(answer);
      await sendPartnerSignal({ type: 'watch_answer', sdp: answer });

      setWatchStatusText(watchState.streamSourceName, `Watching ${watchState.partnerName}`);
      startWatchStatsPolling();
      updateWatchUiState();
      if (state.activeTab !== 'watch') {
        playChime();
        showToast(`🔴 ${watchState.partnerName} went Live — click Watch Stream!`);
      }
    } catch (err) {
      showToast(`Stream connect failed: ${err.message}`, 'error');
    }
  }

  async function handleIncomingWatchAnswer(payload) {
    if (watchState.streamPc && payload.sdp) {
      await watchState.streamPc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
    }
  }

  async function handleIncomingWatchIce(payload) {
    if (watchState.streamPc && payload.candidate) {
      try {
        await watchState.streamPc.addIceCandidate(new RTCIceCandidate(payload.candidate));
      } catch {}
    }
  }

  applyWatchRailState();
  updateWatchUiState();

  // --- Music (Ad-Free YouTube Music + Local MP3s + Shared Queue + Listen Together + Call Ducking) ---
  let ytmPollTimer = null;
  let lastRemoteMusicSyncAt = 0;

  function formatAudioClock(sec) {
    const s = Math.max(0, Math.floor(Number(sec || 0)));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, '0')}`;
  }

  function getMusicSourceBadge(rawUrl) {
    const u = String(rawUrl || '').trim();
    if (u.startsWith('usmedia://') || /\.(mp3|wav|m4a|ogg|flac|aac|opus)(\?|$)/i.test(u)) return 'Local MP3';
    if (/music\.youtube\.com/i.test(u)) return 'YouTube Music';
    if (/youtube\.com|youtu\.be/i.test(u)) return 'YouTube Music';
    return 'Music';
  }

  function normalizeToYtmUrl(input) {
    const raw = String(input || '').trim();
    if (!raw) return 'https://music.youtube.com/';
    try {
      const u = new URL(raw);
      if (u.hostname.includes('youtube.com') || u.hostname.includes('youtu.be')) {
        const listId = u.searchParams.get('list');
        let vidId = u.searchParams.get('v');
        if (!vidId && u.hostname.includes('youtu.be')) vidId = u.pathname.replace('/', '').split('/')[0];
        else if (!vidId && u.pathname.includes('/shorts/')) vidId = u.pathname.split('/shorts/')[1]?.split('/')[0];
        if (vidId) return `https://music.youtube.com/watch?v=${encodeURIComponent(vidId)}${listId ? '&list=' + encodeURIComponent(listId) : ''}`;
        if (listId) return `https://music.youtube.com/playlist?list=${encodeURIComponent(listId)}`;
        return raw.replace(/^(https?:\/\/)(?:www\.|m\.)?youtube\.com/i, '$1music.youtube.com');
      }
      return raw;
    } catch {
      return `https://music.youtube.com/search?q=${encodeURIComponent(raw)}`;
    }
  }

  function getEffectiveMusicVolume(sleepScale = 1) {
    const base = Number(state.musicVolume ?? 0.85);
    const duckEnabled = state.config?.musicCallDucking !== false;
    const inCall = Boolean(callState?.pc || callState?.incomingOffer);
    const duckFactor = duckEnabled && inCall ? 0.2 : 1;
    return Math.max(0, Math.min(1, base * duckFactor * sleepScale));
  }

  function applyEffectiveMusicVolume(sleepScale = 1) {
    const vol = getEffectiveMusicVolume(sleepScale);
    const audioEl = document.getElementById('local-mp3-audio');
    if (audioEl) audioEl.volume = vol;
    const wv = document.getElementById('ytm-webview');
    if (wv && typeof wv.executeJavaScript === 'function') {
      wv.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v && !window.__twAdMuted) v.volume = ${vol.toFixed(3)}; })()`, true).catch(() => {});
    }
  }

  function pauseAllMusicPlayback() {
    const audioEl = document.getElementById('local-mp3-audio');
    if (audioEl && !audioEl.paused) audioEl.pause();
    const wv = document.getElementById('ytm-webview');
    if (wv && typeof wv.executeJavaScript === 'function') {
      wv.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v && !v.paused) v.pause(); })()`, true).catch(() => {});
    }
    musicLiveState.playing = false;
    musicLiveState.paused = true;
    renderRightCompanionRail();
    updateTitlebarLivePill();
  }

  function emitListenTogetherSync(action, extra = {}) {
    if (!state.musicListenTogether || !hasPartnerRoute()) return;
    if (Date.now() - lastRemoteMusicSyncAt < 900) return;
    const tracks = state.data?.music || [];
    const active = tracks.find((t) => t.id === state.activeMusicTrackId) || state.tempMusicTrack;
    sendPartnerSignal({
      type: 'music_sync',
      action,
      title: extra.title || musicLiveState.title || active?.title || 'Music',
      url: extra.url || musicLiveState.url || active?.url || '',
      currentTime: extra.currentTime ?? musicLiveState.currentTime ?? 0,
      playing: extra.playing ?? musicLiveState.playing,
      fromName: getActivePerson().name
    });
  }

  function ensureYtmWebviewMounted(initialUrl = 'https://music.youtube.com/') {
    const stage = document.getElementById('music-player-stage');
    if (!stage) return null;
    let wv = document.getElementById('ytm-webview');
    if (!wv) {
      stage.innerHTML = `<webview id="ytm-webview" src="${escapeHtml(initialUrl)}" httpreferrer="https://music.youtube.com/" partition="persist:twogether-music" allowpopups style="width:100%;height:420px;border-radius:12px;overflow:hidden;background:#09090e;display:flex;border:1px solid var(--border-hairline);"></webview>`;
      wv = document.getElementById('ytm-webview');
      wv.addEventListener('dom-ready', () => {
        // Hide upgrade nags & ad promos cleanly inside YouTube Music
        wv.insertCSS(`
          ytmusic-mealbar-promo-renderer,
          ytmusic-upsell-dialog-renderer,
          tp-yt-paper-dialog:has(ytmusic-upsell-dialog-renderer),
          ytmusic-tastebuilder-shelf-renderer,
          .ytp-ad-overlay-container,
          .ytp-ad-player-overlay { display: none !important; }
        `).catch(() => {});
        // Inject lightweight ad-skipper + volume guard
        wv.executeJavaScript(`
          (() => {
            if (window.__twAdGuardInstalled) return;
            window.__twAdGuardInstalled = true;
            setInterval(() => {
              const mp = document.getElementById('movie_player');
              const v = document.querySelector('video');
              if (!v) return;
              const isAd = Boolean(mp && (mp.classList.contains('ad-showing') || mp.classList.contains('ad-interrupting')));
              if (isAd) {
                window.__twAdMuted = true;
                v.muted = true;
                if (isFinite(v.duration) && v.duration > 0 && v.currentTime < v.duration - 0.3) {
                  try { v.currentTime = v.duration; } catch {}
                }
                const skip = document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button-modern, .ytp-ad-skip-button');
                if (skip) skip.click();
              } else if (window.__twAdMuted) {
                window.__twAdMuted = false;
                v.muted = false;
              }
            }, 350);
          })();
        `, true).catch(() => {});
      });
    }
    if (!ytmPollTimer) {
      ytmPollTimer = setInterval(async () => {
        const activeWv = document.getElementById('ytm-webview');
        const audioEl = document.getElementById('local-mp3-audio');
        if (audioEl && !audioEl.paused) return; // Local MP3 currently owns live state
        if (!activeWv || typeof activeWv.executeJavaScript !== 'function' || activeWv.style.display === 'none') return;
        try {
          const info = await activeWv.executeJavaScript(`
            (() => {
              const v = document.querySelector('video');
              const bar = document.querySelector('ytmusic-player-bar');
              const titleEl = bar?.querySelector('.title.ytmusic-player-bar');
              const subEl = bar?.querySelector('.subtitle.ytmusic-player-bar, .byline.ytmusic-player-bar');
              const imgEl = bar?.querySelector('img.image');
              const ms = navigator.mediaSession?.metadata;
              return {
                title: (ms?.title || titleEl?.textContent || '').trim(),
                artist: (ms?.artist || subEl?.textContent || '').trim(),
                art: (ms?.artwork?.[0]?.src || imgEl?.src || '').trim(),
                playing: Boolean(v && !v.paused && !v.ended),
                currentTime: Number(v?.currentTime || 0),
                duration: Number(v?.duration || 0),
                url: location.href
              };
            })()
          `, true);
          if (info && (info.title || info.playing)) {
            const changed =
              musicLiveState.title !== info.title ||
              musicLiveState.playing !== info.playing ||
              Math.abs((musicLiveState.currentTime || 0) - info.currentTime) > 1.5;
            musicLiveState = {
              source: 'ytm',
              title: info.title || musicLiveState.title,
              artist: info.artist || 'YouTube Music',
              art: info.art || '',
              playing: info.playing,
              paused: !info.playing,
              currentTime: info.currentTime,
              duration: info.duration,
              url: info.url
            };
            applyEffectiveMusicVolume();
            if (changed) {
              renderRightCompanionRail();
              updateTitlebarLivePill();
            } else {
              const pFill = document.getElementById('rc-progress-fill');
              const tCur = document.getElementById('rc-time-cur');
              const tDur = document.getElementById('rc-time-dur');
              if (pFill && info.duration > 0) pFill.style.width = `${Math.min(100, Math.round((info.currentTime / info.duration) * 100))}%`;
              if (tCur) tCur.textContent = formatAudioClock(info.currentTime);
              if (tDur) tDur.textContent = formatAudioClock(info.duration);
            }
          }
        } catch {}
      }, 1000);
    }
    return wv;
  }

  function playTrackItem(track, { broadcast = true } = {}) {
    if (!track) return;
    const isMp3 = getMusicSourceBadge(track.url) === 'Local MP3';
    const audioEl = document.getElementById('local-mp3-audio');
    const wv = ensureYtmWebviewMounted();
    state.activeMusicTrackId = track.id === 'sync' ? null : track.id;
    state.tempMusicTrack = track.id === 'sync' ? track : null;

    if (isMp3 && audioEl) {
      if (wv) {
        wv.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v && !v.paused) v.pause(); })()`, true).catch(() => {});
      }
      if (audioEl.src !== track.url) audioEl.src = track.url;
      applyEffectiveMusicVolume();
      audioEl.play().catch(() => {});
      musicLiveState = {
        source: 'mp3',
        title: track.title || 'Local MP3',
        artist: track.folder || 'Local MP3',
        art: '',
        playing: true,
        paused: false,
        currentTime: audioEl.currentTime || 0,
        duration: audioEl.duration || 0,
        url: track.url
      };
    } else if (wv) {
      if (audioEl && !audioEl.paused) audioEl.pause();
      const targetUrl = normalizeToYtmUrl(track.url);
      if (wv.getAttribute('src') !== targetUrl && wv.src !== targetUrl) {
        try { wv.loadURL(targetUrl); } catch { wv.src = targetUrl; }
      } else {
        wv.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v && v.paused) v.play(); })()`, true).catch(() => {});
      }
      musicLiveState = {
        source: 'ytm',
        title: track.title || 'YouTube Music',
        artist: 'YouTube Music',
        art: '',
        playing: true,
        paused: false,
        currentTime: 0,
        duration: 0,
        url: targetUrl
      };
    }
    if (broadcast) emitListenTogetherSync('load', { title: track.title, url: track.url, currentTime: 0, playing: true });
    renderMusicAndAmbience();
    updateTitlebarLivePill();
  }

  function addToMusicQueue(track, { broadcast = true } = {}) {
    if (!track) return;
    state.musicQueue = Array.isArray(state.musicQueue) ? state.musicQueue : [];
    state.musicQueue.push({
      id: track.id || makeId(),
      title: track.title || 'Track',
      url: track.url,
      addedBy: getActivePerson().name
    });
    if (broadcast && hasPartnerRoute()) {
      sendPartnerSignal({ type: 'music_queue_sync', queue: state.musicQueue });
    }
    renderMusicAndAmbience();
    showToast(`Added "${track.title}" to Up Next`);
  }

  function playNextInQueueOrLibrary(dir = 1) {
    state.musicQueue = Array.isArray(state.musicQueue) ? state.musicQueue : [];
    if (dir > 0 && state.musicQueue.length > 0) {
      const nextTrack = state.musicQueue.shift();
      if (hasPartnerRoute()) sendPartnerSignal({ type: 'music_queue_sync', queue: state.musicQueue });
      playTrackItem(nextTrack);
      return;
    }
    const tracks = state.data?.music || [];
    if (!tracks.length) {
      const wv = document.getElementById('ytm-webview');
      const sel = dir > 0 ? '.next-button' : '.previous-button';
      wv?.executeJavaScript(`document.querySelector('${sel}')?.click()`, true).catch(() => {});
      return;
    }
    const idx = tracks.findIndex((t) => t.id === state.activeMusicTrackId);
    const nextIdx = idx < 0 ? 0 : (idx + dir + tracks.length) % tracks.length;
    playTrackItem(tracks[nextIdx]);
  }

  function renderMusicAndAmbience() {
    ensureYtmWebviewMounted();
    const tracks = state.data?.music || [];
    const countEl = document.getElementById('music-count-badge');
    if (countEl) countEl.textContent = `${tracks.length} ${tracks.length === 1 ? 'track' : 'tracks'}`;

    const ltPill = document.getElementById('music-listen-together-pill');
    if (ltPill) ltPill.style.display = state.musicListenTogether ? 'inline-flex' : 'none';

    const duckBtn = document.getElementById('btn-music-duck');
    if (duckBtn) {
      const on = state.config?.musicCallDucking !== false;
      duckBtn.innerHTML = `${uiIcon('phone', 12)} Call Ducking: ${on ? 'ON' : 'OFF'}`;
      duckBtn.classList.toggle('btn-primary', on);
    }

    // Up Next Queue
    const qEl = document.getElementById('music-queue-list');
    const queue = Array.isArray(state.musicQueue) ? state.musicQueue : [];
    if (qEl) {
      if (!queue.length) {
        qEl.innerHTML = `<div class="muted" style="padding:8px;font-size:12px;">Queue is empty — tap <strong>+ Queue</strong> on any track.</div>`;
      } else {
        qEl.innerHTML = queue.map((q, idx) => `
          <div class="list-row" style="padding:7px 10px;gap:8px;">
            <span class="muted tabular" style="font-size:11px;min-width:18px;">${idx + 1}.</span>
            <div style="min-width:0;flex:1;">
              <div style="font-size:12.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(q.title)}</div>
              <div class="muted" style="font-size:10.5px;">Queued by ${escapeHtml(q.addedBy || 'Partner')}</div>
            </div>
            <button type="button" class="btn btn-sm btn-ghost btn-icon" data-q-play="${idx}" title="Play now">${uiIcon('play', 12)}</button>
            <button type="button" class="btn btn-sm btn-ghost btn-icon" data-q-del="${idx}" title="Remove">${uiIcon('x', 12)}</button>
          </div>
        `).join('');
        qEl.querySelectorAll('[data-q-play]').forEach((b) => {
          b.onclick = () => {
            const idx = Number(b.dataset.qPlay);
            const [item] = state.musicQueue.splice(idx, 1);
            if (hasPartnerRoute()) sendPartnerSignal({ type: 'music_queue_sync', queue: state.musicQueue });
            if (item) playTrackItem(item);
          };
        });
        qEl.querySelectorAll('[data-q-del]').forEach((b) => {
          b.onclick = () => {
            state.musicQueue.splice(Number(b.dataset.qDel), 1);
            if (hasPartnerRoute()) sendPartnerSignal({ type: 'music_queue_sync', queue: state.musicQueue });
            renderMusicAndAmbience();
          };
        });
      }
    }

    const folderBar = document.getElementById('music-folder-filters');
    if (folderBar) {
      const folders = ['All', 'Late Night', 'Long Drive', 'Chill', 'Local MP3'];
      const curF = state.musicFolderFilter || 'All';
      folderBar.innerHTML = folders.map((f) => `<button type="button" class="pill-btn ${curF === f ? 'active' : ''}" data-mfolder="${f}" style="padding:3px 10px;font-size:11.5px;">${f}</button>`).join('');
      folderBar.querySelectorAll('[data-mfolder]').forEach((b) => {
        b.onclick = () => { state.musicFolderFilter = b.dataset.mfolder; renderMusicAndAmbience(); };
      });
    }

    const listEl = document.getElementById('music-list');
    const folderFilter = state.musicFolderFilter || 'All';
    const shownTracks =
      folderFilter === 'All'
        ? tracks
        : folderFilter === 'Local MP3'
        ? tracks.filter((t) => getMusicSourceBadge(t.url) === 'Local MP3')
        : tracks.filter((t) => t.folder === folderFilter);
    if (!shownTracks.length) {
      listEl.innerHTML = `<div class="muted" style="padding:10px;">${tracks.length ? 'No tracks in this playlist yet.' : 'Search YouTube Music above or drop .mp3 files here!'}</div>`;
    } else {
      listEl.innerHTML = shownTracks
        .map(
          (t) => `
          <div class="list-row" style="gap:10px;">
            <div style="min-width:0;flex:1;">
              <div style="font-weight:650;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(t.title)}</div>
              <div style="display:flex;align-items:center;gap:6px;margin-top:3px;flex-wrap:wrap;">
                <span class="badge" style="font-size:10px;padding:1px 7px;">${escapeHtml(getMusicSourceBadge(t.url))}</span>
                ${t.folder ? `<span class="badge accent" style="font-size:10px;padding:1px 7px;">${escapeHtml(t.folder)}</span>` : ''}
                <span class="muted" style="font-size:10.5px;">${escapeHtml(t.addedBy || 'Us')}</span>
              </div>
            </div>
            <div style="display:flex;gap:4px;flex-shrink:0;">
              <button class="btn btn-sm btn-primary" data-music-play="${t.id}">${uiIcon('play', 12)} Play</button>
              <button class="btn btn-sm" data-music-queue="${t.id}" title="Add to Up Next Queue">+ Queue</button>
              <button class="btn btn-sm btn-ghost btn-icon" data-music-del="${t.id}" title="Delete">${uiIcon('trash-2', 13)}</button>
            </div>
          </div>
        `
        )
        .join('');

      listEl.querySelectorAll('[data-music-play]').forEach((btn) => {
        btn.onclick = () => {
          const t = tracks.find((x) => x.id === btn.dataset.musicPlay);
          if (t) playTrackItem(t);
        };
      });
      listEl.querySelectorAll('[data-music-queue]').forEach((btn) => {
        btn.onclick = () => {
          const t = tracks.find((x) => x.id === btn.dataset.musicQueue);
          if (t) addToMusicQueue(t);
        };
      });
      listEl.querySelectorAll('[data-music-del]').forEach((btn) => {
        btn.onclick = async () => {
          await window.usApi.deleteMusicItem(btn.dataset.musicDel);
          if (state.activeMusicTrackId === btn.dataset.musicDel) state.activeMusicTrackId = null;
          await refreshData();
        };
      });
    }
    renderRightCompanionRail();
  }

  function handleIncomingMusicSync(payload) {
    lastRemoteMusicSyncAt = Date.now();
    const action = payload.action || 'load';
    const audioEl = document.getElementById('local-mp3-audio');
    const wv = document.getElementById('ytm-webview');
    if (action === 'pause') {
      pauseAllMusicPlayback();
      return;
    }
    if (action === 'play') {
      if (musicLiveState.source === 'mp3' && audioEl) audioEl.play().catch(() => {});
      else wv?.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v && v.paused) v.play(); })()`, true).catch(() => {});
      musicLiveState.playing = true;
      musicLiveState.paused = false;
      renderRightCompanionRail();
      return;
    }
    if (action === 'seek' && Number.isFinite(Number(payload.currentTime))) {
      const sec = Number(payload.currentTime);
      if (musicLiveState.source === 'mp3' && audioEl) audioEl.currentTime = sec;
      else wv?.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v) v.currentTime = ${sec}; })()`, true).catch(() => {});
      return;
    }
    if (!payload.url) return;
    const found = (state.data?.music || []).find((m) => m.url === payload.url);
    const target = found || { id: 'sync', title: payload.title || 'Shared Track', url: payload.url };
    state.musicListenTogether = true;
    playTrackItem(target, { broadcast: false });
    showToast(`🎧 ${payload.fromName || 'Partner'} synced "${target.title}"`);
  }

  // Wire local MP3 audio progress & auto-next
  const localMp3El = document.getElementById('local-mp3-audio');
  if (localMp3El) {
    localMp3El.addEventListener('timeupdate', () => {
      if (localMp3El.paused) return;
      musicLiveState.source = 'mp3';
      musicLiveState.playing = true;
      musicLiveState.paused = false;
      musicLiveState.currentTime = localMp3El.currentTime || 0;
      musicLiveState.duration = localMp3El.duration || 0;
      const pFill = document.getElementById('rc-progress-fill');
      const tCur = document.getElementById('rc-time-cur');
      const tDur = document.getElementById('rc-time-dur');
      if (pFill && localMp3El.duration > 0) pFill.style.width = `${Math.min(100, Math.round((localMp3El.currentTime / localMp3El.duration) * 100))}%`;
      if (tCur) tCur.textContent = formatAudioClock(localMp3El.currentTime);
      if (tDur) tDur.textContent = formatAudioClock(localMp3El.duration);
    });
    localMp3El.addEventListener('ended', () => playNextInQueueOrLibrary(1));
  }

  document.getElementById('btn-music-open-ytm')?.addEventListener('click', () => {
    const wv = ensureYtmWebviewMounted('https://music.youtube.com/');
    if (wv) {
      try { wv.loadURL('https://music.youtube.com/'); } catch { wv.src = 'https://music.youtube.com/'; }
    }
  });

  document.getElementById('btn-music-duck')?.addEventListener('click', async () => {
    const next = state.config?.musicCallDucking === false;
    state.config = await window.usApi.saveConfig({ musicCallDucking: next });
    applyEffectiveMusicVolume();
    renderMusicAndAmbience();
    showToast(next ? 'Call Audio Ducking enabled' : 'Call Audio Ducking disabled');
  });

  document.getElementById('btn-music-queue-clear')?.addEventListener('click', () => {
    state.musicQueue = [];
    if (hasPartnerRoute()) sendPartnerSignal({ type: 'music_queue_sync', queue: [] });
    renderMusicAndAmbience();
  });

  // Drop or browse Local MP3s
  const mp3Drop = document.getElementById('music-mp3-dropzone');
  if (mp3Drop) {
    mp3Drop.addEventListener('click', async () => {
      const picked = await window.usApi.pickAudioFiles?.();
      if (!picked?.length) return;
      const folder = document.getElementById('music-folder-input')?.value || '';
      let firstSaved = null;
      for (const it of picked) {
        const saved = await window.usApi.saveMusicItem({ title: it.title, url: it.url, kind: 'mp3', folder, addedBy: getActivePerson().name });
        if (!firstSaved) firstSaved = saved;
      }
      await refreshData();
      if (firstSaved) playTrackItem(firstSaved);
      showToast(`Added ${picked.length} local track${picked.length === 1 ? '' : 's'}!`);
    });
    mp3Drop.addEventListener('dragover', (e) => { e.preventDefault(); mp3Drop.classList.add('dragover'); });
    mp3Drop.addEventListener('dragleave', () => mp3Drop.classList.remove('dragover'));
    mp3Drop.addEventListener('drop', async (e) => {
      e.preventDefault();
      mp3Drop.classList.remove('dragover');
      const files = Array.from(e.dataTransfer?.files || []).filter((f) => /\.(mp3|wav|m4a|ogg|flac|aac|opus)$/i.test(f.name));
      if (!files.length) return;
      const folder = document.getElementById('music-folder-input')?.value || '';
      let firstSaved = null;
      for (const f of files) {
        let imported = null;
        if (f.path && window.usApi.importMediaPath) imported = await window.usApi.importMediaPath(f.path);
        if (!imported?.url && window.usApi.saveMediaBuffer) {
          const buf = await f.arrayBuffer();
          imported = await window.usApi.saveMediaBuffer({ name: f.name, bytes: Array.from(new Uint8Array(buf)) });
        }
        if (imported?.url) {
          const title = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
          const saved = await window.usApi.saveMusicItem({ title, url: imported.url, kind: 'mp3', folder, addedBy: getActivePerson().name });
          if (!firstSaved) firstSaved = saved;
        }
      }
      await refreshData();
      if (firstSaved) playTrackItem(firstSaved);
      showToast(`Added ${files.length} local track${files.length === 1 ? '' : 's'}!`);
    });
  }

  document.getElementById('music-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const urlEl = document.getElementById('music-url-input');
    const folderEl = document.getElementById('music-folder-input');
    const raw = urlEl.value.trim();
    if (!raw) return;
    const isUrl = /^https?:\/\//i.test(raw) || raw.startsWith('usmedia://');
    if (!isUrl) {
      // Direct YouTube Music search!
      const searchUrl = normalizeToYtmUrl(raw);
      const wv = ensureYtmWebviewMounted(searchUrl);
      if (wv) {
        try { wv.loadURL(searchUrl); } catch { wv.src = searchUrl; }
      }
      urlEl.value = '';
      showToast(`Searching YouTube Music for "${raw}"...`);
      return;
    }
    const res = await window.usApi.fetchMusicTitle?.(raw);
    const title = (res?.ok && res.title) ? res.title : getMusicSourceBadge(raw);
    const folder = folderEl?.value || '';
    urlEl.value = '';
    const saved = await window.usApi.saveMusicItem({ title, url: raw, folder, addedBy: getActivePerson().name });
    await refreshData();
    playTrackItem(saved);
    playChime();
  });

  // --- 2-Player Couple Arcade ---
  async function saveGameMove(gameKey, nextState) {
    if (!state.data) return;
    state.data.games = state.data.games || {};
    state.data.games[gameKey] = nextState;
    renderGames();
    await window.usApi.saveGameState(gameKey, nextState);
    if (hasPartnerRoute()) {
      sendPartnerSignal({
        type: 'game_sync',
        gameKey,
        state: nextState
      });
    }
  }

  function renderGamesSelectorBadges() {
    if (!window.UsGames) return;
    const gameIcons = {
      drawguess: 'pen-tool',
      uno: 'copy',
      ludo: 'gamepad-2',
      snakes: 'activity',
      monopoly: 'home',
      sps: 'hand',
      connect4: 'grid',
      memorymatch: 'star'
    };
    const bar = document.getElementById('games-selector-bar');
    if (!bar) return;
    const me = activeRole();
    const gamesData = state.data?.games || {};
    let mineWins = 0;
    let princessWins = 0;
    let anyMyTurn = false;

    bar.innerHTML = window.UsGames.GAMES_CATALOG.map((g) => {
      const cleanLabel = g.label.replace(/^[^\w]+\s*/, '').replace(/\s*\(40 Tiles\)/i, '');
      const st = gamesData[g.key];
      const turnOwner = window.UsGames.getTurnOwner?.(g.key, st);
      const isMyTurn = turnOwner === me;
      if (isMyTurn) anyMyTurn = true;
      if (st?.scores) {
        mineWins += Number(st.scores.mine || 0);
        princessWins += Number(st.scores.princess || 0);
      } else {
        if (st?.winner === 'mine') mineWins++;
        if (st?.winner === 'princess') princessWins++;
      }
      return `
        <button type="button" class="parlor-tab ${state.activeGameKey === g.key ? 'active' : ''}" data-game-key="${g.key}">
          ${uiIcon(gameIcons[g.key] || 'gamepad-2', 13)}
          <span>${escapeHtml(cleanLabel)}</span>
          ${isMyTurn ? '<span class="parlor-turn-dot" title="Your turn"></span>' : ''}
        </button>
      `;
    }).join('');

    document.getElementById('dock-games-turn-dot')?.classList.toggle('show', anyMyTurn && state.activeTab !== 'games');

    bar.querySelectorAll('[data-game-key]').forEach((btn) => {
      btn.onclick = () => {
        state.activeGameKey = btn.dataset.gameKey;
        renderGames();
      };
    });

    const seasonBar = document.getElementById('arcade-season-bar');
    if (seasonBar && state.data?.people) {
      const mName = state.data.people.mine?.name || 'Mr Mine';
      const pName = state.data.people.princess?.name || 'My Princess';
      seasonBar.textContent = `${mName} ${mineWins} – ${princessWins} ${pName}`;
    }
  }

  function openArcadeTokensModal() {
    const tokens = state.config?.arcadeTokens || { mine: '🌙', princess: '🌸', mineColor: '#60a5fa', princessColor: '#f49ac2' };
    const choices = ['🌙', '🌸', '💖', '👑', '🦊', '🐱', '⭐', '🦋', '🍓', '⚡'];
    openModal(`
      <div class="card-header">
        <div class="card-title">✨ Customize Arcade Tokens & Colors</div>
        <button class="btn btn-sm" id="modal-close-btn">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="list-row" style="flex-direction:column;align-items:stretch;gap:8px;">
          <strong>${escapeHtml(state.data?.people?.mine?.name || 'Mr Mine')}</strong>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select id="tok-mine-icon" class="select" style="width:90px;">${choices.map((c) => `<option value="${c}" ${tokens.mine === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
            <input id="tok-mine-color" type="color" value="${escapeHtml(tokens.mineColor || '#60a5fa')}" style="width:48px;height:34px;border:none;background:none;cursor:pointer;" />
          </div>
        </div>
        <div class="list-row" style="flex-direction:column;align-items:stretch;gap:8px;">
          <strong>${escapeHtml(state.data?.people?.princess?.name || 'My Princess')}</strong>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select id="tok-prin-icon" class="select" style="width:90px;">${choices.map((c) => `<option value="${c}" ${tokens.princess === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
            <input id="tok-prin-color" type="color" value="${escapeHtml(tokens.princessColor || '#f49ac2')}" style="width:48px;height:34px;border:none;background:none;cursor:pointer;" />
          </div>
        </div>
        <button id="btn-save-tokens" class="btn btn-primary">Save Tokens</button>
      </div>
    `);
    document.getElementById('modal-close-btn').onclick = closeModal;
    document.getElementById('btn-save-tokens').onclick = async () => {
      state.config = await window.usApi.saveConfig({
        arcadeTokens: {
          mine: document.getElementById('tok-mine-icon').value,
          princess: document.getElementById('tok-prin-icon').value,
          mineColor: document.getElementById('tok-mine-color').value,
          princessColor: document.getElementById('tok-prin-color').value
        }
      });
      closeModal();
      const st = document.getElementById('games-stage');
      if (st) st.dataset.gameSnap = '';
      renderGames();
      showToast('Arcade tokens updated!');
    };
  }

  function renderGames() {
    if (!window.UsGames) return;
    renderGamesSelectorBadges();

    const stage = document.getElementById('games-stage');
    const gameSnap = JSON.stringify({ st: state.data.games?.[state.activeGameKey] || null, tk: state.config?.arcadeTokens || null });
    const prevKey = stage.dataset.gameKey;
    const prevSnap = stage.dataset.gameSnap;
    if (prevKey === state.activeGameKey && prevSnap === gameSnap && stage.querySelector('#dg-canvas')) {
      return;
    }
    stage.dataset.gameKey = state.activeGameKey;
    stage.dataset.gameSnap = gameSnap;

    const tokensBtn = document.getElementById('btn-games-tokens');
    if (tokensBtn) {
      const mSt = state.data.games?.monopoly || null;
      const monoInProgress = state.activeGameKey === 'monopoly' && mSt && !mSt.awaitingStart && (Boolean(mSt.started) || (mSt.stats?.turns || 0) > 0 || Object.keys(mSt.owned || {}).length > 0);
      tokensBtn.style.display = monoInProgress ? 'none' : '';
    }

    syncRightRailVisibility();
    const rendered = window.UsGames.renderGame(
      state.activeGameKey,
      state.data.games || {},
      activeRole(),
      state.data.people,
      saveGameMove,
      openModal,
      closeModal,
      {
        tokens: state.config?.arcadeTokens,
        playSfx: playGameSfx,
        fireConfetti,
        openModalFn: openModal,
        closeModalFn: closeModal,
        sendReaction: (emoji) => {
          if (hasPartnerRoute()) sendPartnerSignal({ type: 'game_reaction', emoji });
        },
        sendNudge: (gameKey) => {
          if (hasPartnerRoute()) {
            sendPartnerSignal({ type: 'game_nudge', gameKey, fromName: getActivePerson().name });
          }
          showToast('🔔 Gentle nudge sent!');
        },
        sendCoDrawStroke: (d) => {
          if (hasPartnerRoute()) sendPartnerSignal({ type: 'doodle_stroke', target: 'drawguess', ...d });
        },
        sendCoDrawCursor: (c) => {
          if (hasPartnerRoute()) sendPartnerSignal({ type: 'doodle_cursor', target: 'drawguess', ...c });
        }
      }
    );
    stage.innerHTML = rendered.html;
    rendered.bind(stage);
  }

  document.getElementById('btn-games-tokens')?.addEventListener('click', openArcadeTokensModal);
  document.getElementById('btn-games-surprise')?.addEventListener('click', () => {
    const list = window.UsGames?.GAMES_CATALOG || [];
    if (!list.length) return;
    const pool = list.filter((g) => g.key !== state.activeGameKey);
    const picked = (pool.length ? pool : list)[Math.floor(Math.random() * (pool.length ? pool.length : list.length))];
    state.activeGameKey = picked.key;
    renderGames();
    playGameSfx('card');
  });
  document.getElementById('btn-games-scroll-l')?.addEventListener('click', () => {
    document.getElementById('games-selector-bar')?.scrollBy({ left: -200, behavior: 'smooth' });
  });
  document.getElementById('btn-games-scroll-r')?.addEventListener('click', () => {
    document.getElementById('games-selector-bar')?.scrollBy({ left: 200, behavior: 'smooth' });
  });
  document.getElementById('btn-games-sound')?.addEventListener('click', async (e) => {
    const next = state.config?.soundEffects === false;
    state.config = await window.usApi.saveConfig({ soundEffects: next });
    e.currentTarget.innerHTML = `${uiIcon(next ? 'volume-2' : 'volume-x', 13)} SFX`;
    showToast(next ? 'Game SFX ON' : 'Game SFX muted');
  });
  document.getElementById('btn-games-focus')?.addEventListener('click', () => {
    document.body.classList.toggle('games-focus-mode');
  });
  document.addEventListener('keydown', (e) => {
    if (state.activeTab !== 'games') return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.code === 'Space') {
      const btn = document.querySelector('#games-stage [data-snk-roll], #games-stage [data-ludo-roll], #games-stage [data-mono-roll], #games-stage [data-uno-draw]');
      if (btn) {
        e.preventDefault();
        btn.click();
      }
    } else if (e.key.toLowerCase() === 'b') {
      document.querySelector('#games-stage [data-mono-buy]')?.click();
    } else if (e.key.toLowerCase() === 'e') {
      document.querySelector('#games-stage [data-mono-end]')?.click();
    }
  });

  // --- Lifecycle & Data Sync ---
  function checkIncomingChatNotifications(chatList) {
    const me = activeRole();
    if (!state.chatBootstrapped) {
      for (const m of chatList) state.seenChatIds.add(m.id);
      state.chatBootstrapped = true;
      return;
    }

    let incomingPartnerCount = 0;
    let latestPartnerMsg = null;
    for (const m of chatList) {
      if (!state.seenChatIds.has(m.id)) {
        state.seenChatIds.add(m.id);
        if (m.sender !== me) {
          incomingPartnerCount += 1;
          latestPartnerMsg = m;
        }
      }
    }

    if (incomingPartnerCount > 0) {
      playTextNotificationSound();
      if (state.activeTab !== 'chat') {
        state.unreadChatCount += incomingPartnerCount;
        renderChatUnreadBadge();
      }
      const partnerName = state.data.people[latestPartnerMsg.sender]?.name || latestPartnerMsg.senderName || 'Partner';
      const preview = latestPartnerMsg.text || 'Sent a photo or doodle';
      showToast(`💬 ${partnerName}: ${preview}`, 'info', state.activeTab !== 'chat' ? {
        label: 'Reply',
        onClick: () => switchTab('chat')
      } : null);
      try {
        if (document.hidden && Notification.permission === 'granted') {
          const n = new Notification(`💬 ${partnerName}`, { body: preview });
          n.onclick = () => { window.usApi.showWindow?.(); switchTab('chat'); };
        }
      } catch {}
    }
  }

  function renderAll() {
    if (!state.config || !state.data) return;
    renderSidebarFooter();
    renderChatUnreadBadge();
    renderCallStrip();
    renderGamesSelectorBadges?.();
    ALL_LAZY_TABS.forEach((t) => dirtyTabs.add(t));
    renderTabView(state.activeTab || 'home');
  }

  async function refreshData() {
    state.data = await window.usApi.loadAllData();
    applyTheme(getEffectiveThemeConfig());
    checkIncomingChatNotifications(state.data.chat || []);
    renderAll();
  }

  let syncBusy = false;
  async function runNativeSync(manual = false) {
    if (syncBusy) return { synced: false, reason: 'Sync in progress' };
    const ip = getPartnerIp();
    if (!ip && !(callState.dataChannel && callState.dataChannel.readyState === 'open')) {
      return { synced: false, reason: 'Partner IP not detected (use Couple Room on call or Tailscale/LAN for full file sync)' };
    }
    syncBusy = true;
    try {
      if (ip) {
        const res = await window.usApi.httpSyncNow(ip, getSignalingPort());
        if (res?.ok) {
          if (res.pulled > 0) await refreshData();
          return { synced: true, pulled: res.pulled || 0 };
        }
      }
      if (callState.dataChannel && callState.dataChannel.readyState === 'open') {
        const manifest = await window.usApi.getSyncManifest();
        const recent = Object.entries(manifest)
          .sort((a, b) => (b[1]?.mtimeMs || 0) - (a[1]?.mtimeMs || 0))
          .slice(0, 20)
          .map(([k]) => k);
        if (recent.length) {
          const files = await window.usApi.exportSyncItems(recent);
          callState.dataChannel.send(JSON.stringify({ __dc: true, payload: { type: 'sync_push', files } }));
          return { synced: true };
        }
      }
      return { synced: false, reason: 'Partner offline' };
    } finally {
      syncBusy = false;
    }
  }

  function syncLivePresenceUi() {
    renderSidebarFooter();
    updateHomePresencePill();
    renderCallStrip();
    if (state.activeTab === 'settings') {
      const settingsPanel = document.getElementById('tab-settings');
      const activeEl = document.activeElement;
      const isEditing = settingsPanel?.contains(activeEl) && ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl?.tagName);
      if (!isEditing) renderSettings();
    } else {
      dirtyTabs.add('settings');
    }
  }

  async function refreshNetworkState() {
    state.tailscale = await window.usApi.getTailscaleStatus();
    state.lanPeers = await window.usApi.getLanPeers();
    state.roomState = await window.usApi.getRoomState();
    state.signalingServer = await window.usApi.getSignalingState();
    state.networkCheckedOnce = true;
    syncLivePresenceUi();
  }

  let dataChangedTimer = null;
  window.usApi.onDataChanged(() => {
    clearTimeout(dataChangedTimer);
    dataChangedTimer = setTimeout(() => {
      refreshData().catch(() => {});
    }, 110);
  });
  window.usApi.onRoomUpdate?.((rs) => {
    state.roomState = rs || state.roomState;
    syncLivePresenceUi();
  });

  // --- Custom Titlebar, Persistent Ambience Bar & Ctrl+K Spotlight Palette ---
  function initDesktopChrome() {
    document.getElementById('btn-win-min')?.addEventListener('click', () => window.usApi.minimizeWindow());
    document.getElementById('btn-win-max')?.addEventListener('click', () => window.usApi.toggleMaximizeWindow());
    document.getElementById('btn-win-close')?.addEventListener('click', () => window.usApi.closeWindow());
    document.getElementById('btn-dismiss-offline-banner')?.addEventListener('click', () => {
      state.offlineBannerDismissed = true;
      document.getElementById('partner-offline-banner')?.classList.remove('show');
    });
    const applyDim = (on) => {
      document.body.classList.toggle('late-night-dim', Boolean(on));
      const b = document.getElementById('btn-late-night-dim');
      if (b) {
        b.style.color = on ? 'var(--warm-gold)' : '';
        b.title = on ? 'Late-Night Dim: ON' : 'Toggle Late-Night Dim Filter';
      }
    };
    try { applyDim(localStorage.getItem('twogether-late-dim') === '1'); } catch {}
    document.getElementById('btn-late-night-dim')?.addEventListener('click', () => {
      const next = !document.body.classList.contains('late-night-dim');
      applyDim(next);
      try { localStorage.setItem('twogether-late-dim', next ? '1' : '0'); } catch {}
      showToast(next ? 'Late-night dim mode enabled' : 'Late-night dim mode off');
    });
    document.getElementById('btn-open-shortcuts')?.addEventListener('click', openShortcutsModal);
    document.getElementById('btn-titlebar-heartbeat')?.addEventListener('click', sendHeartbeatPulse);
    document.getElementById('btn-send-heartbeat')?.addEventListener('click', sendHeartbeatPulse);
    if (window.usApi.onWindowMaximized) {
      window.usApi.onWindowMaximized((isMax) => {
        const btn = document.getElementById('btn-win-max');
        if (btn) btn.innerHTML = uiIcon(isMax ? 'copy' : 'square', 13);
      });
    }

    function renderCompanionView() {
      if (!state.data?.people) return;
      const pRole = activeRole() === 'mine' ? 'princess' : 'mine';
      const partner = state.data.people[pRole] || { name: 'Partner', avatar: '🌸' };
      const pMood = state.data.moods?.[pRole] || { emoji: '🌙', note: 'Under the same moon' };
      const online = isPartnerLiveOnline();

      const pAvHtml = partner.avatarImage
        ? `<img src="${escapeHtml(partner.avatarImage)}" alt="" />`
        : escapeHtml(partner.avatar || '🌸');

      const pillAv = document.getElementById('companion-pill-avatar');
      const pillNm = document.getElementById('companion-pill-name');
      const pillDot = document.getElementById('companion-pill-dot');
      if (pillAv) pillAv.innerHTML = pAvHtml;
      if (pillNm) pillNm.textContent = partner.name || 'Partner';
      const pres = getPartnerPresenceState();
      if (pillDot) pillDot.className = pres === 'online' ? 'dot online' : pres === 'idle' ? 'dot idle' : 'dot offline';

      const dAv = document.getElementById('companion-drawer-avatar');
      const dNm = document.getElementById('companion-drawer-name');
      const dMd = document.getElementById('companion-drawer-mood');
      if (dAv) dAv.innerHTML = pAvHtml;
      if (dNm) dNm.textContent = partner.name || 'Partner';
      if (dMd) dMd.textContent = `${pMood.emoji || ''} ${pMood.note || 'Under the same moon'}`.trim();

      const feed = document.getElementById('companion-chat-feed');
      if (feed) {
        const me = activeRole();
        const recent = (state.data.chat || []).slice(-20);
        feed.innerHTML = recent.length
          ? recent
              .map(
                (m) => `
              <div style="align-self:${m.sender === me ? 'flex-end' : 'flex-start'};max-width:85%;margin-bottom:6px;padding:7px 11px;border-radius:12px;background:${m.sender === me ? 'rgba(244,154,194,0.2)' : 'var(--surface-subtle)'};font-size:12.5px;">
                ${m.text ? escapeHtml(m.text) : m.mediaType === 'audio' ? '🎙️ Voice Note' : '📎 Attachment'}
              </div>`
              )
              .join('')
          : `<div class="muted" style="text-align:center;padding:18px;">Say hi to ${escapeHtml(partner.name)}!</div>`;
        feed.scrollTop = feed.scrollHeight;
      }
    }
    window._renderCompanionView = renderCompanionView;

    document.getElementById('companion-pill')?.addEventListener('click', () => {
      const dr = document.getElementById('companion-drawer');
      if (!dr) return;
      dr.classList.toggle('open');
      window._renderCompanionView?.();
    renderRightCompanionRail();
      if (dr.classList.contains('open')) document.getElementById('companion-chat-input')?.focus();
    });
    document.getElementById('btn-companion-close')?.addEventListener('click', () => {
      document.getElementById('companion-drawer')?.classList.remove('open');
    });
    document.getElementById('btn-companion-voice')?.addEventListener('click', () => startOutgoingCall('voice'));
    document.getElementById('btn-companion-video')?.addEventListener('click', () => startOutgoingCall('video'));
    document.getElementById('btn-companion-heart')?.addEventListener('click', sendHeartbeatPulse);
    document.getElementById('btn-companion-open-chat')?.addEventListener('click', () => {
      document.getElementById('companion-drawer')?.classList.remove('open');
      switchTab('chat');
    });
    document.getElementById('btn-rail-brand')?.addEventListener('click', () => switchTab('home'));
    document.getElementById('left-rail-me-avatar')?.addEventListener('click', () => switchTab('settings'));
    const toggleRightRail = () => {
      const nextCollapsed = !document.body.classList.contains('right-rail-collapsed');
      state.rightRailUserOverride = nextCollapsed;
      document.body.classList.toggle('right-rail-collapsed', nextCollapsed);
    };
    document.getElementById('btn-rc-collapse')?.addEventListener('click', toggleRightRail);
    document.getElementById('btn-toggle-right-rail')?.addEventListener('click', toggleRightRail);
    document.getElementById('btn-rc-voice')?.addEventListener('click', () => startOutgoingCall('voice'));
    document.getElementById('btn-rc-video')?.addEventListener('click', () => startOutgoingCall('video'));
    document.getElementById('btn-rc-heart')?.addEventListener('click', sendHeartbeatPulse);
    document.getElementById('btn-rc-nudge')?.addEventListener('click', async () => {
      if (hasPartnerRoute()) {
        await sendPartnerSignal({ type: 'game_nudge', gameKey: state.activeTab || 'chat', fromName: getActivePerson().name });
      }
      playChime();
      showToast('🔔 Sent a gentle nudge!');
    });
    document.getElementById('btn-rc-music-open')?.addEventListener('click', () => switchTab('music'));
    document.getElementById('btn-rc-music-play')?.addEventListener('click', () => {
      const audioEl = document.getElementById('local-mp3-audio');
      const wv = document.getElementById('ytm-webview');
      if (musicLiveState.playing) {
        if (musicLiveState.source === 'mp3' && audioEl) audioEl.pause();
        else wv?.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v && !v.paused) v.pause(); })()`, true).catch(() => {});
        musicLiveState.playing = false;
        musicLiveState.paused = true;
        emitListenTogetherSync('pause', { playing: false });
      } else if (musicLiveState.source === 'mp3' && audioEl && audioEl.src) {
        audioEl.play().catch(() => {});
        musicLiveState.playing = true;
        musicLiveState.paused = false;
        emitListenTogetherSync('play', { playing: true });
      } else if (wv && musicLiveState.title) {
        wv.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v && v.paused) v.play(); })()`, true).catch(() => {});
        musicLiveState.playing = true;
        musicLiveState.paused = false;
        emitListenTogetherSync('play', { playing: true });
      } else {
        const tracks = state.data?.music || [];
        if (tracks.length) playTrackItem(tracks[0]);
        else switchTab('music');
      }
      renderRightCompanionRail();
      updateTitlebarLivePill();
    });
    document.getElementById('btn-rc-music-prev')?.addEventListener('click', () => playNextInQueueOrLibrary(-1));
    document.getElementById('btn-rc-music-next')?.addEventListener('click', () => playNextInQueueOrLibrary(1));
    document.getElementById('rc-progress-track')?.addEventListener('click', (e) => {
      if (!musicLiveState.duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const sec = Math.floor(pct * musicLiveState.duration);
      const audioEl = document.getElementById('local-mp3-audio');
      const wv = document.getElementById('ytm-webview');
      if (musicLiveState.source === 'mp3' && audioEl) audioEl.currentTime = sec;
      else wv?.executeJavaScript(`(() => { const v = document.querySelector('video'); if (v) v.currentTime = ${sec}; })()`, true).catch(() => {});
      emitListenTogetherSync('seek', { currentTime: sec });
    });
    document.getElementById('rc-music-vol')?.addEventListener('input', (e) => {
      const pct = Number(e.target.value ?? 85);
      state.musicVolume = pct / 100;
      const lbl = document.getElementById('rc-music-vol-val');
      if (lbl) lbl.textContent = `${pct}%`;
      applyEffectiveMusicVolume();
    });
    document.getElementById('btn-rc-listen-together')?.addEventListener('click', () => {
      state.musicListenTogether = !state.musicListenTogether;
      if (state.musicListenTogether) {
        if (!hasPartnerRoute()) {
          showToast('Listen Together on locally — pair partner to sync');
        } else {
          emitListenTogetherSync('load', { playing: musicLiveState.playing });
          showToast('🎧 Listen Together enabled — Play/Pause/Seek synced!');
        }
      } else {
        showToast('Listen Together turned off');
      }
      renderMusicAndAmbience();
    });
    document.getElementById('btn-titlebar-audio-mute')?.addEventListener('click', () => {
      pauseAllMusicPlayback();
      showToast('Music paused');
    });
    document.getElementById('custom-theme-intensity')?.addEventListener('input', (e) => {
      const v = Number(e.target.value || 65);
      const lbl = document.getElementById('custom-intensity-val');
      if (lbl) lbl.textContent = `${v}%`;
      window.setSakuraIntensity?.(v);
    });
    document.getElementById('custom-theme-intensity')?.addEventListener('change', async (e) => {
      state.config = await window.usApi.saveConfig({ ambientIntensity: Number(e.target.value || 65) });
    });
    document.getElementById('btn-reset-theme-preset')?.addEventListener('click', async () => {
      await saveThemeChoice({ themeId: 'sakura-night', customTheme: {} });
      showToast('Reset to Sakura Night preset');
    });
    document.getElementById('btn-save-all-profiles')?.addEventListener('click', async () => {
      const mName = document.getElementById('set-mine-name')?.value.trim() || 'Mr Mine';
      const mAv = document.getElementById('set-mine-avatar')?.value.trim() || '🌙';
      const pName = document.getElementById('set-princess-name')?.value.trim() || 'My Princess';
      const pAv = document.getElementById('set-princess-avatar')?.value.trim() || '🌸';
      await window.usApi.savePerson('mine', { name: mName, avatar: mAv });
      await window.usApi.savePerson('princess', { name: pName, avatar: pAv });
      await refreshData();
      playChime();
      showToast('Saved profiles!');
    });
    document.getElementById('settings-start-windows')?.addEventListener('change', async (e) => {
      const res = await window.usApi.setLoginItem?.(e.target.checked);
      if (res?.ok) showToast(e.target.checked ? 'Twogether will launch with Windows' : 'Disabled launch at startup');
    });
    document.getElementById('btn-export-backup')?.addEventListener('click', async () => {
      showToast('Creating backup zip...');
      const res = await window.usApi.exportBackupZip?.();
      if (res?.canceled) return;
      if (res?.ok) showToast('Backup exported!');
      else showToast(res?.error || 'Backup failed', 'error');
    });
    document.getElementById('btn-test-manual-ip')?.addEventListener('click', async () => {
      const ip = document.getElementById('settings-manual-ip')?.value.trim();
      const port = Number(document.getElementById('settings-port')?.value || 45678);
      if (!ip) return showToast('Enter an IP address first');
      const res = await window.usApi.pingPartner(ip, port);
      showToast(res?.ok ? `Connected! (${res.latencyMs}ms)` : 'Could not reach that IP');
    });
    document.getElementById('settings-chime-vol')?.addEventListener('input', (e) => {
      const pct = Number(e.target.value || 80);
      const lbl = document.getElementById('settings-chime-vol-val');
      if (lbl) lbl.textContent = `${pct}%`;
    });
    document.getElementById('settings-chime-vol')?.addEventListener('change', async (e) => {
      state.config = await window.usApi.saveConfig({ chimeVolume: Number(e.target.value || 80) / 100 });
      playTextNotificationSound();
    });
    document.getElementById('btn-test-mic')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const meter = document.getElementById('settings-mic-meter');
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        btn.textContent = 'Testing...';
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        const src = ac.createMediaStreamSource(s);
        const an = ac.createAnalyser();
        an.fftSize = 64;
        src.connect(an);
        const buf = new Uint8Array(an.frequencyBinCount);
        const end = Date.now() + 3000;
        const step = () => {
          if (Date.now() > end) {
            s.getTracks().forEach((t) => t.stop());
            ac.close().catch(() => {});
            if (meter) meter.style.width = '0%';
            btn.innerHTML = `${uiIcon('mic', 12)} Test Mic`;
            return;
          }
          an.getByteFrequencyData(buf);
          const avg = buf.reduce((a, b) => a + b, 0) / Math.max(1, buf.length);
          if (meter) meter.style.width = `${Math.min(100, Math.round(avg * 1.6))}%`;
          requestAnimationFrame(step);
        };
        step();
      } catch {
        showToast('Could not access microphone', 'error');
      }
    });
    document.querySelectorAll('#surprise-emoji-bar [data-surp-em]').forEach((b) => {
      b.addEventListener('click', () => {
        const ta = document.getElementById('settings-surprise-msg');
        if (ta) { ta.value = `${ta.value || ''}${b.dataset.surpEm}`; ta.dispatchEvent(new Event('input')); ta.focus(); }
      });
    });
    document.getElementById('settings-search-input')?.addEventListener('input', (e) => {
      const q = (e.target.value || '').trim().toLowerCase();
      document.querySelectorAll('#tab-settings .settings-panel .list-row').forEach((row) => {
        if (!q) row.style.display = '';
        else row.style.display = (row.textContent || '').toLowerCase().includes(q) ? '' : 'none';
      });
      if (q) {
        const panels = ['appearance', 'calls', 'network', 'surprise'];
        for (const p of panels) {
          const el = document.getElementById(`settings-panel-${p}`);
          if (el && Array.from(el.querySelectorAll('.list-row')).some((r) => r.style.display !== 'none')) {
            document.querySelector(`#settings-tabs-bar [data-set-tab="${p}"]`)?.click();
            break;
          }
        }
      }
    });
    document.getElementById('companion-chat-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const inp = document.getElementById('companion-chat-input');
      const text = (inp?.value || '').trim();
      if (!text) return;
      inp.value = '';
      const me = getActivePerson();
      await window.usApi.sendChatMessage({ sender: me.role, senderName: me.name, text });
      await refreshData();
      playChime();
    });

    document.getElementById('btn-doodle-tray-toggle')?.addEventListener('click', () => {
      document.getElementById('doodle-tray-drawer')?.classList.toggle('open');
    });
    document.getElementById('btn-doodle-tray-close')?.addEventListener('click', () => {
      document.getElementById('doodle-tray-drawer')?.classList.remove('open');
    });

    const updateAmbPill = (vols) => {
      const active = Object.entries(vols || {}).filter(([, v]) => v > 0);
      document.getElementById('dock-music-eq')?.classList.toggle('show', active.length > 0);
      updateTitlebarLivePill();
    };
    if (window.UsAmbience?.subscribe) {
      window.UsAmbience.subscribe(updateAmbPill);
      updateAmbPill(window.UsAmbience.getState());
    }

    // Spotlight Command Palette (Ctrl+K)
    const cmdBackdrop = document.getElementById('cmd-palette-backdrop');
    const cmdInput = document.getElementById('cmd-palette-input');
    const cmdList = document.getElementById('cmd-palette-list');
    let cmdSelIdx = 0;
    let cmdItems = [];

    function buildCmdEntries(q) {
      const ql = q.trim().toLowerCase();
      const entries = [
        { icon: 'home', label: 'Home', hint: 'Tab', run: () => switchTab('home') },
        { icon: 'message-circle', label: 'Private Chat', hint: 'Tab', run: () => switchTab('chat') },
        { icon: 'list-checks', label: 'Shared Bucket List', hint: 'Tab', run: () => switchTab('bucket') },
        { icon: 'pen-tool', label: 'Doodle Studio', hint: 'Tab', run: () => switchTab('doodle') },
        { icon: 'camera', label: 'Memories & Journey', hint: 'Tab', run: () => switchTab('memories') },
        { icon: 'images', label: 'Our Gallery', hint: 'Tab', run: () => switchTab('gallery') },
        { icon: 'clapperboard', label: 'Watch Together Cinema', hint: 'Tab', run: () => switchTab('watch') },
        { icon: 'music', label: 'Music & Cozy Ambience', hint: 'Tab', run: () => switchTab('music') },
        { icon: 'gamepad-2', label: 'Mini Games Arcade', hint: 'Tab', run: () => switchTab('games') },
        { icon: 'settings', label: 'Settings & Connection', hint: 'Tab', run: () => switchTab('settings') },
        { icon: 'phone', label: 'Start Voice Call', hint: 'Action', run: () => startOutgoingCall('voice') },
        { icon: 'video', label: 'Start Video Call', hint: 'Action', run: () => startOutgoingCall('video') },
        { icon: 'heart', label: 'Send Heartbeat Pulse', hint: 'Action', run: sendHeartbeatPulse },
        { icon: 'moon', label: 'Toggle Late-Night Dim Filter', hint: 'Action', run: () => document.getElementById('btn-late-night-dim')?.click() },
        { icon: 'keyboard', label: 'Keyboard Shortcuts', hint: 'Ctrl+/', run: openShortcutsModal },
        { icon: 'palette', label: 'Settings: Profile & Appearance', hint: 'Settings', run: () => { switchTab('settings'); document.querySelector('[data-set-tab="appearance"]')?.click(); } },
        { icon: 'phone', label: 'Settings: Calls & Audio', hint: 'Settings', run: () => { switchTab('settings'); document.querySelector('[data-set-tab="calls"]')?.click(); } },
        { icon: 'wifi', label: 'Settings: Room & Sync', hint: 'Settings', run: () => { switchTab('settings'); document.querySelector('[data-set-tab="network"]')?.click(); } },
        { icon: 'sparkles', label: 'Settings: Morning Surprise & Setup', hint: 'Settings', run: () => { switchTab('settings'); document.querySelector('[data-set-tab="surprise"]')?.click(); } }
      ];
      if (window.UsGames?.GAMES_CATALOG) {
        window.UsGames.GAMES_CATALOG.forEach((g) => {
          entries.push({
            icon: 'gamepad-2',
            label: `Play ${g.label.replace(/^[^\w]+\s*/, '')}`,
            hint: 'Game',
            run: () => {
              state.activeGameKey = g.key;
              switchTab('games');
              renderGames();
            }
          });
        });
      }
      (state.data?.bucket || []).slice(0, 30).forEach((b) => {
        entries.push({ icon: 'list-checks', label: b.title, hint: b.category || 'Bucket', run: () => switchTab('bucket') });
      });
      (state.data?.memories || []).slice(0, 25).forEach((m) => {
        entries.push({ icon: 'camera', label: m.caption || m.place || m.date || 'Memory', hint: 'Memory', run: () => switchTab('memories') });
      });
      (state.data?.chat || []).slice(-30).reverse().forEach((c) => {
        if (c.text) entries.push({ icon: 'message-circle', label: c.text.slice(0, 60), hint: `Chat • ${c.senderName || ''}`.trim(), run: () => switchTab('chat') });
      });
      (state.data?.music || []).slice(0, 20).forEach((m) => {
        entries.push({
          icon: 'music',
          label: `Play ${m.title}`,
          hint: 'Music',
          run: () => {
            state.activeMusicTrackId = m.id;
            switchTab('music');
            renderMusicAndAmbience();
          }
        });
      });
      if (!ql) return entries.slice(0, 12);
      return entries.filter((item) => item.label.toLowerCase().includes(ql) || item.hint.toLowerCase().includes(ql)).slice(0, 14);
    }

    function renderCmdList() {
      if (!cmdList) return;
      cmdItems = buildCmdEntries(cmdInput?.value || '');
      if (cmdSelIdx >= cmdItems.length) cmdSelIdx = 0;
      if (!cmdItems.length) {
        cmdList.innerHTML = `<div class="muted" style="padding:18px;text-align:center;">No matching tabs or items</div>`;
        return;
      }
      cmdList.innerHTML = cmdItems
        .map(
          (it, i) => `
          <button type="button" class="cmd-item ${i === cmdSelIdx ? 'selected' : ''}" data-cmd-idx="${i}">
            <span style="display:inline-flex;align-items:center;gap:10px;min-width:0;">
              <span style="color:var(--sakura);display:inline-flex;">${uiIcon(it.icon, 15)}</span>
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(it.label)}</span>
            </span>
            <span class="kbd-chip">${escapeHtml(it.hint)}</span>
          </button>`
        )
        .join('');
      cmdList.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
        btn.onclick = () => {
          const chosen = cmdItems[Number(btn.dataset.cmdIdx)];
          closeCmdPalette();
          if (chosen) chosen.run();
        };
      });
    }

    function openCmdPalette() {
      if (!cmdBackdrop) return;
      cmdSelIdx = 0;
      cmdBackdrop.classList.add('open');
      if (cmdInput) {
        cmdInput.value = '';
        renderCmdList();
        setTimeout(() => cmdInput.focus(), 20);
      }
    }

    function closeCmdPalette() {
      cmdBackdrop?.classList.remove('open');
    }

    document.getElementById('btn-open-cmd')?.addEventListener('click', openCmdPalette);
    cmdBackdrop?.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeCmdPalette();
    });
    cmdInput?.addEventListener('input', () => {
      cmdSelIdx = 0;
      renderCmdList();
    });
    cmdInput?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (cmdItems.length) {
          cmdSelIdx = (cmdSelIdx + 1) % cmdItems.length;
          renderCmdList();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (cmdItems.length) {
          cmdSelIdx = (cmdSelIdx - 1 + cmdItems.length) % cmdItems.length;
          renderCmdList();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = cmdItems[cmdSelIdx];
        closeCmdPalette();
        if (chosen) chosen.run();
      } else if (e.key === 'Escape') {
        closeCmdPalette();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdBackdrop?.classList.contains('open')) closeCmdPalette();
        else openCmdPalette();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === '/' || e.key === '?')) {
        e.preventDefault();
        openShortcutsModal();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f' && state.activeTab === 'chat') {
        e.preventDefault();
        toggleChatSearch(true);
      } else if (e.key === 'Escape') {
        closeContextMenu();
        if (isWatchCinemaFullscreen()) {
          e.preventDefault();
          toggleWatchFullscreen(false);
        }
      }
    });

    // Global Drag-and-Drop Everywhere (Chat, Gallery, Memories, Watch Together)
    let dragCounter = 0;
    document.addEventListener('dragenter', (e) => {
      if (e.dataTransfer?.types?.includes('Files')) {
        dragCounter++;
        document.body.classList.add('drag-over-active');
      }
    });
    document.addEventListener('dragleave', () => {
      dragCounter = Math.max(0, dragCounter - 1);
      if (dragCounter === 0) document.body.classList.remove('drag-over-active');
    });
    document.addEventListener('dragover', (e) => {
      if (e.dataTransfer?.types?.includes('Files')) e.preventDefault();
    });
    document.addEventListener('drop', async (e) => {
      dragCounter = 0;
      document.body.classList.remove('drag-over-active');
      const files = Array.from(e.dataTransfer?.files || []);
      if (!files.length) return;
      e.preventDefault();
      const firstPath = window.usApi.getPathForFile(files[0]);
      if (!firstPath) return;

      if (state.activeTab === 'watch') {
        showToast('Use Go Live to share a player window, browser tab, or screen live!');
        return;
      }
      if (state.activeTab === 'gallery') {
        const cat = state.galleryFilter !== 'All' && state.galleryFilter !== 'Favorites' ? state.galleryFilter : 'Us Together';
        for (const f of files) {
          const p = window.usApi.getPathForFile(f);
          if (!p) continue;
          const imp = await window.usApi.importMediaPath(p);
          if (imp?.ok) {
            await window.usApi.saveGalleryItem({ title: imp.originalName, category: cat, media: imp.media, mediaType: imp.mediaType, author: getActivePerson().name });
          }
        }
        await refreshData();
        playChime();
        showToast(`Added ${files.length} item(s) to Our Gallery (${cat})!`);
        return;
      }
      if (state.activeTab === 'memories') {
        const imp = await window.usApi.importMediaPath(firstPath);
        if (imp?.ok) openMemoryModal({ media: imp.media, mediaType: imp.mediaType, date: todayDateKey() });
        return;
      }
      // Default / Chat tab: attach dropped file
      const imp = await window.usApi.importMediaPath(firstPath);
      if (imp?.ok) {
        switchTab('chat');
        state.pendingChatAttachment = { type: 'media', media: imp.media, mediaType: imp.mediaType, mediaUrl: imp.mediaUrl, label: imp.originalName || 'File' };
        renderPendingChatBar();
        showToast('Attached dropped file to Chat!');
      }
    });
  }

  function openSurpriseCurtain(previewOnly = false) {
    const curtain = document.getElementById('surprise-curtain');
    if (!curtain) return;
    const pName = state.data?.people?.princess?.name || 'My Princess';
    document.getElementById('curtain-title').textContent = `Welcome Back, ${pName}`;
    document.getElementById('curtain-letter').textContent =
      state.config?.surpriseMessage ||
      'I stayed up crafting a brand new look for our little world while you were sleeping. Every corner was made just for you.';
    curtain.classList.add('open');
    document.getElementById('btn-curtain-enter').onclick = async () => {
      curtain.classList.remove('open');
      fireConfetti();
      playTextNotificationSound();
      if (!previewOnly && activeRole() === 'princess') {
        state.config = await window.usApi.saveConfig({ surpriseSeenPrincess: true });
      }
    };
  }

  function openOnboardingWizard(force = false) {
    if (!force && (state.config?.firstRunDone || state.config?.coupleRoomCode)) return;
    const ov = document.getElementById('onboarding-overlay');
    const card = document.getElementById('onboarding-card');
    if (!ov || !card) return;
    const curMine = state.data?.people?.mine?.name || '';
    const curPrin = state.data?.people?.princess?.name || '';
    const mineVal = curMine && curMine !== 'Mr Mine' ? curMine : '';
    const prinVal = curPrin && curPrin !== 'My Princess' ? curPrin : '';
    ov.classList.add('open');
    card.innerHTML = `
      <div style="font-size:34px;margin-bottom:8px;">🌙🌸</div>
      <div class="editorial-serif" style="font-size:26px;font-weight:700;color:#fff;margin-bottom:6px;">Welcome to Twogether</div>
      <div class="muted" style="margin-bottom:16px;">Quick 1-minute setup so your laptops connect privately across cities.</div>
      <div style="display:flex;flex-direction:column;gap:10px;text-align:left;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label class="muted">1. Partner 1 Name
            <input id="ob-mine-name" class="input" style="margin-top:4px;" value="${escapeHtml(mineVal)}" placeholder="e.g. Alex" />
          </label>
          <label class="muted">Partner 2 Name
            <input id="ob-princess-name" class="input" style="margin-top:4px;" value="${escapeHtml(prinVal)}" placeholder="e.g. Sam" />
          </label>
        </div>
        <label class="muted">2. Who is using this laptop?
          <select id="ob-role" class="select" style="margin-top:4px;">
            <option value="mine" ${activeRole() === 'mine' ? 'selected' : ''}>${escapeHtml(mineVal || 'Partner 1')} (🌙)</option>
            <option value="princess" ${activeRole() === 'princess' ? 'selected' : ''}>${escapeHtml(prinVal || 'Partner 2')} (🌸)</option>
          </select>
        </label>
        <label class="muted">3. Secret Couple Room Passphrase (same on both laptops)
          <input id="ob-room" class="input" style="margin-top:4px;" value="${escapeHtml(state.config?.coupleRoomCode || '')}" placeholder="Pick a unique secret phrase..." />
        </label>
        <label class="muted">4. Anniversary Date
          <input id="ob-anniv" type="date" class="input" style="margin-top:4px;" value="${escapeHtml(state.data?.anniversary?.date || '2026-01-01')}" />
        </label>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button type="button" id="ob-skip" class="btn" style="flex:1;">Skip</button>
          <button type="button" id="ob-finish" class="btn btn-primary" style="flex:2;">Enter Twogether ✨</button>
        </div>
      </div>
    `;
    const syncRoleLabels = () => {
      const mName = document.getElementById('ob-mine-name')?.value.trim() || 'Partner 1';
      const pName = document.getElementById('ob-princess-name')?.value.trim() || 'Partner 2';
      const sel = document.getElementById('ob-role');
      if (sel && sel.options.length >= 2) {
        sel.options[0].textContent = `${mName} (🌙)`;
        sel.options[1].textContent = `${pName} (🌸)`;
      }
    };
    document.getElementById('ob-mine-name')?.addEventListener('input', syncRoleLabels);
    document.getElementById('ob-princess-name')?.addEventListener('input', syncRoleLabels);
    document.getElementById('ob-skip').onclick = async () => {
      ov.classList.remove('open');
      state.config = await window.usApi.saveConfig({ firstRunDone: true });
    };
    document.getElementById('ob-finish').onclick = async () => {
      const activeRoleVal = document.getElementById('ob-role').value;
      const roomCode = document.getElementById('ob-room').value.trim();
      const annivDate = document.getElementById('ob-anniv').value;
      const mName = document.getElementById('ob-mine-name')?.value.trim();
      const pName = document.getElementById('ob-princess-name')?.value.trim();
      state.config = await window.usApi.saveConfig({ activeRole: activeRoleVal, coupleRoomCode: roomCode, firstRunDone: true });
      if (mName) await window.usApi.savePerson('mine', { name: mName });
      if (pName) await window.usApi.savePerson('princess', { name: pName });
      if (annivDate) await window.usApi.saveAnniversary({ date: annivDate });
      ov.classList.remove('open');
      await refreshData();
      await refreshNetworkState();
      fireConfetti();
      if (activeRoleVal === 'princess' && !state.config?.surpriseSeenPrincess) {
        openSurpriseCurtain(false);
      }
    };
  }

  const updateUiState = { stage: 'idle', version: '', source: '', percent: 0 };

  function renderUpdatePopout() {
    const banner = document.getElementById('update-ready-banner');
    const title = document.getElementById('update-pop-title');
    const txt = document.getElementById('update-ready-text');
    const btn = document.getElementById('btn-install-app-update');
    const bar = document.getElementById('update-pop-progress-bar');
    const setBtn = document.getElementById('btn-apply-update');

    if (updateUiState.stage === 'idle' || state.updateBannerDismissed) {
      banner?.classList.remove('show');
    } else {
      banner?.classList.add('show');
    }
    if (bar) bar.style.width = `${updateUiState.stage === 'ready' ? 100 : updateUiState.stage === 'downloading' ? Math.max(8, updateUiState.percent) : 0}%`;

    const isPatch = updateUiState.kind === 'ui-patch';
    if (updateUiState.stage === 'available') {
      if (title) title.textContent = isPatch ? 'Quick UI update' : 'Update available';
      const kbTxt = isPatch && updateUiState.size ? `~${Math.max(1, Math.round(updateUiState.size / 1024))} KB • ` : '';
      if (txt) txt.textContent = `${kbTxt}${updateUiState.notes || (`v${updateUiState.version || 'new'} • ${updateUiState.source || 'Ready'}`)}`;
      if (btn) { btn.textContent = 'Update'; btn.disabled = false; }
      if (setBtn) { setBtn.textContent = isPatch ? 'Apply UI Update' : 'Download Update'; setBtn.style.display = 'inline-flex'; setBtn.disabled = false; }
    } else if (updateUiState.stage === 'downloading') {
      if (title) title.textContent = isPatch ? 'Applying patch…' : 'Downloading update';
      if (txt) txt.textContent = `${updateUiState.percent || 0}%`;
      if (btn) { btn.textContent = isPatch ? 'Applying…' : 'Downloading…'; btn.disabled = true; }
      if (setBtn) { setBtn.textContent = `${updateUiState.percent || 0}%`; setBtn.style.display = 'inline-flex'; setBtn.disabled = true; }
    } else if (updateUiState.stage === 'ready') {
      if (title) title.textContent = isPatch ? 'Ready to reload' : 'Update ready';
      if (txt) txt.textContent = isPatch ? 'Reload in place (no reinstall)' : 'Restart to apply';
      if (btn) { btn.textContent = isPatch ? 'Reload' : 'Restart'; btn.disabled = false; }
      if (setBtn) { setBtn.textContent = isPatch ? 'Reload App' : 'Restart to Update'; setBtn.style.display = 'inline-flex'; setBtn.disabled = false; }
    } else {
      if (setBtn) setBtn.style.display = 'none';
    }
  }

  window.usApi?.onUpdateProgress?.((info) => {
    if (!info) return;
    if (info.stage === 'downloading') {
      updateUiState.stage = 'downloading';
      updateUiState.percent = Number(info.percent || 0);
      renderUpdatePopout();
    } else if (info.stage === 'ready') {
      updateUiState.stage = 'ready';
      if (info.kind) updateUiState.kind = info.kind;
      updateUiState.percent = 100;
      state.updateBannerDismissed = false;
      renderUpdatePopout();
      showToast(info.kind === 'ui-patch' ? 'UI update ready — click Reload!' : 'Update downloaded — click Restart to finish!');
    } else if (info.stage === 'error') {
      updateUiState.stage = 'available';
      updateUiState.percent = 0;
      renderUpdatePopout();
      showToast(info.error || 'Update download failed', 'error');
    }
  });

  async function checkAppUpdates(manual = false) {
    if (!window.usApi?.getUpdateStatus) return;
    try {
      const res = await window.usApi.getUpdateStatus(getPartnerIp(), getSignalingPort());
      const badge = document.getElementById('settings-update-badge');
      const info = document.getElementById('settings-update-info');

      if (res?.hasUpdate && res.available) {
        const srcText = res.available.source === 'shared-folder'
          ? 'Shared Folder'
          : res.available.source === 'github'
          ? 'Online'
          : 'Partner PC';
        updateUiState.version = res.available.version || '';
        updateUiState.source = srcText;
        updateUiState.kind = res.available.kind || 'installer';
        updateUiState.size = Number(res.available.size || 0);
        updateUiState.notes = res.available.notes || '';
        if (updateUiState.stage !== 'downloading') {
          updateUiState.stage = res.prepared ? 'ready' : 'available';
        }
        const isPatch = updateUiState.kind === 'ui-patch';
        if (badge) { badge.textContent = res.prepared ? (isPatch ? 'Reload Ready' : 'Restart Ready') : `${isPatch ? 'Quick Patch' : 'Update Ready'} (${srcText})`; badge.className = 'badge accent'; }
        if (info) info.textContent = isPatch
          ? `Quick UI patch (~${Math.max(1, Math.round((updateUiState.size || 0) / 1024))} KB) ready from ${srcText}. Applies in place with no reinstall.`
          : `Twogether v${res.available.version} is available from ${srcText}. Updates install silently and keep all your data.`;
        if (manual) {
          state.updateBannerDismissed = false;
          showToast(isPatch ? 'Quick UI update available — click Update at the top' : 'Update available — click Update at the top');
        }
      } else {
        updateUiState.stage = 'idle';
        if (badge) { badge.textContent = 'Up to date'; badge.className = 'badge'; }
        if (manual) showToast('Twogether is up to date');
      }
      renderUpdatePopout();
    } catch {}
  }

  async function runSelfUpdateNow() {
    if (updateUiState.stage === 'ready' && window.usApi?.restartToInstallUpdate) {
      const isPatch = updateUiState.kind === 'ui-patch';
      showToast(isPatch ? 'Reloading with latest UI...' : 'Restarting to install update...');
      const res = await window.usApi.restartToInstallUpdate();
      if (!res?.ok) showToast(res?.error || 'Could not apply update', 'error');
      else if (res.reloaded) {
        updateUiState.stage = 'idle';
        renderUpdatePopout();
      }
      return;
    }
    if (window.usApi?.prepareAppUpdate) {
      updateUiState.stage = 'downloading';
      updateUiState.percent = 5;
      state.updateBannerDismissed = false;
      renderUpdatePopout();
      const res = await window.usApi.prepareAppUpdate(getPartnerIp(), getSignalingPort());
      if (!res?.ok) {
        updateUiState.stage = 'available';
        renderUpdatePopout();
        showToast(res?.error || 'Could not download update', 'error');
      }
      return;
    }
    const res = await window.usApi.applyAppUpdate(getPartnerIp(), getSignalingPort());
    if (!res?.ok) showToast(res?.error || 'Could not auto-update', 'error');
  }

  document.getElementById('btn-install-app-update')?.addEventListener('click', runSelfUpdateNow);
  document.getElementById('btn-apply-update')?.addEventListener('click', runSelfUpdateNow);
  document.getElementById('btn-dismiss-app-update')?.addEventListener('click', () => {
    state.updateBannerDismissed = true;
    renderUpdatePopout();
  });
  document.getElementById('btn-check-update')?.addEventListener('click', () => checkAppUpdates(true));
  document.getElementById('btn-publish-update')?.addEventListener('click', async () => {
    const res = await window.usApi.publishAppUpdate();
    if (res?.ok) showToast('Published Twogether Setup.exe to shared updates folder!', 'success');
    else showToast(res?.error || 'Could not publish update', 'error');
  });

  async function boot() {
    window.UsIcons?.hydrate(document);
    initDesktopChrome();
    try {
      if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }
    } catch {}
    state.config = await window.usApi.getConfig();
    applyTheme(state.config);
    if (window.setSakuraReducedMotion) {
      window.setSakuraReducedMotion(Boolean(state.config.reducedMotion));
    }
    initDoodleStudio();
    window.UsVcAr?.init?.({
      getLocalStream: () => callState.localStream,
      getPc: () => callState.pc,
      sendSignal: (p) => sendPartnerSignal(p),
      toast: showToast,
      openModal,
      closeModal,
      getMyRole: activeRole,
      getPartnerName: () => getPartnerPerson().name
    });
    await refreshData();
    await refreshNetworkState();
    resetSlideshowTimer();
    openOnboardingWizard(false);
    if (activeRole() === 'princess' && !state.config?.surpriseSeenPrincess && !document.getElementById('onboarding-overlay')?.classList.contains('open')) {
      openSurpriseCurtain(false);
    }
    runNativeSync(false).catch(() => {});
    checkAppUpdates(false).catch(() => {});
    setInterval(() => refreshNetworkState().catch(() => {}), 35000);
    setInterval(() => runNativeSync(false).catch(() => {}), 180000);
    setInterval(() => checkAppUpdates(false).catch(() => {}), 60000);
  }

  boot();
})();
