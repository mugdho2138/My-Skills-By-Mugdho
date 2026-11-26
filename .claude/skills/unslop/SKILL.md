---
name: unslop
description: Audits and fixes existing AI-looking, vibe-coded UI on every surface (websites, landing pages, SaaS apps, dashboards, admin panels, portfolios, desktop apps in Electron/Tauri, mobile apps in Expo/React Native/Flutter/SwiftUI/Compose, PWAs) so it reads as deliberately designed. Finds the tells (purple gradients, glows, gradient text, emoji labels, "New ✨" badges, glossy blobs, tracked caps, pulsing elements, uneven spacing, hype copy, invented proof) with a researched, scored tell catalog, a static scanner and Playwright screenshots, sets a direction from the product, then fixes in nine ordered passes and verifies. Use when the user says unslop, deslop, anti-slop, "looks AI-made / generic / templated / vibe-coded", or asks to audit, polish or clean up an existing screen, app or live URL. New UI from scratch belongs to ui-design / web-builder; run /unslop audit on their output.
argument-hint: "[audit | unslop | build | research] [path | url | brief]"
---

# Unslop

Request: $ARGUMENTS

## The idea

A tell is a default nobody overrode: the framework's purple, the kit's radius, the template's section order, the model's favourite words. **The fix is never "remove AI things".** Find each default, decide on purpose, and add what a person would have added: real content, a point of view, one signature. Features, content and section order stay.

