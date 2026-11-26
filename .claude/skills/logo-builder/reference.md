# logo-builder reference

Load this when writing the brief (Step 2), researching (Step 3), designing concepts (Step 4), the originality check (Step 9) and building the final kit (Step 10).

## 1. Brief template (`brief.md`)

```markdown
# Brief: <Brand Name>
- **Brand name (exact spelling):** 
- **Tagline (optional):** 
- **Industry / what they sell:** 
- **Audience:** 
- **Target market / country:** (e.g. US + UK SMBs; drives color/culture research)
- **Goal of the logo:** (e.g. look premium to US agencies, feel friendly to parents)
- **Personality (3-5 adjectives):** 
- **Existing colors / fonts / assets:** (hex if found, "none" otherwise)
- **Competitors / must not look like:** 
- **Must avoid:** (colors, symbols, cliches the client dislikes)
- **Where it will be used:** (website, app icon, social avatar, print, signage)
- **Style hint from user:** 
- **Sources read:** (file paths / URLs / Drive links)
```

## 2. Design principles (check every concept)
- **Simple:** max 2-3 shapes in the mark. If it needs explaining, simplify.
- **Scalable:** the icon must read at 16 px. No thin hairlines (< 4% of viewBox), no tiny details, no gradients that carry meaning.
- **One-color capable:** it must still work as a single flat color (mono variant).
- **Balanced:** optically center the mark; icon height ≈ cap height × 1.2-1.6 in horizontal lockups.
- **Meaningful:** one clear idea from the brief (initial, product metaphor, motion, connection...). Avoid generic cliches (lightbulb = idea, globe = global, swoosh, gear = automation) unless twisted into something own.
- **Original:** never recreate or echo a famous logo (Apple, Nike, Google, Meta, Airbnb, OpenAI, n8n, Zapier, etc.) or any brand in `research.md`'s avoid list. If a concept looks close to a known mark, drop it.
- **Research-led:** each concept is built on one "Ownable idea opportunity" from `research.md`, not on the first idea that comes to mind.
- **Identify, don't explain:** one idea, sayable in one sentence; evoke the attitude, don't draw the product. Simple, but one detail ownable (`references/principles.md`).
- **Crafted geometry:** describe the construction before drawing; one grid unit, exact angles, consistent stroke weight and corner radius (`references/svg-construction.md`, `references/visual-techniques.md`).

### Red flags (fix before showing anything)
- Clip-art literalism (a tooth for a dentist, a cup for coffee) or category clichés with no twist.
- AI-generic marks: gradient blobs, generic hexagons, spirals, sparks/stars, brain/circuit/neural nodes, a circle with a gradient void, infinity loops, swooshes.
- Generic initials in an unmodified stock font; a default-weight geometric sans with nothing ownable.
- More than 3 colours without a reason; gradients or shadows used to rescue a weak form.
- Details smaller than ~1/48 of the mark, hairlines, gaps that close at 16 px.
- Near-miss angles (e.g. 43° instead of 45°), lumpy curves from too many anchors, mixed stroke weights or radii.
- Over-perfect mirror symmetry with no tension, when the idea doesn't need it.
- A concept that needs a paragraph to understand.
- Anything that feels familiar: if it feels familiar and isn't yours, it is someone else's.

## 2b. Research prompts (deep-researcher, send all 3 in ONE message)
Shared header for every prompt:
```
Overall question: What logo direction would make <brand> instantly recognizable to <audience> in <target market> without resembling any existing brand?
Today's date: <YYYY-MM-DD>
Brand context: <6-8 lines from brief.md: name, what they sell, audience, target market, goal, personality, existing colors, style hint>
Already known competitors: <from design-studio research.md, or "none">
Research ONLY your angle. Prefer sources from the last 12 months. Never invent URLs or brands. Return sourced findings in your standard format.
```
Angle (a) — Competitor logo landscape:
```
Your ONE angle: Find 8-12 real, currently active brands in the same niche and target market (direct competitors plus the biggest names in the category). For each, describe its logo in words: mark type (combination / monogram / wordmark / emblem), shape or symbol, dominant colors (hex if visible), font style (geometric sans, serif, rounded...), and source URL. Then list "Shared clichés" (symbols, colors, fonts most of them use). Output a table "Avoid list" (brand | mark type | shape/symbol | colors | font style | URL). This is used so our logo does NOT resemble them.
```
Angle (b) — Logo trends and overused marks:
```
Your ONE angle: Current (last 12 months) logo design directions for this industry: mark construction, color strategy, typography, simplification for app icons. Separate clearly into "Fresh and fitting" vs "Overused / AI-generic / dated" (e.g. gradient blobs, generic hexagons, brain/circuit/neural-node icons for AI, swooshes, globes, lightbulbs, leaf for eco, infinity loops). Give concrete, implementable details with sources.
```
Angle (c) — Symbolism and audience:
```
Your ONE angle: Ownable meanings for this brand: metaphors from its domain and name (etymology, process, outcome), and what colors/shapes signal trust, premium or friendliness to <audience> in <target market> (note colors or symbols with negative connotations there). Also small-size legibility practice (favicon/app icon at 16-32 px). Return 6-10 concrete symbol ideas that are NOT already used by known brands in this niche, with sources for the cultural/color claims.
```

