// Reusable search helper: reads queries from _kiro-q.json, writes matches to _kiro-q.log.
// Each query: { label, dir, ext, pattern, max, context }
const fs = require('node:fs');
const path = require('node:path');
const queries = JSON.parse(fs.readFileSync(path.join(__dirname, '_kiro-q.json'), 'utf8'));
const out = [];
function walk(dir, ext, acc) {
  if (!fs.existsSync(dir)) return acc;
  const st = fs.statSync(dir);
  if (st.isFile()) { acc.push(dir); return acc; }
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules') walk(p, ext, acc); }
    else if (!ext || ext.some(x => e.name.endsWith(x))) acc.push(p);
  }
  return acc;
}
for (const q of queries) {
  const re = new RegExp(q.pattern, q.flags || '');
  const files = walk(path.join(__dirname, q.dir), q.ext, []);
  let hits = 0;
  out.push(`===== ${q.label} (${files.length} files) =====`);
  for (const f of files) {
    const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
    lines.forEach((line, i) => {
      if (hits >= (q.max || 40) || !re.test(line)) return;
      hits++;
      const c = q.context || 0;
      const snippet = lines.slice(Math.max(0, i - c), i + c + 1).map(l => l.length > 400 ? l.slice(0, 400) + '…' : l).join('\n    ');
      out.push(`${path.relative(__dirname, f)}:${i + 1}: ${snippet}`);
    });
  }
  out.push(`(${hits} hits)`);
}
fs.writeFileSync(path.join(__dirname, '_kiro-q.log'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, '_kiro-q.done'), String(Date.now()));
