// Harvest free n8n.io templates: raw JSON -> library/templates/<cat>/, summary note -> vault templates/<cat>/.
// Usage:
//   node scripts/n8n-master/harvest-templates.mjs                       (all categories, top 25 each)
//   node scripts/n8n-master/harvest-templates.mjs --category rag --query "rag,pinecone" --limit 10
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, VAULT_N8N, loadEnv, sanitizeWorkflow, sleep, slug, safeTitle, today } from './lib.mjs';

loadEnv();
const API = 'https://api.n8n.io/api/templates';
const LICENSE = 'n8n.io template library terms (learning reference only, not for resale)';

// key: [Title, search queries, relevance regex on name+description]
const CATEGORIES = {
  'ai-agents': ['AI Agents', ['ai agent', 'agent tools', 'multi agent', 'autonomous agent'], /agent/i],
  rag: ['RAG', ['rag', 'vector store', 'knowledge base', 'pinecone', 'supabase vector', 'qdrant'], /rag|vector|knowledge|embedding/i],
  chatbots: ['Chatbots', ['whatsapp', 'telegram bot', 'chatbot', 'whatsapp ai'], /whatsapp|telegram|chat ?bot/i],
  'lead-gen-scraping': ['Lead Gen and Scraping', ['lead generation', 'scrape', 'scraping', 'apify', 'leads'], /lead|scrap|crawl|apify|prospect/i],
  email: ['Email', ['gmail', 'email automation', 'outlook', 'email ai'], /e-?mail|gmail|outlook|inbox/i],
  'crm-sheets': ['CRM and Sheets', ['google sheets', 'crm', 'hubspot', 'airtable', 'pipedrive'], /sheet|crm|hubspot|airtable|pipedrive|notion/i],
  'social-content': ['Social Media and Content', ['social media', 'linkedin post', 'instagram', 'youtube', 'content creation', 'blog post'], /social|linkedin|instagram|youtube|tiktok|content|blog|twitter|post/i],
  ecommerce: ['Ecommerce', ['shopify', 'woocommerce', 'stripe', 'ecommerce', 'order'], /shopify|woocommerce|stripe|e-?commerce|order|store|product/i],
  'data-reports': ['Data and Reports', ['report', 'dashboard', 'analytics', 'daily summary', 'kpi'], /report|dashboard|analytic|summary|kpi|metric/i],
  'webhooks-apis': ['Webhooks and APIs', ['webhook', 'api endpoint', 'http request', 'rest api'], /webhook|api|endpoint|http/i],
  'error-handling': ['Error Handling', ['error', 'error trigger', 'monitoring', 'retry', 'alert'], /error|fail|monitor|retry|alert|uptime/i],
  utilities: ['Utilities', ['backup', 'pdf', 'convert', 'file', 'schedule', 'git'], /backup|pdf|convert|file|schedul|git|sync|clean/i],
};

const args = process.argv.slice(2);
const arg = (name, def) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : def; };
const LIMIT = Number(arg('limit', 25));
// Most specific first, so a template lands in its narrowest category (dedupe is first-come).
const PRIORITY = ['chatbots', 'rag', 'lead-gen-scraping', 'email', 'ecommerce', 'social-content', 'crm-sheets',
  'error-handling', 'data-reports', 'webhooks-apis', 'utilities', 'ai-agents'];
let cats = PRIORITY.map((k) => [k, CATEGORIES[k]]);
if (arg('category')) {
  const key = arg('category');
  const base = CATEGORIES[key] || [safeTitle(key.replace(/-/g, ' ')), [], /./];
  const queries = arg('query') ? arg('query').split(',').map((q) => q.trim()) : base[1];
  if (!queries.length) { console.error('New category needs --query "a,b"'); process.exit(1); }
  cats = [[key, [base[0], queries, arg('query') ? /./ : base[2]]]];
}

const LIB = path.join(ROOT, 'library', 'templates');
const VAULT = path.join(VAULT_N8N(), 'templates');
const INDEX_FILE = path.join(LIB, 'index.json');
const index = fs.existsSync(INDEX_FILE) ? JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8')) : {};
const taken = new Set(Object.keys(index));

async function getJson(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (i >= tries) throw new Error(`${url}: ${e.message}`);
      await sleep(1000 * i);
    }
  }
}

const isFree = (w) => !(w.price > 0) && !w.purchaseUrl;
const short = (type) => type.split('.').pop();
const isTrigger = (n) => /Trigger$|\.webhook$/.test(n.type);