### research.md template
```markdown
# Logo research: <Brand>
Date: <YYYY-MM-DD>   Agents: a ok/failed · b ok/failed · c ok/failed

## Avoid list
| Brand | Mark type | Shape / symbol | Colors | Font style | URL |
|---|---|---|---|---|---|

## Shared clichés & overused symbols/colors
- ...

## Fresh directions (from trends)
- ...

## Ownable idea opportunities
1. <idea> — <why it fits, why nobody in the niche owns it>
... (5-8)

## Color & culture notes (<target market>)
- ...

## Sources
- <all links from the 3 agents>
```

## 2c. Originality check (Step 9, 1 deep-researcher)
Prompt:
```
Overall question: Does this chosen logo closely resemble any existing logo or registered trademark?
Today's date: <YYYY-MM-DD>
Brand: <name> — <industry>, <target market>
Logo description: <mark type; exact construction of the mark in words (shapes, angles, negative space, how the initial is formed); colors hex; font name + weight; layout (icon left of name, stacked...)>
Avoid list already checked: <brand names from research.md>
Your ONE angle: Search the web, logo galleries (e.g. Dribbble, Behance, LogoLounge mentions, Brandmark articles) and trademark database references (WIPO Global Brand Database, USPTO) for logos with a similar mark construction + similar name/industry. Report the 3-5 closest matches with URL and what is similar vs different, then a verdict: clear (nothing close), minor risk (shares a common element only), high risk (same construction in the same or adjacent industry, or same name). Never invent matches.
```

### originality.md template
```markdown
# Originality check: <Brand> — Concept/Round <N>
Date: <YYYY-MM-DD>
Verdict: clear | minor risk | high risk
## Closest matches
| Logo / brand | URL | Similar | Different |
|---|---|---|---|
## Notes
- Suggested tweaks (if any): ...
- This is a visual similarity scan, not legal trademark clearance.
```

## 3. The 3 concept directions (one each, unless the user's `style:` says otherwise)
1. **Icon + wordmark (combination mark):** a geometric symbol built from the brand idea + name set in a clean font. Most versatile.
2. **Monogram / lettermark:** the initial(s) turned into a mark (negative space, ligature, cut, fold). Best for long names and app icons; the full name sits beside it in the lockup.
3. **Wordmark / emblem:** the name itself is the logo — custom letter-spacing, one modified letter (via a shape overlay, NOT hand-drawn glyph paths), or a badge/emblem container. Pick wordmark for modern/tech, emblem for heritage/food/local.

**Letter + function fusion (when the brief asks to merge two ideas, e.g. TYPE + JET):** start from the letter's own anatomy and bend one stroke toward the second idea; never add a literal object (arrow, plane, wing) on top. Test: sketch 6-8 thumbnails in one sheet, drop any that read as an arrow/icon-on-letter at 16 px, then show the 3 best. If the user says a variant "looks like an arrow" or "not enough X", go back to the cleaner shape rather than adding more of X. Keep one idea per silhouette; use a fold, cut, slant or two-tone split for the second meaning.

Each concept gets: name, direction, font, 2-4 hex colors, one-line rationale tied to the brief.

## 4. Color
- 1 primary + 1 dark neutral + optional accent. Max 3 brand colors in the logo.
- Check contrast: logo on white and dark variant on #0E0E10 must both be clearly visible (aim ≥ 3:1 for the mark).
- Mugdho's taste default (only if the brief has no colors): premium dark-luxury — deep ink (#0E0E10 / #14141A), one rich accent (gold #C9A45C, emerald #1F8A70, electric violet #6C5CE7, signal orange #FF5A1F), warm off-white (#F4F3EF).
- Industry hints: finance/legal → navy, deep green; health → teal, soft green; food → warm red/orange/yellow; tech/AI → violet, electric blue, black; kids → bright primaries; luxury → black + gold/cream.

