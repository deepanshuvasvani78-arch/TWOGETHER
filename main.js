const {
  app,
  BrowserWindow,
  ipcMain,
  dialog,
  shell,
  protocol,
  net,
  session,
  desktopCapturer,
  Tray,
  Menu,
  nativeImage,
  screen
} = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');
const https = require('https');
const crypto = require('crypto');
const zlib = require('zlib');
const dgram = require('dgram');
const { execFile, spawn } = require('child_process');
const { pathToFileURL } = require('url');

const DEFAULT_DATA_DIR = 'C:\\New folder\\US';
const DEFAULT_SIGNALING_PORT = 45678;
const REMOTE_UPDATE_BASE = 'https://raw.githubusercontent.com/deepanshuvasvani78-arch/TWOGETHER/main';
const ALLOWED_PATCH_FILE = /^renderer\/[a-zA-Z0-9._-]+\.(html|js|css)$/;
let loadedFromPatch = false;

function getUiPatchDir() {
  return path.join(app.getPath('userData'), 'ui-patch');
}

function getBundledBuildInfo() {
  try {
    const p = path.join(__dirname, 'build-info.json');
    if (fs.existsSync(p)) {
      const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
      return {
        version: parsed.version || app.getVersion(),
        buildId: Number(parsed.buildId || 0),
        mode: 'app'
      };
    }
  } catch {}
  return { version: app.getVersion(), buildId: 0, mode: 'app' };
}

function getActivePatchInfo() {
  try {
    const dir = getUiPatchDir();
    const infoPath = path.join(dir, 'patch-info.json');
    const idxPath = path.join(dir, 'renderer', 'index.html');
    const appPath = path.join(dir, 'renderer', 'app.js');
    if (!fs.existsSync(infoPath) || !fs.existsSync(idxPath) || !fs.existsSync(appPath)) return null;
    const bundled = getBundledBuildInfo();
    const parsed = JSON.parse(fs.readFileSync(infoPath, 'utf8'));
    const pBuildId = Number(parsed.buildId || 0);
    // Automatically ignore any patch older than or equal to the installed app binary
    if (pBuildId <= bundled.buildId) return null;
    return {
      version: parsed.version || bundled.version,
      buildId: pBuildId,
      notes: parsed.notes || '',
      indexPath: idxPath,
      mode: 'patch'
    };
  } catch {
    return null;
  }
}

function getLocalBuildInfo() {
  return getActivePatchInfo() || getBundledBuildInfo();
}

function getPublishedUpdateMeta() {
  const dataDir = getDataDir();
  const verPath = path.join(dataDir, 'updates', 'version.json');
  const setupPath = path.join(dataDir, 'updates', 'Twogether Setup.exe');
  const legacyPath = path.join(dataDir, 'updates', 'Twogether.exe');
  const meta = safeReadJson(verPath, null);
  if (meta && fs.existsSync(setupPath)) {
    return {
      version: meta.version || app.getVersion(),
      buildId: Number(meta.buildId || 0),
      exePath: setupPath,
      fileName: 'Twogether Setup.exe',
      kind: 'installer'
    };
  }
  if (meta && fs.existsSync(legacyPath)) {
    return {
      version: meta.version || app.getVersion(),
      buildId: Number(meta.buildId || 0),
      exePath: legacyPath,
      fileName: 'Twogether.exe',
      kind: 'portable'
    };
  }
  return null;
}

function getPublishedPatchMeta() {
  const candidates = [
    path.join(getDataDir(), 'updates'),
    path.join(__dirname, 'dist')
  ];
  let best = null;
  for (const dir of candidates) {
    const metaPath = path.join(dir, 'ui-patch.json');
    const bundlePath = path.join(dir, 'ui-patch.bundle.gz');
    const meta = safeReadJson(metaPath, null);
    if (!meta || !meta.sha256 || !fs.existsSync(bundlePath)) continue;
    const bid = Number(meta.buildId || 0);
    if (!best || bid > best.buildId) {
      best = {
        version: meta.version || app.getVersion(),
        buildId: bid,
        sha256: String(meta.sha256),
        size: Number(meta.size || fs.statSync(bundlePath).size),
        notes: String(meta.notes || ''),
        bundlePath,
        fileName: 'ui-patch.bundle.gz',
        kind: 'ui-patch'
      };
    }
  }
  return best;
}

function copyAssetsIntoPatch(stageDir) {
  const srcAssets = path.join(__dirname, 'assets');
  const dstAssets = path.join(stageDir, 'assets');
  fs.mkdirSync(dstAssets, { recursive: true });
  try {
    for (const entry of fs.readdirSync(srcAssets)) {
      const sp = path.join(srcAssets, entry);
      const dp = path.join(dstAssets, entry);
      if (fs.statSync(sp).isFile()) fs.writeFileSync(dp, fs.readFileSync(sp));
    }
  } catch {}
}

function applyUiPatchBuffer(gzBuf, expectedMeta) {
  const actualHash = crypto.createHash('sha256').update(gzBuf).digest('hex');
  if (expectedMeta?.sha256 && actualHash.toLowerCase() !== String(expectedMeta.sha256).toLowerCase()) {
    throw new Error('Patch checksum mismatch — update cancelled safely.');
  }
  const parsed = JSON.parse(zlib.gunzipSync(gzBuf).toString('utf8'));
  const files = parsed?.files;
  if (!files || typeof files !== 'object' || !files['renderer/index.html'] || !files['renderer/app.js']) {
    throw new Error('Invalid UI patch bundle.');
  }
  const entries = Object.entries(files);
  for (const [rel, content] of entries) {
    if (!ALLOWED_PATCH_FILE.test(rel) || typeof content !== 'string') {
      throw new Error(`Disallowed file in UI patch: ${rel}`);
    }
  }

  const finalDir = getUiPatchDir();
  const stageDir = path.join(app.getPath('userData'), 'ui-patch-next');
  const backupDir = path.join(app.getPath('userData'), 'ui-patch-prev');
  fs.rmSync(stageDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(stageDir, 'renderer'), { recursive: true });
  for (const [rel, content] of entries) {
    const fileName = rel.replace(/^renderer\//, '');
    fs.writeFileSync(path.join(stageDir, 'renderer', fileName), content, 'utf8');
  }
  copyAssetsIntoPatch(stageDir);
  const patchInfo = {
    version: parsed.version || expectedMeta?.version || app.getVersion(),
    buildId: Number(parsed.buildId || expectedMeta?.buildId || Date.now()),
    notes: String(parsed.notes || expectedMeta?.notes || ''),
    sha256: actualHash,
    appliedAt: Date.now()
  };
  fs.writeFileSync(path.join(stageDir, 'patch-info.json'), JSON.stringify(patchInfo, null, 2), 'utf8');

  fs.rmSync(backupDir, { recursive: true, force: true });
  if (fs.existsSync(finalDir)) fs.renameSync(finalDir, backupDir);
  try {
    fs.renameSync(stageDir, finalDir);
    fs.rmSync(backupDir, { recursive: true, force: true });
  } catch (err) {
    if (fs.existsSync(backupDir) && !fs.existsSync(finalDir)) fs.renameSync(backupDir, finalDir);
    throw err;
  }
  return { ...patchInfo, indexPath: path.join(finalDir, 'renderer', 'index.html') };
}

function loadMainUI(win) {
  if (!win || win.isDestroyed()) return;
  const activePatch = getActivePatchInfo();
  if (activePatch && fs.existsSync(activePatch.indexPath)) {
    loadedFromPatch = true;
    win.loadFile(activePatch.indexPath);
    return;
  }
  loadedFromPatch = false;
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

const SUBFOLDERS = [
  'people',
  'moods',
  'meta',
  'memories',
  'gallery',
  'media',
  'doodles',
  'bucket',
  'chat',
  'reactions',
  'dates',
  'music',
  'games',
  'envelopes',
  'lovecards',
  'updates'
];

let mainWindow = null;
let tray = null;
let isQuitting = false;
let isCallPopout = false;
let savedNormalBounds = null;
let savedWasMaximized = false;
let signalingServer = null;
let signalingState = { listening: false, port: DEFAULT_SIGNALING_PORT, error: null };
let fsWatcher = null;
let watchDebounceTimer = null;
const allowedExternalVideos = new Map();
let selectedDisplaySourceId = null;
let selectedDisplayShareAudio = true;
const INSTANCE_ID = crypto.randomBytes(6).toString('hex');
let roomSseReq = null;
let roomReconnectTimer = null;
let roomBeaconTimer = null;
let roomActiveTopic = '';
let roomState = { connected: false, roomConfigured: false, partnerOnlineAt: 0, error: null };
let lanSocket = null;
let lanBroadcastTimer = null;
const lanPeers = new Map();

// Must be registered before app is ready
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'usmedia',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      stream: true,
      corsEnabled: true
    }
  },
  {
    scheme: 'usvideo',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      stream: true,
      corsEnabled: true
    }
  }
]);

function getConfigPath() {
  return path.join(app.getPath('userData'), 'us-config.json');
}

function resolveDefaultDataDir() {
  if (fs.existsSync(DEFAULT_DATA_DIR)) return DEFAULT_DATA_DIR;
  try {
    return path.join(app.getPath('documents'), 'Twogether');
  } catch {
    return DEFAULT_DATA_DIR;
  }
}

function loadConfig() {
  const defaults = {
    dataDir: resolveDefaultDataDir(),
    activeRole: 'mine',
    manualPartnerIp: '',
    signalingPort: DEFAULT_SIGNALING_PORT,
    coupleRoomCode: '',
    cloudRelayUrl: '',
    turnUrl: '',
    turnUser: '',
    turnPass: '',
    whisperMode: false,
    videoQuality: '720p',
    nightBoost: false,
    arcadeTokens: { mine: '🌙', princess: '🌸', mineColor: '#3b82f6', princessColor: '#f472b6' },
    livingSky: true,
    titleTagline: 'Our Little World',
    firstRunDone: false,
    surpriseSeenPrincess: false,
    surpriseMessage: 'I stayed up crafting a brand new look for our little world while you were sleeping. Every corner was made just for you.',
    reducedMotion: false,
    soundEffects: true,
    minimizeToTray: true,
    syncThemeTogether: true,
    showCallPolaroidsInSlideshow: false,
    musicCallDucking: true,
    themeId: 'sakura-night',
    customTheme: {
      bg: '#13091f',
      card: '#1d0f2e',
      accent: '#f49ac2',
      text: '#fdf5f9',
      petal: '#f49ac2',
      scene: 'sparkles',
      bgImage: '',
      bgImageUrl: '',
      bgDim: 0.55,
      bgBlur: 4
    }
  };
  try {
    const cfgPath = getConfigPath();
    const legacyPaths = [
      path.join(app.getPath('appData'), 'twogether-Our little world', 'us-config.json'),
      path.join(app.getPath('appData'), 'us', 'us-config.json')
    ];
    const sourcePath = fs.existsSync(cfgPath)
      ? cfgPath
      : legacyPaths.find((p) => fs.existsSync(p));
    if (sourcePath) {
      const parsed = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
      const merged = { ...defaults, ...parsed };
      if (sourcePath !== cfgPath) {
        fs.mkdirSync(path.dirname(cfgPath), { recursive: true });
        fs.writeFileSync(cfgPath, JSON.stringify(merged, null, 2), 'utf8');
      }
      return merged;
    }
  } catch (err) {
    console.error('Failed to load config:', err);
  }
  return defaults;
}

function saveConfig(patch) {
  const current = loadConfig();
  const next = { ...current, ...patch };
  try {
    fs.mkdirSync(path.dirname(getConfigPath()), { recursive: true });
    fs.writeFileSync(getConfigPath(), JSON.stringify(next, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to save config:', err);
  }
  return next;
}

function getDataDir() {
  return loadConfig().dataDir || resolveDefaultDataDir();
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function isConflictOrTemp(name) {
  const lower = name.toLowerCase();
  return (
    lower.includes('.sync-conflict') ||
    lower.startsWith('.syncthing.') ||
    lower.endsWith('.tmp')
  );
}

function safeReadJson(filePath, fallback = null) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    if (isConflictOrTemp(path.basename(filePath))) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8').trim();
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJsonSafe(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function ensureDataStructure(dataDir) {
  try {
    fs.mkdirSync(dataDir, { recursive: true });
    for (const sub of SUBFOLDERS) {
      fs.mkdirSync(path.join(dataDir, sub), { recursive: true });
    }

    const defaults = [
      {
        rel: path.join('people', 'mine.json'),
        data: { role: 'mine', name: 'Mr Mine', avatar: '🌙', avatarImage: null, updatedAt: Date.now() }
      },
      {
        rel: path.join('people', 'princess.json'),
        data: { role: 'princess', name: 'My Princess', avatar: '🌸', avatarImage: null, updatedAt: Date.now() }
      },
      {
        rel: path.join('moods', 'mine.json'),
        data: { emoji: '🌙', note: 'Under the same moon', updatedAt: Date.now() }
      },
      {
        rel: path.join('moods', 'princess.json'),
        data: { emoji: '🌸', note: 'Thinking of you', updatedAt: Date.now() }
      },
      {
        rel: path.join('meta', 'anniversary.json'),
        data: { date: '2024-02-14', title: 'Our Anniversary', updatedAt: Date.now() }
      }
    ];

    for (const item of defaults) {
      const target = path.join(dataDir, item.rel);
      if (!fs.existsSync(target)) {
        writeJsonSafe(target, item.data);
      }
    }
  } catch (err) {
    console.error('ensureDataStructure error:', err);
  }
}

function readJsonDir(dataDir, subFolder) {
  const dirPath = path.join(dataDir, subFolder);
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (!entry.name.toLowerCase().endsWith('.json')) continue;
    if (isConflictOrTemp(entry.name)) continue;
    const fullPath = path.join(dirPath, entry.name);
    const parsed = safeReadJson(fullPath, null);
    if (parsed && typeof parsed === 'object') {
      results.push({
        ...parsed,
        _fileName: entry.name,
        id: parsed.id || entry.name.replace(/\.json$/i, '')
      });
    }
  }
  return results;
}

function findFileById(dataDir, subFolder, id) {
  const dirPath = path.join(dataDir, subFolder);
  if (!fs.existsSync(dirPath)) return null;
  const direct = path.join(dirPath, `${id}.json`);
  if (fs.existsSync(direct)) return direct;

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.json')) continue;
    if (isConflictOrTemp(entry.name)) continue;
    const fullPath = path.join(dirPath, entry.name);
    const parsed = safeReadJson(fullPath, null);
    if (parsed && parsed.id === id) return fullPath;
  }
  return null;
}

function resolveMediaUrl(dataDir, mediaField) {
  if (!mediaField || typeof mediaField !== 'string') return null;
  if (mediaField.startsWith('data:') || mediaField.startsWith('usmedia://')) {
    return mediaField;
  }
  let cleaned = mediaField.replace(/\\/g, '/').replace(/^\/+/, '');
  // Check if file exists directly or inside media/
  const directCandidate = path.join(dataDir, cleaned);
  if (fs.existsSync(directCandidate) && fs.statSync(directCandidate).isFile()) {
    return `usmedia://local/${cleaned.split('/').map(encodeURIComponent).join('/')}`;
  }
  const inMedia = path.join(dataDir, 'media', path.basename(cleaned));
  if (fs.existsSync(inMedia) && fs.statSync(inMedia).isFile()) {
    return `usmedia://local/media/${encodeURIComponent(path.basename(cleaned))}`;
  }
  return `usmedia://local/${cleaned.split('/').map(encodeURIComponent).join('/')}`;
}

function normalizePerson(raw, role) {
  const isMine = role === 'mine';
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    role,
    name: r.name || r.displayName || (isMine ? 'Mr Mine' : 'My Princess'),
    avatar: r.avatar || r.emoji || (isMine ? '🌙' : '🌸'),
    avatarImage: r.avatarImage || r.photo || r.image || null,
    updatedAt: Number(r.updatedAt || r.ts || 0)
  };
}

function normalizeMood(raw, role) {
  const isMine = role === 'mine';
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    emoji: r.emoji || r.mood || (isMine ? '🌙' : '🌸'),
    note: r.note || r.status || r.text || '',
    updatedAt: Number(r.updatedAt || r.ts || 0)
  };
}

