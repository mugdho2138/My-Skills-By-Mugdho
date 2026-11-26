#!/usr/bin/env node
// Visual QA for the ui-design skill.
// Usage: node scripts/ui-design/verify.mjs <url> [--out <dir>] [--widths 390,768,1440] [--themes light,dark]
//        [--no-impeccable] [--lighthouse]
// Writes screenshots + report.json + report.md, prints the summary, exits 1 on any FAIL.

import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { exec } from 'node:child_process';
import { mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// ---------- args ----------
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(`--${name}`);
const opt = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const url = argv.find((a) => /^(https?|file):\/\//.test(a));
if (!url) {
  console.error('Usage: node scripts/ui-design/verify.mjs <url> [--out dir] [--widths 390,768,1440] [--themes light,dark] [--no-impeccable] [--lighthouse]');
  process.exit(2);
}
const widths = opt('widths', '390,768,1440').split(',').map(Number);
const themes = opt('themes', 'light,dark').split(',');
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const host = (new URL(url).host || 'local').replace(/[^a-z0-9.-]/gi, '_');
const outDir = path.resolve(opt('out', path.join(ROOT, 'projects', 'ui-design', 'verify', `${host}-${stamp}`)));
await mkdir(outDir, { recursive: true });

const results = []; // { level: FAIL|WARN|INFO, check, detail }
const add = (level, check, detail) => results.push({ level, check, detail });

// Records every canvas.getContext call so a silent WebGL failure is visible.
const canvasProbe = () => {
  window.__ctx = [];
  const orig = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const ctx = orig.call(this, type, ...rest);
    window.__ctx.push({ type, ok: !!ctx });
    return ctx;
  };
};

// Scroll the whole page so scroll-triggered reveals render, then return to top.
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(innerHeight * 0.7));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 400));
    scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

