// Screenshot static HTML screen mockups (app directions, native-only screens) at a device size.
// Usage: node scripts/ui-design/mockshot.mjs <dir | file.html ...> [--size 1280x800] [--scale 1] [--themes light,dark] [--full]
// Each file is opened as file://...?theme=<t>; the mock reads ?theme and sets <html data-theme>.
// Output: <name>-<theme>.png next to each HTML file.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const opt = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const optNames = new Set(['--size', '--scale', '--themes']);
const inputs = argv.filter((a, i) => !a.startsWith('--') && !optNames.has(argv[i - 1]));
if (!inputs.length) {
  console.error('Usage: node scripts/ui-design/mockshot.mjs <dir | file.html ...> [--size 1280x800] [--scale 1] [--themes light,dark] [--full]');
  process.exit(1);
}

const [width, height] = opt('size', '1280x800').split('x').map(Number);
const scale = Number(opt('scale', '1'));
const themes = opt('themes', 'light,dark').split(',');
const fullPage = argv.includes('--full');

const files = inputs.flatMap((p) => {
  const abs = path.resolve(p);
  if (!fs.existsSync(abs)) {
    console.error(`Not found: ${abs}`);
    process.exit(1);
  }
  return fs.statSync(abs).isDirectory()
    ? fs.readdirSync(abs).filter((f) => f.endsWith('.html')).map((f) => path.join(abs, f))
    : [abs];
});

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

for (const file of files) {
  for (const theme of themes) {
    await page.goto(`${pathToFileURL(file).href}?theme=${theme}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const out = file.replace(/\.html$/, `-${theme}.png`);
    await page.screenshot({ path: out, fullPage });
    console.log(out);
  }
}
await browser.close();
if (errors.length) {
  console.error(`\n${errors.length} page error(s):\n- ${[...new Set(errors)].join('\n- ')}`);
  process.exit(2);
}
