// Search the local template library (library/templates/index.json). Prints short lines, never raw JSON.
// Usage: node scripts/n8n-master/find-template.mjs whatsapp openai [--cat chatbots] [--limit 10]
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib.mjs';

const args = process.argv.slice(2);
const arg = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const cat = arg('cat');
const limit = Number(arg('limit') || 10);
const words = args.map((w) => w.toLowerCase());
const file = path.join(ROOT, 'library', 'templates', 'index.json');
if (!fs.existsSync(file)) { console.error('No library yet. Run harvest-templates.mjs first.'); process.exit(2); }

const rows = Object.values(JSON.parse(fs.readFileSync(file, 'utf8')))
  .filter((r) => !cat || r.cat === cat)
  .map((r) => {
    const hay = `${r.name} ${r.cat} ${r.nodes.join(' ')}`.toLowerCase();
    const hits = words.filter((w) => hay.includes(w)).length;
    return { r, score: hits * 1e7 + r.views };
  })
  .filter((x) => !words.length || x.score >= 1e7 * words.length)
  .sort((a, b) => b.score - a.score)
  .slice(0, limit);

if (!rows.length) console.log('No match. Try fewer words, or STUDY the topic to harvest more.');
for (const { r } of rows) {
  console.log(`${r.id} | ${r.cat} | ${r.name}\n   ${r.trigger} → ${r.keyNodes.join(', ')} | views ${r.views}\n   json: ${r.json}\n   note: [[${r.note}]]`);
}
