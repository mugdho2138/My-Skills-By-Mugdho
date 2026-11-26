---
name: logo-builder
description: Use when someone asks to make a logo, design an original logo from files, a website or a Google Drive link, research a niche before designing a logo, or create a brand logo kit (SVG, PNG, favicon), e.g. "make a logo for this", "design a logo from these files", "logo banao".
argument-hint: <files | folder | url | drive link | brief> [name: <brand>] [style: <hint>]
disable-model-invocation: true
---

# Logo Builder

Read brand sources → research the niche (3 Opus agents) → design 3 original SVG concepts → user picks and revises → originality check (1 Opus agent) → export a full logo kit. Claude writes the SVG by hand. No AI image APIs, no installs.

Request: $ARGUMENTS

## Hard rules
- **No installs.** No pip/npm/winget/converters. PNG rendering = Windows built-in Edge via `scripts/logo-builder/shot.sh`; audit + web icons = stdlib Python in `scripts/logo-builder/craft/` (run with `python`, not `python3`).
- **No paid APIs.** No image-generation models.
- **Original only.** Research is for avoidance and ideas, never for copying. Never recreate or closely echo a known logo, never download/scrape competitor logo files. Every concept states "Differs from avoid list by: ...". Remind the user to run a trademark search before commercial use (the originality check is not legal clearance).
- **Letterforms (hybrid rule).** The **symbol / monogram** may build letters as paths (constructed from geometry, `references/typography.md` + `svg-construction.md`), and every such letter must pass the letter test (§7). The **brand name** stays live `<text>` with a Google Font, tuned (weight, letter-spacing, case) so it is not a default stock setting. Outlined (text → path) copies only via Inkscape CLI; if Inkscape is missing, skip and say so.
- **Never overwrite** an existing brand folder; use `<slug>-v2`, `-v3`, ...
- **Never pick or finalise for the user.** Show the options and wait. Export (Step 10) only after an explicit pick (`final N`, "perfect", "approved"). A "My pick" line is fine as one-line opinion, never as an action.
- All files live in the brand folder. Reply in English (Bangla only if asked, pure Bangla script); file contents in English.

## Paths
- Skill files: `.claude/skills/logo-builder/` → `reference.md` (§1 brief, §2 design rules + red flags, §2b research prompts, §2c originality check, §3-6 directions/color/fonts/SVG, §7 QA + craft pass, §8 kit layout), `templates/compare.html`, `templates/render.html`, `templates/brand-sheet.html`.
- Craft references (from kaankiziltug/logo-design-skill, MIT, see `references/CREDITS.md`): `references/mark-types.md` (pick mark types), `svg-construction.md` (clean geometric SVG recipes), `visual-techniques.md` (grids, optical corrections, negative space), `testing-checklist.md`, `typography.md`, `color.md`, `principles.md`, `critique.md`.
- Agent: `deep-researcher` (`.claude/agents/deep-researcher.md`, Opus, read-only, returns sourced findings).
- Scripts: `scripts/logo-builder/shot.sh` (HTML → PNG), `bbox.sh` (measure real SVG bounds → viewBox), `downscale_png.py` (used by shot.sh), `make_ico.py`, `check_inkscape.sh`.
- Craft scripts (kaankiziltug, MIT, no logo library): `scripts/logo-builder/craft/svg_audit.py` (near-miss angles, tiny details, colours, centring, complexity → score /100), `export_variants.py` (black/white/mono/app-icon SVGs + `--web-icons` set), `render_png.py`, `preview_sheet.py`, `presentation_board.py`. They show SVGs as images, so **live Google-Font text falls back to a system font in them**: use them on icon/mark files (paths only); anything with the brand name goes through `templates/*.html` + `shot.sh`.
- Output: `projects/logo-builder/<brand-slug>/` → `brief.md`, `research.md`, `concepts/`, `rounds/round-N/`, `originality.md`, `final/`.

## Step 1: Read the sources
Parse `$ARGUMENTS`: sources + optional `name:` and `style:`.
- **Local file:** Read it. PDF → Read with `pages`. `.docx` → `python -c "import zipfile,re,sys; x=zipfile.ZipFile(sys.argv[1]).read('word/document.xml').decode('utf8'); print(re.sub(r'<[^>]+>',' ',x))" "<path>"`. Images (existing logo/screenshots) → Read to see them.
- **Folder:** Glob it; read CLAUDE.md, README, brand/about/pitch docs, `*.md`, `*.pdf`, `*.docx`, images named logo/brand. Skip code, node_modules, lockfiles. Max ~15 files.
- **Website URL:** WebFetch the homepage (+ about page if linked) asking for: brand name, tagline, what they sell, audience, tone, colors (hex from CSS if visible), fonts.
- **Google Drive link:** use the Google Drive connector (`get_file_metadata`, `read_file_content`; for a folder, `search_files` with the folder id as parent). Load its tools via ToolSearch first.
- **Plain text brief:** use it directly.

