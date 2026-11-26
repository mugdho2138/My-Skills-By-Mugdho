# Assets reference

## Order of preference
1. **User-given assets**: always first. Ask for originals (SVG logo, high-res photos, GLB/FBX). Never "improve" a client logo.
2. **Free CC0 libraries** via `scripts/ui-design/assets.mjs` (below).
3. **Photos**: Pexels via the script (needs `PEXELS_API_KEY`).
4. **Generated 3D** (Meshy etc.): only with the user's OK before spending credits; check the output license.
5. **Browsing for inspiration/resources** with `playwright-cli`: for reference screenshots, never to scrape asset sites (Poly Haven forbids scraping; use its API).

## assets.mjs
```bash
# search
node scripts/ui-design/assets.mjs search polyhaven chair --type models     # models | hdris | textures
node scripts/ui-design/assets.mjs search polyhaven studio --type hdris
node scripts/ui-design/assets.mjs search ambientcg concrete               # PBR materials
node scripts/ui-design/assets.mjs search pexels "coffee roastery"         # needs PEXELS_API_KEY
# download (type is auto-detected for polyhaven get)
node scripts/ui-design/assets.mjs get polyhaven modern_arm_chair_01 --res 1k --out <project>/public/assets
node scripts/ui-design/assets.mjs get ambientcg Concrete048 --res 1k --out <project>/public/assets
node scripts/ui-design/assets.mjs get pexels 123456 --out <project>/public/assets
```
Each download lands in `<out>/<source>-<id>/` and appends a credit line to `<out>/CREDITS.md`. Default `--out` is `projects/ui-design/assets/`.

Poly Haven models arrive as `.gltf + .bin + textures/`; run `npx gltfjsx <file>.gltf --transform --types` to get one optimized GLB + component (see 3d.md). HDRIs: use 1k for lighting-only, 2k+ only if visible as a background.

## License gate
| License | Use |
|---|---|
| CC0 (Poly Haven, ambientCG) | Yes, credit anyway in CREDITS.md |
| Pexels / Unsplash license | Yes, credit photographer |
| CC-BY | Yes, with the exact attribution line in CREDITS.md and the site footer/credits page |
| CC-BY-NC / ND / "editorial only" | No for client work |
| Meshy free tier | Output is CC-BY: credit required; paid tier for private use |
| Tripo free tier | Skip for client work |
| Hunyuan 3D | Not for EU / UK / South Korea clients (license excludes them) |
| Sketchfab | Only if the model page states a compatible license; download manually with the user |

When unsure of a license, don't use the asset. Tell the user and offer a CC0 alternative.

## Fonts
Google Fonts, Fontshare (free for commercial use) or user-licensed files. Self-host with `@font-face` + `font-display: swap`; subset if large. Note the source in CREDITS.md.

## Icons
One library per project (Lucide, Phosphor, Tabler, or custom SVG). Same stroke width and size grid throughout.
