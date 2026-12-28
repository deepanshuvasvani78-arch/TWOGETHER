(() => {
  // On Windows Electron, preload.js already injects window.usApi — do nothing.
  if (window.usApi) return;

  document.documentElement.classList.add('mobile-web-shell');
  if (document.body) document.body.classList.add('mobile-web-shell');
  else window.addEventListener('DOMContentLoaded', () => document.body?.classList.add('mobile-web-shell'));

  // Register PWA service worker for iOS/Android "Add to Home Screen"
  if ('serviceWorker' in navigator && /^https?:$/i.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const CFG_KEY = 'twogether_mobile_config_v1';
  const DATA_KEY = 'twogether_mobile_data_v1';

  const DEFAULT_CONFIG = {
    activeRole: 'mine',
    coupleRoomCode: '',
    cloudRelayUrl: /^https?:$/i.test(location.protocol) ? location.origin : '',
    theme: 'obsidian-pearl',
    firstRunDone: false,
    showCallPolaroidsInSlideshow: false,
    musicCallDucking: true,
    reducedMotion: false
  };

  function defaultData() {
    return {
      people: {
        mine: { name: 'Mr Mine', avatar: '🌙', mood: '', moodAt: 0 },
        princess: { name: 'My Princess', avatar: '🌸', mood: '', moodAt: 0 }
      },
      anniversary: { date: '2026-07-09' },
      theme: { preset: 'obsidian-pearl' },
      pinnedMeta: {},
      chat: [],
      memories: [],
      gallery: [],
      doodles: [],
      bucketList: [],
      dates: [],
      envelopes: [],
      loveCards: [],
      music: [],
      games: {}
    };
  }

  function loadCfg() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      return { ...DEFAULT_CONFIG, ...(raw ? JSON.parse(raw) : {}) };
    } catch {
      return { ...DEFAULT_CONFIG };
    }
  }

  function saveCfg(next) {
    try {
      localStorage.setItem(CFG_KEY, JSON.stringify(next));
    } catch {}
    return next;
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(DATA_KEY);
      if (!raw) return defaultData();
      return { ...defaultData(), ...JSON.parse(raw) };
    } catch {
      return defaultData();
    }
  }

  function saveStore(data) {
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(data));
    } catch {}
    return data;
  }

  const listeners = {
    signal: new Set(),
    roomUpdate: new Set(),
    dataChanged: new Set(),
    updateProgress: new Set()
  };

  function emit(set, payload) {
    for (const fn of set) {
      try { fn(payload); } catch {}
    }
  }

  let ws = null;
  let wsConnected = false;
  let partnerOnline = false;
  let currentRoomId = '';
  let reconnectTimer = null;

  async function deriveRoomId(passphrase) {
    const clean = String(passphrase || '').trim().toLowerCase();
    if (!clean) return '';
    const enc = new TextEncoder().encode(`twogether-room:${clean}`);
    const hashBuf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(hashBuf)).map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
  }

  function getRelayHttpBase() {
    const cfg = loadCfg();
    const raw = String(cfg.cloudRelayUrl || '').trim().replace(/\/+$/, '');
    if (raw) return raw;
    if (/^https?:$/i.test(location.protocol)) return location.origin;
    return '';
  }

  function getRelayWsUrl(roomId, role) {
    const base = getRelayHttpBase();
    if (!base || !roomId) return '';
    const wsBase = base.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:');
    return `${wsBase}/ws?room=${encodeURIComponent(roomId)}&role=${encodeURIComponent(role)}`;
  }

  async function connectRelay() {
    const cfg = loadCfg();
    const roomId = await deriveRoomId(cfg.coupleRoomCode);
    currentRoomId = roomId;
    if (!roomId || !getRelayHttpBase()) {
      if (ws) { try { ws.close(); } catch {} ws = null; }
      wsConnected = false;
      partnerOnline = false;
      return;
    }
    const wsUrl = getRelayWsUrl(roomId, cfg.activeRole || 'mine');
    if (!wsUrl) return;
    if (ws && ws.url === wsUrl && (ws.readyState === 0 || ws.readyState === 1)) return;

    if (ws) { try { ws.close(); } catch {} ws = null; }
    try {
      ws = new WebSocket(wsUrl);
      ws.onopen = () => {
        wsConnected = true;
        emit(listeners.roomUpdate, { paired: true, partnerOnline, cloudConnected: true });
        syncWithCloud(false).catch(() => {});
      };
      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(String(ev.data || '{}'));
          if (msg.type === 'presence') {
            partnerOnline = Boolean(msg.partnerOnline);
            emit(listeners.roomUpdate, { paired: true, partnerOnline, cloudConnected: true });
            return;
          }
          if (msg.type === 'room_data_updated') {
            syncWithCloud(true).catch(() => {});
            return;
          }
          emit(listeners.signal, msg);
        } catch {}
      };
      ws.onclose = () => {
        wsConnected = false;
        partnerOnline = false;
        emit(listeners.roomUpdate, { paired: Boolean(currentRoomId), partnerOnline: false, cloudConnected: false });
        clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(() => connectRelay().catch(() => {}), 4000);
      };
    } catch {}
  }

  function snapshotToItems(data) {
    return {
      'snapshot.json': {
        mtime: Number(data._mtime || Date.now()),
        data
      }
    };
  }

  async function syncWithCloud(notifyIfChanged = true) {
    const base = getRelayHttpBase();
    const cfg = loadCfg();
    const roomId = await deriveRoomId(cfg.coupleRoomCode);
    if (!base || !roomId) return { ok: false, error: 'No cloud relay or room passphrase configured' };

    const local = loadStore();
    const res = await fetch(`${base}/api/room/${encodeURIComponent(roomId)}/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: cfg.activeRole || 'mine', items: snapshotToItems(local) })
    });
    const json = await res.json();
    const remoteSnap = json?.items?.['snapshot.json'];
    if (remoteSnap && remoteSnap.data && Number(remoteSnap.mtime || 0) > Number(local._mtime || 0)) {
      saveStore({ ...defaultData(), ...remoteSnap.data, _mtime: remoteSnap.mtime });
      if (notifyIfChanged) emit(listeners.dataChanged, { source: 'cloud' });
    }
    return { ok: true };
  }

  function mutateData(fn) {
    const d = loadStore();
    fn(d);
    d._mtime = Date.now();
    saveStore(d);
    emit(listeners.dataChanged, { source: 'local' });
    syncWithCloud(false).catch(() => {});
    return d;
  }

  function upsertById(arr, item) {
    const next = { id: item.id || `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, ...item };
    const idx = arr.findIndex((x) => x.id === next.id);
    if (idx >= 0) arr[idx] = { ...arr[idx], ...next };
    else arr.push(next);
    return next;
  }

  function pickFilesBrowser(accept, multiple = false) {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = accept;
      input.multiple = multiple;
      input.onchange = async () => {
        const files = Array.from(input.files || []);
        const out = [];
        for (const f of files) {
          const url = URL.createObjectURL(f);
          out.push({ path: url, url, name: f.name, size: f.size, file: f });
        }
        resolve(out);
      };
      input.click();
    });
  }

  function readFileAsDataUrl(file, maxDim = 1280) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (!file.type.startsWith('image/')) {
          resolve(String(reader.result || ''));
          return;
        }
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => resolve(String(reader.result || ''));
        img.src = String(reader.result || '');
      };
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });
  }

  window.usApi = {
    isMobileWeb: true,
    getConfig: async () => loadCfg(),
    saveConfig: async (patch) => {
      const next = saveCfg({ ...loadCfg(), ...(patch || {}) });
      connectRelay().catch(() => {});
      return next;
    },
    selectDataFolder: async () => ({ ok: false }),
    openDataFolder: async () => {},
    getAppInfo: async () => ({ version: '8.0.0-mobile', platform: 'mobile' }),
    getLoginItem: async () => false,
    setLoginItem: async () => false,
    openExternal: async (url) => { if (url) window.open(url, '_blank', 'noopener'); },
    getFolderStats: async () => ({ bytes: 0, files: 0 }),
    exportBackupZip: async () => ({ ok: false }),
    minimizeWindow: () => {},
    toggleMaximizeWindow: () => {},
    closeWindow: () => {},
    showWindow: () => {},
    isWindowMaximized: async () => false,
    setWindowFullscreen: async () => false,
    isWindowFullscreen: async () => false,
    getPathForFile: () => '',
    onWindowMaximized: () => () => {},

    loadAllData: async () => loadStore(),
    savePerson: async (role, data) => mutateData((d) => {
      d.people = d.people || {};
      d.people[role] = { ...(d.people[role] || {}), ...(data || {}) };
    }).people[role],
    saveMood: async (role, data) => mutateData((d) => {
      d.people = d.people || {};
      d.people[role] = { ...(d.people[role] || {}), ...(data || {}), moodAt: Date.now() };
    }).people[role],
    saveAnniversary: async (data) => mutateData((d) => { d.anniversary = { ...(d.anniversary || {}), ...(data || {}) }; }).anniversary,
    saveSharedTheme: async (data) => mutateData((d) => { d.theme = { ...(d.theme || {}), ...(data || {}) }; }).theme,

    sendChatMessage: async (payload) => {
      let msg;
      mutateData((d) => { msg = upsertById(d.chat, { createdAt: Date.now(), ...payload }); });
      return msg;
    },
    deleteChatMessage: async (id) => mutateData((d) => { d.chat = d.chat.filter((x) => x.id !== id); }),
    pickChatMedia: async () => {
      const picked = await pickFilesBrowser('image/*', false);
      if (!picked[0]?.file) return null;
      const dataUrl = await readFileAsDataUrl(picked[0].file, 1080);
      return { ok: true, path: dataUrl, url: dataUrl, relMedia: dataUrl };
    },
    toggleChatReaction: async ({ id, emoji, role }) => mutateData((d) => {
      const msg = d.chat.find((x) => x.id === id);
      if (!msg) return;
      msg.reactions = msg.reactions || {};
      const list = Array.isArray(msg.reactions[emoji]) ? msg.reactions[emoji] : [];
      msg.reactions[emoji] = list.includes(role) ? list.filter((r) => r !== role) : [...list, role];
    }),

    pickMediaFile: async () => {
      const picked = await pickFilesBrowser('image/*', false);
      if (!picked[0]?.file) return null;
      const dataUrl = await readFileAsDataUrl(picked[0].file, 1280);
      return { ok: true, path: dataUrl, url: dataUrl };
    },
    saveMemory: async (payload) => {
      let item;
      mutateData((d) => { item = upsertById(d.memories, payload); });
      return item;
    },
    deleteMemory: async (id) => mutateData((d) => { d.memories = d.memories.filter((x) => x.id !== id); }),

    pickGalleryPhotos: async () => {
      const picked = await pickFilesBrowser('image/*', true);
      const out = [];
      for (const p of picked) {
        if (p.file) out.push(await readFileAsDataUrl(p.file, 1280));
      }
      return out;
    },
    pickThemeBackground: async () => {
      const picked = await pickFilesBrowser('image/*', false);
      if (!picked[0]?.file) return null;
      return await readFileAsDataUrl(picked[0].file, 1440);
    },
    saveGalleryItem: async (payload) => {
      let item;
      mutateData((d) => { item = upsertById(d.gallery, payload); });
      return item;
    },
    deleteGalleryItem: async (id) => mutateData((d) => { d.gallery = d.gallery.filter((x) => x.id !== id); }),

    saveDoodle: async (payload) => {
      let item;
      mutateData((d) => { item = upsertById(d.doodles, payload); });
      return item;
    },
    deleteDoodle: async (id) => mutateData((d) => { d.doodles = d.doodles.filter((x) => x.id !== id); }),

    saveBucketItem: async (payload) => {
      let item;
      mutateData((d) => { item = upsertById(d.bucketList, payload); });
      return item;
    },
    deleteBucketItem: async (id) => mutateData((d) => { d.bucketList = d.bucketList.filter((x) => x.id !== id); }),

    saveDateItem: async (payload) => {
      let item;
      mutateData((d) => { item = upsertById(d.dates, payload); });
      return item;
    },
    deleteDateItem: async (id) => mutateData((d) => { d.dates = d.dates.filter((x) => x.id !== id); }),

    pickWatchVideo: async () => null,
    pickWatchSubtitle: async () => null,
    listDisplaySources: async () => [],
    setDisplaySource: async () => false,
    registerDroppedVideo: async () => null,
    saveMediaBuffer: async ({ dataUrl }) => ({ ok: true, path: dataUrl, url: dataUrl }),
    importMediaPath: async (p) => ({ ok: true, path: p, url: p }),
    saveMediaCopy: async () => ({ ok: false }),
    savePinnedMeta: async (patch) => mutateData((d) => { d.pinnedMeta = { ...(d.pinnedMeta || {}), ...(patch || {}) }; }).pinnedMeta,
    saveEnvelope: async (payload) => {
      let item;
      mutateData((d) => { item = upsertById(d.envelopes, payload); });
      return item;
    },
    deleteEnvelope: async (id) => mutateData((d) => { d.envelopes = d.envelopes.filter((x) => x.id !== id); }),
    saveLoveCard: async (payload) => {
      let item;
      mutateData((d) => { item = upsertById(d.loveCards, payload); });
      return item;
    },
    deleteLoveCard: async (id) => mutateData((d) => { d.loveCards = d.loveCards.filter((x) => x.id !== id); }),
    saveMusicItem: async (payload) => {
      let item;
      mutateData((d) => { item = upsertById(d.music, payload); });
      return item;
    },
    pickAudioFiles: async () => {
      const picked = await pickFilesBrowser('audio/*,.mp3,.wav,.m4a,.ogg,.flac', true);
      return picked.map((p) => ({ url: p.url, name: p.name.replace(/\.[^.]+$/, '') }));
    },
    deleteMusicItem: async (id) => mutateData((d) => { d.music = d.music.filter((x) => x.id !== id); }),
    fetchMusicTitle: async () => '',
    saveGameState: async (gameKey, stateObj) => mutateData((d) => {
      d.games = d.games || {};
      d.games[gameKey] = stateObj;
    }).games[gameKey],

    getTailscaleStatus: async () => ({ installed: false, running: false, ip: '' }),
    wakeTailscale: async () => ({ ok: false }),
    getLanPeers: async () => [],
    getRoomState: async () => ({
      paired: Boolean(currentRoomId),
      partnerOnline,
      cloudConnected: wsConnected,
      roomId: currentRoomId
    }),
    pingPartner: async () => ({ ok: partnerOnline }),
    sendSignal: async (_ip, _port, payload) => {
      if (ws && ws.readyState === 1) {
        ws.send(JSON.stringify(payload));
        return { ok: true };
      }
      return { ok: false, error: 'Cloud relay disconnected' };
    },
    getSignalingState: async () => ({ running: wsConnected, port: 0, cloud: true }),
    setCallPopout: async () => {},
    getSyncManifest: async () => ({}),
    exportSyncItems: async () => ({}),
    applyIncomingSyncItems: async () => ({}),
    httpSyncNow: async () => syncWithCloud(true),
    getUpdateStatus: async () => ({ hasUpdate: false }),
    publishAppUpdate: async () => ({ ok: false }),
    prepareAppUpdate: async () => ({ ok: false }),
    restartToInstallUpdate: async () => ({ ok: false }),
    applyAppUpdate: async () => ({ ok: false }),
    rollbackUiPatch: async () => ({ ok: false }),

    onSignal: (cb) => { listeners.signal.add(cb); return () => listeners.signal.delete(cb); },
    onRoomUpdate: (cb) => { listeners.roomUpdate.add(cb); return () => listeners.roomUpdate.delete(cb); },
    onDataChanged: (cb) => { listeners.dataChanged.add(cb); return () => listeners.dataChanged.delete(cb); },
    onUpdateProgress: (cb) => { listeners.updateProgress.add(cb); return () => listeners.updateProgress.delete(cb); }
  };

  connectRelay().catch(() => {});
})();
