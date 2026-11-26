#!/usr/bin/env node
// Free, license-safe asset finder for the ui-design skill.
// Usage:
//   node scripts/ui-design/assets.mjs search <polyhaven|ambientcg|pexels> <query> [--type models|hdris|textures] [--limit 8]
//   node scripts/ui-design/assets.mjs get <polyhaven|ambientcg|pexels> <id> [--type ...] [--res 1k] [--out <project>/public/assets]
// Every download goes to <out>/<source>-<id>/ and appends one line to <out>/CREDITS.md.

import { mkdir, writeFile, appendFile, readdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const UA = { 'User-Agent': 'mugdho-ui-design/1.0' }; // Poly Haven requires a unique User-Agent

const [cmd, source, ...rest] = process.argv.slice(2);
const opt = (name, def) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 && rest[i + 1] ? rest[i + 1] : def;
};
const term = rest.filter((a, i) => !a.startsWith('--') && !rest[i - 1]?.startsWith('--')).join(' ');
const type = opt('type', 'models');
const res = opt('res', '1k');
const limit = Number(opt('limit', 8));
const out = path.resolve(opt('out', path.join(ROOT, 'projects', 'ui-design', 'assets')));

const usage = () => {
  console.error('Usage: assets.mjs search|get polyhaven|ambientcg|pexels <query|id> [--type models|hdris|textures] [--res 1k] [--limit 8] [--out dir]');
  process.exit(2);
};
if (!['search', 'get'].includes(cmd) || !['polyhaven', 'ambientcg', 'pexels'].includes(source) || !term) usage();

async function json(url, headers = {}) {
  const r = await fetch(url, { headers: { ...UA, ...headers } });
  if (!r.ok) throw new Error(`${r.status} ${r.statusText} for ${url}`);
  return r.json();
}

async function download(url, file) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${r.status} downloading ${url}`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await r.arrayBuffer()));
  return file;
}

async function credit(line) {
  await mkdir(out, { recursive: true });
  await appendFile(path.join(out, 'CREDITS.md'), `- ${line}\n`);
}

// ---------- Poly Haven (CC0, no key) ----------
const polyhaven = {
  async search() {
    const t = type === 'models' ? 'models' : type === 'hdris' ? 'hdris' : 'textures';
    const all = await json(`https://api.polyhaven.com/assets?type=${t}`);
    const q = term.toLowerCase().split(/\s+/);
    return Object.entries(all)
      .filter(([slug, a]) => q.every((w) => slug.includes(w) || a.name.toLowerCase().includes(w)
        || a.tags?.some((x) => x.includes(w)) || a.categories?.some((x) => x.includes(w))))
      .sort((a, b) => (b[1].download_count || 0) - (a[1].download_count || 0))
      .slice(0, limit)
      .map(([slug, a]) => ({ id: slug, name: a.name, license: 'CC0', author: Object.keys(a.authors || {}).join(', '), link: `https://polyhaven.com/a/${slug}` }));
  },
  async get(id) {
    const info = await json(`https://api.polyhaven.com/info/${id}`); // type: 0 hdri, 1 texture, 2 model
    const files = await json(`https://api.polyhaven.com/files/${id}`);
    const dir = path.join(out, `polyhaven-${id}`);
    const saved = [];
    if (info.type === 2) {
      const g = files.gltf[res] || Object.values(files.gltf)[0];
      saved.push(await download(g.gltf.url, path.join(dir, path.basename(new URL(g.gltf.url).pathname))));
      for (const [rel, f] of Object.entries(g.gltf.include || {})) saved.push(await download(f.url, path.join(dir, rel)));
    } else if (info.type === 0) {
      const h = files.hdri[res] || Object.values(files.hdri)[0];
      saved.push(await download(h.hdr.url, path.join(dir, `${id}_${res}.hdr`)));
    } else {
      for (const [map, sizes] of Object.entries(files)) {
        if (['blend', 'gltf', 'mtlx', 'nor_dx'].includes(map)) continue; // three.js uses OpenGL normals (nor_gl)
        const f = (sizes[res] || Object.values(sizes)[0])?.jpg;
        if (f?.url) saved.push(await download(f.url, path.join(dir, path.basename(new URL(f.url).pathname))));
      }
    }
    await credit(`${info.name} by ${Object.keys(info.authors || {}).join(', ')} (Poly Haven, CC0) https://polyhaven.com/a/${id}`);
    return saved;
  },
};

