---
name: ui-design
description: Art-direct and build distinctive, anti-AI-slop UI for websites, web apps, desktop apps and mobile apps, starting from the whole project's main goal, including 3D (three.js / React Three Fiber) and motion (GSAP, Motion, Lenis). Use whenever the user asks to design, redesign, restyle or polish a website, landing page, portfolio, dashboard, SaaS app, desktop app (Electron, Tauri), mobile app (Expo, React Native, Flutter, PWA), app screens, onboarding or any UI section; wants a "premium", "award-level", "unique" or "not AI-looking" look; mentions 3D models, WebGL, scroll animation, hero animation, or design references; or gives assets/inspiration to turn into a site. Also use to review or QA an existing UI for design quality. Covers visual direction, design tokens, typography, color, layout, motion, 3D scenes, free CC0 asset sourcing, and screenshot-based verification with scripts/ui-design/verify.mjs.
---

# UI Design

Goal: a site or app that looks authored for *this* product and its main goal, not generated. The failure mode is the statistical average: the same fonts, palettes, card grids and fade-ups every model reaches for. Every step below exists to push a decision away from that average and then prove the result in screenshots.

Scripts live in `scripts/ui-design/` (run from the workspace root; first time on a new machine: `cd scripts/ui-design && npm install && npx playwright install chromium`).

## References (read when the step needs them)

| File | Read when |
|---|---|
| `references/anti-slop.md` | Always, before choosing directions and before final review. Tell clusters, craft floor, refusal list. |
| `references/apps.md` | The surface is a web app, dashboard, desktop or mobile app. Overrides the website-only sizes, adds app tell clusters, direction mocks and per-surface verify. |
| `references/motion.md` | Any animation, scroll effect or smooth scroll. |
| `references/3d.md` | Any WebGL / three.js / R3F scene. |
| `references/assets.md` | Need models, HDRIs, textures or photos, or the user gave assets. |

## Workflow

