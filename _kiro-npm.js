// Detached npm runner. Usage: node _kiro-npm.js <npm args...>. Writes _kiro-npm.log and _kiro-npm.status.
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const marker = path.join(__dirname, '_kiro-npm.pid');
if (process.argv[2] === '--worker') {
  const npmCli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
  const args = process.argv.slice(3);
  console.log(`[${new Date().toISOString()}] START npm ${args.join(' ')}`);
  const r = spawnSync(process.execPath, [npmCli, ...args], { cwd: __dirname, encoding: 'utf8', windowsHide: true, maxBuffer: 100 * 1024 * 1024, env: { ...process.env, CI: 'true', npm_config_progress: 'false' } });
  console.log(r.stdout || '', r.stderr || '');
  console.log(`[${new Date().toISOString()}] END exit=${r.status}`);
  fs.writeFileSync(path.join(__dirname, '_kiro-npm.status'), `exit=${r.status}`);
  fs.rmSync(marker, { force: true });
  return;
}
if (fs.existsSync(marker)) process.exit(0);
fs.rmSync(path.join(__dirname, '_kiro-npm.status'), { force: true });
const out = fs.openSync(path.join(__dirname, '_kiro-npm.log'), 'w');
const child = spawn(process.execPath, [__filename, '--worker', ...process.argv.slice(2)], { cwd: __dirname, detached: true, stdio: ['ignore', out, out], windowsHide: true });
child.unref();
fs.writeFileSync(marker, String(child.pid));
