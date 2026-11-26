// Usage: node commons.mjs "<query>" [limit]   -> lists Commons images with licence (only PD/CC0/CC-BY/CC-BY-SA pass)
// node commons.mjs get "<File:Name.jpg>" <out.jpg> [width]  -> downloads + prints credit line
import fs from 'node:fs';
const UA = { 'User-Agent': 'asset-hunter/1.0 (documentary research; contact: none)' };
const OK = /^(public domain|pd|cc0|cc[- ]by(?![- ]n)|cc[- ]by-sa(?![- ]n))/i;
const api = async (p) => (await fetch('https://commons.wikimedia.org/w/api.php?format=json&origin=*&' + p, { headers: UA })).json();
const meta = (ii) => { const m = ii.extmetadata || {}; const g = (k) => (m[k]?.value || '').replace(/<[^>]+>/g, '').trim();
  return { lic: g('LicenseShortName'), artist: g('Artist'), url: ii.descriptionurl, w: ii.width, h: ii.height }; };
const [a, b, c, d] = process.argv.slice(2);
if (a === 'get') {
  const j = await api('action=query&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=' + (d || 1920) + '&titles=' + encodeURIComponent(b));
  const ii = Object.values(j.query.pages)[0].imageinfo[0]; const m = meta(ii);
  if (!OK.test(m.lic)) { console.error('LICENCE REJECTED:', m.lic); process.exit(1); }
  const buf = Buffer.from(await (await fetch(ii.thumburl, { headers: UA })).arrayBuffer()); fs.writeFileSync(c, buf);
  console.log(JSON.stringify({ file: c, title: b, ...m, bytes: buf.length }));
} else {
  const j = await api('action=query&generator=search&gsrnamespace=6&gsrlimit=' + (b || 12) + '&gsrsearch=' + encodeURIComponent(a + ' filetype:bitmap') + '&prop=imageinfo&iiprop=url|extmetadata|size');
  for (const p of Object.values(j.query?.pages || {})) { const ii = p.imageinfo?.[0]; if (!ii) continue; const m = meta(ii);
    console.log((OK.test(m.lic) ? 'OK  ' : 'NO  ') + m.lic.padEnd(14) + `${m.w}x${m.h}`.padEnd(11) + p.title); }
}
