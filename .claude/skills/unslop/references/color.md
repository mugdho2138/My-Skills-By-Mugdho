# Colour

Read this in pass 2, when building a theme, or when choosing light or dark.

## Roles, not swatches

Name tokens by job: `--surface`, `--surface-sunken`, `--surface-raised`, `--ink`, `--ink-muted`, `--ink-faint`, `--rule`, `--action`, `--action-ink`, `--signal-good/bad/warn/info`, and `--series-1…n` for data. A component uses roles; it never uses a value.

Work in **OKLCH**. Lightness steps are perceptually even, and you can hold a hue while changing lightness. Mix the palette for this product; don't take a framework swatch (CE3).

## Greyscale first

Build the hierarchy with no hue: position, size, weight and the ink tiers must already make the page readable in greyscale. Then spend colour as a budget, one dominant ground, one accent, neutrals. If the screen only works in colour, the hierarchy is missing, and a different accent on every block (a rainbow of feature cards) is that missing hierarchy showing.

## Where the hue comes from

- From the subject's world: its materials, signage, packaging, uniforms, landscape, documents. Write the source in DESIGN.md ("the orange of the safety tags on site").
- **One accent hue** plus neutrals is the default. A second hue only with a different job and clearly apart (not 20° away at a different saturation, which is CE11).
- **Budget:**
  - The accent on the primary action and at most one recurring element.
  - Hue-bearing pixels stay a small share of the screen, a few percent on app screens.
  - In the case study, colour lived only on plan dots, chart series and good/bad deltas.
- **Never prescribed:** this skill doesn't say "use white instead of cream" or "use this blue". A replacement ground or hue named here would become the next default (conflict #20).

## Neutrals

- Tint the neutrals slightly toward the anchor hue (or keep them truly neutral on purpose). Never pure `#000` / `#fff` outside the tokens.
- **A lightness ladder for surfaces:** ground → sunken → raised → overlay. Elevation is a lightness step, plus a real offset shadow on light themes when needed.
  - Never a glow.
  - Never border + shadow together.
- **Ink tiers:** ink (running text, full strength), muted (secondary), faint (disabled, placeholders). Measure each tier against each ground.

## Light or dark: from the usage scene

| Scene | Lean |
|---|---|
| Night use, ops rooms, long monitoring sessions, media and video, photo work | dark |
| Reading, documents, forms, daytime office, printing, outdoors | light |
| Mixed, or users differ | both, with a toggle and `prefers-color-scheme` |

- **Not by category.** "Dev tools are dark" and "AI products are dark" are defaults (CE10, SD9).
- **Dark done right:**
  - Tinted near-neutral grounds, never blue-black by habit.
  - Elevation = lighter surfaces.
  - The accent lightened and slightly desaturated so it doesn't vibrate.
  - Body ink slightly off full white.
  - Shadows mostly replaced by lightness steps.
- **Both themes:**
  - Composed, not inverted.
  - Each tier is re-measured on each theme's grounds.
  - Images and charts are checked in both.
  - Set `color-scheme`.

## Contrast (measure, don't guess)

- Body text ≥4.5:1 on its own ground. Large text (≥24px, or ≥18.7px bold), icons, field edges and focus rings ≥3:1.
- Muted text on tinted or coloured surfaces: tint it from that surface's hue, then measure (CE9).
- Report the lowest pair found by the probe in [scan-patterns.md](scan-patterns.md).

## Semantic colour

- Good/bad means good/bad **for this metric**: falling churn is good, so it is green.
- Zero or unchanged is neutral.
- Never colour alone. Pair it with a sign, a word or a shape.
- Status colours are quieter than the action colour. A screen full of red and green chips is CO10.

## Gradients, glass, atmosphere

- **A gradient** is allowed as one focal point the brand owns, or as a subtle tonal shift of one hue. Never as wallpaper behind several sections (CE14) or on text (CE2).
- **Glass** only over moving media where legibility needs it. Never glass + glow + gradient together (CE15).
- **Atmospheric backgrounds** (grain, haze, light) only when the lane calls for atmosphere (P/E): one layer, one focal point, never behind dense text.