// Deterministic AI-tell checks on the rendered DOM (Tier 1 of references/anti-slop.md).
function tellScan() {
  const OVERUSED = ['inter', 'roboto', 'arial', 'helvetica', 'open sans', 'poppins', 'montserrat', 'lato',
    'space grotesk', 'geist', 'instrument serif', 'playfair display', 'fraunces', 'dm sans', 'plus jakarta sans', 'manrope'];
  const out = { fonts: {}, tells: [] };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const textEls = [...document.querySelectorAll('h1,h2,h3,h4,p,a,button,li,span,label,blockquote')]
    .filter((el) => visible(el) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));

  for (const el of textEls) {
    const fam = getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim();
    out.fonts[fam] = (out.fonts[fam] || 0) + 1;
  }
  const families = Object.keys(out.fonts).filter((f) => !/mono|code|courier/i.test(f));
  if (families.length > 2) out.tells.push(['WARN', 'typefaces', `${families.length} typefaces in use: ${families.join(', ')} (max 2)`]);
  const over = families.filter((f) => OVERUSED.includes(f.toLowerCase().replace(/ variable$/, '')));
  if (over.length) out.tells.push(['WARN', 'overused-font', `Overused font(s): ${over.join(', ')}; justify by subject or replace`]);

  // A family named in CSS but never loaded silently falls back to a system font.
  const SYSTEM = /^(serif|sans-serif|monospace|system-ui|ui-[\w-]+|-apple-system|blinkmacsystemfont|segoe ui|arial|helvetica|georgia|times new roman|times|verdana|tahoma|courier new|consolas)$/i;
  const loaded = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')));
  const missing = Object.keys(out.fonts).filter((f) => !SYSTEM.test(f) && !loaded.has(f));
  if (missing.length) out.tells.push(['FAIL', 'font-not-loaded', `${missing.join(', ')} declared in CSS but never loaded (no @font-face / font import): the page shows a fallback font`]);

  const gradText = textEls.filter((el) => {
    const s = getComputedStyle(el);
    return (s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text') && s.backgroundImage.includes('gradient');
  });
  if (gradText.length) out.tells.push(['WARN', 'gradient-text', `${gradText.length} element(s) with gradient text`]);

  const emojiRe = /\p{Extended_Pictographic}/u;
  const emojiEls = [...document.querySelectorAll('nav a, nav li, button, li, h1, h2, h3, h4')]
    .filter((el) => visible(el) && emojiRe.test(el.textContent));
  if (emojiEls.length) out.tells.push(['WARN', 'emoji-icons', `${emojiEls.length} nav/heading/list/button element(s) use emoji; use one icon library`]);

  const bodyPs = [...document.querySelectorAll('p')].filter((p) => visible(p) && p.textContent.trim().length > 60);
  const small = bodyPs.filter((p) => parseFloat(getComputedStyle(p).fontSize) < 16);
  if (small.length) out.tells.push(['WARN', 'small-body', `${small.length} body paragraph(s) under 16px`]);

  const boxes = [...document.querySelectorAll('div,section,article,a,button,li,figure')].filter((el) => {
    if (!visible(el)) return false;
    const s = getComputedStyle(el);
    return s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== 'none';
  });
  const glow = boxes.filter((el) => {
    const sh = getComputedStyle(el).boxShadow;
    if (sh === 'none') return false;
    return sh.split(/,(?![^(]*\))/).some((part) => {
      const m = part.match(/rgba?\(([^)]+)\)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/);
      if (!m) return false;
      const [r, g, b] = m[1].split(',').map(Number);
      const colored = Math.max(r, g, b) - Math.min(r, g, b) > 40;
      return colored && Number(m[2]) === 0 && Number(m[3]) === 0 && Number(m[4]) > 0;
    });
  });
  if (glow.length) out.tells.push(['WARN', 'glow', `${glow.length} element(s) with zero-offset colored glow shadow`]);

  const radii = {};
  for (const el of boxes) {
    const r = getComputedStyle(el).borderTopLeftRadius;
    if (r !== '0px') radii[r] = (radii[r] || 0) + 1;
  }
  const radiusVals = Object.keys(radii);
  if (boxes.length >= 8 && radiusVals.length === 1) out.tells.push(['WARN', 'one-radius', `Every rounded box uses ${radiusVals[0]}; vary radius by hierarchy`]);

  const eyebrows = [...document.querySelectorAll('h1,h2,h3')].filter((h) => {
    const prev = h.previousElementSibling;
    if (!prev || !visible(prev)) return false;
    const s = getComputedStyle(prev);
    const caps = s.textTransform === 'uppercase' || (prev.textContent.trim().length > 2 && prev.textContent === prev.textContent.toUpperCase() && /[A-Z]/.test(prev.textContent));
    return caps && parseFloat(s.fontSize) <= 14 && prev.textContent.trim().length < 40;
  });
  if (eyebrows.length) out.tells.push(['WARN', 'eyebrow', `${eyebrows.length} ALL-CAPS label(s) above headings`]);

  const groups = new Map();
  for (const el of document.querySelectorAll('*')) {
    const kids = [...el.children].filter((k) => visible(k) && k.querySelector('svg,img') && k.querySelector('h2,h3,h4') && k.querySelector('p'));
    if (kids.length >= 3 && new Set(kids.map((k) => k.className)).size === 1) groups.set(el, kids.length);
  }
  if (groups.size) out.tells.push(['WARN', 'icon-cards', `${groups.size} row(s) of identical icon+heading+text cards`]);

  const infinite = document.getAnimations().filter((a) => a.effect?.getTiming().iterations === Infinity);
  if (infinite.length > 2) out.tells.push(['WARN', 'infinite-motion', `${infinite.length} infinite CSS animations running`]);

  const nums = [...document.querySelectorAll('span,div,p')].filter((el) => visible(el) && /^0[1-9]\.?$/.test(el.textContent.trim()));
  if (nums.length >= 3) out.tells.push(['WARN', 'numbering', `${nums.length} "01/02/03" markers; keep only if content is a real sequence`]);
  return out;
}

function run(cmd, args, timeout) {
  return new Promise((resolve) => {
    // One quoted command string: Windows needs a shell for npx, and Node warns when args are passed separately.
    const line = [cmd, ...args.map((a) => `"${a}"`)].join(' ');
    exec(line, { timeout, env: { ...process.env, DO_NOT_TRACK: '1' }, maxBuffer: 64 * 1024 * 1024 }, (err, stdout, stderr) =>
      resolve({ code: err?.code ?? 0, stdout, stderr, timedOut: err?.killed }));
  });
}

// ---------- main ----------
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const shots = [];
let webgl = null;
let tells = null;

