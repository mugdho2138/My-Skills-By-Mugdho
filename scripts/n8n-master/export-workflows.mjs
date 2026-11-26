// Export my n8n workflows as clean, importable JSON (credentials, webhook ids, pin data removed).
// Usage:
//   node scripts/n8n-master/export-workflows.mjs --all                    -> library/mine/
//   node scripts/n8n-master/export-workflows.mjs --id <id> [--out clients/acme]
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, n8nApi, sanitizeWorkflow, slug } from './lib.mjs';

const args = process.argv.slice(2);
const arg = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
const api = n8nApi();
const outDir = path.resolve(ROOT, arg('out') || 'library/mine');
fs.mkdirSync(outDir, { recursive: true });

let ids = [];
if (arg('id')) ids = [arg('id')];
else if (args.includes('--all')) {
  let cursor;
  do {
    const r = await api('GET', `/workflows?limit=100${cursor ? `&cursor=${cursor}` : ''}`);
    ids.push(...r.data.map((w) => w.id));
    cursor = r.nextCursor;
  } while (cursor);
} else { console.error('Need --all or --id <id>.'); process.exit(2); }

for (const id of ids) {
  const wf = await api('GET', `/workflows/${id}`);
  const { workflow, redactions } = sanitizeWorkflow({
    name: wf.name, nodes: wf.nodes, connections: wf.connections, settings: wf.settings, meta: wf.meta,
  });
  const file = path.join(outDir, `${id}-${slug(wf.name)}.json`);
  fs.writeFileSync(file, JSON.stringify(workflow, null, 2));
  console.log(`${path.relative(ROOT, file).replace(/\\/g, '/')} — ${wf.nodes.length} nodes${redactions ? `, ${redactions} redactions` : ''}`);
}
