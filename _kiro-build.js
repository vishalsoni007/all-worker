// Launcher: runs the build worker detached. Guard file prevents a double launch; delete _kiro-build.pid to allow the next run.
// Usage: node _kiro-build.js [extra ng build args...]
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const marker = path.join(__dirname, '_kiro-build.pid');
if (fs.existsSync(marker)) { process.exit(0); }
const out = fs.openSync(path.join(__dirname, '_kiro-build.log'), 'w');
const child = spawn(process.execPath, [path.join(__dirname, '_kiro-build-worker.js'), ...process.argv.slice(2)], {
  cwd: __dirname, detached: true, stdio: ['ignore', out, out], windowsHide: true
});
child.unref();
fs.writeFileSync(marker, String(child.pid));
