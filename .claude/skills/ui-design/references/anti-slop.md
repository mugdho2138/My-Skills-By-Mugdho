# Anti-slop reference

Contents: 1. Why bans don't work · 2. Tell clusters · 3. Refusal list · 4. Craft floor · 5. Tier 1 checks (verify.mjs)

## 1. Why bans don't work
Banning a font or color just moves the model to the *next* default (ban Inter → everyone gets Space Grotesk; ban purple → everyone gets acid green on black). So there is no whitelist here. Instead: derive every choice from the visual thesis, then check it against the clusters below. If a choice can't be justified by the subject in one sentence, it's a default; replace it.

## 2. Tell clusters (combinations that read as "AI made this")
A single item is fine when the subject earns it; the *cluster* is the tell.

| Cluster | Signature |
|---|---|
| **Anthropic editorial** | Cream/oat bg (~#F4F1EA) + high-contrast serif display + terracotta/clay accent (~#D97757) + generous whitespace |
| **Dark terminal-luxe** | Near-black bg (#0B0B0B / #111 / #0A0A0A) + one acid accent (lime #C6FF00, vermilion, electric blue) + mono labels + grain. Highest risk for dark "premium" briefs; dark is fine, this exact recipe isn't |
| **Broadsheet** | Hairline rules everywhere, column dividers, issue numbers, "Vol. 01", newspaper serif |
| **SaaS card kit** | Purple/violet → cyan gradients, glass cards, glow shadows, 3 same-size icon cards, hero-metric row ("10x faster · 99.9% uptime") |
| **Template chrome** | ALL-CAPS tracked eyebrow above every heading, middle dots (·) as separators, "WORD — fragment" headings, 01/02/03 section numbers, trailing → on every link, mono as costume |

Before presenting directions, check each against this table. Two or more matching traits → rework that direction.

## 3. Refusal list (don't ship these without a subject-specific reason)
- Same-size icon + heading + text cards in rows of 3/4
- Hero metric template (big number row as proof without real numbers)
- Eyebrow labels above headings (small uppercase tracked text)
- 01 / 02 / 03 numbering on non-sequential content
- Gradient text (`background-clip: text`)
- Decorative glassmorphism (blur on things that sit on nothing)
- Colored `border-left` > 1px as an accent stripe on cards/quotes
- Hard offset "neo-brutal" shadows used as decoration
- Monospace for non-code labels ("mono as costume")
- Emoji as icons; mixed icon libraries
- Zero-offset colored glow shadows
- Infinite pulsing/floating loops on multiple elements
- Light/dark chosen by category ("tech = dark", "wellness = beige")
- Invented social proof (logos, testimonials, stats, awards). Use labelled slots instead

## 4. Craft floor (always)
**Type**
- Max 2 families; pair by contrast (structure, not just weight).
- Body 16-20px, line-height 1.5-1.7, measure 65-75ch.
- Display ≤ 6rem, line-height 0.9-1.1, tracking ≥ -0.04em. Headings `text-wrap: balance`, body `text-wrap: pretty`.
- Use real font features where the face has them (`font-feature-settings`, tabular numbers for data).

**Color**
- Text contrast ≥ 4.5:1, large text (≥ 24px or 18.66px bold) ≥ 3:1, UI borders/icons ≥ 3:1.
- Neutrals tinted toward the brand hue, not pure gray. Avoid pure #000 / #FFF for big surfaces unless the thesis demands it.
- Accent used sparingly: if it's everywhere it stops pointing at anything.

**Layout**
- One bold element per view; the rest supports it.
- Vary section rhythm: not every section is centered heading + grid.
- Spacing from the 4pt scale; related things closer than unrelated things.
- No horizontal scroll at 390px. Tap targets ≥ 44px.

**States & surfaces**
- hover (inside `@media (hover:hover)`), `:focus-visible`, active (press scale ~0.96), disabled, loading, error, empty.
- Theme `::selection`, `caret-color`, scrollbar (`scrollbar-color`), focus ring, `theme-color` meta.
- `prefers-reduced-motion` honoured (see motion.md).

**Content**
- Real copy written for this audience: specific nouns, no "Supercharge / Elevate / Unlock / Seamless".
- Buttons say what happens ("Book a tasting"), not "Get started".

## 5. Tier 1 checks (what verify.mjs flags automatically)
FAILs: missing viewport meta · font declared but never loaded (fallback shown) · overflow · console/HTTP errors · WebGL context null · serious axe issues.
WARNs: typefaces > 2 · overused font · gradient text · emoji icons · body < 16px · zero-offset colored glow · one radius everywhere · eyebrow above heading · identical icon-card rows · > 2 infinite animations · 01/02/03 markers · infinite animation under reduced motion.
Plus impeccable's detector (contrast on real pixels, kicker-above-heading, ai-color-palette, etc.) and axe.

These are heuristics. A WARN can stay if the visual thesis justifies it; write that reason in the hand-over. What they can't see (composition, hierarchy, whether the direction fits the subject) is your job from the screenshots.