function detectMediaType(mediaName) {
  if (!mediaName) return 'none';
  const lower = mediaName.toLowerCase();
  if (/\.(mp3|wav|ogg|m4a|aac)$/.test(lower) || lower.startsWith('data:audio/')) {
    return 'audio';
  }
  if (/\.(mp4|webm|mov|mkv|avi|m4v)$/.test(lower) || lower.startsWith('data:video/')) {
    return 'video';
  }
  return 'image';
}

function loadAllData() {
  const dataDir = getDataDir();
  ensureDataStructure(dataDir);

  const minePerson = normalizePerson(safeReadJson(path.join(dataDir, 'people', 'mine.json')), 'mine');
  const princessPerson = normalizePerson(safeReadJson(path.join(dataDir, 'people', 'princess.json')), 'princess');

  const mineMood = normalizeMood(safeReadJson(path.join(dataDir, 'moods', 'mine.json')), 'mine');
  const princessMood = normalizeMood(safeReadJson(path.join(dataDir, 'moods', 'princess.json')), 'princess');

  const rawAnniv = safeReadJson(path.join(dataDir, 'meta', 'anniversary.json'), {});
  const anniversary = {
    date: rawAnniv.date || rawAnniv.anniversary || rawAnniv.startDate || '2024-02-14',
    title: rawAnniv.title || rawAnniv.label || 'Our Anniversary',
    updatedAt: Number(rawAnniv.updatedAt || 0)
  };

  const rawTheme = safeReadJson(path.join(dataDir, 'meta', 'theme.json'), null);
  let sharedTheme = null;
  if (rawTheme && typeof rawTheme === 'object') {
    const rawCt = rawTheme.customTheme || {};
    const bgImage = rawCt.bgImage || '';
    const bgImageUrl = bgImage ? resolveMediaUrl(dataDir, bgImage) : rawCt.bgImageUrl || '';
    sharedTheme = {
      themeId: rawTheme.themeId || 'sakura-night',
      customTheme: {
        bg: rawCt.bg || '#13091f',
        card: rawCt.card || '#1d0f2e',
        accent: rawCt.accent || '#f49ac2',
        text: rawCt.text || '#fdf5f9',
        petal: rawCt.petal || '#f49ac2',
        scene: rawCt.scene || 'sparkles',
        bgImage,
        bgImageUrl,
        bgDim: rawCt.bgDim ?? 0.55,
        bgBlur: rawCt.bgBlur ?? 4
      },
      updatedAt: Number(rawTheme.updatedAt || 0),
      updatedBy: rawTheme.updatedBy || ''
    };
  }

  const memories = readJsonDir(dataDir, 'memories')
    .map((m) => {
      const rawMedia = m.media || m.mediaPath || m.file || m.photo || m.image || '';
      return {
        id: m.id,
        date: m.date || (m.createdAt ? new Date(m.createdAt).toISOString().slice(0, 10) : ''),
        caption: m.caption || m.title || m.text || m.note || '',
        location: m.location || m.place || '',
        media: rawMedia,
        mediaUrl: resolveMediaUrl(dataDir, rawMedia),
        mediaType: m.mediaType || detectMediaType(rawMedia),
        favorite: Boolean(m.favorite),
        author: m.author || m.createdBy || '',
        createdAt: Number(m.createdAt || m.ts || 0),
        updatedAt: Number(m.updatedAt || m.createdAt || 0)
      };
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.createdAt - a.createdAt);

  const doodles = readJsonDir(dataDir, 'doodles')
    .map((d) => ({
      id: d.id,
      title: d.title || 'Sakura Doodle',
      author: d.author || d.by || 'mine',
      pngData: d.pngData || d.dataUrl || d.image || d.img || '',
      stickers: Array.isArray(d.stickers) ? d.stickers : [],
      createdAt: Number(d.createdAt || d.ts || 0)
    }))
    .sort((a, b) => b.createdAt - a.createdAt);

  const bucket = readJsonDir(dataDir, 'bucket')
    .map((b) => ({
      id: b.id,
      title: b.title || b.text || b.name || '',
      category: ['Travel', 'Food', 'Movies', 'Little Things'].includes(b.category)
        ? b.category
        : 'Little Things',
      notes: b.notes || b.note || '',
      completed: Boolean(b.completed || b.done),
      completedAt: b.completedAt || null,
      completedBy: b.completedBy || null,
      createdBy: b.createdBy || b.author || '',
      createdAt: Number(b.createdAt || b.ts || 0)
    }))
    .sort((a, b) => Number(a.completed) - Number(b.completed) || b.createdAt - a.createdAt);

  const chat = readJsonDir(dataDir, 'chat')
    .map((c) => {
      const media = c.media || null;
      return {
        id: c.id,
        sender: c.sender || c.from || c.author || c.role || 'mine',
        senderName: c.senderName || '',
        text: c.text || c.message || c.body || '',
        media,
        mediaUrl: media ? resolveMediaUrl(dataDir, media) : null,
        mediaType: c.mediaType || (media ? detectMediaType(media) : 'none'),
        doodleData: c.doodleData || null,
        doodleTitle: c.doodleTitle || '',
        replyTo: c.replyTo || null,
        createdAt: Number(c.createdAt || c.ts || c.timestamp || 0)
      };
    })
    .sort((a, b) => a.createdAt - b.createdAt);

  const reactions = readJsonDir(dataDir, 'reactions').map((r) => ({
    id: r.id,
    messageId: r.messageId || '',
    emoji: r.emoji || '❤️',
    actor: r.actor || 'mine',
    actorName: r.actorName || '',
    createdAt: Number(r.createdAt || 0)
  }));

  const gallery = readJsonDir(dataDir, 'gallery')
    .map((g) => {
      const rawMedia = g.media || g.file || g.photo || '';
      return {
        id: g.id,
        title: g.title || g.caption || '',
        category: g.category || 'Us Together',
        media: rawMedia,
        mediaUrl: resolveMediaUrl(dataDir, rawMedia),
        mediaType: g.mediaType || detectMediaType(rawMedia),
        favorite: Boolean(g.favorite),
        author: g.author || '',
        createdAt: Number(g.createdAt || g.ts || 0),
        updatedAt: Number(g.updatedAt || g.createdAt || 0)
      };
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  const dates = readJsonDir(dataDir, 'dates')
    .map((d) => ({
      id: d.id,
      title: d.title || d.name || 'Special Day',
      date: d.date || '',
      category: d.category || 'Date',
      note: d.note || '',
      createdBy: d.createdBy || '',
      createdAt: Number(d.createdAt || d.ts || 0)
    }))
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  const music = readJsonDir(dataDir, 'music')
    .map((m) => ({
      id: m.id,
      title: m.title || 'Favorite Track',
      url: m.url || '',
      kind: m.kind || 'link',
      addedBy: m.addedBy || '',
      createdAt: Number(m.createdAt || 0)
    }))
    .sort((a, b) => b.createdAt - a.createdAt);

  const games = {};
  for (const g of readJsonDir(dataDir, 'games')) {
    const key = g.gameKey || g.id;
    if (key) games[key] = g;
  }

  const envelopes = readJsonDir(dataDir, 'envelopes')
    .map((e) => {
      const voice = e.voiceMedia || '';
      return {
        id: e.id,
        title: e.title || 'A Morning Note for You',
        message: e.message || '',
        voiceMedia: voice,
        voiceUrl: voice ? resolveMediaUrl(dataDir, voice) : null,
        author: e.author || 'mine',
        authorName: e.authorName || 'Mr Mine',
        opened: Boolean(e.opened),
        openedAt: Number(e.openedAt || 0),
        createdAt: Number(e.createdAt || 0)
      };
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  const lovecards = readJsonDir(dataDir, 'lovecards')
    .map((c) => ({
      id: c.id,
      text: c.text || '',
      author: c.author || 'mine',
      authorName: c.authorName || '',
      createdAt: Number(c.createdAt || 0)
    }))
    .sort((a, b) => b.createdAt - a.createdAt);

  const pinnedMeta = safeReadJson(path.join(dataDir, 'meta', 'pinned.json'), {});

  return {
    dataDir,
    people: { mine: minePerson, princess: princessPerson },
    moods: { mine: mineMood, princess: princessMood },
    anniversary,
    sharedTheme,
    pinnedMeta,
    envelopes,
    lovecards,
    memories,
    gallery,
    doodles,
    bucket,
    chat,
    reactions,
    dates,
    music,
    games
  };
}

function startDataWatcher() {
  if (fsWatcher) {
    try {
      fsWatcher.close();
    } catch {}
    fsWatcher = null;
  }

  const dataDir = getDataDir();
  ensureDataStructure(dataDir);

  try {
    fsWatcher = fs.watch(dataDir, { recursive: true }, (_eventType, filename) => {
      if (!filename) return;
      if (isConflictOrTemp(filename)) return;
      if (watchDebounceTimer) clearTimeout(watchDebounceTimer);
      watchDebounceTimer = setTimeout(() => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send('data:changed', { filename });
        }
      }, 350);
    });
  } catch (err) {
    console.warn('fs.watch unavailable:', err.message);
  }
}

// --- Direct Tailscale HTTP Signaling Server ---

function startSignalingServer() {
  const cfg = loadConfig();
  const port = Number(cfg.signalingPort || DEFAULT_SIGNALING_PORT);

  if (signalingServer) {
    try {
      signalingServer.close();
    } catch {}
    signalingServer = null;
  }

  signalingServer = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.method === 'GET' && req.url === '/ping') {
      const currentCfg = loadConfig();
      const dataDir = getDataDir();
      const person = normalizePerson(
        safeReadJson(path.join(dataDir, 'people', `${currentCfg.activeRole}.json`)),
        currentCfg.activeRole
      );
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          ok: true,
          app: 'Us',
          version: '8.0.0',
          role: currentCfg.activeRole,
          name: person.name,
          ts: Date.now()
        })
      );
      return;
    }

    if (req.method === 'POST' && req.url === '/signal') {
      let body = '';
      let aborted = false;
      req.on('data', (chunk) => {
        body += chunk;
        if (body.length > 2 * 1024 * 1024) {
          aborted = true;
          res.writeHead(413, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: 'Payload too large' }));
          req.destroy();
        }
      });
      req.on('end', () => {
        if (aborted) return;
        try {
          const payload = JSON.parse(body || '{}');
          if (mainWindow && !mainWindow.isDestroyed()) {
            if (payload.type === 'offer') {
              if (mainWindow.isMinimized()) mainWindow.restore();
              if (!mainWindow.isVisible()) mainWindow.show();
              mainWindow.focus();
            }
            mainWindow.webContents.send('call:signal', {
              ...payload,
              remoteAddress: req.socket.remoteAddress || '',
              receivedAt: Date.now()
            });
          }
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }

    if (req.method === 'GET' && req.url === '/sync-manifest') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, items: buildSyncManifest() }));
      return;
    }

    if (req.method === 'POST' && req.url === '/sync-pull') {
      let body = '';
      req.on('data', (c) => { body += c; });
      req.on('end', () => {
        try {
          const parsed = JSON.parse(body || '{}');
          const files = exportSyncItems(Array.isArray(parsed.relPaths) ? parsed.relPaths : []);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, files }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }

    if (req.method === 'POST' && req.url === '/sync-push') {
      let body = '';
      let aborted = false;
      req.on('data', (c) => {
        body += c;
        if (body.length > 24 * 1024 * 1024) {
          aborted = true;
          res.writeHead(413, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: 'Too large' }));
          req.destroy();
        }
      });
      req.on('end', () => {
        if (aborted) return;
        try {
          const parsed = JSON.parse(body || '{}');
          const count = applyIncomingSyncItems(Array.isArray(parsed.files) ? parsed.files : []);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, applied: count }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }

    if (req.method === 'GET' && req.url === '/update-meta') {
      const bundled = getBundledBuildInfo();
      const pub = getPublishedUpdateMeta();
      const localSetup = path.join(__dirname, 'dist', 'Twogether Setup.exe');
      const portableExe = process.env.PORTABLE_EXECUTABLE_FILE || '';
      const best = pub && pub.buildId >= bundled.buildId
        ? { version: pub.version, buildId: pub.buildId, hasExe: true, fileName: pub.fileName, kind: pub.kind }
        : {
            version: bundled.version,
            buildId: bundled.buildId,
            hasExe: Boolean(fs.existsSync(localSetup) || (portableExe && fs.existsSync(portableExe))),
            fileName: fs.existsSync(localSetup) ? 'Twogether Setup.exe' : 'Twogether.exe',
            kind: fs.existsSync(localSetup) ? 'installer' : 'portable'
          };
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, ...best }));
      return;
    }

    if (req.method === 'GET' && req.url === '/ui-patch-meta') {
      const patch = getPublishedPatchMeta();
      if (!patch) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, hasPatch: false }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        ok: true,
        hasPatch: true,
        version: patch.version,
        buildId: patch.buildId,
        sha256: patch.sha256,
        size: patch.size,
        notes: patch.notes,
        fileName: patch.fileName,
        kind: 'ui-patch'
      }));
      return;
    }

    if (req.method === 'GET' && req.url === '/ui-patch-bundle') {
      const patch = getPublishedPatchMeta();
      if (!patch || !fs.existsSync(patch.bundlePath)) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'UI patch unavailable' }));
        return;
      }
      const stat = fs.statSync(patch.bundlePath);
      res.writeHead(200, { 'Content-Type': 'application/gzip', 'Content-Length': stat.size });
      fs.createReadStream(patch.bundlePath).pipe(res);
      return;
    }

    if (req.method === 'GET' && req.url === '/update-bin') {
      const pub = getPublishedUpdateMeta();
      const localSetup = path.join(__dirname, 'dist', 'Twogether Setup.exe');
      const portableExe = process.env.PORTABLE_EXECUTABLE_FILE || '';
      const srcExe = (pub && pub.exePath) || (fs.existsSync(localSetup) ? localSetup : '') || (portableExe && fs.existsSync(portableExe) ? portableExe : '');
      if (!srcExe || !fs.existsSync(srcExe)) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Update binary unavailable' }));
        return;
      }
      const stat = fs.statSync(srcExe);
      res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': stat.size });
      fs.createReadStream(srcExe).pipe(res);
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: 'Not found' }));
  });

  signalingServer.on('error', (err) => {
    signalingState = { listening: false, port, error: err.message };
    console.error('Signaling server error:', err.message);
  });

  signalingServer.listen(port, '0.0.0.0', () => {
    signalingState = { listening: true, port, error: null };
    console.log(`Us HTTP signaling server listening on 0.0.0.0:${port}`);
  });
}