Removal alone gives a flat, empty page, so every strip pass is followed by an add pass. Richness is a budget: **keep the chrome quiet and spend the richness on one or two moments of content** (the product view, the main chart, one object from the subject's world). The run ends with a screen only this product could have.

**Done means**
- Score ≤15 ([scoring.md](references/scoring.md)), no X-weight hit, no second-order default (catalog §10).
- AA contrast, no horizontal scroll at 390px, states on every interactive and data region.
- Nothing invented: no metric, quote, logo or name that wasn't supplied.
- Every visual claim backed by a screenshot you opened.

## Commands

| Command | Does | Writes |
|---|---|---|
| `/unslop audit <path\|url>` | Steps 0-3 + report. Read-only on code. | `.unslop/before/`, `report.md` |
| `/unslop <path\|url>` (default) | Steps 0-7 | `.unslop/before/`, `after/`, `report.md`, `DESIGN.md`, code edits |
| `/unslop build <brief>` | Hands the build to **ui-design** (+ **web-builder** for a full site) with this skill's rules as constraints, then runs `audit` on the result | per those skills + `.unslop/report.md` |
| `/unslop research [topic]` | Grow the catalog from new sources ([research-protocol.md](references/research-protocol.md)) | dated notes, catalog edits after you confirm |

The first word of `$ARGUMENTS` is the mode if it matches; the rest is the target. No target → ask once for a folder or URL.

**Where it sits:** after `ui-design` / `web-builder` / `design-critic`, run `/unslop audit` on their output as the slop gate (they don't call it themselves). Standalone on any existing UI.

## Hard rules

- **The brief wins.** A real brand, client rule or DESIGN.md decision beats any catalog row. Note it as "kept on purpose". A violet-to-blue gradient, sparkle or glow is slop even in a logo, unless the user says it is brand.
- **Never pick the direction for the user.** Show the audit + direction options and wait (Step 4b). Skip the wait only when the user said "just do it".
- **Never invent proof.** No metrics, testimonials, logos, user counts, ratings or names. Use a labelled slot: `[metric: weekly active teams, needs real number + period]`.
- **Never rename the product** or change what it does. Placeholder content that means nothing may become content that does.
- **Never name THE replacement.** No stock font or hex list from this skill; derive values from the subject and write them in the project's DESIGN.md.
- **Never replace removed decoration with new decoration**, and never swap one trend for the next (glass, grain, neon, bento, cream + terracotta + serif, acid-on-black).
- **Never claim a visual check passed without opening the screenshot** with Read. Log each opened PNG.
- **Paid image generation:** show the exact prompt and ask first. Keys only from `.env`. No tool → a correctly sized slot with the prompt in it.
- Read-only on competitors and references: describe them in words, never copy tokens, layout, text or assets.
- Use the **playwright-cli** skill for screenshots. Never install a duplicate skill or a paid API.
- Visual and copy layers only. Don't touch backend, data, auth or env files unless asked.
- Budgets: max 3 verify rounds. Same failure twice → stop and report it.

## Paths (relative to the workspace root)

- Skill: `.claude/skills/unslop/` (`SKILL.md`, `references/*.md`).
- Scripts: `scripts/unslop/scan_tells.py` (static tell scanner for web files and native `.dart .swift .kt .xml`, `--fail-on=P1` for a stricter gate), `scripts/unslop/probe_render.mjs` (computed-style probe, `--surface=web|desktop|mobile` picks the widths and the target rule; web = 1440 + 390: transition all, font-size count, centred text, radii, shadow alpha, 4px grid, touch targets, headings, measure), `scripts/unslop/fixtures/` (web slop/fixed pair + `slop-flutter.dart`, `slop-swiftui.swift` = regression tests), `scripts/unslop/grab_page.mjs` (live page → editable HTML + screenshot; reuses the Playwright in `scripts/ui-design/node_modules`).
- Local project output: `<project>/.unslop/before/`, `after/`, `report.md`, `status.md` (resume); decisions in `<project>/DESIGN.md`. Add `.unslop/` to `.gitignore` if the user agrees.
- URL-only or screenshot-only targets: `projects/unslop/<slug>/` (same `.unslop/` layout inside).
- Mirror check: earlier `*/.unslop/report.md` Direction lines.

## Step 0: Pre-flight and mode

1. Resume from `.unslop/status.md` if it exists.
2. Tools: `playwright-cli --version`, `rg --version`. No playwright-cli → code half only, every render check marked UNTESTED.
3. **Get the screen.**
   - Local code: find the files that render it; serve over http (playwright blocks `file://`).
   - Live URL, no code: `node scripts/unslop/grab_page.mjs <url> projects/unslop/<slug> [--dark|--light]`. Render the saved `original.html`, compare it with `original.live.png`, and note what didn't survive (script-drawn animation, lazy content) in the audit. Edit a copy.
   - Screenshot only: rebuild it as one static HTML file, matching closely, and treat that as the original.
   - Native app (Flutter, SwiftUI, Compose) or any surface that cannot be served: follow [surfaces.md](references/surfaces.md) §2 (user screenshots, else a static mock; real build marked UNTESTED).
   - URL/screenshot runs end as redesigned code to hand to whoever owns the site. Say that in the report.
4. **Detect the surface** per [surfaces.md](references/surfaces.md) §1: web, desktop, mobile or native. It sets the viewports, the `--surface` flag, the size numbers and the platform tells. Write it in Context.
5. **Classify each screen** (the mode decides which rules apply):

| Mode | Surfaces | Wants | Read |
|---|---|---|---|
| **O**perate | app, dashboard, admin, tool, settings | density, calm, speed, states | [app-screens.md](references/app-screens.md), [case-study-dashboard.md](references/case-study-dashboard.md) |
| **P**ersuade | landing, marketing, pricing | one argument, real proof, one action | [pages.md](references/pages.md) |
| **E**xperience | portfolio, brand, campaign | a point of view, one signature moment | [portfolio.md](references/portfolio.md) |
| **R**ead | docs, blog, changelog | measure, rhythm, navigation | [typography.md](references/typography.md) |

## Step 1: Context and truth

Read the framework, CSS method, component kit, existing DESIGN.md / theme / CLAUDE.md, brand assets, real copy and data. Write **Context** in `report.md` (8 lines max): product · audience · usage scene · surface + mode per screen · brand constraints · what is real · what must not change. Unverifiable proof becomes a slot; bio facts (years, city, client count) count as proof. A slot visible on a public page reads as an editor note ("Before launch: add…").

## Step 2: BEFORE shots

Follow [playwright-loop.md](references/playwright-loop.md): 1440×900, 768×1024, 390×844, plus a full-page 1440 shot (desktop apps: 1600, 1280, 960; mobile: 430, 390, 360; native: the supplied or mocked screens, light and dark). Save to `.unslop/before/<screen>-<width>.png`. **Open every PNG**, one honest line each. Operate screens: shoot empty / loading / error states if a switch exists; none = finding ST1.

## Step 3: Audit

1. **Code scan:** `python -X utf8 scripts/unslop/scan_tells.py <file|folder>` (exit 1 on an X hit or score >15), then `node scripts/unslop/probe_render.mjs <url|html-file> [--surface=web|desktop|mobile]` for the computed-style tells (score each probe ID once, using its catalog weight, unless the scan already counted it; `HEAD` is an a11y note and is not scored), then [scan-patterns.md](references/scan-patterns.md) for what it misses. Every hit is a suspect until you open the line.
2. **Catalog walk:** [tells-catalog.md](references/tells-catalog.md) section by section against the screenshots, respecting the mode column and the low-signal list.
3. **Four looks** at 1440, one line each: **Squint** (one first thing, then a second?), **Silhouette** (stock section sequence?), **Swap** (competitor's logo still fits?), **Signature** (what only this product has?).
4. **Score** in the [scoring.md](references/scoring.md) format: `ID · sev · weight · tag(code|render|inferred) · where · note`, sum, band, signatures (≥3 co-occurring tells), the 12 critique answers. Look up every ID before writing its line.
5. **Slop level** (decides the rest of the run):
   - **Heavy** (tells across colour, type, icons and copy; band 56+): full run with 2-3 directions.
   - **Light** (mostly designed, a few tells): **polish mode**. Fix only what the audit found, take the direction from the existing brand, keep palette, type, layout and visual. Bigger ideas go in the report as suggestions.
   - **None:** say so plainly, suggest 2-3 refinements with exact values, apply only if the user agrees, then stop. Never change a good screen just to make it different.
6. `audit` mode stops here: write the report (Step 7 format, no AFTER), update `status.md`.

## Step 4: Direction

Derive it from what the product does and who it is for, never from what is trending.

1. **Inventory 8-12 things from the subject's world:** materials, tools, places, documents, signage, insider words, the objects on their desk. Things, not adjectives.
2. **Write each direction as six lines:**
   - **Product:** what it does and for whom, one plain sentence.
   - **Lane:** one sentence a person could argue with ("a ledger, not a cockpit").
   - **Character:** 2-3 concrete words. Banned: clean, modern, sleek, minimal, premium.
   - **World:** the place or material it belongs to. Sets the neutral tint, the accent and the imagery.
   - **Moments:** the 1-2 places that get rich colour, material and detail, picked from what the product shows.
   - **Signature:** one small detail only this product would have, used consistently. One, not five.
   - **Concept test:** each direction also names one concrete idea from the product's world (a running app as an athletics track, a sleep app as a village going to sleep, a plant app as paper cut-outs, an Italian-learning app as Neapolitan playing cards). That idea must visibly drive type, layout, colour, illustration and motion. If it only changes the colours, it is a theme, not a concept: rewrite it. Never commit to the first idea; compare at least three before one is chosen.
3. **Heavy slop:** 2-3 directions that differ in at least 3 of ground and ink, type character, macrostructure, signature. **Light slop:** one direction from the existing brand.
4. **Second-order check:** does it match cream + terracotta + serif, near-black + one acid accent, broadsheet, one accented word, 01/02/03, the last 3 report Direction lines, or a sibling from this run (SD10)? If yes, change the matching axis and say which.
5. After the user picks (Step 4b), write `DESIGN.md`: Scene · Lane · Tokens named by job (`--surface`, `--surface-raised`, `--ink`, `--ink-muted`, `--action`, `--signal-*`, `--rule`; spacing scale; type scale with ratio; radius by role; motion durations) · Type · Components · Do / Don't · Kept on purpose · Don't change.

## Step 4b: Decision round (stop and wait)

Before any edit, one AskUserQuestion call (max 4 questions; fold the rest into options), recommended option first:
- **Direction:** the 2-3 options, or the one polish direction to confirm.
- **Truth:** claims or numbers that may not be real; data that disagrees across pages.
- **Blocked by `keep:`:** tells only fixable by a change the brief forbids.
- **Product calls:** hiding data, removing a feature mention, keeping or toning a signature.

Wait for the answer. In `audit` mode they go under "Decisions needed". No more questions during the passes. If an image will be generated, start it right after the answer and keep working the early passes meanwhile.

## Step 5: Nine passes (always in this order)

Finish each pass across the whole screen before the next. When nearly every line changes, plan all passes, then write the new screen in one go with every pass applied. **Fix every finding of every weight in this run.** After pass 9, a **second-wave sweep**: re-run the scan and the catalog walk on the result and fix what newly shows (big tells hide small ones). Tailwind and plain-CSS recipes: [fix-pipeline.md](references/fix-pipeline.md).

1. **Spacing** ([spacing-layout.md](references/spacing-layout.md))
   - One scale on a 4px base; snap every gap, padding, inset and fixed height to it. Kill one-offs like `mt-[13px]`.
   - Same thing, same size: one row height, one gap, one card padding per group.
   - Tight inside a group, looser between groups; space above a heading ≥2× below.
   - Padding follows density: compact panels ~16, cards 20-24, page edges 24-32. Nav rows 32-36 tall, 2-4 apart. Measure the sidebar after the pass; it breaks most often.
2. **Colour and decoration** ([color.md](references/color.md))
   - Strip glows, gradient text, hue gradients, washes, blobs, neon borders, glass on static panels, tinted icon chips, coloured stripes, border + shadow pairs, card-in-card.
   - One tinted neutral ladder (ground → sunken → raised), three text roles. Apps keep surfaces near-neutral; the world shows in the accent and the moments. Landing pages may tint further.
   - One accent in the chrome, spent on the primary action and ≤1 recurring element. Real brand colour = the accent. Text on accent ≥4.5:1.
   - Borders are hairlines (ink at 6-10%). Dark depth = surface steps, not shadows. A gradient only as a small tone shift within one neutral.
   - Then **add**: the hue that belongs to the subject, rich only inside the moments.
3. **Icons** ([icons-imagery.md](references/icons-imagery.md))
   - One family, one stroke, one size (16 or 18px, 1.5 stroke), text-role colour, fixed icon box and gap.
   - Every icon does a job or goes. An entity emoji becomes a small colour dot reused everywhere that entity appears.
4. **Copy and proof** ([copy.md](references/copy.md))
   - Plain product names (no "AI", "PRO" or emoji). Greetings become context nouns (`October 2026`). Buttons name their action. Short labels (`Search`). No `!`, no trailing periods on short strings, no hype words.
   - Every delta names its baseline (`+12% vs last month`). Badges like `New ✨` go or become quiet text. Mock data looks real and adds up.
   - Proof sits next to its claim with a period, unit and source, or becomes a slot. AFTER copy only restates or cuts the input; new specifics become dashed slots; inferred behaviour goes under "Assumed, confirm".
5. **Type** ([typography.md](references/typography.md))
   - P/E surfaces get a face chosen from the subject; O may stay neutral on purpose. Keep a real brand font. One family + at most one partner with a job.
   - ≤5 sizes on a ratio, 2-3 doing the visible work. Weights 400/500, 600 rare. Hierarchy from position, ink tier and size, not weight.
   - Sentence case, no tracked caps, no italic emphasis, no negative tracking on small text. `tabular-nums`, one number format.
6. **Layout, alignment and structure** ([spacing-layout.md](references/spacing-layout.md), [pages.md](references/pages.md))
   - 2-3 shared left edges; icons, labels and numbers each in one column; optical alignment; column count follows item count.
   - Apps keep real proportions: full-viewport shell, 240-280 sidebar, fluid content capped ~1440-1600. Never shrink an app into a narrow centred column.
   - P/E/R pages: order sections by what the audience must believe before acting, break the stock waterfall, vary openings and seams, choose the nav and footer, ≤3 text styles above the fold, headline says what, for whom and why in ≤2 lines.
   - Hero: a scene or an asymmetric split (see [icons-imagery.md](references/icons-imagery.md)); centred stack only for a short hero with no visual. Long headlines left-aligned. One primary + at most one secondary action. First screen composed as a whole, no dead band; the next section peeks in.
   - Mobile: reading order, visual after the actions, dense previews simplified (not zoomed), nothing under 11px.
7. **Details and data** ([data-viz.md](references/data-viz.md))
   - Radius as a scale by role; nested radius = outer − padding (≥4). Not everything a pill.
   - Counts and meta → quiet mono text; shortcuts → keycaps; active state = small surface step + hairline.
   - One question per screen. One main chart, clearly biggest and drawn with care; anything else smaller and different in kind. One accent per chart. Chart type fits the question. Muted grid, direct labels, ticks above the max.
   - KPIs: one container split by dividers, or cards holding a label, a figure and a change with its baseline. No sparkline filler. Vary widths.
   - Logo = product name in the main face + a flat mark. The signature appears where it belongs and nowhere else.
8. **Visuals and assets** ([icons-imagery.md](references/icons-imagery.md))
   - Replace clip art, 3D blobs, orbs, robots, holo brains, fake screenshots and stock avatars with the real product, real work, a bespoke asset in the UI's own material, or a labelled slot.
   - The product view carries a moment (a rendered object on a figure, a rich chart). Operate screens rarely need generated images.
   - One photo treatment, reserved aspect ratios.
9. **Motion and states** ([motion.md](references/motion.md), [states-a11y.md](references/states-a11y.md))
   - Remove loops without a reason (`animate-pulse` on non-live things, shimmer, breathing glows, floating, parallax), `transition-all`, bouncy springs, `hover:scale` on cards.
   - Keep motion that explains a state change (O) or one signature moment (P/E). Name transitioned properties; never animate layout or big blurs. One easing curve; at most one load entrance. Reduced-motion fallback.
   - Hover (one step more contrast, no shift), visible focus, `:active`, `:disabled`; empty, loading, error, success for each data region. Theme `::selection`, scrollbars, caret, `color-scheme`. Content visible without JS.

**After the strip passes, add substance:** one signature from the inventory, real content in place of filler, a clear first, second and third read. A page that only got quieter has not been unslopped.

## Step 6: Verify (max 3 rounds)

1. AFTER shots, same viewports and names, to `.unslop/after/`. Open every one; one line per before/after pair.
2. Re-scan (`scan_tells.py` + `probe_render.mjs` + patterns). `scrollWidth ≤ innerWidth` at 390. Contrast of every text tier on every ground (≥4.5:1 body, ≥3:1 large text and UI edges). Hover and focus on the primary action and one nav item. **Truth cross-check (DA11):** dates, totals and percentages agree everywhere; state copy agrees across regions; chart ticks top the max at every width.
3. Served URL → also `node scripts/ui-design/verify.mjs <url>` (390/768/1440 light+dark, overflow, console, axe; other surfaces use the widths in [surfaces.md](references/surfaces.md) §2). Native: say in the report what was a mock and what was a real screenshot.
4. Re-score, never from memory. Run the [checklist](#checklist). Score >15, an X hit or a failed line → fix everything left, next round. A tell blocked only by `keep:` goes under "Blocked by keep" with the change it needs.
5. Stop at: score ≤15 with no X hit, or a round finds nothing new, or 3 rounds, or the same failure twice (report it).

**Fresh-eyes review** (client work, portfolio piece, or a score move >40): spawn `design-critic` on the served URL, or a general-purpose agent with: "Read `.claude/skills/unslop/references/tells-catalog.md` and `scoring.md`. Open every PNG in `<project>/.unslop/after/`. Without reading my report, list each tell as `ID · sev · weight · tag · where`, sum, band, signatures, 12 critique answers. Then read my report and list every place my score is lower than yours, with evidence. Read-only." Fix each disagreement or write why it stays.

## Step 7: Report and final message

`.unslop/report.md`: Context · Slop level · Direction (lane, chosen direction, macrostructure; one line each) · BEFORE score · Passes (what changed, file:line) · AFTER score · Screenshots opened · Kept on purpose · Blocked by keep · Decisions needed · Slots that need real data · Image prompts · NOT verified · Reviewer disagreements. Trust and clarity only, never promise conversion.

`report.md` also carries a **Type swaps** table, one row per text role changed: `role | before (face, size, weight) | after (face, size, weight) | why`. Example row: `balance figure | system sans 42 bold | new face 70 / 400 | the number is the hero`. Pull the before values from the probe or the CSS, never from memory. For a before/after image or video, put each row on the frame as a callout line pointing at its element.

Final chat message, short: **Changed** (files) · **Score** before → after, band · **Verified** · **NOT verified** · **Needs you** (slots, decisions). Update `status.md` to `done`.

## Checklist

- [ ] Direction confirmed by the user; every pass follows it
- [ ] Every spacing value on the scale; equal things equal
- [ ] Icons, labels and numbers each in one aligned column
- [ ] One tinted neutral ladder, three text roles, one accent with enough contrast
- [ ] No hue gradients, gradient text, glows, coloured shadows or blobs
- [ ] No emoji in the interface; one icon set, one size and stroke
- [ ] Weights 400-600, sentence case, no italic emphasis, no negative tracking on small text
- [ ] No `!`, no trailing periods on short strings, no greeting headline, no unverified claims
- [ ] Numbers in one format with tabular figures; they add up everywhere
- [ ] Nested radii add up
- [ ] Hero has a real visual or a product preview with a moment, never filler or a bare placeholder
- [ ] First screen composed as a whole; no overflow at 390
- [ ] No looping or bouncy motion, one easing curve, no animated layout properties
- [ ] States for every interactive and data region; visible focus
- [ ] Swap test: another product's name still fits? Push the copy, moments and signature harder

## Guardrails (what is NOT slop)

- Don't over-flag. A themed kit, a neutral grotesk on an internal tool, rounded corners, dark mode or a bento grid are not tells by themselves (low-signal list scores 0 alone).
- Don't flag what DESIGN.md explains or the brand mandates.
- Report defaults, never authorship. Never claim the work was made by AI.
- Operate tools get the same floor (states, a11y, truth) with a lower distinctiveness bar.
- Never copy the case study's numbers as rules. They were right for that dashboard.

## Failure table

| Symptom | Likely cause | Fix |
|---|---|---|
| Screenshot blank | `file://` blocked / server down | Serve over http ([playwright-loop.md](references/playwright-loop.md)) |
| Clean but still generic | Strip without add | Push moments + signature; re-run the swap test |
| Every run looks alike | Specimen fall-through (SD10) | Mirror check; change ground, face, macrostructure, signature |
| grab_page: Playwright missing | `scripts/ui-design` deps missing | `npm install` + `npx playwright install chromium` in `scripts/ui-design` |
| rg finds nothing on Tailwind | Runtime classes / CSS-in-JS | Rely on the computed-style probe and render checks |
| Scanner or probe edited | Regression risk | Run both on `scripts/unslop/fixtures/slop-saas.html` (expect exit 1) and `fixed-saas.html` (expect exit 0); scanner also on `slop-flutter.dart` and `slop-swiftui.swift` (expect exit 1) |
| Native app, nothing to render | No simulator output | Ask for screenshots, else build a static mock ([surfaces.md](references/surfaces.md) §2); mark native UNTESTED |
| Desktop probe flags tap targets | Wrong surface flag | Re-run with `--surface=desktop` (controls are 28-36px by design) |
| Same finding after a fix | Fixed a symptom | Fix the token or component that produces it |

## Reference index (read each when its trigger applies)

- Audit: [tells-catalog.md](references/tells-catalog.md), [scoring.md](references/scoring.md), [scan-patterns.md](references/scan-patterns.md)
- Passes: [fix-pipeline.md](references/fix-pipeline.md), [spacing-layout.md](references/spacing-layout.md), [color.md](references/color.md), [icons-imagery.md](references/icons-imagery.md) (also moments + hero scenes + image prompts), [copy.md](references/copy.md), [typography.md](references/typography.md), [data-viz.md](references/data-viz.md), [motion.md](references/motion.md), [states-a11y.md](references/states-a11y.md)
- Surfaces: [surfaces.md](references/surfaces.md) (web / desktop / mobile / native: detect, render route, numbers, platform tells, native code idioms, what can't be verified), [app-screens.md](references/app-screens.md), [case-study-dashboard.md](references/case-study-dashboard.md), [pages.md](references/pages.md), [portfolio.md](references/portfolio.md)
- Examples: `projects/unslop/gallery/<slug>/` (own before/after pairs + notes.md with the tell IDs; add one after each strong run, never gallery-site screenshots)
- Tools: [playwright-loop.md](references/playwright-loop.md), [research-protocol.md](references/research-protocol.md), [sources.md](references/sources.md)
