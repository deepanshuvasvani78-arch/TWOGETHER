const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = Number(process.env.PORT || 8787);
const ROOT_DIR = path.resolve(__dirname, '..');
const RENDERER_DIR = path.join(ROOT_DIR, 'renderer');
const ASSETS_DIR = path.join(ROOT_DIR, 'assets');
const DATA_DIR = path.join(__dirname, 'data');
const PUBLIC_DIR = path.join(__dirname, 'public');
const DOWNLOADS_DIR = path.join(__dirname, 'downloads');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.task': 'application/octet-stream',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav'
};

function safeRoomId(raw) {
  return String(raw || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
}

function getRoomFile(roomId) {
  return path.join(DATA_DIR, `${roomId}.json`);
}

function loadRoomStore(roomId) {
  const file = getRoomFile(roomId);
  try {
    if (fs.existsSync(file)) {
      const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (parsed && typeof parsed === 'object' && parsed.items) return parsed;
    }
  } catch {}
  return { items: {}, updatedAt: 0 };
}

function saveRoomStore(roomId, store) {
  try {
    fs.writeFileSync(getRoomFile(roomId), JSON.stringify(store), 'utf8');
  } catch (err) {
    console.error('Room save failed:', err?.message || err);
  }
}

// Active WebSocket rooms: roomId -> { mine: Set<ws>, princess: Set<ws> }
const wsRooms = new Map();

function getWsRoom(roomId) {
  if (!wsRooms.has(roomId)) {
    wsRooms.set(roomId, { mine: new Set(), princess: new Set() });
  }
  return wsRooms.get(roomId);
}

function sendJson(ws, obj) {
  if (ws && ws.readyState === 1) {
    try { ws.send(JSON.stringify(obj)); } catch {}
  }
}

function broadcastPresence(roomId) {
  const room = wsRooms.get(roomId);
  if (!room) return;
  const mineOnline = room.mine.size > 0;
  const princessOnline = room.princess.size > 0;
  for (const ws of room.mine) {
    sendJson(ws, { type: 'presence', partnerOnline: princessOnline, mineOnline, princessOnline });
  }
  for (const ws of room.princess) {
    sendJson(ws, { type: 'presence', partnerOnline: mineOnline, mineOnline, princessOnline });
  }
}

function relayToPartner(roomId, fromRole, payload) {
  const room = wsRooms.get(roomId);
  if (!room) return 0;
  const targetRole = fromRole === 'mine' ? 'princess' : 'mine';
  const targets = room[targetRole];
  if (!targets || targets.size === 0) return 0;
  let sent = 0;
  for (const ws of targets) {
    sendJson(ws, payload);
    sent++;
  }
  return sent;
}

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function readJsonBody(req, maxBytes = 15 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function serveStaticFile(res, baseDir, relPath) {
  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(baseDir, safePath);
  if (!fullPath.startsWith(baseDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return true;
  }
  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    return false;
  }
  const ext = path.extname(fullPath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
  });
  fs.createReadStream(fullPath).pipe(res);
  return true;
}

const server = http.createServer(async (req, res) => {
  setCorsHeaders(res);
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  if (pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'twogether-cloud-relay', rooms: wsRooms.size }));
    return;
  }

  // Room Encrypted Sync API
  const roomMatch = pathname.match(/^\/api\/room\/([^/]+)(\/sync)?$/);
  if (roomMatch) {
    const roomId = safeRoomId(roomMatch[1]);
    if (!roomId || roomId.length < 8) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: 'Invalid roomId' }));
      return;
    }

    if (req.method === 'GET' && !roomMatch[2]) {
      const store = loadRoomStore(roomId);
      const since = Number(parsedUrl.searchParams.get('since') || 0);
      const outItems = {};
      for (const [k, v] of Object.entries(store.items || {})) {
        if (!since || Number(v?.mtime || 0) > since) {
          outItems[k] = v;
        }
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, items: outItems, updatedAt: store.updatedAt || 0 }));
      return;
    }

    if (req.method === 'POST' && roomMatch[2] === '/sync') {
      try {
        const body = await readJsonBody(req);
        const incoming = body?.items && typeof body.items === 'object' ? body.items : {};
        const fromRole = body?.role === 'princess' ? 'princess' : 'mine';
        const store = loadRoomStore(roomId);
        let changedKeys = [];

        for (const [relPath, entry] of Object.entries(incoming)) {
          if (!entry || typeof entry !== 'object') continue;
          const nextMtime = Number(entry.mtime || Date.now());
          const curMtime = Number(store.items[relPath]?.mtime || 0);
          if (nextMtime > curMtime) {
            store.items[relPath] = {
              mtime: nextMtime,
              deleted: Boolean(entry.deleted),
              data: entry.deleted ? null : entry.data
            };
            changedKeys.push(relPath);
          }
        }

        if (changedKeys.length > 0) {
          store.updatedAt = Date.now();
          saveRoomStore(roomId, store);
          relayToPartner(roomId, fromRole, {
            type: 'room_data_updated',
            fromRole,
            keys: changedKeys,
            updatedAt: store.updatedAt
          });
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          ok: true,
          mergedCount: changedKeys.length,
          items: store.items,
          updatedAt: store.updatedAt || 0
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: err?.message || 'Sync failed' }));
      }
      return;
    }
  }

  // App Downloads (Windows Setup.exe & Android APK)
  if (pathname.startsWith('/downloads/')) {
    const reqFile = decodeURIComponent(pathname.slice('/downloads/'.length)).replace(/[/\\]/g, '');
    const isWin = /setup\.exe$/i.test(reqFile);
    const isApk = /\.apk$/i.test(reqFile);
    const envUrl = isWin ? process.env.DOWNLOAD_WIN_URL : isApk ? process.env.DOWNLOAD_ANDROID_URL : '';
    if (envUrl) {
      res.writeHead(302, { Location: envUrl });
      res.end();
      return;
    }
    const candidates = isWin
      ? [path.join(DOWNLOADS_DIR, 'Twogether Setup.exe'), path.join(DOWNLOADS_DIR, 'Twogether-Setup.exe'), path.join(ROOT_DIR, 'dist', 'Twogether Setup.exe')]
      : isApk
      ? [path.join(DOWNLOADS_DIR, 'Twogether.apk'), path.join(ROOT_DIR, 'Twogether.apk')]
      : [path.join(DOWNLOADS_DIR, reqFile)];
    const found = candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
    if (found) {
      const dlName = isWin ? 'Twogether Setup.exe' : isApk ? 'Twogether.apk' : path.basename(found);
      const stat = fs.statSync(found);
      res.writeHead(200, {
        'Content-Type': 'application/octet-stream',
        'Content-Length': stat.size,
        'Content-Disposition': `attachment; filename="${dlName}"`
      });
      fs.createReadStream(found).pipe(res);
      return;
    }
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<html><body style="background:#0b0911;color:#f7f4fb;font-family:sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px;"><div><h2>${reqFile} is coming right up!</h2><p style="color:#a9a1b8;margin:10px 0 18px;">The installer has not been uploaded to this server yet.</p><a href="/" style="color:#f49ac2;">← Back to Twogether</a></div></body></html>`);
    return;
  }

  // Landing & Download Website at '/'
  if (pathname === '/' || pathname === '/index.html') {
    if (serveStaticFile(res, PUBLIC_DIR, 'website.html')) return;
  }

  // Mobile Web App / iOS PWA at '/app'
  if (pathname === '/app' || pathname === '/app/') {
    if (serveStaticFile(res, RENDERER_DIR, 'index.html')) return;
  }

  // Static PWA / Web App hosting (for iOS Safari + Android browsers)
  if (pathname.startsWith('/assets/')) {
    const rel = pathname.slice('/assets/'.length);
    if (serveStaticFile(res, ASSETS_DIR, rel)) return;
  }

  const target = pathname.replace(/^\/+/, '');
  if (serveStaticFile(res, RENDERER_DIR, target)) return;

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws, req) => {
  const url = new URL(req.url || '/ws', 'http://localhost');
  const roomId = safeRoomId(url.searchParams.get('room'));
  const role = url.searchParams.get('role') === 'princess' ? 'princess' : 'mine';

  if (!roomId || roomId.length < 8) {
    ws.close(1008, 'Invalid room');
    return;
  }

  const room = getWsRoom(roomId);
  room[role].add(ws);
  ws.isAlive = true;
  broadcastPresence(roomId);

  ws.on('pong', () => { ws.isAlive = true; });

  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(String(raw || '{}'));
      if (msg.type === 'ping') {
        sendJson(ws, { type: 'pong', ts: Date.now() });
        return;
      }
      relayToPartner(roomId, role, msg);
    } catch {}
  });

  ws.on('close', () => {
    room[role].delete(ws);
    if (room.mine.size === 0 && room.princess.size === 0) {
      wsRooms.delete(roomId);
    } else {
      broadcastPresence(roomId);
    }
  });
});

setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.isAlive === false) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    ws.ping();
  }
}, 25000);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Twogether Cloud Relay + Mobile PWA listening on http://0.0.0.0:${PORT}`);
});