function execTailscaleJson() {
  return new Promise((resolve) => {
    const candidates = [
      'tailscale',
      'C:\\Program Files\\Tailscale\\tailscale.exe',
      'C:\\Program Files (x86)\\Tailscale\\tailscale.exe'
    ];

    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) {
        resolve({ available: false, error: 'Tailscale CLI not found', self: null, peers: [] });
        return;
      }
      const bin = candidates[idx++];
      execFile(bin, ['status', '--json'], { timeout: 3500, windowsHide: true }, (err, stdout) => {
        if (err) {
          if (err.code === 'ENOENT') {
            tryNext();
            return;
          }
          resolve({ available: false, error: err.message, self: null, peers: [] });
          return;
        }
        try {
          const status = JSON.parse(stdout);
          const selfRaw = status.Self || {};
          const selfIps = Array.isArray(selfRaw.TailscaleIPs) ? selfRaw.TailscaleIPs : [];
          const selfIpv4 = selfIps.find((ip) => /^\d+\.\d+\.\d+\.\d+$/.test(ip)) || selfIps[0] || '';
          const self = {
            hostName: selfRaw.HostName || '',
            dnsName: (selfRaw.DNSName || '').replace(/\.$/, ''),
            ip: selfIpv4,
            ips: selfIps,
            online: Boolean(selfRaw.Online)
          };

          const peerMap = status.Peer || {};
          const peers = Object.entries(peerMap).map(([id, p]) => {
            const ips = Array.isArray(p.TailscaleIPs) ? p.TailscaleIPs : [];
            const ipv4 = ips.find((ip) => /^\d+\.\d+\.\d+\.\d+$/.test(ip)) || ips[0] || '';
            return {
              id,
              hostName: p.HostName || 'Peer',
              dnsName: (p.DNSName || '').replace(/\.$/, ''),
              ip: ipv4,
              ips,
              online: Boolean(p.Online),
              os: p.OS || '',
              active: Boolean(p.Active)
            };
          });

          // Sort online peers first
          peers.sort((a, b) => Number(b.online) - Number(a.online) || a.hostName.localeCompare(b.hostName));
          resolve({ available: true, error: null, self, peers });
        } catch (parseErr) {
          resolve({ available: false, error: parseErr.message, self: null, peers: [] });
        }
      });
    };

    tryNext();
  });
}

function httpJsonRequest(method, ip, port, urlPath, bodyObj = null) {
  return new Promise((resolve) => {
    if (!ip || !String(ip).trim()) {
      resolve({ ok: false, error: 'Partner IP is empty' });
      return;
    }
    const cleanIp = String(ip).trim();
    const targetPort = Number(port || DEFAULT_SIGNALING_PORT);
    const bodyStr = bodyObj ? JSON.stringify(bodyObj) : null;
    const startedAt = Date.now();

    const options = {
      hostname: cleanIp,
      port: targetPort,
      path: urlPath,
      method,
      timeout: 2800,
      headers: bodyStr
        ? {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(bodyStr)
          }
        : {}
    };

    const req = http.request(options, (res) => {
      let raw = '';
      res.on('data', (chunk) => {
        raw += chunk;
      });
      res.on('end', () => {
        const latencyMs = Date.now() - startedAt;
        let data = null;
        try {
          data = JSON.parse(raw || '{}');
        } catch {
          data = { raw };
        }
        resolve({
          ok: res.statusCode >= 200 && res.statusCode < 300,
          statusCode: res.statusCode,
          latencyMs,
          data
        });
      });
    });

    req.on('timeout', () => {
      req.destroy(new Error('Request timed out'));
    });

    req.on('error', (err) => {
      resolve({ ok: false, error: err.message });
    });

    if (bodyStr) req.write(bodyStr);
    req.end();
  });
}

// --- Window & System Tray ---

function showMainWindow() {
  if (!mainWindow || mainWindow.isDestroyed()) {
    createWindow();
    return;
  }
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function createTray() {
  if (tray) return;
  try {
    const iconPath = path.join(__dirname, 'assets', 'icon.png');
    const img = nativeImage.createFromPath(iconPath).resize({ width: 16, height: 16 });
    tray = new Tray(img);
    tray.setToolTip('Twogether');
    const menu = Menu.buildFromTemplate([
      {
        label: 'Open Twogether',
        click: () => showMainWindow()
      },
      { type: 'separator' },
      {
        label: 'Quit Completely',
        click: () => {
          isQuitting = true;
          app.quit();
        }
      }
    ]);
    tray.setContextMenu(menu);
    tray.on('click', () => showMainWindow());
    tray.on('double-click', () => showMainWindow());
  } catch (err) {
    console.warn('Tray init failed:', err.message);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1360,
    height: 880,
    minWidth: 1024,
    minHeight: 700,
    frame: false,
    fullscreenable: true,
    title: 'Twogether',
    backgroundColor: '#0e0e14',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      webviewTag: true
    }
  });

  mainWindow.on('maximize', () => {
    if (!mainWindow.isDestroyed()) mainWindow.webContents.send('window:maximized', true);
  });
  mainWindow.on('unmaximize', () => {
    if (!mainWindow.isDestroyed()) mainWindow.webContents.send('window:maximized', false);
  });

  mainWindow.on('close', (e) => {
    const cfg = loadConfig();
    if (!isQuitting && cfg.minimizeToTray !== false) {
      e.preventDefault();
      mainWindow.hide();
      if (!cfg.trayNoticeShown) {
        saveConfig({ trayNoticeShown: true });
        try {
          tray?.displayBalloon({
            title: 'Twogether',
            content: 'Still running in the system tray so you never miss calls or notes.'
          });
        } catch {}
      }
    }
  });

  // Auto-rollback if a patched UI ever fails to load
  mainWindow.webContents.on('did-fail-load', (_event, errorCode, _desc, _url, isMainFrame) => {
    if (isMainFrame && loadedFromPatch && errorCode !== -3) {
      loadedFromPatch = false;
      try { fs.rmSync(getUiPatchDir(), { recursive: true, force: true }); } catch {}
      mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
    }
  });

  loadMainUI(mainWindow);
}

app.on('before-quit', () => {
  isQuitting = true;
  stopCoupleRoomListener();
  if (lanBroadcastTimer) { clearInterval(lanBroadcastTimer); lanBroadcastTimer = null; }
  if (lanSocket) { try { lanSocket.close(); } catch {} lanSocket = null; }
  if (tray) {
    try {
      tray.destroy();
    } catch {}
    tray = null;
  }
});

app.whenReady().then(() => {
  // Custom media protocol for streaming photos & videos safely from Syncthing folder
  protocol.handle('usmedia', async (request) => {
    try {
      const urlObj = new URL(request.url);
      let rel = decodeURIComponent(urlObj.pathname).replace(/^\/+/, '');
      if (urlObj.hostname && urlObj.hostname !== 'local') {
        rel = path.join(urlObj.hostname, rel);
      }
      const dataDir = path.resolve(getDataDir());
      const resolved = path.resolve(dataDir, rel);
      if (!resolved.startsWith(dataDir + path.sep) && resolved !== dataDir) {
        return new Response('Forbidden', { status: 403 });
      }
      if (!fs.existsSync(resolved)) {
        return new Response('Not Found', { status: 404 });
      }
      return net.fetch(pathToFileURL(resolved).href);
    } catch {
      return new Response('Bad Request', { status: 400 });
    }
  });

  // Stream user-picked local movies for Watch Together without copying to Syncthing
  protocol.handle('usvideo', async (request) => {
    try {
      const urlObj = new URL(request.url);
      const token = urlObj.pathname.replace(/^\/+/, '');
      const targetPath = allowedExternalVideos.get(token);
      if (!targetPath || !fs.existsSync(targetPath)) {
        return new Response('Not Found', { status: 404 });
      }
      return net.fetch(pathToFileURL(targetPath).href);
    } catch {
      return new Response('Bad Request', { status: 400 });
    }
  });

  // Grant camera, microphone, screen-share, and notification permissions cleanly
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    const allowed = ['media', 'mediaKeySystem', 'display-capture', 'notifications'];
    callback(allowed.includes(permission));
  });

  // Configure Referer + clean browser UA for YouTube/YT Music on both default & music webview sessions (fixes Error 153)
  const attachYoutubeHeaders = (ses) => {
    if (!ses || ses.__ytHooked) return;
    ses.__ytHooked = true;
    const chromeUa = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
    ses.setUserAgent(chromeUa);
    ses.setPermissionRequestHandler((_wc, permission, cb) => {
      cb(['media', 'mediaKeySystem', 'display-capture', 'notifications'].includes(permission));
    });
    // Built-in YouTube & Google Ad-Blocker for ad-free YouTube Music playback
    try {
      ses.webRequest.onBeforeRequest(
        {
          urls: [
            'https://*.doubleclick.net/*',
            'https://*.googlesyndication.com/*',
            'https://*.googleadservices.com/*',
            'https://adservice.google.com/*',
            'https://*.youtube.com/pagead/*',
            'https://*.youtube.com/ptracking*',
            'https://*.youtube.com/api/stats/ads*',
            'https://*.youtube.com/get_midroll_*',
            'https://*.youtube.com/youtubei/v1/player/ad_break*',
            'https://music.youtube.com/pagead/*',
            'https://music.youtube.com/api/stats/ads*',
            'https://music.youtube.com/youtubei/v1/player/ad_break*',
            'https://*.googlevideo.com/videoplayback*&oad=*'
          ]
        },
        (details, callback) => {
          const u = String(details.url || '').toLowerCase();
          const isAd =
            u.includes('doubleclick.net') ||
            u.includes('googlesyndication.com') ||
            u.includes('googleadservices.com') ||
            u.includes('adservice.google') ||
            u.includes('/pagead/') ||
            u.includes('/ptracking') ||
            u.includes('/api/stats/ads') ||
            u.includes('/get_midroll_') ||
            u.includes('/player/ad_break') ||
            u.includes('&oad=') ||
            u.includes('adunit=');
          callback({ cancel: isAd });
        }
      );
    } catch (e) {
      console.warn('Ad-blocker hook warning:', e?.message || e);
    }
    ses.webRequest.onBeforeSendHeaders(
      {
        urls: [
          'https://*.youtube.com/*',
          'https://*.youtube-nocookie.com/*',
          'https://*.ytimg.com/*',
          'https://*.googlevideo.com/*'
        ]
      },
      (details, callback) => {
        const headers = {};
        for (const [k, v] of Object.entries(details.requestHeaders || {})) {
          const lk = k.toLowerCase();
          if (lk === 'referer' || lk === 'origin') continue;
          headers[k] = v;
        }
        const rawRef = details.requestHeaders?.Referer || details.requestHeaders?.referer || '';
        const isYtMusic = /music\.youtube\.com/i.test(details.url || '') || /music\.youtube\.com/i.test(rawRef);
        const safeRef = !rawRef || rawRef.startsWith('file://') || rawRef === 'null'
          ? (isYtMusic ? 'https://music.youtube.com/' : 'https://twogether.local/')
          : rawRef;
        const safeOrigin = (() => {
          try { return new URL(safeRef).origin; } catch { return isYtMusic ? 'https://music.youtube.com' : 'https://twogether.local'; }
        })();
        headers.Referer = safeRef;
        if (isYtMusic || /youtube\.com|youtube-nocookie\.com/i.test(details.url || '')) {
          headers.Origin = safeOrigin;
        }
        callback({ requestHeaders: headers });
      }
    );
  };
  attachYoutubeHeaders(session.defaultSession);
  attachYoutubeHeaders(session.fromPartition('persist:twogether-music'));
  session.defaultSession.setPermissionCheckHandler((_webContents, permission) => {
    const allowed = ['media', 'mediaKeySystem', 'display-capture', 'notifications'];
    return allowed.includes(permission);
  });

  // Enable getDisplayMedia() screen/window sharing (respecting audio toggle for Discord-style Go Live)
  session.defaultSession.setDisplayMediaRequestHandler((_request, callback) => {
    desktopCapturer
      .getSources({ types: ['window', 'screen'] })
      .then((sources) => {
        if (sources && sources.length > 0) {
          const picked = (selectedDisplaySourceId && sources.find((s) => s.id === selectedDisplaySourceId)) || sources[0];
          const wantAudio = selectedDisplayShareAudio !== false;
          selectedDisplaySourceId = null;
          selectedDisplayShareAudio = true;
          callback(wantAudio ? { video: picked, audio: 'loopback' } : { video: picked });
        } else {
          callback({});
        }
      })
      .catch(() => callback({}));
  });

  ensureDataStructure(getDataDir());
  startSignalingServer();
  startDataWatcher();
  startCoupleRoomListener();
  connectCloudRelay();
  startLanDiscovery();
  createTray();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (fsWatcher) {
    try {
      fsWatcher.close();
    } catch {}
  }
  if (signalingServer) {
    try {
      signalingServer.close();
    } catch {}
  }
  if (process.platform !== 'darwin') app.quit();
});

