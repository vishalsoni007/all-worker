// Verifies: (1) en/hi/mr have identical key sets, (2) every literal key used in src exists, (3) dynamic keys built from data exist.
const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname, 'public', 'assets', 'i18n');
const flat = (obj, prefix = '', out = {}) => { for (const [k, v] of Object.entries(obj)) { const key = prefix ? `${prefix}.${k}` : k; if (v && typeof v === 'object') flat(v, key, out); else out[key] = v; } return out; };
const langs = {}; const lines = [];
for (const code of ['en', 'hi', 'mr']) {
  try { langs[code] = flat(JSON.parse(fs.readFileSync(path.join(dir, `${code}.json`), 'utf8'))); }
  catch (e) { lines.push(`JSON PARSE ERROR ${code}: ${e.message}`); }
}
const en = Object.keys(langs.en || {});
for (const code of ['hi', 'mr']) {
  const keys = Object.keys(langs[code] || {});
  const missing = en.filter(k => !keys.includes(k)); const extra = keys.filter(k => !en.includes(k));
  lines.push(`${code}: ${keys.length} keys; missing vs en: ${missing.join(', ') || 'none'}; extra: ${extra.join(', ') || 'none'}`);
}
lines.push(`en: ${en.length} keys`);
// Literal keys in src
const used = new Set();
const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.ts')) { const s = fs.readFileSync(p, 'utf8');
  for (const m of s.matchAll(/'([a-zA-Z0-9]+\.[a-zA-Z0-9.]+)'\s*\|\s*translate/g)) used.add(m[1]);
  for (const m of s.matchAll(/(?:this\.t|instant|label|stream)\(\s*'([a-zA-Z0-9]+\.[a-zA-Z0-9.]+)'/g)) used.add(m[1]);
  for (const m of s.matchAll(/labelKey: '([a-zA-Z0-9.]+)'/g)) used.add(m[1]);
  for (const m of s.matchAll(/key: '([a-zA-Z]+\.[a-zA-Z0-9.]+)'/g)) used.add(m[1]);
} } };
walk(path.join(__dirname, 'src'));
const missingUsed = [...used].filter(k => !en.includes(k) && !en.some(x => x.startsWith(k + '.')));
lines.push(`literal keys used: ${used.size}; missing in en: ${missingUsed.join(', ') || 'none'}`);
// Dynamic keys from data
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'public', 'assets', 'data', 'civic-data.json'), 'utf8'));
const dyn = new Set();
data.works.forEach(w => { dyn.add('category.' + w.category); dyn.add('status.' + w.status); });
data.fundProjects.forEach(p => { dyn.add('category.' + p.category); dyn.add('status.' + p.status); });
data.complaints.forEach(c => { dyn.add('status.' + c.status); c.stages.forEach(s => dyn.add('status.' + s.label)); dyn.add('complaintCategory.' + c.category); });
data.complaintChart.forEach(r => dyn.add('category.' + r.category));
data.impacts.forEach(i => dyn.add('impact.' + i.key));
data.events.forEach(e => dyn.add('events.eventCategory.' + e.category));
['All', 'Road', 'Paani', 'Light', 'Safai', 'Garden', 'School', 'Health'].forEach(c => dyn.add('category.' + c));
const missingDyn = [...dyn].filter(k => !en.includes(k));
lines.push(`dynamic keys: ${dyn.size}; missing in en: ${missingDyn.join(', ') || 'none'}`);
// Brand label rule
const brand = { 'nav.home': 'Home', 'nav.work': 'Kaam', 'nav.complaints': 'Complaints', 'nav.schemes': 'Yojana', 'nav.events': 'Events', 'nav.funds': 'Fund Hisaab', 'nav.contact': 'Sampark', 'hero.complaint': 'Samasya Darj Karein', 'hero.work': 'Mera Kaam Dekhein', 'hero.title1': 'Aapka Nagarsevak,', 'hero.title2': 'Aapki Seva Mein' };
const brandBad = Object.entries(brand).filter(([k, v]) => langs.en[k] !== v).map(([k]) => `${k}=${langs.en[k]}`);
lines.push(`EN brand labels exact: ${brandBad.length ? 'MISMATCH ' + brandBad.join(', ') : 'OK'}`);
lines.push(`HI headline: ${langs.hi['hero.title1']} ${langs.hi['hero.title2']} | MR headline: ${langs.mr['hero.title1']} ${langs.mr['hero.title2']}`);
fs.writeFileSync(path.join(__dirname, '_kiro-i18n.log'), lines.join('\n') + '\n');
