// Run a workflow through its webhook and print every node's output (public n8n API, keys from .env).
// Usage:
//   node scripts/n8n-master/test-run.mjs --check                       (is n8n reachable?)
//   node scripts/n8n-master/test-run.mjs --workflow <id> --data '{"text":"hi"}' [--activate]
//   node scripts/n8n-master/test-run.mjs --workflow <id> --data-file test.json [--items 3]
//   node scripts/n8n-master/test-run.mjs --execution <executionId>      (read an existing run)
// Exit code: 0 = success, 1 = run failed, 2 = setup problem.
import fs from 'node:fs';
import { n8nApi, n8nBaseUrl, sleep } from './lib.mjs';

const args = process.argv.slice(2);
const arg = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
const has = (n) => args.includes(`--${n}`);
const api = n8nApi();
const ITEMS = Number(arg('items') || 2);

const trunc = (v, max = 600) => { const s = JSON.stringify(v); return s.length > max ? s.slice(0, max) + '…' : s; };

function report(exec) {
  const run = exec.data?.resultData?.runData || {};
  const nodes = Object.entries(run).map(([name, runs]) => {
    const last = runs[runs.length - 1] || {};
    const out = last.data?.main?.flatMap((o) => o || []) || [];
    return {
      node: name,
      status: last.error ? 'error' : (last.executionStatus || 'success'),
      items: out.length,
      sample: out.slice(0, ITEMS).map((i) => i.json),
      error: last.error ? `${last.error.message}${last.error.description ? ' | ' + last.error.description : ''}` : undefined,
    };
  });
  const topError = exec.data?.resultData?.error;
  const result = {
    executionId: exec.id, workflowId: exec.workflowId, status: exec.status,
    lastNode: exec.data?.resultData?.lastNodeExecuted,
    error: topError ? `${topError.message}${topError.node?.name ? ' @ ' + topError.node.name : ''}` : undefined,
    nodes,
  };
  for (const n of nodes) {
    console.log(`${n.status === 'error' ? '✗' : '✓'} ${n.node} — ${n.items} item(s)${n.error ? ' — ERROR: ' + n.error : ''}`);
    if (n.sample.length) console.log(`   ${trunc(n.sample)}`);
  }
  console.log(`\nRESULT ${trunc(result, 100000)}`);
  process.exit(exec.status === 'success' ? 0 : 1);
}

if (has('check')) {
  try {
    const r = await api('GET', '/workflows?limit=250');
    console.log(`OK: n8n reachable at ${n8nBaseUrl()} — ${r.data.length}${r.nextCursor ? '+' : ''} workflow(s).`);
    process.exit(0);
  } catch (e) { console.error(`n8n not reachable: ${e.message}`); process.exit(2); }
}

if (arg('execution')) report(await api('GET', `/executions/${arg('execution')}?includeData=true`));

const id = arg('workflow');
if (!id) { console.error('Need --check, --workflow <id> or --execution <id>.'); process.exit(2); }

const wf = await api('GET', `/workflows/${id}`);
const hook = wf.nodes.find((n) => n.type === 'n8n-nodes-base.webhook' && !n.disabled);
if (!hook) {
  console.error('No Webhook trigger. Use n8n-MCP n8n_test_workflow method "prepare" then "pinned" for this workflow.');
  process.exit(2);
}
if (!wf.active) {
  if (!has('activate')) {
    console.error('Workflow is inactive. Production webhooks need it active. Re-run with --activate (ask first if it sends real messages).');
    process.exit(2);
  }
  await api('POST', `/workflows/${id}/activate`);
  console.log('Activated workflow.');
}

const data = arg('data-file') ? JSON.parse(fs.readFileSync(arg('data-file'), 'utf8')) : JSON.parse(arg('data') || '{}');
const method = (hook.parameters.httpMethod || 'GET').toUpperCase();
const path = String(hook.parameters.path || hook.webhookId).replace(/^\/+/, '');
let url = `${n8nBaseUrl()}/webhook/${path}`;
const started = Date.now();
const opts = { method, headers: { 'Content-Type': 'application/json' } };
if (method === 'GET') url += '?' + new URLSearchParams(data); else opts.body = JSON.stringify(data);

// Right after activation n8n can take a few seconds to register the webhook (404 until then).
let res = await fetch(url, opts);
for (let i = 0; res.status === 404 && i < 5; i++) { await sleep(2000); res = await fetch(url, opts); }
console.log(`Webhook ${method} /webhook/${path} -> HTTP ${res.status}: ${(await res.text()).slice(0, 300)}\n`);

// Wait for the execution created by this call.
for (let i = 0; i < 40; i++) {
  await sleep(1500);
  const list = await api('GET', `/executions?workflowId=${id}&limit=5&includeData=true`);
  const exec = (list.data || []).find((e) => new Date(e.startedAt).getTime() >= started - 2000);
  if (exec && exec.finished !== false && !['running', 'waiting', 'new'].includes(exec.status)) report(exec);
  if (exec && exec.status === 'error') report(exec);
}
console.error('Timed out waiting for the execution (60s). Check n8n → Executions.');
process.exit(1);