## Step 2: Write the brief
1. Make the slug from the brand name (lowercase, hyphens). If `projects/logo-builder/<slug>/` exists → use `<slug>-v2` (then `-v3` ...).
2. Write `brief.md` using the template in `reference.md` §1.
3. **If the brand name, the goal/what-they-do, or the target market is missing or contradictory:** ask ONE AskUserQuestion before researching. Otherwise continue without asking.

## Step 3: Deep research (3 Opus agents, parallel)
1. If `projects/design-studio/<slug>*/research.md` exists for the same brand, read it first and add its avoid list to the shared prompt header as "Already known competitors" (agents then look for others).
2. Spawn 3 agents in ONE message with `subagent_type: "deep-researcher"`, one angle each, using the exact prompts in `reference.md` §2b:
   - (a) competitor logo landscape → **avoid list** (8-12 real same-niche brands: mark type, shape/symbol, colors, font style) + shared clichés
   - (b) logo trends for this industry: fresh vs overused / AI-generic marks
   - (c) symbolism + audience: ownable metaphors, color/culture meaning in the target market, small-size legibility
3. Merge their outputs yourself into `research.md` (template in `reference.md` §2b): Avoid list (table), Overused symbols & colors, Ownable idea opportunities (5-8), Color & culture notes, Sources (all links kept). If an agent failed, say so in `research.md` and continue with what you have.
4. Research runs once per brand folder; revision rounds never re-run it.

## Step 4: Design 3 concepts
Read `reference.md` §2-6, `research.md`, `references/mark-types.md` and `references/svg-construction.md`.
1. **Longlist:** write 8-12 one-sentence concepts across at least 3 mark types (`mark-types.md`), each built on one **opportunity** from `research.md` with an ownable twist. A sentence that could describe a competitor's logo is not a concept. Save them in `concepts/longlist.md`.
2. **Score** each 1-5 on idea clarity, distinction, simplicity, relevance, 16 px strength; pick the **3 strongest and most different** (combination mark, monogram, wordmark/emblem unless `style:` narrows it). Keep the scores in `longlist.md`.
3. **Construct before drawing:** for each of the 3, write the construction in words first (grid unit, primitives, radii, exact angles 0/15/30/45/60/90°, where the negative space is) in `longlist.md`.
4. **Black first:** draw the mark in solid black on white, check it in the Step 6 shot, and only then add colour. Use few anchors, arcs for round forms, one stroke weight, one corner radius, real holes (`fill-rule="evenodd"`).

Each concept must not match any avoid-list brand on shape + color + font style together, nor use an "overused" symbol untwisted. For each concept write to `concepts/`:
- `concept-N.svg` — horizontal lockup (light backgrounds), standalone file with font `@import` + font comment + `<!-- Differs from avoid list by: ... -->`.
- `concept-N-dark.svg` — same geometry for dark backgrounds.
- `concept-N-icon.svg` — the mark alone (square viewBox) for the small-size tiles.
Note name, direction, font, hex colors, one-line rationale, and one-line "why original" per concept (used in the compare sheet and chat).

**Audit the marks:** `python scripts/logo-builder/craft/svg_audit.py concepts/concept-*-icon.svg`. Fix every FAIL and WARN (near-miss angle, tiny detail, off-centre, too many anchors/colours) or note in one line why it's intentional; aim for 85+/100. Lockups get a `live-text` FAIL by design (hybrid rule): ignore that one only.

**Fit the viewBox (never guess text widths):** write each lockup with a generous viewBox first, then run
`bash scripts/logo-builder/bbox.sh <file.svg> 16` → it loads the real font in Edge and prints `VIEWBOX "x y w h"`. Put that viewBox in the light + dark files (same geometry). Do the same for every final variant in Step 10.

## Step 5: Build the compare sheet
Copy `templates/compare.html` → `concepts/compare.html`. Fill `{{BRAND}}`, `{{ROUND_LABEL}}` = `Concepts`, `{{FONT_QUERY}}` (all concept fonts), `{{CARDS}}` (one CARD block per concept, as documented in the template comment; inline the SVG markup without width/height attributes).

## Step 6: Screenshot it
```bash
bash scripts/logo-builder/shot.sh projects/logo-builder/<slug>/concepts/compare.html projects/logo-builder/<slug>/concepts/compare.png 1600 <220 + 640 × concepts>
```
Edge headless, ~5 s per shot. If it prints ERROR, re-run once; if it fails again, stop and report the error.

## Step 7: Self-QA, then show
Read `compare.png` and run the checklist in `reference.md` §7: the basics (spelling, clipping, centering, real font rendered, dark contrast, 3 different directions, avoid-list check, no famous-brand lookalike), the **test views** (16/32 px, one-colour, reversed, squint, mirror/180°) and the **craft pass** (letter test, junctions, optical corrections, literalness, red flags from §2). Fix SVGs → rebuild → re-shoot. Do at least 2 passes and at most 4; if something still fails, mention it. Never say a check passed if you did not look at it in a screenshot.