// --- IPC Handlers ---

ipcMain.handle('app:getConfig', () => loadConfig());

ipcMain.handle('app:saveConfig', (_e, patch) => {
  const prev = loadConfig();
  const next = saveConfig(patch || {});
  if (patch && patch.dataDir && patch.dataDir !== prev.dataDir) {
    ensureDataStructure(next.dataDir);
    startDataWatcher();
  }
  if (patch && patch.signalingPort && Number(patch.signalingPort) !== Number(prev.signalingPort)) {
    startSignalingServer();
  }
  if (patch && (
    (Object.prototype.hasOwnProperty.call(patch, 'coupleRoomCode') && patch.coupleRoomCode !== prev.coupleRoomCode) ||
    (Object.prototype.hasOwnProperty.call(patch, 'cloudRelayUrl') && patch.cloudRelayUrl !== prev.cloudRelayUrl) ||
    (Object.prototype.hasOwnProperty.call(patch, 'activeRole') && patch.activeRole !== prev.activeRole)
  )) {
    startCoupleRoomListener();
    connectCloudRelay();
  }
  return next;
});

ipcMain.handle('app:selectDataFolder', async () => {
  const res = await dialog.showOpenDialog(mainWindow, {
    title: 'Select Syncthing Data Folder for Us',
    defaultPath: getDataDir(),
    properties: ['openDirectory', 'createDirectory']
  });
  if (res.canceled || !res.filePaths.length) return { canceled: true };
  const selected = res.filePaths[0];
  const next = saveConfig({ dataDir: selected });
  ensureDataStructure(selected);
  startDataWatcher();
  return { canceled: false, config: next };
});

ipcMain.handle('app:openDataFolder', async () => {
  const dataDir = getDataDir();
  ensureDataStructure(dataDir);
  await shell.openPath(dataDir);
  return { ok: true };
});

ipcMain.handle('app:getInfo', () => ({
  version: app.getVersion(),
  name: app.getName(),
  defaultDataDir: resolveDefaultDataDir()
}));

ipcMain.handle('app:getLoginItem', () => {
  try {
    return { openAtLogin: Boolean(app.getLoginItemSettings().openAtLogin) };
  } catch {
    return { openAtLogin: false };
  }
});