try {
  for (const theme of themes) {
    for (const width of widths) {
      const context = await browser.newContext({
        viewport: { width, height: width < 600 ? 844 : 900 },
        colorScheme: theme,
        deviceScaleFactor: 1,
        isMobile: width < 600,
        hasTouch: width < 600,
      });
      await context.addInitScript(canvasProbe);
      const page = await context.newPage();
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
      page.on('response', (r) => r.status() >= 400 && errors.push(`HTTP ${r.status()} ${r.url()}`));

      try {
        await page.goto(url, { waitUntil: 'load', timeout: 60000 });
      } catch (e) {
        add('FAIL', 'load', `${theme}/${width}: ${e.message.split('\n')[0]}`);
        await context.close();
        continue;
      }
      await page.waitForTimeout(1500);
      await scrollThrough(page);

      const tag = `${theme}-${width}`;
      if (!(await page.$('meta[name="viewport"]')) && !results.some((r) => r.check === 'viewport-meta')) {
        add('FAIL', 'viewport-meta', 'No <meta name="viewport">: phones render a 980px desktop layout');
      }
      const fold = path.join(outDir, `${tag}-fold.png`);
      const full = path.join(outDir, `${tag}-full.png`);
      await page.screenshot({ path: fold });
      await page.screenshot({ path: full, fullPage: true });
      shots.push(path.relative(ROOT, fold), path.relative(ROOT, full));

      const overflow = await page.evaluate(() => {
        const w = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth <= w + 1) return null;
        const bad = [...document.querySelectorAll('body *')]
          .filter((el) => el.getBoundingClientRect().right > w + 1 && getComputedStyle(el).position !== 'fixed')
          .slice(0, 5)
          .map((el) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.classList[0] ? '.' + el.classList[0] : ''}`);
        return { scrollWidth: document.documentElement.scrollWidth, width: w, bad };
      });
      if (overflow) add('FAIL', 'overflow', `${tag}: page is ${overflow.scrollWidth}px wide in a ${overflow.width}px viewport (${overflow.bad.join(', ')})`);

      if (errors.length) add('FAIL', 'console', `${tag}: ${[...new Set(errors)].slice(0, 5).join(' | ')}`);

      if (!webgl) {
        webgl = await page.evaluate(() => {
          const asked = window.__ctx.filter((c) => /webgl|webgpu/i.test(c.type));
          if (!asked.length) return { used: false };
          const gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');
          const info = gl && gl.getExtension('WEBGL_debug_renderer_info');
          const renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'unknown';
          return { used: true, failed: asked.filter((c) => !c.ok).length, requested: asked.length, renderer };
        });
      }

      if (width === Math.max(...widths)) {
        const axe = await new AxeBuilder({ page }).analyze();
        const serious = axe.violations.filter((v) => ['serious', 'critical'].includes(v.impact));
        const minor = axe.violations.filter((v) => !['serious', 'critical'].includes(v.impact));
        for (const v of serious) add('FAIL', 'a11y', `${theme}: ${v.id} (${v.impact}) x${v.nodes.length}: ${v.help}`);
        for (const v of minor) add('WARN', 'a11y', `${theme}: ${v.id} (${v.impact}) x${v.nodes.length}: ${v.help}`);
        if (!tells) tells = await page.evaluate(tellScan);
      }
      await context.close();
    }
  }

  // Reduced motion: page must still load cleanly with reduce set.
  const rmCtx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
  const rmPage = await rmCtx.newPage();
  const rmErrors = [];
  rmPage.on('pageerror', (e) => rmErrors.push(e.message));
  await rmPage.goto(url, { waitUntil: 'load', timeout: 60000 }).catch((e) => rmErrors.push(e.message));
  await rmPage.waitForTimeout(1500);
  const rmShot = path.join(outDir, 'reduced-motion-fold.png');
  await rmPage.screenshot({ path: rmShot });
  shots.push(path.relative(ROOT, rmShot));
  const rmInfinite = await rmPage.evaluate(() => document.getAnimations().filter((a) => a.effect?.getTiming().iterations === Infinity).length);
  if (rmErrors.length) add('FAIL', 'reduced-motion', rmErrors.join(' | '));
  if (rmInfinite) add('WARN', 'reduced-motion', `${rmInfinite} infinite CSS animation(s) still run with prefers-reduced-motion: reduce`);
  await rmCtx.close();
} finally {
  await browser.close();
}

if (webgl?.used) {
  if (webgl.failed) add('FAIL', 'webgl', `${webgl.failed}/${webgl.requested} WebGL/WebGPU context request(s) returned null: the 3D scene did not render`);
  const soft = /swiftshader|llvmpipe|software/i.test(webgl.renderer);
  add('INFO', 'webgl', `renderer: ${webgl.renderer}${soft ? ' (software: headless FPS and Lighthouse perf are not meaningful; measure FPS headed)' : ''}`);
}
for (const [level, check, detail] of tells?.tells || []) add(level, check, detail);
if (tells) add('INFO', 'fonts', Object.entries(tells.fonts).map(([f, n]) => `${f} (${n})`).join(', '));

// impeccable detector (62 deterministic rules); exit 2 = findings, 1 = could not scan.
if (!flag('no-impeccable')) {
  const r = await run('npx', ['-y', 'impeccable@4.8.0', 'detect', '--json', url], 180000);
  let findings = null;
  try {
    const json = JSON.parse(r.stdout.slice(r.stdout.search(/[[{]/)));
    findings = Array.isArray(json) ? json : json.findings || json.results || [];
  } catch { /* not JSON */ }
  if (findings) {
    await writeFile(path.join(outDir, 'impeccable.json'), JSON.stringify(findings, null, 2));
    const byRule = {};
    for (const f of findings) {
      const id = f.antipattern || f.ruleId || 'finding';
      byRule[id] ??= { n: 0, example: `${f.selector || ''} ${f.snippet || ''}`.trim() };
      byRule[id].n++;
    }
    for (const [id, { n, example }] of Object.entries(byRule)) add('WARN', 'impeccable', `${id} x${n} (e.g. ${example.slice(0, 140)})`);
    if (!findings.length) add('INFO', 'impeccable', 'no findings');
  } else {
    add('INFO', 'impeccable', `skipped (exit ${r.code}${r.timedOut ? ', timed out' : ''}): ${(r.stderr || r.stdout).trim().split('\n').slice(-1)[0] || 'no output'}`);
  }
}

// Optional Lighthouse (slow; misleading for WebGL pages because headless renders in software).
if (flag('lighthouse')) {
  const lhPath = path.join(outDir, 'lighthouse.json');
  const r = await run('npx', ['-y', 'lighthouse', url, '--preset=desktop', '--output=json', `--output-path=${lhPath}`,
    '--quiet', '--chrome-flags=--headless=new'], 300000);
  try {
    const lh = JSON.parse(await readFile(lhPath, 'utf8'));
    const a = lh.audits;
    const perf = Math.round(lh.categories.performance.score * 100);
    add(perf < 70 ? 'WARN' : 'INFO', 'lighthouse', `perf ${perf}, LCP ${a['largest-contentful-paint'].displayValue}, CLS ${a['cumulative-layout-shift'].displayValue}, TBT ${a['total-blocking-time'].displayValue}`);
  } catch {
    add('INFO', 'lighthouse', `failed (exit ${r.code})`);
    await rm(lhPath, { force: true });
  }
}

// ---------- report ----------
const fails = results.filter((r) => r.level === 'FAIL');
const warns = results.filter((r) => r.level === 'WARN');
const status = fails.length ? 'FAIL' : 'PASS';
const report = { url, status, date: new Date().toISOString(), outDir: path.relative(ROOT, outDir), results, screenshots: shots };
await writeFile(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));

const lines = [
  `# Verify: ${url}`,
  `**${status}** (${fails.length} fail, ${warns.length} warn)`,
  '',
  ...['FAIL', 'WARN', 'INFO'].flatMap((lvl) => {
    const rows = results.filter((r) => r.level === lvl);
    return rows.length ? [`## ${lvl}`, ...rows.map((r) => `- **${r.check}**: ${r.detail}`), ''] : [];
  }),
  '## Screenshots (open them before judging the design)',
  ...shots.map((s) => `- ${s}`),
];
await writeFile(path.join(outDir, 'report.md'), lines.join('\n'));
console.log(lines.join('\n'));
console.log(`\nReport: ${path.relative(ROOT, path.join(outDir, 'report.md'))}`);
process.exit(fails.length ? 1 : 0);
