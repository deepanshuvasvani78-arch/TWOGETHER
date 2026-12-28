const fs = require('fs');
const path = require('path');

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
const buildInfo = {
  version: pkg.version || '8.0.0',
  buildId: Date.now(),
  builtAtIso: new Date().toISOString()
};
fs.writeFileSync(path.join(__dirname, '..', 'build-info.json'), JSON.stringify(buildInfo, null, 2), 'utf8');
console.log('Stamped build-info.json:', buildInfo.buildId);
