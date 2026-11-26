// Capture a live page as one editable HTML file + a screenshot, for unslopping a site with no source code.
// Usage (from the workspace root): node scripts/unslop/grab_page.mjs <url> <out-dir> [--dark|--light] [--width=1440] [--height=900]
// Writes <out-dir>/original.html (stylesheets inlined, URLs absolute) and <out-dir>/original.live.png.
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const [url, outDir] = args.filter((a) => !a.startsWith('--'));
if (!url || !outDir) {
  console.error('usage: node scripts/unslop/grab_page.mjs <url> <out-dir> [--dark|--light] [--width=1440] [--height=900]');
  process.exit(1);
}
const colorScheme = args.includes('--dark') ? 'dark' : args.includes('--light') ? 'light' : 'no-preference';

// Playwright is installed once for ui-design; reuse it.
let chromium;
try {
  ({ chromium } = createRequire(new URL('../ui-design/package.json', import.meta.url))('playwright'));
} catch {
  console.error('Playwright missing. Run `npm install` and `npx playwright install chromium` in scripts/ui-design.');
  process.exit(1);
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: Number(opt('width', 1440)), height: Number(opt('height', 900)) },
    colorScheme,
  });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500); // let fonts and late scripts settle

  await mkdir(outDir, { recursive: true });
  await page.screenshot({ path: path.join(outDir, 'original.live.png') });

  const html = await page.evaluate(async () => {
    const abs = (v) => { try { return new URL(v, document.baseURI).href; } catch { return v; } };
    // Inline every stylesheet so the file renders offline; rewrite url() to absolute.
    for (const link of [...document.querySelectorAll('link[rel="stylesheet"]')]) {
      try {
        const res = await fetch(link.href);
        if (!res.ok) continue;
        const css = (await res.text()).replace(/url\((['"]?)(?!data:)([^'")]+)\1\)/g, (_, q, u) => `url("${new URL(u, link.href).href}")`);
        const style = document.createElement('style');
        style.textContent = css;
        link.replaceWith(style);
      } catch {}
    }
    for (const el of document.querySelectorAll('[src],[href],[srcset]')) {
      if (el.hasAttribute('src')) el.setAttribute('src', abs(el.getAttribute('src')));
      if (el.hasAttribute('href') && el.tagName !== 'A') el.setAttribute('href', abs(el.getAttribute('href')));
      if (el.hasAttribute('srcset')) el.removeAttribute('srcset');
    }
    // Scripts would re-render or break offline; the captured DOM is the original.
    document.querySelectorAll('script, noscript').forEach((s) => s.remove());
    return '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
  });
  await writeFile(path.join(outDir, 'original.html'), html, 'utf8');
  console.log(`saved ${path.join(outDir, 'original.html')} + original.live.png`);
} finally {
  await browser.close();
}