Then show in chat, short:
- path to `compare.png` (and Read it so it shows inline)
- research in 2-3 lines: what competitors mostly look like, the clichés we avoided
- per concept: number, name, font, colors, one-line idea, why original
- **My pick:** concept N + 1-line reason.
- "Reply with a number + feedback (e.g. `2, bolder icon, navy`), or `final 2` to export the kit." Then stop and wait.

## Step 8: Pick and revise (unlimited rounds)
- Each round N: save to `rounds/round-N/` (`logo.svg`, `logo-dark.svg`, `logo-icon.svg`, `compare.html`, `compare.png`). A round can show 1 refined logo or 2-3 variations of it (same compare template, `{{ROUND_LABEL}}` = `Round N`).
- Apply the feedback exactly; don't change things the user didn't mention. If the feedback pushes the logo toward an avoid-list brand, say so in one line and offer an alternative.
- Self-QA (Step 7) every round, then show the PNG + what changed.
- **After every 3rd round** (3, 6, 9...) add a short summary: what changed so far, what's still open, suggestion for next step.
- The user can mix concepts ("1 er icon + 3 er font") — do it.

## Step 9: Originality check (1 Opus agent)
When the user says final / done / approve (or `final N`), before exporting:
1. Spawn 1 `deep-researcher` with the prompt in `reference.md` §2c (describe the chosen mark in words: construction, shapes, colors, font, layout).
2. Write `originality.md` from the §2c template: verdict `clear | minor risk | high risk`, closest matches with links, what differs.
3. `clear` → go to Step 10. `minor risk` → mention it in 1-2 lines and go to Step 10. `high risk` → show the matches, propose 1-2 concrete tweaks, and AskUserQuestion: tweak first (new round) / export anyway. Do exactly that.
4. If the user later revises after the check, re-run it only if the mark's shape changed (color/font-only changes don't need it).

## Step 10: Final kit
Build `final/` exactly as in `reference.md` §8:
1. SVGs in `final/svg/`: horizontal, horizontal-dark, stacked, stacked-dark, icon, mono — all editable with live `<text>`, font `@import` and font comment.
2. Run `bash scripts/logo-builder/check_inkscape.sh`. If it prints a path → make `-outlined.svg` versions with `--export-text-to-path` (font must be installed on Windows). If `MISSING` → skip outlined files and tell the user: "Inkscape is not installed, so I skipped the outlined SVGs. Install it and I will add them."
3. Render pages: for each variant copy `templates/render.html` → `final/_render/<variant>.html` (fill `{{FONT_QUERY}}`, `{{BG}}`, `{{SVG}}`), then `shot.sh` each PNG size from §8 (transparent unless the file name says on-white / apple-touch).
4. Favicons + web icons (from the paths-only icon): `python scripts/logo-builder/craft/export_variants.py final/svg/logo-icon.svg --title "<Brand> logo" --mono "<primary hex>" --icon-bg "<brand bg hex>" --web-icons --out-dir final/favicon` → favicon.svg/.ico, favicon-16/32/48, apple-touch-icon, icon-192, icon-512, maskable-512, site.webmanifest, head-snippet.html, plus black/white/mono/app-icon SVGs. If the icon has fine detail, draw a simplified `logo-icon-small.svg` and add `--favicon-source final/svg/logo-icon-small.svg`. Then run `svg_audit.py` on every paths-only SVG in `final/` and fix any FAIL.
5. Brand sheet: fill `templates/brand-sheet.html` → `final/brand-sheet.html`, shot at 1600×1700 → `brand-sheet.png`. Read it and QA.
6. Write `final/FONTS.md` and `final/README.md` (§8 templates; README includes the originality verdict). Delete `final/_render/`.
7. Verify: list `final/` recursively, every PNG non-empty, Read 2-3 PNGs (1024 logo, favicon-32, brand sheet).

## Step 11: Report
Short: folder path, file tree of `final/`, palette + font, originality verdict, anything skipped and why (e.g. outlined SVG), the trademark-search reminder, and the next step: "Next: `ui-design` / `web-builder` can take the palette and feel from this logo."

## Notes
- Skill runs in the main conversation (not `context: fork`) because it spawns subagents and is conversational.
- Cost: 3 Opus research agents per new brand folder + 1 Opus originality agent at final (re-run only if the mark's shape changes). Revision rounds add no agents.
- Fonts: Google Fonts only (free + download link for the kit). Edge needs internet to load them; if fonts fall back in screenshots, check the `FONT_QUERY` spelling first.
- `shot.sh` renders outputs under 512 px at k× size then box-downscales, so small-size pages must size the SVG with `100vw/100vh` (render.html already does).
- If the user gives an existing logo to refresh, keep its recognizable core (shape or color) unless told otherwise; research still runs so the refresh stands apart from competitors.
- Recommended pipeline: logo-builder → ui-design (keeps the logo core colors) → web-builder.
- Don't touch other projects' files, `.env`, or any backend. Don't publish anything online.
