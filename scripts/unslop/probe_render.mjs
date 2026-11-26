// Render probe for the unslop skill: measures tells that only show in computed styles.
// Usage (from the workspace root): node scripts/unslop/probe_render.mjs <url|html-file> [--json] [--surface web|desktop|mobile]
// Widths by surface: web 1440+390 (default), desktop 1600+1280+960, mobile 430+390+360. Prints one line per finding (ID · width · value · note).
// Exit 1 when any finding exists. Findings are suspects: open the screenshot and confirm.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const surface = (args.find((a) => a.startsWith('--surface=')) || '--surface=web').split('=')[1];
const SURFACES = { web: [1440, 390], desktop: [1600, 1280, 960], mobile: [430, 390, 360] };
if (!SURFACES[surface]) { console.error('--surface must be web, desktop or mobile'); process.exit(2); }
const target = args.find((a) => !a.startsWith('--'));
if (!target) {
  console.error('usage: node scripts/unslop/probe_render.mjs <url|html-file> [--json] [--surface=web|desktop|mobile]');
  process.exit(2);
}
const url = existsSync(target) ? pathToFileURL(path.resolve(target)).href : target;

// Playwright is installed once for ui-design; reuse it.
let chromium;
try {
  ({ chromium } = createRequire(new URL('../ui-design/package.json', import.meta.url))('playwright'));
} catch {
  console.error('Playwright missing. Run `npm install` and `npx playwright install chromium` in scripts/ui-design.');
  process.exit(2);
}

// Our thresholds (tune here, keep in step with tells-catalog.md).
const LIMITS = { fontSizes: 6, radii: 5, smallRadius: 16, shadowAlpha: 0.12, offGrid: 0.2, centred: 0.5, minTarget: surface === 'desktop' ? 0 : 44, touchBelow: surface === 'mobile' ? 9999 : 500, measure: [45, 75] };

