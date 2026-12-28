const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'mobile-dist');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

fs.cpSync(path.join(root, 'renderer'), outDir, { recursive: true });
fs.cpSync(path.join(root, 'assets'), path.join(outDir, 'assets'), { recursive: true });

// Also sync directly into Capacitor Android assets if android/ exists
const androidAssets = path.join(root, 'android', 'app', 'src', 'main', 'assets');
if (fs.existsSync(path.join(root, 'android', 'app', 'src', 'main'))) {
  const pubDir = path.join(androidAssets, 'public');
  fs.rmSync(pubDir, { recursive: true, force: true });
  fs.mkdirSync(pubDir, { recursive: true });
  fs.cpSync(outDir, pubDir, { recursive: true });
  const capCfg = path.join(root, 'capacitor.config.json');
  if (fs.existsSync(capCfg)) {
    fs.copyFileSync(capCfg, path.join(androidAssets, 'capacitor.config.json'));
  }
}

console.log('Prepared mobile-dist/ and synced android assets cleanly.');