### 1. Brief (keep it short)
**Project goal first.** When there is an existing project or product (a folder, repo, vault note, or a name the user mentions), read it before any design decision, because the main goal decides what the most important screen is and what "premium" means for it:
- Look in: the vault note `Mugdho's 2nd Brain/01 Projects/<name>.md` (and `02 Clients/` if it's client work), the project's `CLAUDE.md` and `README`, `package.json` / `pubspec.yaml`, and the routes/screens/pages folder (names only; skim, don't read every file).
- Detect the **surface**: `electron` or `@tauri-apps` → desktop · `expo` / `react-native` → mobile · `pubspec.yaml` → Flutter · `*.xcodeproj` / `build.gradle` → native · Next/Vite with auth + app routes → web app · otherwise website. A product can have several (e.g. app + marketing site): design the one asked for, keep tokens shared.
- Write a **goal card** (5 lines, shown to the user): *Product job* (one sentence) · *Primary user + context of use* (where, how often, device, language) · *Core loop* (the 3-6 steps they repeat) · *Hero screen* (where the loop happens) · *What must feel fast/trustworthy*.
- Everything after this derives from the card. For any app surface, read `references/apps.md` now.
- New website with no existing project: skip the scan and the card; the brief below is enough. New app with no project: write the card from the prompt and mark it assumed.

Then extract from the request, ask only what's missing and expensive to guess (one question max):
- **Subject & audience**: what is it, who must be convinced, what action.
- **Content**: real copy, real product shots, real numbers. Missing proof → labelled slots like `[Client logo]`, `[Testimonial: name, role]`. Never invent testimonials, stats, logos or awards.
- **Assets & references**: user files, URLs, inspiration. Open reference URLs with `playwright-cli` and screenshot them; describe what makes them work in concrete terms (type scale, density, motion), never copy layouts or brand.
- **Constraints**: stack (default React + Vite or Next.js), 3D yes/no, deadline, client brand rules.
- Check `projects/ui-design/variety-log.md` to see what the last projects used, so this one differs.
- Read `Mugdho's 2nd Brain/03 Knowledge/Skill Feed - UI Design.md` (Mugdho's curated patterns). Use items that fit this subject as candidate directions or moves, and open their Ref URLs with `playwright-cli` when a visual check matters. Never copy a layout. In the reply, say in one line `Feed applied: <items>` or `Feed: none fit`, and add 1 to `used` on each applied item.

### 2. Visual thesis
Write 2-3 sentences: what *world* the subject lives in and what the page (or app) should feel like to touch. For apps, also say how it should feel on the 50th use, from the goal card's context of use. Derive it from the subject (materials, era, place, craft, the product's own UI), not from "modern, clean, premium". Example: "A coffee roaster from Rajshahi: kiln heat, burlap, hand-stamped sacks. Dense warm type, roasted-brown darks, one stamped mark that moves like ink pressing."

### 3. Four directions → user picks one
Propose 4 genuinely different directions as a table:

| # | Name | Background | Accent | Display / text type | Signature move | Why it fits |
|---|---|---|---|---|---|---|

- Hex values, real font names (Google Fonts / Fontshare / user-supplied), one bold signature move each (an oversized type lockup, a 3D object, a scroll-pinned sequence, an unusual grid).
- At least one direction should feel uncomfortable-but-right. Run each against the tell clusters in `anti-slop.md`; replace any direction that lands in one.
- Light vs dark is a mode of a direction, decided by subject and usage context, not by "tech = dark".
- **Apps**: the signature move lives on the hero screen. Render each direction as a hero-screen mock and screenshot it with `mockshot.mjs` so the user picks from images (`apps.md` §7). Check directions against the app tell clusters there too. Follow platform conventions for navigation; be distinctive in type, color, the hero screen and motion.
- **Fast mode**: if the user says "just pick", "quick demo" or similar, choose the strongest direction yourself, state it in one line, and continue (apps: one hero-screen mock, not 4).

### 4. Token plan
Before any component, write the tokens as CSS variables (or Tailwind theme) in one file:
- **Color**: 4-6 hexes (bg, surface, text, muted, accent, optional second accent) + the same set for the other mode if both are needed. Check text/bg contrast ≥ 4.5:1 (large text ≥ 3:1).
- **Type**: max 2 families (+ optional mono only if the subject is technical). Roles: display, heading, body, label with sizes on a ratio (e.g. 1.25-1.333) using `clamp()`. Body 16-20px, measure 65-75ch, display ≤ 6rem, tracking not below -0.04em. Apps use the per-surface sizes in `apps.md` instead (desktop 13-14px, iOS 17pt, Android 14-16sp, tighter ratio, fixed sizes).
- **Semantic** (apps): success, warning, danger, info, plus selected/live state, in both modes.
- **Space**: 4pt scale. **Radius**: 2-3 values tied to hierarchy (not one radius everywhere). **Motion**: 2-3 durations + easing curves (see `motion.md`).
- Theme the browser surfaces: `::selection`, `caret-color`, scrollbar, `:focus-visible` ring, `<meta name="theme-color">`.

### 5. Build
- **Apps**: build the hero screen first with its full core-loop states (idle → active → processing → done → error → empty), then navigation, then secondary screens. Platform/layout rules in `apps.md`.
- **Websites**: section order follows the visitor's questions (what is it → why believe it → how it works → what it costs → act), not a template (hero → logos → 3 features → testimonials → CTA).
- Build the **signature move first** and get it right; it carries the page. Everything else stays quieter so it can.
- Layout: use the grid deliberately; vary section rhythm (density, alignment, scale). Avoid same-size card rows unless content is genuinely parallel.
- Every interactive element has hover (only under `@media (hover:hover)`), focus-visible, active and disabled states; forms have error and loading states.
- Images: real `width`/`height`, `loading="lazy"` below the fold, modern formats.
- Motion → `motion.md`. 3D → `3d.md`. Assets → `assets.md` (credit everything in `CREDITS.md`).
- **Remove one accessory** before calling the build done: delete the decoration that adds least.

### 6. Verify (non-negotiable)
Run the dev server, then:

```bash
node scripts/ui-design/verify.mjs http://localhost:5173
# options: --widths 390,768,1440  --themes light,dark  --no-impeccable  --lighthouse
```

Apps: pick the URL and widths for the surface from `apps.md` §8 (desktop renderer `--widths 960,1280,1600`, Expo web `--widths 360,390,430`; native-only → `mockshot.mjs` on HTML mocks).

It screenshots 390/768/1440 (or the given widths) in light and dark plus a reduced-motion pass, and checks overflow, missing viewport meta, fonts that never loaded, console/page errors, failed requests, WebGL context failures, axe a11y, 12 AI-tell heuristics and the impeccable detector. Output: `projects/ui-design/verify/<host>-<time>/report.md`.

- **FAIL** items must be fixed. **WARN** items: fix, or keep with a one-line reason tied to the visual thesis.
- **Open the screenshots with Read and look at them** before saying anything about how the page looks. The report can't see composition, hierarchy or taste; you can. Check the fold at 390 and 1440 first.
- Headless Chrome renders WebGL in software (SwiftShader): it proves the scene renders, not that it's fast. For FPS, open the page headed in the user's Brave (`bash scripts/playwright/brave-attach.sh`, then `playwright-cli -s=mybrave`) and read the frame rate.
- Self-critique with the rubric: design quality, originality, craft, functionality, each 1-10 (first two count double). Pass = average ≥ 8 and nothing under 7. For each score under 8, write the fix as exact values ("hero h1 7rem → 5.5rem, tracking -0.05em → -0.03em"), apply, re-verify.
- **Budget: 3 verify rounds.** If it still fails after 3, stop and show the user the screenshots, scores and what's blocking.
- **Fresh eyes**: once your own check passes, spawn the `design-critic` agent with the URL, visual thesis, chosen direction, audience and pass number (for apps also: the surface, the goal card, the hero screen route and the widths). It returns PASS/REVISE with exact fixes. Apply them and call it once more if REVISE (max 2 critic passes), then hand over with its final scores. Skip it for fast-mode demos unless the user asks.

### 7. Hand over
- Report in 3-5 lines: goal card's product job (one line), chosen direction, the signature move, verify status (PASS/FAIL + remaining WARNs with reasons), report path, anything untested (e.g. "FPS not measured headed").
- Append one line to `projects/ui-design/variety-log.md`: `YYYY-MM-DD | project | bg/accent hex | fonts | signature move`.

## Reviewing an existing UI
When asked to review/critique rather than build: run `verify.mjs` on the URL, open the screenshots, score with the rubric above, and return the top issues ranked by impact, each with an exact fix. Don't rewrite unless asked.
