const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'mobile-dist');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

fs.cpSync(path.join(root, 'renderer'), outDir, { recursive: true });
fs.cpSync(path.join(root, 'assets'), path.join(outDir, 'assets'), { recursive: true });

console.log('Prepared mobile-dist/ cleanly for Capacitor & PWA.');