function describe(wf) {
  const nodes = wf.nodes.filter((n) => !n.type.endsWith('stickyNote'));
  const byName = Object.fromEntries(nodes.map((n) => [n.name, n]));
  const triggers = nodes.filter(isTrigger);
  // Walk main connections from triggers (BFS) for a readable flow.
  const seen = new Set(); const order = []; const queue = triggers.map((t) => t.name);
  while (queue.length && order.length < 18) {
    const name = queue.shift();
    if (seen.has(name) || !byName[name]) continue;
    seen.add(name); order.push(name);
    for (const outs of wf.connections?.[name]?.main || []) for (const c of outs || []) queue.push(c.node);
  }
  const ai = [];
  for (const [src, conns] of Object.entries(wf.connections || {}))
    for (const [kind, outs] of Object.entries(conns)) if (kind !== 'main')
      for (const o of outs || []) for (const c of o || []) ai.push(`${src} → ${c.node} (${kind})`);
  const stickies = wf.nodes.filter((n) => n.type.endsWith('stickyNote'))
    .map((n) => String(n.parameters?.content || '').replace(/[#*>`]/g, '').replace(/\s+/g, ' ').trim()).filter(Boolean);
  const types = [...new Set(nodes.map((n) => `${short(n.type)} v${n.typeVersion}`))];
  return { triggers, order, ai, stickies, types, count: nodes.length };
}

function purpose(desc = '') {
  const paras = desc.replace(/\r/g, '').split(/\n\s*\n/).map((p) => p.replace(/^#+.*$/gm, '').replace(/[*_`>]/g, '').replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 40);
  const p = paras[0] || desc.replace(/\s+/g, ' ').trim();
  return p.length > 450 ? p.slice(0, 447) + '…' : p;
}

function noteFor(t, cat, catTitle, jsonRel, d) {
  const tags = [...new Set(['n8n', 'template', cat, ...d.types.map((x) => slug(x.split(' ')[0])).slice(0, 6)])];
  return `---
type: template
tags: [${tags.join(', ')}]
created: ${today()}
updated: ${today()}
sources: []
template_id: ${t.id}
views: ${t.totalViews || 0}
---
# ${t.name}

${purpose(t.description)}

## At a glance
- **Trigger:** ${d.triggers.map((n) => `${n.name} (\`${short(n.type)}\`)`).join(', ') || 'none found'}
- **Nodes (${d.count}):** ${d.types.map((x) => `\`${x}\``).join(', ')}
- **Category:** ${catTitle} · **Views:** ${t.totalViews || 0} · **Author:** ${t.user?.username || 'unknown'}

## Flow
${d.order.map((n, i) => `${i + 1}. ${n}`).join('\n') || '_No main flow found._'}
${d.ai.length ? `\n**AI wiring:**\n${d.ai.slice(0, 12).map((x) => `- ${x}`).join('\n')}\n` : ''}
${d.stickies.length ? `## Author's setup notes\n${d.stickies.slice(0, 3).map((s) => `> ${s.slice(0, 280)}`).join('\n>\n')}\n` : ''}
## Use it
- JSON (work folder): \`${jsonRel}\`
- Source: https://n8n.io/workflows/${t.id}
- License: ${LICENSE}
- typeVersions above may be old: copy the idea, then fetch fresh schemas with n8n-MCP \`get_node\`.

## Related
- [[Templates - ${catTitle}]] · [[_index]]
`;
}

function writeCategoryIndex(cat, catTitle) {
  const rows = Object.values(index).filter((r) => r.cat === cat).sort((a, b) => b.views - a.views);
  const lines = rows.map((r) => `- [[${r.note}]] — ${r.trigger} → ${r.keyNodes.join(', ')} · ${r.views} views`);
  fs.writeFileSync(path.join(VAULT, cat, `Templates - ${catTitle}.md`), `---
type: output
tags: [n8n, template-index, ${cat}]
created: ${today()}
updated: ${today()}
sources: []
---
# Templates - ${catTitle}

${rows.length} free n8n.io templates, most viewed first. Raw JSON lives in the work folder \`library/templates/${cat}/\`.

${lines.join('\n')}

## Related
- [[_index]]
`);
}

let total = 0, redacted = 0, skippedPaid = 0;
for (const [cat, [catTitle, queries, rel]] of cats) {
  const pool = new Map();
  for (const q of queries) {
    for (let page = 1; page <= 2; page++) {
      const r = await getJson(`${API}/search?page=${page}&rows=100&search=${encodeURIComponent(q)}`);
      for (const w of r.workflows || []) {
        if (!isFree(w)) { skippedPaid++; continue; }
        if (!rel.test(`${w.name} ${w.description || ''}`)) continue;
        pool.set(w.id, w);
      }
      if ((r.workflows || []).length < 100) break;
      await sleep(250);
    }
  }
  const picks = [...pool.values()].filter((w) => !taken.has(String(w.id)))
    .sort((a, b) => (b.totalViews || 0) - (a.totalViews || 0)).slice(0, LIMIT);
  fs.mkdirSync(path.join(LIB, cat), { recursive: true });
  fs.mkdirSync(path.join(VAULT, cat), { recursive: true });
  let n = 0;
  for (const w of picks) {
    try {
      const t = (await getJson(`${API}/workflows/${w.id}`)).workflow;
      if (!isFree(t) || !t.workflow?.nodes) continue;
      const { workflow, redactions } = sanitizeWorkflow({ name: t.name, ...t.workflow });
      redacted += redactions;
      const file = `${t.id}-${slug(t.name)}.json`;
      const jsonRel = `library/templates/${cat}/${file}`;
      fs.writeFileSync(path.join(ROOT, jsonRel), JSON.stringify(workflow, null, 2));
      const d = describe(workflow);
      const note = safeTitle(`T${t.id} ${t.name}`);
      fs.writeFileSync(path.join(VAULT, cat, `${note}.md`), noteFor({ ...w, ...t }, cat, catTitle, jsonRel, d));
      index[t.id] = {
        id: t.id, name: t.name, cat, views: t.totalViews || w.totalViews || 0, note, json: jsonRel,
        trigger: d.triggers.map((x) => short(x.type)).join('+') || 'none',
        keyNodes: [...new Set(d.types.map((x) => x.split(' ')[0]))].filter((x) => !/Trigger$|^webhook$/.test(x)).slice(0, 5),
        nodes: d.types, source: `https://n8n.io/workflows/${t.id}`,
      };
      taken.add(String(t.id)); n++; total++;
      await sleep(250);
    } catch (e) {
      console.error(`skip ${w.id}: ${e.message}`);
    }
  }
  writeCategoryIndex(cat, catTitle);
  fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 1));
  console.log(`${cat}: ${n} templates (pool ${pool.size})`);
}
console.log(`Done: ${total} templates, ${redacted} redactions, ${skippedPaid} paid results skipped. Index: library/templates/index.json`);
