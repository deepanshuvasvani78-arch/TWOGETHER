const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const rendererDir = path.join(root, 'renderer');
const distDir = path.join(root, 'dist');
const sharedUpdDir = 'C:\\New folder\\US\\updates';
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const ALLOWED_FILE = /^[a-zA-Z0-9._-]+\.(html|js|css)$/;
const notes = process.argv.slice(2).join(' ').trim() || 'UI & Game update';
const buildId = Date.now();
const files = {};
const fileList = [];

for (const name of fs.readdirSync(rendererDir).sort()) {
  if (!ALLOWED_FILE.test(name)) continue;
  const fullPath = path.join(rendererDir, name);
  if (!fs.statSync(fullPath).isFile()) continue;
  const rel = `renderer/${name}`;
  files[rel] = fs.readFileSync(fullPath, 'utf8');
  fileList.push(rel);
}

if (!files['renderer/index.html'] || !files['renderer/app.js']) {
  console.error('Missing renderer/index.html or renderer/app.js — aborting patch build.');
  process.exit(1);
}

const payload = JSON.stringify({
  version: pkg.version || '8.0.0',
  buildId,
  notes,
  files
});

const gz = zlib.gzipSync(Buffer.from(payload, 'utf8'), { level: 9 });
const sha256 = crypto.createHash('sha256').update(gz).digest('hex');

const meta = {
  version: pkg.version || '8.0.0',
  buildId,
  kind: 'ui-patch',
  fileName: 'ui-patch.bundle.gz',
  sha256,
  size: gz.length,
  fileCount: fileList.length,
  files: fileList,
  notes,
  publishedAt: Date.now()
};

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'ui-patch.bundle.gz'), gz);
fs.writeFileSync(path.join(distDir, 'ui-patch.json'), JSON.stringify(meta, null, 2), 'utf8');

try {
  fs.mkdirSync(sharedUpdDir, { recursive: true });
  fs.writeFileSync(path.join(sharedUpdDir, 'ui-patch.bundle.gz'), gz);
  fs.writeFileSync(path.join(sharedUpdDir, 'ui-patch.json'), JSON.stringify(meta, null, 2), 'utf8');
  console.log(`Published UI patch ${buildId} (${(gz.length / 1024).toFixed(1)} KB, ${fileList.length} files) to ${sharedUpdDir}`);
} catch (err) {
  console.warn(`Saved UI patch locally in dist/ (${(gz.length / 1024).toFixed(1)} KB); could not copy to ${sharedUpdDir}: ${err.message}`);
}