ipcMain.handle('app:setLoginItem', (_e, enabled) => {
  try {
    app.setLoginItemSettings({ openAtLogin: Boolean(enabled) });
    return { ok: true, openAtLogin: Boolean(enabled) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('shell:openExternal', async (_e, rawUrl) => {
  try {
    const parsed = new URL(String(rawUrl || ''));
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      await shell.openExternal(parsed.toString());
      return { ok: true };
    }
    return { ok: false };
  } catch {
    return { ok: false };
  }
});

ipcMain.handle('data:getFolderStats', () => {
  const root = getDataDir();
  let sizeBytes = 0;
  let fileCount = 0;
  const walk = (dir) => {
    let items = [];
    try { items = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const ent of items) {
      if (ent.name === 'updates') continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else {
        try {
          const st = fs.statSync(full);
          sizeBytes += st.size || 0;
          fileCount += 1;
        } catch {}
      }
    }
  };
  walk(root);
  return { path: root, sizeBytes, fileCount };
});

ipcMain.handle('data:exportBackupZip', async () => {
  const dataDir = getDataDir();
  const dateStamp = new Date().toISOString().slice(0, 10);
  const res = await dialog.showSaveDialog(mainWindow, {
    title: 'Export Twogether Backup (.zip)',
    defaultPath: `Twogether-Backup-${dateStamp}.zip`,
    filters: [{ name: 'ZIP Archive', extensions: ['zip'] }]
  });
  if (res.canceled || !res.filePath) return { canceled: true };
  const destZip = res.filePath;
  const safeSrc = dataDir.replace(/'/g, "''");
  const safeDst = destZip.replace(/'/g, "''");
  const psScript = `
    $ErrorActionPreference = 'Stop';
    if (Test-Path -LiteralPath '${safeDst}') { Remove-Item -LiteralPath '${safeDst}' -Force };
    $items = Get-ChildItem -LiteralPath '${safeSrc}' -Force | Where-Object { $_.Name -ne 'updates' } | Select-Object -ExpandProperty FullName;
    if (-not $items) { throw 'No data files found to export.' };
    Compress-Archive -LiteralPath $items -DestinationPath '${safeDst}' -CompressionLevel Optimal -Force;
  `;
  return new Promise((resolve) => {
    execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', psScript], { timeout: 60000 }, (err) => {
      if (err) resolve({ canceled: false, ok: false, error: err.message });
      else resolve({ canceled: false, ok: true, filePath: destZip });
    });
  });
});

ipcMain.handle('window:minimize', () => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.minimize();
});

ipcMain.handle('window:toggleMaximize', () => {
  if (!mainWindow || mainWindow.isDestroyed()) return { maximized: false };
  if (mainWindow.isMaximized()) mainWindow.unmaximize();
  else mainWindow.maximize();
  return { maximized: mainWindow.isMaximized() };
});

ipcMain.handle('window:close', () => {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.close();
});

ipcMain.handle('window:show', () => {
  showMainWindow();
  return { ok: true };
});

ipcMain.handle('window:isMaximized', () => {
  return Boolean(mainWindow && !mainWindow.isDestroyed() && mainWindow.isMaximized());
});

ipcMain.handle('window:setFullscreen', (_e, flag) => {
  if (!mainWindow || mainWindow.isDestroyed()) return false;
  mainWindow.setFullScreen(Boolean(flag));
  return mainWindow.isFullScreen();
});

ipcMain.handle('window:isFullscreen', () => {
  return Boolean(mainWindow && !mainWindow.isDestroyed() && mainWindow.isFullScreen());
});

ipcMain.handle('data:loadAll', () => loadAllData());

ipcMain.handle('data:savePerson', (_e, role, payload) => {
  const cleanRole = role === 'princess' ? 'princess' : 'mine';
  const filePath = path.join(getDataDir(), 'people', `${cleanRole}.json`);
  const existing = safeReadJson(filePath, {});
  const next = {
    ...existing,
    role: cleanRole,
    name: payload.name ?? existing.name ?? (cleanRole === 'mine' ? 'Mr Mine' : 'My Princess'),
    avatar: payload.avatar ?? existing.avatar ?? (cleanRole === 'mine' ? '🌙' : '🌸'),
    avatarImage: payload.avatarImage !== undefined ? payload.avatarImage : existing.avatarImage ?? null,
    updatedAt: Date.now()
  };
  writeJsonSafe(filePath, next);
  return normalizePerson(next, cleanRole);
});

ipcMain.handle('data:saveMood', (_e, role, payload) => {
  const cleanRole = role === 'princess' ? 'princess' : 'mine';
  const filePath = path.join(getDataDir(), 'moods', `${cleanRole}.json`);
  const next = {
    emoji: payload.emoji || '🌸',
    note: payload.note || '',
    updatedAt: Date.now()
  };
  writeJsonSafe(filePath, next);
  return normalizeMood(next, cleanRole);
});

ipcMain.handle('data:saveAnniversary', (_e, payload) => {
  const filePath = path.join(getDataDir(), 'meta', 'anniversary.json');
  const existing = safeReadJson(filePath, {});
  const next = {
    ...existing,
    date: payload.date || existing.date || '2024-02-14',
    title: payload.title || existing.title || 'Our Anniversary',
    updatedAt: Date.now()
  };
  writeJsonSafe(filePath, next);
  return next;
});

ipcMain.handle('data:saveTheme', (_e, payload) => {
  const dataDir = getDataDir();
  const filePath = path.join(dataDir, 'meta', 'theme.json');
  const ct = payload?.customTheme || {};
  const bgImage = ct.bgImage || '';
  const next = {
    themeId: payload?.themeId || 'sakura-night',
    customTheme: {
      bg: ct.bg || '#13091f',
      card: ct.card || '#1d0f2e',
      accent: ct.accent || '#f49ac2',
      text: ct.text || '#fdf5f9',
      petal: ct.petal || '#f49ac2',
      scene: ct.scene || 'sparkles',
      bgImage,
      bgDim: ct.bgDim ?? 0.55,
      bgBlur: ct.bgBlur ?? 4
    },
    updatedBy: payload?.updatedBy || '',
    updatedAt: Date.now()
  };
  writeJsonSafe(filePath, next);
  return {
    ...next,
    customTheme: {
      ...next.customTheme,
      bgImageUrl: bgImage ? resolveMediaUrl(dataDir, bgImage) : ct.bgImageUrl || ''
    }
  };
});

async function pickAndCopyMedia(dialogTitle, { multi = false, imagesOnly = false } = {}) {
  const properties = multi ? ['openFile', 'multiSelections'] : ['openFile'];
  const extensions = imagesOnly
    ? ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp']
    : ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'mp4', 'webm', 'mov', 'mkv', 'm4v'];

  const res = await dialog.showOpenDialog(mainWindow, {
    title: dialogTitle,
    properties,
    filters: [{ name: imagesOnly ? 'Photos' : 'Photos & Videos', extensions }]
  });
  if (res.canceled || !res.filePaths.length) return { canceled: true, items: [] };

  const dataDir = getDataDir();
  const mediaDir = path.join(dataDir, 'media');
  fs.mkdirSync(mediaDir, { recursive: true });

  const items = res.filePaths.map((srcPath, index) => {
    const base = path.basename(srcPath).replace(/[^a-zA-Z0-9._-]/g, '_');
    const destName = `${Date.now()}_${index}_${base}`;
    fs.copyFileSync(srcPath, path.join(mediaDir, destName));
    return {
      media: `media/${destName}`,
      mediaUrl: resolveMediaUrl(dataDir, `media/${destName}`),
      mediaType: detectMediaType(destName),
      originalName: path.basename(srcPath, path.extname(srcPath))
    };
  });

  return {
    canceled: false,
    items,
    ...items[0]
  };
}

ipcMain.handle('chat:send', (_e, payload) => {
  const id = makeId();
  const msg = {
    id,
    sender: payload.sender || 'mine',
    senderName: payload.senderName || '',
    text: String(payload.text || '').trim(),
    media: payload.media || null,
    mediaType: payload.mediaType || (payload.media ? detectMediaType(payload.media) : 'none'),
    doodleData: payload.doodleData || null,
    doodleTitle: payload.doodleTitle || '',
    replyTo: payload.replyTo || null,
    createdAt: Date.now()
  };
  const filePath = path.join(getDataDir(), 'chat', `${id}.json`);
  writeJsonSafe(filePath, msg);
  return msg;
});

ipcMain.handle('chat:pickMedia', () => pickAndCopyMedia('Send Photo or Video in Chat'));

ipcMain.handle('chat:delete', (_e, id) => {
  const target = findFileById(getDataDir(), 'chat', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.handle('chat:toggleReaction', (_e, payload) => {
  const messageId = String(payload.messageId || '').trim();
  if (!messageId) return { ok: false };
  const safeMsg = messageId.replace(/[^a-zA-Z0-9_-]/g, '');
  const actor = payload.actor === 'princess' ? 'princess' : 'mine';
  const emoji = String(payload.emoji || '❤️').trim() || '❤️';
  const code = Array.from(emoji)
    .map((ch) => ch.codePointAt(0).toString(16))
    .join('-');
  const fileId = `${safeMsg}__${actor}__${code}`;
  const filePath = path.join(getDataDir(), 'reactions', `${fileId}.json`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    return { ok: true, active: false };
  }
  writeJsonSafe(filePath, {
    id: fileId,
    messageId,
    emoji,
    actor,
    actorName: payload.actorName || '',
    createdAt: Date.now()
  });
  return { ok: true, active: true };
});

ipcMain.handle('memories:pickMedia', () => pickAndCopyMedia('Choose Photo or Video Memory'));

ipcMain.handle('gallery:pickPhotos', () =>
  pickAndCopyMedia('Add Photos to Our Gallery', { multi: true, imagesOnly: true })
);

ipcMain.handle('theme:pickBackgroundImage', () =>
  pickAndCopyMedia('Choose Custom Theme Wallpaper', { multi: false, imagesOnly: true })
);

ipcMain.handle('gallery:save', (_e, payload) => {
  const dataDir = getDataDir();
  const id = payload.id || makeId();
  const existingPath = payload.id ? findFileById(dataDir, 'gallery', payload.id) : null;
  const existing = existingPath ? safeReadJson(existingPath, {}) : {};
  const now = Date.now();
  const media = payload.media !== undefined ? payload.media : existing.media || '';
  const item = {
    ...existing,
    id,
    title: payload.title !== undefined ? payload.title : existing.title || '',
    category: payload.category || existing.category || 'Us Together',
    media,
    mediaType: payload.mediaType || detectMediaType(media),
    favorite: payload.favorite !== undefined ? Boolean(payload.favorite) : Boolean(existing.favorite),
    author: payload.author || existing.author || 'mine',
    createdAt: Number(payload.createdAt || existing.createdAt || now),
    updatedAt: now
  };
  writeJsonSafe(existingPath || path.join(dataDir, 'gallery', `${id}.json`), item);
  return { ...item, mediaUrl: resolveMediaUrl(dataDir, item.media) };
});

ipcMain.handle('gallery:delete', (_e, id) => {
  const target = findFileById(getDataDir(), 'gallery', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.handle('memories:save', (_e, payload) => {
  const dataDir = getDataDir();
  const id = payload.id || makeId();
  const existingPath = payload.id ? findFileById(dataDir, 'memories', payload.id) : null;
  const existing = existingPath ? safeReadJson(existingPath, {}) : {};
  const now = Date.now();
  const media = payload.media !== undefined ? payload.media : existing.media || '';
  const item = {
    ...existing,
    id,
    date: payload.date || existing.date || new Date().toISOString().slice(0, 10),
    caption: payload.caption ?? existing.caption ?? '',
    location: payload.location ?? existing.location ?? '',
    media,
    mediaType: payload.mediaType || detectMediaType(media),
    favorite: payload.favorite !== undefined ? Boolean(payload.favorite) : Boolean(existing.favorite),
    author: payload.author || existing.author || 'mine',
    createdAt: Number(payload.createdAt || existing.createdAt || now),
    updatedAt: now
  };
  const targetPath = existingPath || path.join(dataDir, 'memories', `${id}.json`);
  writeJsonSafe(targetPath, item);
  return { ...item, mediaUrl: resolveMediaUrl(dataDir, item.media) };
});

ipcMain.handle('memories:delete', (_e, id) => {
  const dataDir = getDataDir();
  const target = findFileById(dataDir, 'memories', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.handle('doodles:save', (_e, payload) => {
  const id = payload.id || makeId();
  const item = {
    id,
    title: payload.title || 'Sakura Doodle',
    author: payload.author || 'mine',
    pngData: payload.pngData || '',
    stickers: Array.isArray(payload.stickers) ? payload.stickers : [],
    createdAt: Date.now()
  };
  writeJsonSafe(path.join(getDataDir(), 'doodles', `${id}.json`), item);
  return item;
});

ipcMain.handle('doodles:delete', (_e, id) => {
  const target = findFileById(getDataDir(), 'doodles', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.handle('bucket:save', (_e, payload) => {
  const dataDir = getDataDir();
  const id = payload.id || makeId();
  const existingPath = payload.id ? findFileById(dataDir, 'bucket', payload.id) : null;
  const existing = existingPath ? safeReadJson(existingPath, {}) : {};
  const item = {
    ...existing,
    id,
    title: payload.title !== undefined ? payload.title : existing.title || '',
    category: payload.category || existing.category || 'Little Things',
    notes: payload.notes !== undefined ? payload.notes : existing.notes || '',
    mapUrl: payload.mapUrl !== undefined ? payload.mapUrl : existing.mapUrl || '',
    budget: payload.budget !== undefined ? payload.budget : existing.budget || '',
    starred: payload.starred !== undefined ? Boolean(payload.starred) : Boolean(existing.starred),
    completed: payload.completed !== undefined ? Boolean(payload.completed) : Boolean(existing.completed),
    completedAt: payload.completedAt !== undefined ? payload.completedAt : existing.completedAt || null,
    completedBy: payload.completedBy !== undefined ? payload.completedBy : existing.completedBy || null,
    createdBy: existing.createdBy || payload.createdBy || 'mine',
    createdAt: existing.createdAt || Date.now()
  };
  writeJsonSafe(existingPath || path.join(dataDir, 'bucket', `${id}.json`), item);
  return item;
});

ipcMain.handle('bucket:delete', (_e, id) => {
  const target = findFileById(getDataDir(), 'bucket', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.handle('dates:save', (_e, payload) => {
  const dataDir = getDataDir();
  const id = payload.id || makeId();
  const existingPath = payload.id ? findFileById(dataDir, 'dates', payload.id) : null;
  const existing = existingPath ? safeReadJson(existingPath, {}) : {};
  const item = {
    ...existing,
    id,
    title: payload.title || existing.title || 'Special Day',
    date: payload.date || existing.date || '',
    category: payload.category || existing.category || 'Date',
    note: payload.note !== undefined ? payload.note : existing.note || '',
    createdBy: existing.createdBy || payload.createdBy || 'mine',
    createdAt: existing.createdAt || Date.now()
  };
  writeJsonSafe(existingPath || path.join(dataDir, 'dates', `${id}.json`), item);
  return item;
});

ipcMain.handle('dates:delete', (_e, id) => {
  const target = findFileById(getDataDir(), 'dates', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

// Watch Together local video picker (no Syncthing copy)
ipcMain.handle('watch:pickVideo', async () => {
  const res = await dialog.showOpenDialog(mainWindow, {
    title: 'Choose Video / Movie to Watch Together',
    properties: ['openFile'],
    filters: [
      { name: 'Videos', extensions: ['mp4', 'mkv', 'webm', 'mov', 'm4v', 'avi'] }
    ]
  });
  if (res.canceled || !res.filePaths.length) return { canceled: true };
  const filePath = res.filePaths[0];
  const token = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  allowedExternalVideos.set(token, filePath);
  return {
    canceled: false,
    name: path.basename(filePath),
    videoUrl: `usvideo://local/${token}`
  };
});

ipcMain.handle('watch:pickSubtitle', async () => {
  const res = await dialog.showOpenDialog(mainWindow, {
    title: 'Choose Subtitle File (.srt or .vtt)',
    properties: ['openFile'],
    filters: [{ name: 'Subtitles', extensions: ['srt', 'vtt'] }]
  });
  if (res.canceled || !res.filePaths.length) return { canceled: true };
  const filePath = res.filePaths[0];
  let raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
  if (filePath.toLowerCase().endsWith('.srt')) {
    raw = 'WEBVTT\n\n' + raw.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
  }
  return {
    canceled: false,
    name: path.basename(filePath),
    vttText: raw
  };
});

// Music shared playlist
ipcMain.handle('music:save', (_e, payload) => {
  const dataDir = getDataDir();
  const id = payload.id || makeId();
  const existingPath = payload.id ? findFileById(dataDir, 'music', payload.id) : null;
  const existing = existingPath ? safeReadJson(existingPath, {}) : {};
  const item = {
    ...existing,
    id,
    title: payload.title !== undefined ? (String(payload.title || 'Favorite Track').trim() || 'Favorite Track') : (existing.title || 'Favorite Track'),
    url: payload.url !== undefined ? String(payload.url || '').trim() : (existing.url || ''),
    kind: payload.kind || existing.kind || 'link',
    folder: payload.folder !== undefined ? String(payload.folder || '').trim() : (existing.folder || ''),
    order: payload.order !== undefined ? Number(payload.order) : existing.order,
    addedBy: payload.addedBy || existing.addedBy || '',
    createdAt: existing.createdAt || Date.now()
  };
  writeJsonSafe(existingPath || path.join(dataDir, 'music', `${id}.json`), item);
  return item;
});

ipcMain.handle('music:fetchTitle', (_e, rawUrl) => {
  return new Promise((resolve) => {
    try {
      const u = new URL(String(rawUrl || '').trim());
      const isYt = u.hostname.includes('youtube.com') || u.hostname.includes('youtu.be');
      const isSc = u.hostname.includes('soundcloud.com');
      if (!isYt && !isSc) return resolve({ ok: false, title: '' });
      const oembedUrl = isYt
        ? `https://www.youtube.com/oembed?url=${encodeURIComponent(u.toString())}&format=json`
        : `https://soundcloud.com/oembed?url=${encodeURIComponent(u.toString())}&format=json`;
      const req = https.get(oembedUrl, { timeout: 5000 }, (res) => {
        let body = '';
        res.on('data', (chunk) => { body += chunk; if (body.length > 32768) req.destroy(); });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(body);
            resolve({ ok: Boolean(parsed?.title), title: String(parsed?.title || '').trim(), author: String(parsed?.author_name || '').trim() });
          } catch {
            resolve({ ok: false, title: '' });
          }
        });
      });
      req.on('error', () => resolve({ ok: false, title: '' }));
      req.on('timeout', () => { try { req.destroy(); } catch {} resolve({ ok: false, title: '' }); });
    } catch {
      resolve({ ok: false, title: '' });
    }
  });
});

ipcMain.handle('music:pickAudioFiles', async () => {
  const res = await dialog.showOpenDialog(mainWindow, {
    title: 'Add Local MP3 / Audio Files',
    properties: ['openFile', 'multiSelections'],
    filters: [{ name: 'Audio Files', extensions: ['mp3', 'wav', 'm4a', 'ogg', 'flac', 'aac', 'opus'] }]
  });
  if (res.canceled || !res.filePaths?.length) return [];
  const dataDir = getDataDir();
  ensureDataStructure(dataDir);
  const out = [];
  for (const srcPath of res.filePaths) {
    try {
      const ext = path.extname(srcPath).toLowerCase() || '.mp3';
      const rawBase = path.basename(srcPath, ext);
      const safeBase = rawBase.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 60) || 'track';
      const rel = path.join('media', `${Date.now()}-${Math.random().toString(36).slice(2, 6)}-${safeBase}${ext}`);
      const dest = path.join(dataDir, rel);
      fs.copyFileSync(srcPath, dest);
      out.push({
        url: toMediaUrl(rel),
        rel,
        title: rawBase.replace(/[_-]+/g, ' ').trim() || 'Local Track',
        kind: 'mp3'
      });
    } catch {}
  }
  return out;
});

ipcMain.handle('music:delete', (_e, id) => {
  const target = findFileById(getDataDir(), 'music', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.handle('watch:listDisplaySources', async () => {
  try {
    const sources = await desktopCapturer.getSources({
      types: ['window', 'screen'],
      thumbnailSize: { width: 420, height: 236 },
      fetchWindowIcons: true
    });
    return sources
      .filter((s) => s.name && s.name !== 'Twogether')
      .slice(0, 24)
      .map((s) => ({
        id: s.id,
        name: s.name,
        kind: s.id.startsWith('screen:') ? 'screen' : 'window',
        thumb: s.thumbnail && !s.thumbnail.isEmpty() ? s.thumbnail.toDataURL() : '',
        icon: s.appIcon && !s.appIcon.isEmpty() ? s.appIcon.toDataURL() : ''
      }));
  } catch {
    return [];
  }
});

ipcMain.handle('watch:setDisplaySource', (_e, arg) => {
  if (arg && typeof arg === 'object') {
    selectedDisplaySourceId = arg.sourceId || null;
    selectedDisplayShareAudio = arg.shareAudio !== false;
  } else {
    selectedDisplaySourceId = arg || null;
    selectedDisplayShareAudio = true;
  }
  return { ok: true };
});

ipcMain.handle('watch:registerVideoPath', (_e, rawPath) => {
  if (!rawPath || !fs.existsSync(rawPath)) return { ok: false };
  const token = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  allowedExternalVideos.set(token, rawPath);
  return { ok: true, name: path.basename(rawPath), videoUrl: `usvideo://local/${token}` };
});

ipcMain.handle('media:saveBuffer', (_e, { ext = 'png', base64 = '', prefix = 'clip', explicitType = '' } = {}) => {
  const dataDir = getDataDir();
  const mediaDir = path.join(dataDir, 'media');
  fs.mkdirSync(mediaDir, { recursive: true });
  const cleanB64 = String(base64 || '').replace(/^data:[^;]+;base64,/, '');
  const cleanExt = String(ext || 'png').replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'png';
  const destName = `${Date.now()}_${prefix}.${cleanExt}`;
  fs.writeFileSync(path.join(mediaDir, destName), Buffer.from(cleanB64, 'base64'));
  const rel = `media/${destName}`;
  return {
    media: rel,
    mediaUrl: resolveMediaUrl(dataDir, rel),
    mediaType: explicitType || detectMediaType(destName)
  };
});

ipcMain.handle('media:importPath', (_e, srcPath) => {
  if (!srcPath || !fs.existsSync(srcPath)) return { ok: false };
  const dataDir = getDataDir();
  const mediaDir = path.join(dataDir, 'media');
  fs.mkdirSync(mediaDir, { recursive: true });
  const base = path.basename(srcPath).replace(/[^a-zA-Z0-9._-]/g, '_');
  const destName = `${Date.now()}_${base}`;
  fs.copyFileSync(srcPath, path.join(mediaDir, destName));
  const rel = `media/${destName}`;
  return {
    ok: true,
    media: rel,
    mediaUrl: resolveMediaUrl(dataDir, rel),
    mediaType: detectMediaType(destName),
    originalName: path.basename(srcPath, path.extname(srcPath))
  };
});

ipcMain.handle('media:saveCopy', async (_e, relMedia, suggestedName) => {
  const dataDir = path.resolve(getDataDir());
  const cleanRel = String(relMedia || '').replace(/^\/+/, '');
  const srcPath = path.resolve(dataDir, cleanRel);
  if (!srcPath.startsWith(dataDir) || !fs.existsSync(srcPath)) return { ok: false };
  const res = await dialog.showSaveDialog(mainWindow, {
    title: 'Save Photo / Media Copy',
    defaultPath: suggestedName || path.basename(srcPath)
  });
  if (res.canceled || !res.filePath) return { canceled: true };
  fs.copyFileSync(srcPath, res.filePath);
  return { ok: true, filePath: res.filePath };
});

ipcMain.handle('meta:savePinned', (_e, patch) => {
  const dataDir = getDataDir();
  const filePath = path.join(dataDir, 'meta', 'pinned.json');
  const existing = safeReadJson(filePath, {});
  const next = { ...existing, ...patch, updatedAt: Date.now() };
  writeJsonSafe(filePath, next);
  return next;
});

ipcMain.handle('envelopes:save', (_e, payload) => {
  const dataDir = getDataDir();
  const id = payload.id || makeId();
  const existingPath = payload.id ? findFileById(dataDir, 'envelopes', payload.id) : null;
  const existing = existingPath ? safeReadJson(existingPath, {}) : {};
  const item = {
    ...existing,
    id,
    title: payload.title !== undefined ? payload.title : existing.title || 'A Morning Note for You',
    message: payload.message !== undefined ? payload.message : existing.message || '',
    voiceMedia: payload.voiceMedia !== undefined ? payload.voiceMedia : existing.voiceMedia || '',
    author: payload.author || existing.author || 'mine',
    authorName: payload.authorName || existing.authorName || 'Mr Mine',
    opened: payload.opened !== undefined ? Boolean(payload.opened) : Boolean(existing.opened),
    openedAt: payload.openedAt !== undefined ? payload.openedAt : existing.openedAt || 0,
    createdAt: Number(payload.createdAt || existing.createdAt || Date.now())
  };
  writeJsonSafe(existingPath || path.join(dataDir, 'envelopes', `${id}.json`), item);
  return { ...item, voiceUrl: item.voiceMedia ? resolveMediaUrl(dataDir, item.voiceMedia) : null };
});

ipcMain.handle('envelopes:delete', (_e, id) => {
  const target = findFileById(getDataDir(), 'envelopes', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.handle('lovecards:save', (_e, payload) => {
  const id = payload.id || makeId();
  const item = {
    id,
    text: String(payload.text || '').trim(),
    author: payload.author || 'mine',
    authorName: payload.authorName || '',
    createdAt: Number(payload.createdAt || Date.now())
  };
  writeJsonSafe(path.join(getDataDir(), 'lovecards', `${id}.json`), item);
  return item;
});

ipcMain.handle('lovecards:delete', (_e, id) => {
  const target = findFileById(getDataDir(), 'lovecards', id);
  if (target && fs.existsSync(target)) {
    fs.unlinkSync(target);
    return { ok: true };
  }
  return { ok: false };
});

// 2-Player Mini Games shared state
ipcMain.handle('games:save', (_e, gameKey, stateObj) => {
  const safeKey = String(gameKey || 'game').replace(/[^a-zA-Z0-9_-]/g, '');
  const payload = {
    id: safeKey,
    gameKey: safeKey,
    ...stateObj,
    updatedAt: Date.now()
  };
  writeJsonSafe(path.join(getDataDir(), 'games', `${safeKey}.json`), payload);
  return payload;
});

// --- Native Sync Engine, Encrypted Couple Room & LAN Auto-Discovery ---

function buildSyncManifest() {
  const dataDir = getDataDir();
  ensureDataStructure(dataDir);
  const items = [];
  const syncDirs = ['people', 'moods', 'meta', 'memories', 'gallery', 'doodles', 'bucket', 'chat', 'reactions', 'dates', 'music', 'games', 'envelopes', 'lovecards', 'media'];
  for (const sub of syncDirs) {
    const dirPath = path.join(dataDir, sub);
    if (!fs.existsSync(dirPath)) continue;
    try {
      for (const name of fs.readdirSync(dirPath)) {
        if (isConflictOrTemp(name)) continue;
        const full = path.join(dirPath, name);
        const stat = fs.statSync(full);
        if (!stat.isFile()) continue;
        if (stat.size > 16 * 1024 * 1024) continue; // cap single auto-sync file at 16MB
        items.push({ relPath: `${sub}/${name}`, mtimeMs: Math.round(stat.mtimeMs), size: stat.size });
      }
    } catch {}
  }
  return items;
}

function exportSyncItems(relPaths) {
  const dataDir = getDataDir();
  const out = [];
  for (const raw of relPaths.slice(0, 60)) {
    const clean = String(raw || '').replace(/\\/g, '/').replace(/\.\./g, '');
    if (!clean.includes('/')) continue;
    const full = path.join(dataDir, ...clean.split('/'));
    if (!full.startsWith(dataDir) || !fs.existsSync(full)) continue;
    try {
      const stat = fs.statSync(full);
      if (!stat.isFile() || stat.size > 16 * 1024 * 1024) continue;
      out.push({
        relPath: clean,
        mtimeMs: Math.round(stat.mtimeMs),
        dataB64: fs.readFileSync(full).toString('base64')
      });
    } catch {}
  }
  return out;
}

function applyIncomingSyncItems(files) {
  const dataDir = getDataDir();
  ensureDataStructure(dataDir);
  let applied = 0;
  for (const f of files) {
    if (!f?.relPath || !f?.dataB64) continue;
    const clean = String(f.relPath).replace(/\\/g, '/').replace(/\.\./g, '');
    const parts = clean.split('/');
    if (parts.length !== 2) continue;
    if (!['people', 'moods', 'meta', 'memories', 'gallery', 'doodles', 'bucket', 'chat', 'reactions', 'dates', 'music', 'games', 'envelopes', 'lovecards', 'media'].includes(parts[0])) continue;
    const target = path.join(dataDir, parts[0], parts[1]);
    try {
      const exists = fs.existsSync(target);
      if (exists) {
        if (parts[0] === 'media') continue; // immutable media files
        const localMtime = fs.statSync(target).mtimeMs;
        if (Number(f.mtimeMs || 0) <= localMtime + 500) continue;
      }
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, Buffer.from(f.dataB64, 'base64'));
      applied += 1;
    } catch {}
  }
  if (applied > 0 && mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('data:changed', { syncedCount: applied });
  }
  return applied;
}

function deriveRoomSecrets(roomCode) {
  const clean = String(roomCode || '').trim();
  if (!clean) return null;
  const topic = 'twogether_' + crypto.createHash('sha256').update(`twogether-topic-v9:${clean}`).digest('hex').slice(0, 28);
  const key = crypto.createHash('sha256').update(`twogether-aes-v9:${clean}`).digest();
  return { topic, key };
}

function encryptRoomEnvelope(roomCode, payloadObj) {
  const sec = deriveRoomSecrets(roomCode);
  if (!sec) return null;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', sec.key, iv);
  const plain = JSON.stringify({ fromId: INSTANCE_ID, ts: Date.now(), payload: payloadObj });
  const enc = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return { topic: sec.topic, body: Buffer.concat([iv, tag, enc]).toString('base64') };
}

function decryptRoomEnvelope(roomCode, b64) {
  const sec = deriveRoomSecrets(roomCode);
  if (!sec || !b64) return null;
  try {
    const raw = Buffer.from(String(b64).trim(), 'base64');
    if (raw.length < 29) return null;
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const enc = raw.subarray(28);
    const decipher = crypto.createDecipheriv('aes-256-gcm', sec.key, iv);
    decipher.setAuthTag(tag);
    const dec = Buffer.concat([decipher.update(enc), decipher.final()]).toString('utf8');
    return JSON.parse(dec);
  } catch {
    return null;
  }
}

function sendEncryptedRoomSignal(payloadObj) {
  return new Promise((resolve) => {
    const cfg = loadConfig();
    const env = encryptRoomEnvelope(cfg.coupleRoomCode, payloadObj);
    if (!env) {
      resolve({ ok: false, error: 'Couple Room Code not set' });
      return;
    }
    const req = https.request(
      {
        hostname: 'ntfy.sh',
        port: 443,
        path: `/${env.topic}`,
        method: 'POST',
        timeout: 4500,
        headers: {
          'Content-Type': 'text/plain',
          'Content-Length': Buffer.byteLength(env.body)
        }
      },
      (res) => {
        res.resume();
        res.on('end', () => resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, via: 'room' }));
      }
    );
    req.on('timeout', () => req.destroy(new Error('Room signal timeout')));
    req.on('error', (err) => resolve({ ok: false, error: err.message }));
    req.write(env.body);
    req.end();
  });
}

function stopCoupleRoomListener() {
  if (roomReconnectTimer) { clearTimeout(roomReconnectTimer); roomReconnectTimer = null; }
  if (roomBeaconTimer) { clearInterval(roomBeaconTimer); roomBeaconTimer = null; }
  if (roomSseReq) {
    try { roomSseReq.destroy(); } catch {}
    roomSseReq = null;
  }
  roomActiveTopic = '';
  roomState.connected = false;
}

function startCoupleRoomListener() {
  stopCoupleRoomListener();
  const cfg = loadConfig();
  const sec = deriveRoomSecrets(cfg.coupleRoomCode);
  roomState.roomConfigured = Boolean(sec);
  if (!sec) {
    roomState.error = null;
    return;
  }
  roomActiveTopic = sec.topic;

  const connectSse = () => {
    const currentSec = deriveRoomSecrets(loadConfig().coupleRoomCode);
    if (!currentSec || currentSec.topic !== roomActiveTopic) return;
    let buf = '';
    const req = https.get(
      {
        hostname: 'ntfy.sh',
        port: 443,
        path: `/${currentSec.topic}/sse?since=45s`,
        headers: { Accept: 'text/event-stream' }
      },
      (res) => {
        if (res.statusCode !== 200) {
          roomState.connected = false;
          roomState.error = `HTTP ${res.statusCode}`;
          res.resume();
          roomReconnectTimer = setTimeout(connectSse, 4000);
          return;
        }
        roomState.connected = true;
        roomState.error = null;
        sendEncryptedRoomSignal({ type: 'room_beacon', name: getDataDir() ? loadConfig().activeRole : 'partner' });

        res.on('data', (chunk) => {
          buf += chunk.toString('utf8');
          const parts = buf.split('\n\n');
          buf = parts.pop() || '';
          for (const block of parts) {
            const dataLines = block.split('\n').filter((l) => l.startsWith('data:'));
            if (!dataLines.length) continue;
            try {
              const evt = JSON.parse(dataLines.map((l) => l.slice(5).trim()).join(''));
              if (evt.event !== 'message' || !evt.message) continue;
              const env = decryptRoomEnvelope(loadConfig().coupleRoomCode, evt.message);
              if (!env || env.fromId === INSTANCE_ID) continue;
              if (Date.now() - Number(env.ts || 0) > 60000) continue;
              roomState.partnerOnlineAt = Date.now();
              const payload = env.payload || {};
              if (payload.type === 'room_beacon') {
                if (mainWindow && !mainWindow.isDestroyed()) {
                  mainWindow.webContents.send('call:roomUpdate', { ...roomState });
                }
                continue;
              }
              if (mainWindow && !mainWindow.isDestroyed()) {
                if (payload.type === 'offer') {
                  if (mainWindow.isMinimized()) mainWindow.restore();
                  if (!mainWindow.isVisible()) mainWindow.show();
                  mainWindow.focus();
                }
                mainWindow.webContents.send('call:signal', {
                  ...payload,
                  viaRoom: true,
                  remoteAddress: 'couple-room',
                  receivedAt: Date.now()
                });
              }
            } catch {}
          }
        });
        res.on('end', () => {
          roomState.connected = false;
          roomReconnectTimer = setTimeout(connectSse, 3000);
        });
      }
    );
    req.on('error', (err) => {
      roomState.connected = false;
      roomState.error = err.message;
      roomReconnectTimer = setTimeout(connectSse, 4500);
    });
    roomSseReq = req;
  };

  connectSse();
  roomBeaconTimer = setInterval(() => {
    if (roomState.connected) sendEncryptedRoomSignal({ type: 'room_beacon' });
  }, 24000);
}

function startLanDiscovery() {
  if (lanSocket) return;
  try {
    lanSocket = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    lanSocket.on('message', (msg, rinfo) => {
      try {
        const d = JSON.parse(msg.toString('utf8'));
        if (d.app !== 'Twogether' || !d.instanceId || d.instanceId === INSTANCE_ID) return;
        lanPeers.set(d.instanceId, {
          ip: rinfo.address,
          port: Number(d.port || DEFAULT_SIGNALING_PORT),
          role: d.role || 'partner',
          seenAt: Date.now()
        });
      } catch {}
    });
    lanSocket.on('error', () => {});
    lanSocket.bind(45679, () => {
      try { lanSocket.setBroadcast(true); } catch {}
    });
    lanBroadcastTimer = setInterval(() => {
      try {
        const cfg = loadConfig();
        const buf = Buffer.from(JSON.stringify({
          app: 'Twogether',
          instanceId: INSTANCE_ID,
          port: Number(cfg.signalingPort || DEFAULT_SIGNALING_PORT),
          role: cfg.activeRole || 'mine'
        }));
        lanSocket?.send(buf, 0, buf.length, 45679, '255.255.255.255');
      } catch {}
    }, 5000);
  } catch {}
}

function getActiveLanPeers() {
  const now = Date.now();
  const out = [];
  for (const [id, info] of lanPeers.entries()) {
    if (now - info.seenAt < 18000) out.push({ id, ...info });
    else lanPeers.delete(id);
  }
  return out;
}

ipcMain.handle('call:tailscaleStatus', () => execTailscaleJson());

ipcMain.handle('call:wakeTailscale', () =>
  new Promise((resolve) => {
    const bins = ['tailscale', 'C:\\Program Files\\Tailscale\\tailscale.exe', 'C:\\Program Files (x86)\\Tailscale\\tailscale.exe'];
    let i = 0;
    const next = () => {
      if (i >= bins.length) return resolve({ ok: false, error: 'Tailscale not found' });
      execFile(bins[i++], ['up'], { timeout: 6000, windowsHide: true }, (err) => {
        if (err && err.code === 'ENOENT') return next();
        resolve({ ok: !err, error: err ? err.message : null });
      });
    };
    next();
  })
);

ipcMain.handle('call:lanPeers', () => getActiveLanPeers());
ipcMain.handle('call:roomState', () => ({ ...roomState }));

ipcMain.handle('sync:getManifest', () => buildSyncManifest());
ipcMain.handle('sync:exportItems', (_e, relPaths) => exportSyncItems(relPaths || []));
ipcMain.handle('sync:applyIncoming', (_e, files) => applyIncomingSyncItems(files || []));
ipcMain.handle('sync:httpSyncNow', async (_e, ip, port) => {
  const manifestRes = await httpJsonRequest('GET', ip, port, '/sync-manifest');
  if (!manifestRes.ok || !Array.isArray(manifestRes.data?.items)) return { ok: false };
  const localMap = new Map(buildSyncManifest().map((it) => [it.relPath, it.mtimeMs]));
  const needed = manifestRes.data.items
    .filter((it) => !localMap.has(it.relPath) || it.mtimeMs > localMap.get(it.relPath) + 500)
    .map((it) => it.relPath);
  let pulled = 0;
  if (needed.length) {
    const pullRes = await httpJsonRequest('POST', ip, port, '/sync-pull', { relPaths: needed.slice(0, 35) });
    if (pullRes.ok && Array.isArray(pullRes.data?.files)) {
      pulled = applyIncomingSyncItems(pullRes.data.files);
    }
  }
  return { ok: true, pulled };
});

ipcMain.handle('call:pingPartner', async (_e, ip, port) => {
  if (ip) {
    const res = await httpJsonRequest('GET', ip, port, '/ping');
    if (res.ok) return res;
  }
  const lan = getActiveLanPeers()[0];
  if (lan) {
    const lanRes = await httpJsonRequest('GET', lan.ip, lan.port, '/ping');
    if (lanRes.ok) return { ...lanRes, via: 'lan' };
  }
  if (roomState.connected && Date.now() - roomState.partnerOnlineAt < 45000) {
    return { ok: true, latencyMs: 35, via: 'room', data: { name: 'Partner' } };
  }
  return { ok: false, error: 'Partner offline' };
});

// --- Optional Cloud Relay (syncs Windows <-> Android APK <-> iOS Mobile Web App) ---
let cloudWs = null;
let cloudPartnerOnline = false;
let cloudReconnectTimer = null;

function deriveCloudRoomId(passphrase) {
  const clean = String(passphrase || '').trim().toLowerCase();
  if (!clean) return '';
  return crypto.createHash('sha256').update(`twogether-room:${clean}`).digest('hex').slice(0, 32);
}

function getCloudRelayBase() {
  return String(loadConfig().cloudRelayUrl || '').trim().replace(/\/+$/, '');
}

async function syncWithCloudRelay(notifyRenderer = false) {
  const base = getCloudRelayBase();
  const cfg = loadConfig();
  const roomId = deriveCloudRoomId(cfg.coupleRoomCode);
  if (!base || !roomId || typeof fetch !== 'function') return { ok: false };
  try {
    const dataDir = getDataDir();
    const snap = loadAllData();
    const res = await fetch(`${base}/api/room/${encodeURIComponent(roomId)}/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        role: cfg.activeRole || 'mine',
        items: { 'snapshot.json': { mtime: Date.now(), data: snap } }
      })
    });
    const json = await res.json();
    if (notifyRenderer && mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('data:changed', { source: 'cloud', itemsCount: Object.keys(json?.items || {}).length });
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err?.message || 'Cloud sync failed' };
  }
}

function connectCloudRelay() {
  const base = getCloudRelayBase();
  const cfg = loadConfig();
  const roomId = deriveCloudRoomId(cfg.coupleRoomCode);
  if (!base || !roomId || typeof WebSocket !== 'function') {
    if (cloudWs) { try { cloudWs.close(); } catch {} cloudWs = null; }
    cloudPartnerOnline = false;
    return;
  }
  const wsBase = base.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:');
  const wsUrl = `${wsBase}/ws?room=${encodeURIComponent(roomId)}&role=${encodeURIComponent(cfg.activeRole || 'mine')}`;
  if (cloudWs && cloudWs.url === wsUrl && (cloudWs.readyState === 0 || cloudWs.readyState === 1)) return;
  if (cloudWs) { try { cloudWs.close(); } catch {} cloudWs = null; }

  try {
    cloudWs = new WebSocket(wsUrl);
    cloudWs.onopen = () => {
      syncWithCloudRelay(false).catch(() => {});
    };
    cloudWs.onmessage = (ev) => {
      try {
        const msg = JSON.parse(String(ev.data || '{}'));
        if (msg.type === 'presence') {
          cloudPartnerOnline = Boolean(msg.partnerOnline);
          if (mainWindow && !mainWindow.isDestroyed()) {
            mainWindow.webContents.send('call:roomUpdate', {
              paired: true,
              partnerOnline: cloudPartnerOnline || roomState.partnerOnline,
              cloudConnected: true
            });
          }
          return;
        }
        if (msg.type === 'room_data_updated') {
          syncWithCloudRelay(true).catch(() => {});
          return;
        }
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send('call:signal', msg);
        }
      } catch {}
    };
    cloudWs.onclose = () => {
      cloudPartnerOnline = false;
      clearTimeout(cloudReconnectTimer);
      cloudReconnectTimer = setTimeout(() => connectCloudRelay(), 5000);
    };
  } catch {}
}

ipcMain.handle('call:sendSignal', async (_e, ip, port, payload) => {
  if (cloudWs && cloudWs.readyState === 1) {
    try { cloudWs.send(JSON.stringify(payload)); } catch {}
  }
  const lan = getActiveLanPeers()[0];
  const targetIp = ip || lan?.ip || '';
  const targetPort = ip ? port : (lan?.port || port);
  if (targetIp) {
    const res = await httpJsonRequest('POST', targetIp, targetPort, '/signal', payload);
    if (res.ok) return res;
  }
  if (loadConfig().coupleRoomCode) {
    const r = await sendEncryptedRoomSignal(payload);
    if (r.ok || (cloudWs && cloudWs.readyState === 1)) return { ok: true };
    return r;
  }
  if (cloudWs && cloudWs.readyState === 1) return { ok: true };
  return { ok: false, error: 'No partner connection available' };
});

ipcMain.handle('call:serverState', () => signalingState);

let preparedUpdate = null;

function emitUpdateProgress(payload) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    try { mainWindow.webContents.send('update:progress', payload); } catch {}
  }
}

async function downloadHttpBuffer(targetIp, port, urlPath, timeoutMs = 45000) {
  return new Promise((resolve) => {
    const req = http.get(
      { hostname: targetIp, port: Number(port || DEFAULT_SIGNALING_PORT), path: urlPath, timeout: timeoutMs },
      (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          resolve(null);
          return;
        }
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve(Buffer.concat(chunks)));
        res.on('error', () => resolve(null));
      }
    );
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
  });
}

async function fetchRemoteBuffer(urlStr, timeoutMs = 25000, redirects = 0, onProgress = null) {
  if (redirects > 5) return null;
  return new Promise((resolve) => {
    try {
      const u = new URL(urlStr);
      const mod = u.protocol === 'https:' ? https : http;
      const req = mod.get(
        u,
        { timeout: timeoutMs, headers: { 'User-Agent': 'Twogether-Updater', 'Cache-Control': 'no-cache' } },
        (res) => {
          if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
            res.resume();
            const nextUrl = new URL(res.headers.location, u).toString();
            fetchRemoteBuffer(nextUrl, timeoutMs, redirects + 1, onProgress).then(resolve);
            return;
          }
          if (res.statusCode !== 200) {
            res.resume();
            resolve(null);
            return;
          }
          const total = Number(res.headers['content-length'] || 0);
          let received = 0;
          const chunks = [];
          res.on('data', (c) => {
            chunks.push(c);
            received += c.length;
            if (onProgress && total > 0) onProgress(Math.min(99, Math.round((received / total) * 100)));
          });
          res.on('end', () => resolve(Buffer.concat(chunks)));
          res.on('error', () => resolve(null));
        }
      );
      req.on('error', () => resolve(null));
      req.on('timeout', () => { req.destroy(); resolve(null); });
    } catch {
      resolve(null);
    }
  });
}

async function fetchRemoteJson(urlStr, timeoutMs = 6000) {
  const buf = await fetchRemoteBuffer(urlStr, timeoutMs);
  if (!buf || !buf.length) return null;
  try {
    return JSON.parse(buf.toString('utf8'));
  } catch {
    return null;
  }
}

async function resolveBestUpdateCandidate(partnerIp, port) {
  const bundled = getBundledBuildInfo();
  const effective = getLocalBuildInfo();
  const pubFull = getPublishedUpdateMeta();
  const pubPatch = getPublishedPatchMeta();
  if (candidate && candidate.source === 'github' && candidate.kind === 'installer' && candidate.downloadUrl) {
    const tmpExe = path.join(app.getPath('temp'), `Twogether-Update-${candidate.buildId}-Setup.exe`);
    let lastPct = 0;
    emitUpdateProgress({ stage: 'downloading', kind: 'installer', percent: 5, source: 'github' });
    const exeBuf = await fetchRemoteBuffer(candidate.downloadUrl, 180000, 0, (pct) => {
      if (pct !== lastPct) {
        lastPct = pct;
        emitUpdateProgress({ stage: 'downloading', kind: 'installer', percent: pct, source: 'github' });
      }
    });
    if (!exeBuf || !exeBuf.length) {
      emitUpdateProgress({ stage: 'error', error: 'Failed downloading installer from GitHub' });
      return { ok: false, error: 'Failed downloading installer from GitHub' };
    }
    await fs.promises.writeFile(tmpExe, exeBuf);
    preparedUpdate = { path: tmpExe, kind: 'installer', buildId: candidate.buildId, version: candidate.version };
    emitUpdateProgress({ stage: 'ready', kind: 'installer', percent: 100, source: 'github', buildId: candidate.buildId, version: candidate.version });
    return { ok: true, ...preparedUpdate };
  }

  const targetIp = partnerIp || getActiveLanPeers()[0]?.ip || '';
  const sigPort = Number(port || DEFAULT_SIGNALING_PORT);

  let bestFull = null;
  if (pubFull && pubFull.buildId > bundled.buildId && pubFull.buildId > effective.buildId) {
    bestFull = {
      version: pubFull.version,
      buildId: pubFull.buildId,
      source: 'shared-folder',
      exePath: pubFull.exePath,
      fileName: pubFull.fileName,
      kind: pubFull.kind
    };
  }
  let bestPatch = null;
  if (pubPatch && pubPatch.buildId > bundled.buildId && pubPatch.buildId > effective.buildId) {
    bestPatch = {
      version: pubPatch.version,
      buildId: pubPatch.buildId,
      source: 'shared-folder',
      bundlePath: pubPatch.bundlePath,
      sha256: pubPatch.sha256,
      size: pubPatch.size,
      notes: pubPatch.notes,
      fileName: pubPatch.fileName,
      kind: 'ui-patch'
    };
  }

  if (targetIp && (!bestFull || !bestPatch)) {
    if (!bestFull) {
      const res = await httpJsonRequest('GET', targetIp, sigPort, '/update-meta');
      const rBuildId = Number(res.data?.buildId || 0);
      if (res.ok && res.data?.hasExe && rBuildId > bundled.buildId && rBuildId > effective.buildId) {
        bestFull = {
          version: res.data.version,
          buildId: rBuildId,
          source: 'partner-http',
          partnerIp: targetIp,
          port: sigPort,
          fileName: res.data.fileName || 'Twogether Setup.exe',
          kind: res.data.kind || 'installer'
        };
      }
    }
    if (!bestPatch) {
      const pRes = await httpJsonRequest('GET', targetIp, sigPort, '/ui-patch-meta');
      const pBuildId = Number(pRes.data?.buildId || 0);
      if (pRes.ok && pRes.data?.hasPatch && pBuildId > bundled.buildId && pBuildId > effective.buildId) {
        bestPatch = {
          version: pRes.data.version,
          buildId: pBuildId,
          source: 'partner-http',
          partnerIp: targetIp,
          port: sigPort,
          sha256: pRes.data.sha256,
          size: Number(pRes.data.size || 0),
          notes: pRes.data.notes || '',
          fileName: pRes.data.fileName || 'ui-patch.bundle.gz',
          kind: 'ui-patch'
        };
      }
    }
  }

  // Also check public GitHub updates repo so friends & remote laptops get 1-click updates
  const cacheBust = Date.now();
  const [ghPatch, ghFull] = await Promise.all([
    fetchRemoteJson(`${REMOTE_UPDATE_BASE}/ui-patch.json?t=${cacheBust}`, 6000),
    fetchRemoteJson(`${REMOTE_UPDATE_BASE}/version.json?t=${cacheBust}`, 6000)
  ]);
  if (ghPatch && ghPatch.sha256) {
    const gBuildId = Number(ghPatch.buildId || 0);
    if (gBuildId > bundled.buildId && gBuildId > effective.buildId && (!bestPatch || gBuildId > bestPatch.buildId)) {
      bestPatch = {
        version: ghPatch.version || bundled.version,
        buildId: gBuildId,
        source: 'github',
        bundleUrl: `${REMOTE_UPDATE_BASE}/${ghPatch.fileName || 'ui-patch.bundle.gz'}?t=${gBuildId}`,
        sha256: String(ghPatch.sha256),
        size: Number(ghPatch.size || 0),
        notes: String(ghPatch.notes || ''),
        fileName: ghPatch.fileName || 'ui-patch.bundle.gz',
        kind: 'ui-patch'
      };
    }
  }
  if (ghFull && ghFull.downloadUrl) {
    const fBuildId = Number(ghFull.buildId || 0);
    if (fBuildId > bundled.buildId && fBuildId > effective.buildId && (!bestFull || fBuildId > bestFull.buildId)) {
      bestFull = {
        version: ghFull.version || bundled.version,
        buildId: fBuildId,
        source: 'github',
        downloadUrl: String(ghFull.downloadUrl),
        fileName: ghFull.fileName || 'Twogether Setup.exe',
        kind: 'installer'
      };
    }
  }

  // Prefer UI hot-patch when it's strictly newer than the latest full installer (instant ~200 KB update!)
  if (bestPatch && (!bestFull || bestPatch.buildId > bestFull.buildId)) {
    return bestPatch;
  }
  return bestFull || bestPatch || null;
}

ipcMain.handle('update:getStatus', async (_e, partnerIp, port) => {
  const local = getLocalBuildInfo();
  const bundled = getBundledBuildInfo();
  const candidate = await resolveBestUpdateCandidate(partnerIp, port);
  return {
    local,
    bundled,
    hasUpdate: Boolean(candidate),
    available: candidate,
    prepared: Boolean(
      preparedUpdate &&
      candidate &&
      preparedUpdate.buildId === candidate.buildId &&
      preparedUpdate.kind === candidate.kind &&
      (preparedUpdate.kind === 'ui-patch' || fs.existsSync(preparedUpdate.path))
    ),
    canSelfUpdate: Boolean(candidate?.kind === 'ui-patch' || app.isPackaged || process.env.PORTABLE_EXECUTABLE_FILE)
  };
});

ipcMain.handle('update:rollbackPatch', () => {
  try {
    fs.rmSync(getUiPatchDir(), { recursive: true, force: true });
    preparedUpdate = null;
    loadMainUI(mainWindow);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('update:publishLocal', () => {
  const setupDist = path.join(__dirname, 'dist', 'Twogether Setup.exe');
  const legacyDist = path.join(__dirname, 'dist', 'Twogether.exe');
  const srcExe = fs.existsSync(setupDist) ? setupDist : process.env.PORTABLE_EXECUTABLE_FILE || legacyDist;
  if (!srcExe || !fs.existsSync(srcExe)) {
    return { ok: false, error: 'Installer not found in dist/ — build Twogether Setup.exe first' };
  }
  const isSetup = srcExe.toLowerCase().includes('setup');
  const fileName = isSetup ? 'Twogether Setup.exe' : 'Twogether.exe';
  const kind = isSetup ? 'installer' : 'portable';
  const dataDir = getDataDir();
  const updDir = path.join(dataDir, 'updates');
  fs.mkdirSync(updDir, { recursive: true });
  const destExe = path.join(updDir, fileName);
  fs.copyFileSync(srcExe, destExe);
  const local = getLocalBuildInfo();
  const meta = {
    version: local.version,
    buildId: local.buildId || Date.now(),
    fileName,
    kind,
    publishedAt: Date.now()
  };
  writeJsonSafe(path.join(updDir, 'version.json'), meta);
  return { ok: true, destExe, meta };
});

async function stageUpdateBinary(partnerIp, port) {
  const local = getLocalBuildInfo();
  const candidate = await resolveBestUpdateCandidate(partnerIp, port);

  // Fast path: ~200 KB UI hot-patch (no full reinstall!)
  if (candidate && candidate.kind === 'ui-patch') {
    try {
      emitUpdateProgress({ stage: 'downloading', kind: 'ui-patch', percent: 30, source: candidate.source });
      let gzBuf = null;
      if (candidate.source === 'shared-folder' && candidate.bundlePath && fs.existsSync(candidate.bundlePath)) {
        gzBuf = await fs.promises.readFile(candidate.bundlePath);
      } else if (candidate.source === 'github' && candidate.bundleUrl) {
        gzBuf = await fetchRemoteBuffer(candidate.bundleUrl, 45000);
      } else if (candidate.partnerIp) {
        gzBuf = await downloadHttpBuffer(candidate.partnerIp, candidate.port, '/ui-patch-bundle');
      }
      if (!gzBuf || !gzBuf.length) {
        throw new Error('Could not read UI patch bundle.');
      }
      emitUpdateProgress({ stage: 'downloading', kind: 'ui-patch', percent: 80, source: candidate.source });
      const applied = applyUiPatchBuffer(gzBuf, candidate);
      preparedUpdate = { path: applied.indexPath, kind: 'ui-patch', buildId: applied.buildId, version: applied.version, notes: applied.notes };
      emitUpdateProgress({ stage: 'ready', kind: 'ui-patch', percent: 100, source: candidate.source, buildId: applied.buildId, version: applied.version });
      return { ok: true, ...preparedUpdate };
    } catch (err) {
      emitUpdateProgress({ stage: 'error', kind: 'ui-patch', error: err.message || 'UI patch failed' });
      return { ok: false, error: err.message || 'UI patch failed' };
    }
  }

  const pub = getPublishedUpdateMeta();
  const bundled = getBundledBuildInfo();
  if (pub && pub.buildId > bundled.buildId && pub.buildId > local.buildId && fs.existsSync(pub.exePath)) {
    emitUpdateProgress({ stage: 'downloading', kind: pub.kind, percent: 35, source: 'shared-folder' });
    const tmpPath = path.join(app.getPath('temp'), `Twogether-Update-${pub.buildId}-${pub.kind === 'installer' ? 'Setup.exe' : 'App.exe'}`);
    await fs.promises.copyFile(pub.exePath, tmpPath);
    emitUpdateProgress({ stage: 'ready', kind: pub.kind, percent: 100, source: 'shared-folder', buildId: pub.buildId, version: pub.version });
    preparedUpdate = { path: tmpPath, kind: pub.kind, buildId: pub.buildId, version: pub.version };
    return { ok: true, ...preparedUpdate };
  }

  if (candidate && candidate.source === 'github' && candidate.kind === 'installer' && candidate.downloadUrl) {
    const tmpExe = path.join(app.getPath('temp'), `Twogether-Update-${candidate.buildId}-Setup.exe`);
    let lastPct = 0;
    emitUpdateProgress({ stage: 'downloading', kind: 'installer', percent: 5, source: 'github' });
    const exeBuf = await fetchRemoteBuffer(candidate.downloadUrl, 180000, 0, (pct) => {
      if (pct !== lastPct) {
        lastPct = pct;
        emitUpdateProgress({ stage: 'downloading', kind: 'installer', percent: pct, source: 'github' });
      }
    });
    if (!exeBuf || !exeBuf.length) {
      emitUpdateProgress({ stage: 'error', error: 'Failed downloading installer from GitHub' });
      return { ok: false, error: 'Failed downloading installer from GitHub' };
    }
    await fs.promises.writeFile(tmpExe, exeBuf);
    preparedUpdate = { path: tmpExe, kind: 'installer', buildId: candidate.buildId, version: candidate.version };
    emitUpdateProgress({ stage: 'ready', kind: 'installer', percent: 100, source: 'github', buildId: candidate.buildId, version: candidate.version });
    return { ok: true, ...preparedUpdate };
  }

  const targetIp = partnerIp || getActiveLanPeers()[0]?.ip || '';
  if (!targetIp) {
    emitUpdateProgress({ stage: 'error', error: 'No update found in shared folder or on partner PC' });
    return { ok: false, error: 'No update file found in folder or on partner PC' };
  }
  const metaRes = await httpJsonRequest('GET', targetIp, Number(port || DEFAULT_SIGNALING_PORT), '/update-meta');
  const buildId = Number(metaRes.data?.buildId || Date.now());
  const version = metaRes.data?.version || local.version;
  const kind = metaRes.data?.kind || 'installer';
  const tmpExe = path.join(app.getPath('temp'), `Twogether-Update-${buildId}-${kind === 'installer' ? 'Setup.exe' : 'App.exe'}`);
  emitUpdateProgress({ stage: 'downloading', percent: 5, source: 'partner-http' });

  const ok = await new Promise((resolve) => {
    const req = http.get(
      { hostname: targetIp, port: Number(port || DEFAULT_SIGNALING_PORT), path: '/update-bin', timeout: 120000 },
      (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          resolve(false);
          return;
        }
        const total = Number(res.headers['content-length'] || 0);
        let received = 0;
        let lastPct = 0;
        const ws = fs.createWriteStream(tmpExe);
        res.on('data', (chunk) => {
          received += chunk.length;
          if (total > 0) {
            const pct = Math.min(99, Math.round((received / total) * 100));
            if (pct !== lastPct) {
              lastPct = pct;
              emitUpdateProgress({ stage: 'downloading', percent: pct, source: 'partner-http' });
            }
          }
        });
        res.pipe(ws);
        ws.on('finish', () => ws.close(() => resolve(true)));
        ws.on('error', () => resolve(false));
      }
    );
    req.on('error', () => resolve(false));
    req.on('timeout', () => { req.destroy(); resolve(false); });
  });
  if (!ok || !fs.existsSync(tmpExe)) {
    emitUpdateProgress({ stage: 'error', error: 'Failed downloading update from partner PC' });
    return { ok: false, error: 'Failed downloading update from partner PC' };
  }
  preparedUpdate = { path: tmpExe, kind, buildId, version };
  emitUpdateProgress({ stage: 'ready', percent: 100, source: 'partner-http', buildId, version });
  return { ok: true, ...preparedUpdate };
}

function launchPreparedUpdateAndQuit() {
  if (!preparedUpdate) {
    return { ok: false, error: 'Update file is not ready yet' };
  }
  if (preparedUpdate.kind === 'ui-patch') {
    preparedUpdate = null;
    if (mainWindow && !mainWindow.isDestroyed()) {
      loadMainUI(mainWindow);
      return { ok: true, reloaded: true, kind: 'ui-patch' };
    }
    return { ok: false, error: 'Main window unavailable' };
  }
  if (!fs.existsSync(preparedUpdate.path)) {
    return { ok: false, error: 'Update file is not ready yet' };
  }
  const srcPath = preparedUpdate.path;
  const batPath = path.join(app.getPath('temp'), `twogether-apply-${Date.now()}.cmd`);
  if (preparedUpdate.kind === 'installer') {
    const relaunchExe = process.env.PORTABLE_EXECUTABLE_FILE
      ? path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Twogether', 'Twogether.exe')
      : process.execPath;
    const script = [
      '@echo off',
      'setlocal',
      'ping -n 3 127.0.0.1 >nul',
      `"${srcPath}" /S`,
      'if exist "' + relaunchExe + '" start "" "' + relaunchExe + '"',
      'del /Q "' + srcPath + '" >nul 2>&1',
      'del "%~f0"'
    ].join('\r\n');
    fs.writeFileSync(batPath, script, 'utf8');
  } else {
    const targetExe = process.env.PORTABLE_EXECUTABLE_FILE;
    if (!targetExe) return { ok: false, error: 'Legacy portable update requires portable Twogether.exe' };
    const script = [
      '@echo off',
      'setlocal',
      `set "SRC=${srcPath}"`,
      `set "DST=${targetExe}"`,
      ':waitloop',
      'ping -n 2 127.0.0.1 >nul',
      'copy /Y "%SRC%" "%DST%" >nul 2>&1',
      'if errorlevel 1 goto waitloop',
      'start "" "%DST%"',
      'del "%~f0"'
    ].join('\r\n');
    fs.writeFileSync(batPath, script, 'utf8');
  }
  spawn('cmd.exe', ['/c', batPath], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
  isQuitting = true;
  setTimeout(() => app.quit(), 250);
  return { ok: true };
}

ipcMain.handle('update:prepare', async (_e, partnerIp, port) => stageUpdateBinary(partnerIp, port));
ipcMain.handle('update:restartAndInstall', () => launchPreparedUpdateAndQuit());
ipcMain.handle('update:applyNow', async (_e, partnerIp, port) => {
  const staged = await stageUpdateBinary(partnerIp, port);
  if (!staged.ok) return staged;
  return launchPreparedUpdateAndQuit();
});

ipcMain.handle('call:setPopout', (_e, enabled) => {
  if (!mainWindow || mainWindow.isDestroyed()) return { ok: false };
  const wantPopout = Boolean(enabled);
  if (wantPopout) {
    if (!isCallPopout) {
      savedWasMaximized = mainWindow.isMaximized();
      if (savedWasMaximized) mainWindow.unmaximize();
      savedNormalBounds = mainWindow.getBounds();
    }
    isCallPopout = true;
    mainWindow.setMinimumSize(320, 220);
    const refBounds = savedNormalBounds || mainWindow.getBounds();
    const wa = screen.getDisplayMatching(refBounds).workArea;
    mainWindow.setBounds({
      x: wa.x + wa.width - 436,
      y: wa.y + wa.height - 346,
      width: 420,
      height: 330
    });
    mainWindow.setAlwaysOnTop(true, 'floating');
    return { ok: true, poppedOut: true };
  }

  isCallPopout = false;
  mainWindow.setAlwaysOnTop(false);
  mainWindow.setMinimumSize(1024, 700);
  if (savedNormalBounds) {
    mainWindow.setBounds(savedNormalBounds);
    savedNormalBounds = null;
  }
  if (savedWasMaximized) {
    mainWindow.maximize();
    savedWasMaximized = false;
  }
  return { ok: true, poppedOut: false };
});