## 5. Fonts (Google Fonts only, so the kit's font is free + downloadable)
| Feel | Fonts |
|---|---|
| Modern tech / SaaS | Sora, Manrope, Plus Jakarta Sans, Space Grotesk, Outfit, Urbanist |
| Premium / luxury | Fraunces, Playfair Display, Cormorant Garamond, Marcellus, Cinzel |
| Friendly / rounded | Nunito, Quicksand, Baloo 2, Fredoka |
| Bold / sporty | Archivo Black, Bebas Neue, Anton, Oswald |
| Neutral corporate | Inter, IBM Plex Sans, Work Sans, DM Sans |

- Font page link format: `https://fonts.google.com/specimen/<Font+Name>`
- CSS2 query format for templates: `family=Sora:wght@600;700` (spaces → `+`, multiple families joined with `&`).
- Max 1 font per logo (2 only if tagline needs contrast).

## 6. SVG rules
- Root: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 W H">`. No fixed `width`/`height` when inlined into templates; add `width`/`height` only in the standalone `.svg` files.
- Start viewBoxes generous, then tighten with `scripts/logo-builder/bbox.sh <file.svg> 16` (measured with the real font). Starting points: horizontal lockup `0 0 640 200`, stacked `0 0 400 400`, icon `0 0 512 512` (keep ~10% padding inside).
- Shapes: `path`, `circle`, `rect`, `polygon`, `line` with round caps. Integer or 1-decimal coordinates. No `<image>`, no external refs, no filters/blur/shadow.
- Text: `<text>` with `font-family="'Sora', 'Segoe UI', Arial, sans-serif"`, `font-weight`, explicit `letter-spacing`, `text-anchor` + `dominant-baseline` only if verified visually. Exact brand spelling.
- Standalone editable `.svg` files embed the font so they look right when opened in a browser:
  `<style>@import url('https://fonts.googleapis.com/css2?family=Sora:wght@700&amp;display=block');</style>`
  In `.svg` files every `&` in a URL must be `&amp;` (a raw `&` makes the file invalid XML: browsers and `svg_audit.py` refuse it). Inline SVG inside the HTML templates may use a plain `&`.
  plus a comment at top: `<!-- Font: Sora 700 — https://fonts.google.com/specimen/Sora -->`.
