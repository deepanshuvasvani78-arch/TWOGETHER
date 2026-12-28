const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const setupExe = path.join(root, 'dist', 'Twogether Setup.exe');
const legacyExe = path.join(root, 'dist', 'Twogether.exe');
const buildInfoPath = path.join(root, 'build-info.json');

const srcFile = fs.existsSync(setupExe) ? setupExe : fs.existsSync(legacyExe) ? legacyExe : '';
const fileName = srcFile === setupExe ? 'Twogether Setup.exe' : 'Twogether.exe';
const kind = srcFile === setupExe ? 'installer' : 'portable';

if (srcFile) {
  const dataDir = 'C:\\New folder\\US';
  const updDir = path.join(dataDir, 'updates');
  try {
    fs.mkdirSync(updDir, { recursive: true });
    fs.copyFileSync(srcFile, path.join(updDir, fileName));
    if (kind === 'installer') {
      const oldLegacy = path.join(updDir, 'Twogether.exe');
      if (fs.existsSync(oldLegacy)) {
        try { fs.unlinkSync(oldLegacy); } catch {}
      }
    }
    const info = fs.existsSync(buildInfoPath)
      ? JSON.parse(fs.readFileSync(buildInfoPath, 'utf8'))
      : { version: '8.0.0', buildId: Date.now() };
    fs.writeFileSync(
      path.join(updDir, 'version.json'),
      JSON.stringify({ ...info, fileName, kind, publishedAt: Date.now() }, null, 2),
      'utf8'
    );
    // Clean up any older UI hot-patch superseded by this full installer
    const patchMetaPath = path.join(updDir, 'ui-patch.json');
    if (fs.existsSync(patchMetaPath)) {
      try {
        const pm = JSON.parse(fs.readFileSync(patchMetaPath, 'utf8'));
        if (Number(pm.buildId || 0) <= Number(info.buildId || 0)) {
          fs.unlinkSync(patchMetaPath);
          const pb = path.join(updDir, 'ui-patch.bundle.gz');
          if (fs.existsSync(pb)) fs.unlinkSync(pb);
        }
      } catch {}
    }
    console.log(`Published ${fileName} cleanly to`, updDir);
  } catch (err) {
    console.warn('Could not auto-publish to C:\\New folder\\US\\updates:', err.message);
  }
}