// ---------- ambientCG (CC0, no key) ----------
const ambientcg = {
  async search() {
    const data = await json(`https://ambientcg.com/api/v3/assets?q=${encodeURIComponent(term)}&limit=${limit}&include=downloads`);
    return (data.assets || []).map((a) => ({
      id: a.id, name: a.title || a.id, license: 'CC0', author: 'ambientCG',
      link: `https://ambientcg.com/view?id=${a.id}`,
      sizes: (a.downloads || []).map((d) => d.attributes).join(' '),
    }));
  },
  async get(id) {
    const data = await json(`https://ambientcg.com/api/v3/assets?id=${encodeURIComponent(id)}&include=downloads`);
    const asset = data.assets?.[0];
    if (!asset) throw new Error(`ambientCG asset not found: ${id}`);
    const want = `${res.toUpperCase()}-JPG`;
    const dl = asset.downloads.find((d) => d.attributes === want) || asset.downloads.find((d) => d.extension === 'zip');
    const dir = path.join(out, `ambientcg-${id}`);
    const zip = await download(dl.url, path.join(dir, `${id}_${dl.attributes}.zip`));
    // Windows' own bsdtar reads zip; Git Bash's GNU tar (often first on PATH) cannot.
    const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe') : 'unzip';
    execFileSync(tar, process.platform === 'win32' ? ['-xf', zip, '-C', dir] : ['-oq', zip, '-d', dir]);
    // Keep only the texture maps so nothing extra ships from public/.
    for (const f of await readdir(dir)) if (!/_(Color|NormalGL|Roughness|AmbientOcclusion|Metalness|Displacement|Opacity|Emission)\.jpg$/.test(f)) await rm(path.join(dir, f), { force: true });
    await credit(`${id} (ambientCG, CC0) https://ambientcg.com/view?id=${id}`);
    return [dir];
  },
};

// ---------- Pexels (free license, needs PEXELS_API_KEY) ----------
const pexels = {
  key() {
    if (!process.env.PEXELS_API_KEY) throw new Error('PEXELS_API_KEY is not set. Get a free key at https://www.pexels.com/api/ and add it to your env.');
    return { Authorization: process.env.PEXELS_API_KEY };
  },
  async search() {
    const data = await json(`https://api.pexels.com/v1/search?query=${encodeURIComponent(term)}&per_page=${limit}`, this.key());
    return data.photos.map((p) => ({ id: String(p.id), name: p.alt || `photo ${p.id}`, license: 'Pexels', author: p.photographer, link: p.url }));
  },
  async get(id) {
    const p = await json(`https://api.pexels.com/v1/photos/${id}`, this.key());
    const file = await download(p.src.large2x, path.join(out, `pexels-${id}`, `pexels-${id}.jpg`));
    await credit(`Photo by ${p.photographer} on Pexels (Pexels license) ${p.url}`);
    return [file];
  },
};

const api = { polyhaven, ambientcg, pexels }[source];
try {
  if (cmd === 'search') {
    const rows = await api.search();
    if (!rows.length) console.log('No results. Try a broader word.');
    for (const r of rows) console.log(`${r.id}\t${r.name}\t${r.license}\t${r.author}\t${r.link}${r.sizes ? `\t[${r.sizes}]` : ''}`);
  } else {
    const saved = await api.get(term);
    console.log(`Saved ${saved.length} file(s):\n${saved.map((f) => path.relative(ROOT, f)).join('\n')}`);
    console.log(`Credit line added to ${path.relative(ROOT, path.join(out, 'CREDITS.md'))}`);
  }
} catch (e) {
  console.error(`assets: ${e.message}`);
  process.exit(1);
}