- Colors as hex fills. Keep `id`s unique per file (prefix with concept number, e.g. `c1-grad`) since multiple SVGs are inlined in one page.
- Dark variant = same geometry, colors swapped for dark backgrounds (never just invert blindly — check the accent still pops).
- Mono variant = one ink color (#000 in the file). Don't blindly recolor every fill: inner details that sat on a colored shape must become cut-outs (`<mask>` or `fill-rule="evenodd"` path) or the paper color, otherwise they vanish. Check it in the brand sheet.

## 7. Self-QA checklist (Step 6 and every round)
Read the screenshot PNG and check:
- [ ] Brand name spelled exactly as in the brief (letter by letter).
- [ ] Nothing clipped at the edges of the viewBox; text not overflowing.
- [ ] Icon and text vertically/optically centered; spacing between icon and text consistent.
- [ ] Correct Google Font actually rendered (not a fallback serif/Arial). If fallback → font query wrong; fix it.
- [ ] 16 px and 32 px icon still recognizable (shape, not mush).
- [ ] Dark variant clearly visible on the dark tile.
- [ ] 3 concepts are genuinely different directions, not color swaps.
- [ ] No resemblance to a famous brand mark.
- [ ] No concept matches an avoid-list brand on shape + color + font style together; no untwisted "overused" symbol.
- [ ] Each concept maps to one research opportunity and has its "Differs from avoid list by" comment.

**Test views** (the strip under each concept in `compare.png`):
- [ ] One colour: the silhouette still shows the idea; no inner detail vanishes (if it does → cut-out or simplify).
- [ ] Reversed: works white on dark; thin parts not too thin (reversed marks look bolder: thin them ~2-5% if needed).
- [ ] Squint: the overall shape is clear and balanced, not mush or a random blob.
- [ ] Mirror / 180°: no unintended shapes or meanings (symbols, letters, body parts, rude readings).
- [ ] 16/32 px: gaps and strokes big enough; if not, simplify or make a small-size icon cut.

**Craft pass** (where AI-drawn marks usually fall short; details in `references/visual-techniques.md` and `references/testing-checklist.md`):
- [ ] Letter test: every modified letter still reads as the intended letter at first glance (a K must not read as an h).
  Shapes that replace or sit beside live glyphs: never judge alignment from the compare sheet. Copy the lockup SVG (keeps its `@import`), add the real glyph, overlay the custom shape at 50 % opacity, zoom the viewBox and screenshot; match stem width, height, terminal shape and x-position. First confirm the zoom shows the named font (check a distinctive letter); a silent fallback gives wrong numbers.
- [ ] Junctions: where strokes meet there are no notches, slivers, lumps or accidental ink traps.
- [ ] Optical corrections: round/pointed forms overshoot ~1-3% so they don't look smaller; no bone effect on rounded joins; mark centred optically (slightly above geometric centre).
- [ ] Geometry: angles exact (0/15/30/45/60/90°), one stroke weight, one corner radius, few anchors.
- [ ] Literalness: if the concept is just the product drawn, push it further or drop it.
- [ ] Peer level: next to 3-4 well-known marks you know at the same size (in your head, never copied), would it look equally resolved?
- [ ] No red flag from §2.

## 8. Final kit layout
```
final/
  svg/
    logo-horizontal.svg          # editable, live <text>, font @import + comment
    logo-horizontal-dark.svg
    logo-stacked.svg
    logo-stacked-dark.svg
    logo-icon.svg
    logo-mono.svg                # one-color
    logo-horizontal-outlined.svg # only if Inkscape exists (text → paths)
    logo-stacked-outlined.svg    # only if Inkscape exists
  png/
    logo-horizontal-1024.png / -512 / -256      (transparent)
    logo-horizontal-dark-1024.png               (transparent, for dark bg)
    logo-horizontal-on-white-1024.png           (#FFFFFF bg)
    logo-stacked-1024.png
    logo-icon-1024.png / -512 / -256            (transparent)
  favicon/                       # from craft/export_variants.py --web-icons
    favicon.svg  favicon.ico  favicon-16/32/48.png  apple-touch-icon.png
    icon-192.png  icon-512.png  maskable-512.png  site.webmanifest  head-snippet.html
    logo-icon-black.svg  -white.svg  -mono-<hex>.svg  -app-icon.svg  -square.svg
  brand-sheet.html  brand-sheet.png
  FONTS.md
  README.md
```

### Export commands (from workspace root, Git Bash)
```bash
# render page per variant: copy templates/render.html → final/_render/<variant>.html, fill {{FONT_QUERY}} {{BG}} {{SVG}}
bash scripts/logo-builder/shot.sh final/_render/logo-horizontal.html final/png/logo-horizontal-1024.png 1024 320 transparent
bash scripts/logo-builder/shot.sh final/_render/logo-icon.html final/favicon/favicon-32.png 32 32 transparent
python scripts/logo-builder/make_ico.py "$(cygpath -w final/favicon/favicon.ico)" "$(cygpath -w final/favicon/favicon-16.png)" "$(cygpath -w final/favicon/favicon-32.png)" "$(cygpath -w final/favicon/favicon-48.png)"
```
- PNG height follows the viewBox ratio: height = round(width × vbH / vbW) (e.g. viewBox 570×156 → 1024×280).
- apple-touch-icon: use the icon on its brand background color (not transparent), ~12% padding.
- Delete `final/_render/` after export.

### Outlined SVG (only if `check_inkscape.sh` prints a path)
```bash
"<inkscape path>" final/svg/logo-horizontal.svg --export-text-to-path --export-plain-svg --export-filename=final/svg/logo-horizontal-outlined.svg
```
The font must be installed on Windows for Inkscape to outline it correctly — if the Google Font isn't installed, tell the user to install it first (link in FONTS.md) and skip. Never hand-draw letter paths.

### FONTS.md
```markdown
# Fonts — <Brand>
- **Logo font:** <Font Name> <weight> — https://fonts.google.com/specimen/<Font+Name> (free, SIL Open Font License)
- Install on Windows: download → unzip → right-click .ttf → Install for all users.
- The editable SVGs use live text: install this font before editing in Figma/Illustrator/Inkscape.
```

### README.md
List every file with one line of use ("website header", "social avatar", "browser tab"), the palette hex codes, the font, the originality verdict (from `originality.md`), which files were skipped and why, and: "Run a trademark search (e.g. USPTO TESS / WIPO Global Brand Database / local registry) before using this logo commercially."