function probe(LIMITS) {
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0;
  };
  const els = [...document.body.querySelectorAll('*')].filter((el) => !['SCRIPT', 'STYLE', 'svg', 'path', 'BR'].includes(el.tagName)).slice(0, 2000).filter(vis);
  const out = [];
  const add = (id, value, note) => out.push({ id, value, note });
  const px = (v) => parseFloat(v) || 0;
  const directText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);

  // MO7: transition: all with a real duration
  const all = els.filter((el) => { const s = getComputedStyle(el); return s.transitionProperty.split(',').some((p) => p.trim() === 'all') && s.transitionDuration.split(',').some((d) => px(d) > 0); });
  if (all.length) add('MO7', `${all.length} el`, 'transition: all (name the properties)');

  // TY4: distinct font sizes on text
  const textEls = els.filter(directText);
  const sizes = new Set(textEls.map((el) => Math.round(px(getComputedStyle(el).fontSize))));
  if (sizes.size > LIMITS.fontSizes) add('TY4', `${sizes.size} sizes`, `font sizes ${[...sizes].sort((a, b) => a - b).join('/')}`);

  // LA4: share of centred text blocks
  const blocks = els.filter((el) => /^(P|H[1-6]|LI|BLOCKQUOTE)$/.test(el.tagName) && el.textContent.trim().length > 20);
  const centred = blocks.filter((el) => getComputedStyle(el).textAlign === 'center');
  if (blocks.length >= 4 && centred.length / blocks.length > LIMITS.centred) add('LA4', `${Math.round((100 * centred.length) / blocks.length)}%`, 'text blocks centred');

  // CO13: radius count and radius vs size
  const radii = new Set();
  let bigOnSmall = 0;
  for (const el of els) {
    const r = px(getComputedStyle(el).borderTopLeftRadius);
    if (!r) continue;
    const h = el.getBoundingClientRect().height;
    if (r < h / 2 - 1) radii.add(Math.round(r)); // pills and circles don't count as a radius token
    if (r > LIMITS.smallRadius && h < 64 && r < h / 2 - 1) bigOnSmall++; // pills (r ≥ h/2) are fine
  }
  if (radii.size >= LIMITS.radii) add('CO13', `${radii.size} radii`, `radii ${[...radii].sort((a, b) => a - b).join('/')}`);
  if (bigOnSmall) add('CO13', `${bigOnSmall} el`, `radius > ${LIMITS.smallRadius}px on small elements`);

  // CO2: heavy shadows (summed alpha of the layers)
  let heavy = 0;
  for (const el of els) {
    const bs = getComputedStyle(el).boxShadow;
    if (!bs || bs === 'none') continue;
    const alpha = [...bs.matchAll(/rgba?\([^)]*?,\s*([\d.]+)\)/g)].reduce((s, m) => s + parseFloat(m[1]), 0);
    if (alpha > LIMITS.shadowAlpha) heavy++;
  }
  if (heavy) add('CO2', `${heavy} el`, `box-shadow alpha > ${LIMITS.shadowAlpha}`);

  // LA17: spacing off a 4px grid
  const gaps = [];
  for (const el of els) {
    const s = getComputedStyle(el);
    for (const k of ['marginTop', 'marginBottom', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'rowGap', 'columnGap']) {
      const v = px(s[k]);
      if (v > 2) gaps.push(v);
    }
  }
  const off = gaps.filter((v) => Math.abs(v / 4 - Math.round(v / 4)) > 0.05);
  if (gaps.length >= 10 && off.length / gaps.length > LIMITS.offGrid) add('LA17', `${Math.round((100 * off.length) / gaps.length)}%`, `spacing off the 4px grid (e.g. ${[...new Set(off.map(Math.round))].slice(0, 6).join('/')})`);

  // ST6: touch targets (narrow widths, or every width on mobile; off on desktop; inline links inside text are exempt)
  if (LIMITS.minTarget && innerWidth < LIMITS.touchBelow) {
    const small = els.filter((el) => el.matches('a, button, input, select, textarea, [role=button]') && !el.closest('p, li > p'))
      .filter((el) => { const r = el.getBoundingClientRect(); return r.height < LIMITS.minTarget || r.width < LIMITS.minTarget - 20; });
    if (small.length) add('ST6', `${small.length} el`, `targets under ${LIMITS.minTarget}px (${small.slice(0, 3).map((e) => (e.textContent.trim() || e.tagName).slice(0, 18)).join(', ')})`);
  }

  // Heading order: one h1, no skipped levels
  const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(vis).map((h) => Number(h.tagName[1]));
  const h1 = hs.filter((n) => n === 1).length;
  const skip = hs.some((n, i) => i > 0 && n - hs[i - 1] > 1);
  if (h1 !== 1 || skip) add('HEAD', `${h1} h1`, skip ? 'heading levels skipped (a11y)' : 'page should have exactly one h1 (a11y)');

  // TY10: prose measure
  const bad = [];
  for (const p of els.filter((el) => el.tagName === 'P' && el.textContent.trim().length > 160)) {
    const s = getComputedStyle(p);
    const lh = px(s.lineHeight) || px(s.fontSize) * 1.4;
    const lines = Math.max(1, Math.round(p.getBoundingClientRect().height / lh));
    if (lines < 2) continue;
    const cpl = Math.round(p.textContent.trim().length / lines);
    if (cpl > LIMITS.measure[1] + 10 || (innerWidth > 1000 && cpl < LIMITS.measure[0] - 10)) bad.push(cpl);
  }
  if (bad.length) add('TY10', `${bad.length} p`, `chars per line ${bad.slice(0, 5).join('/')} (aim ${LIMITS.measure.join('-')})`);

  return out;
}

const browser = await chromium.launch();
const findings = [];
try {
  for (const width of SURFACES[surface]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(800);
    for (const f of await page.evaluate(probe, LIMITS)) findings.push({ ...f, width });
    await page.close();
  }
} finally {
  await browser.close();
}

if (args.includes('--json')) console.log(JSON.stringify({ url, surface, findings }, null, 1));
else {
  for (const f of findings) console.log(`${f.id} · ${f.width} · ${f.value} · ${f.note}`);
  console.log(`\nRENDER PROBE ${findings.length} findings · suspects only, confirm in the screenshots`);
}
process.exit(findings.length ? 1 : 0);
