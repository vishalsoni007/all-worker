// Usage: node _kiro-build-worker.js [extra ng build args...]
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const ng = path.join(__dirname, 'node_modules', '@angular', 'cli', 'bin', 'ng.js');
const status = path.join(__dirname, '_kiro-build.status');
fs.rmSync(status, { force: true });
const extra = process.argv.slice(2);
console.log(`[${new Date().toISOString()}] START ng build ${extra.join(' ')}`);
const r = spawnSync(process.execPath, [ng, 'build', ...extra], {
  cwd: __dirname, encoding: 'utf8', windowsHide: true, maxBuffer: 100 * 1024 * 1024,
  env: { ...process.env, CI: 'true', NG_CLI_ANALYTICS: 'false', FORCE_COLOR: '0', NO_COLOR: '1' }
});
console.log('----- stdout -----');
console.log(r.stdout || '');
console.log('----- stderr -----');
console.log(r.stderr || '');
console.log(`[${new Date().toISOString()}] END ng build exit=${r.status} signal=${r.signal || ''}`);
fs.writeFileSync(status, `build=${r.status} at ${new Date().toISOString()}`);
