// Shared helpers for n8n-master scripts. Node 18+, no packages.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Workspace root = two levels up from scripts/n8n-master/
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

// Load ROOT/.env into process.env (existing env vars win).
export function loadEnv() {
  const file = path.join(ROOT, '.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

export const VAULT_N8N = () =>
  path.resolve(ROOT, process.env.VAULT_N8N_DIR || "Mugdho's 2nd Brain/Mugdho/n8n");

// n8n public API client. Exits with a clear message when keys are missing.
export function n8nApi() {
  loadEnv();
  const base = (process.env.N8N_API_URL || '').replace(/\/+$/, '');
  const key = process.env.N8N_API_KEY;
  if (!base || !key) {
    console.error('Missing N8N_API_URL or N8N_API_KEY in .env (see .env.example).');
    process.exit(2);
  }
  const apiBase = base.endsWith('/api/v1') ? base : `${base}/api/v1`;
  return async (method, p, body) => {
    const res = await fetch(apiBase + p, {
      method,
      headers: { 'X-N8N-API-KEY': key, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`${method} ${p} -> ${res.status}: ${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : {};
  };
}

// The instance root URL (for webhooks), without /api/v1.
export const n8nBaseUrl = () => (process.env.N8N_API_URL || '').replace(/\/+$/, '').replace(/\/api\/v1$/, '');

const SECRET_PATTERNS = [
  /sk-[A-Za-z0-9_-]{16,}/g,
  /Bearer\s+[A-Za-z0-9._~+/-]{12,}=*/g,
  /\b(?:xox[abpr]|ghp|gho|glpat|AIza)[A-Za-z0-9_-]{10,}/g,
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
  /\+\d[\d\s-]{8,}\d/g,
];
const SECRET_KEYS = /^(api[_-]?key|apikey|token|access[_-]?token|secret|password|client[_-]?secret|authorization)$/i;

// Remove credentials, instance ids, pin data and secret-looking strings from a workflow.
export function sanitizeWorkflow(wf) {
  const clean = JSON.parse(JSON.stringify(wf));
  delete clean.pinData;
  delete clean.id;
  delete clean.versionId;
  delete clean.shared;
  if (clean.meta) delete clean.meta.instanceId;
  for (const n of clean.nodes || []) {
    delete n.credentials;
    delete n.webhookId;
  }
  let redactions = 0;
  const walk = (v, k) => {
    if (typeof v === 'string') {
      if (k && SECRET_KEYS.test(k) && v && !v.startsWith('=')) { redactions++; return ''; }
      let out = v;
      for (const re of SECRET_PATTERNS) out = out.replace(re, () => { redactions++; return '<REDACTED>'; });
      return out;
    }
    if (Array.isArray(v)) return v.map((x) => walk(x));
    if (v && typeof v === 'object') {
      for (const key of Object.keys(v)) v[key] = walk(v[key], key);
    }
    return v;
  };
  clean.nodes = walk(clean.nodes || []);
  return { workflow: clean, redactions };
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function slug(s, max = 60) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, max).replace(/-$/, '');
}

// Obsidian-safe Title for filenames.
export function safeTitle(s, max = 70) {
  return s.replace(/[:?*"<>|/\\#^[\]]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max).trim();
}

export const today = () => new Date().toISOString().slice(0, 10);
