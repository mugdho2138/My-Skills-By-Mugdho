# Fix pipeline (Tailwind and plain CSS)

Read this when you edit code in Step 5. Each pass gives a recipe for both stacks.

The values in the snippets are **placeholders that show shape, not house values**. Replace them with the project's DESIGN.md tokens. Fix the token or the component that produced a tell, not each instance.

## 0. Set up the token contract first

Plain CSS (`:root`, one file):

```css
:root {
  /* names say the job; values come from DESIGN.md */
  --surface: oklch(L C H);          /* ground */
  --surface-sunken: oklch(L-δ C H);
  --surface-raised: oklch(L+δ C H);
  --ink: oklch(...); --ink-muted: oklch(...); --ink-faint: oklch(...);
  --rule: oklch(... / α);           /* hairline */
  --action: oklch(...); --action-ink: oklch(...);
  --signal-good: ...; --signal-bad: ...;
  --space-1: calc(var(--u) * 1); --space-2: calc(var(--u) * 2); /* … one scale */
  --radius-control: ...; --radius-card: ...; --radius-sheet: ...;
  --dur-fast: ...; --dur-base: ...; --ease-out: cubic-bezier(...);
  color-scheme: light;              /* or dark, from the scene */
}
```

Tailwind v4 (`@theme` in the main CSS) or v3 (`theme.extend` in the config): map the same names, e.g. `--color-surface`, `--color-ink-muted`, `--spacing` base, `--radius-card`. Then use `bg-surface text-ink-muted rounded-card`, never `bg-[#…]`.

shadcn/ui: keep the components and theme them. Edit the CSS variables (`--background`, `--card`, `--primary`, `--radius`, `--ring`) to the DESIGN.md values, and change the `baseColor` intent. Don't fork components to restyle them.

## Pass 1: Spacing

1. List every gap / padding / inset on one screen (the case-study method). Round each to the nearest scale step.
2. Three levels: **inside a group** (tight), **between groups** (one step up), **between sections** (a seam).

| Tell | Tailwind | Plain CSS |
|---|---|---|
| Arbitrary gaps | `gap-[13px]`, `mt-[22px]` → scale steps `gap-3`, `mt-6` | `margin: 22px` → `var(--space-N)` |
| Monotone rhythm | `py-24` on every section → vary by role: `py-16` / `py-28` / ground change | per-section `padding-block` from 2-3 seam tokens |
| Crowded heading | `mb-6` on h2 with `mt-6` → `mt-12 mb-4` (above ≥2× below) | `h2 { margin-block: var(--space-8) var(--space-3) }` |
| Uniform card padding regardless of size | `p-6` everywhere → padding by role | `.card--dense` / `.card--feature` |

## Pass 2: Decoration and colour strip

| Tell | Tailwind | Plain CSS |
|---|---|---|
| Gradient brand bg (CE1) | `bg-gradient-to-r from-purple-600 to-blue-500` → `bg-surface` (+ the accent only on the action) | `background: linear-gradient(...)` → `background: var(--surface)` |
| Gradient text (CE2) | `bg-clip-text text-transparent bg-gradient-…` → `text-ink` | remove `background-clip:text` + `-webkit-text-fill-color` |
| Glow (CE4) | `shadow-[0_0_30px_rgba(…)]` → remove, or `shadow-sm` (real offset) | `box-shadow: 0 0 30px …` → `none` or `0 1px 2px oklch(0 0 0 / .08)` |
| Glass on a static panel (CE5) | `backdrop-blur-xl bg-white/10 border-white/20` → `bg-surface-raised border border-rule` | `backdrop-filter` → solid `--surface-raised` |
| Border + shadow (CO2) | `border shadow-lg` → keep one | pick `border` OR `box-shadow` |
| Card in card (CO3) | inner `rounded-xl border p-4` → `divide-y divide-rule` / spacing | inner box → a divider or a gap |
| Tinted icon chip (CO5) | `rounded-full bg-blue-100 p-2 text-blue-600` wrapper → remove the wrapper, `size-4 text-ink-muted` | remove the wrapper element |
| Stripe border (CO4) | `border-l-4 border-blue-500` → `border border-rule` + an icon + words | same |
| Accent everywhere (CE7) | search `text-primary` / `bg-primary`; keep it on the primary action + ≤1 recurring element | same with `var(--action)` |
| Pure black/white (CE12) | `bg-black` / `bg-white` → `bg-surface` | tinted near-neutral tokens |

**Then add:** the subject's hue on the action and one recurring element. Re-check contrast.

## Pass 3: Alignment and grid

- Count the distinct left x-positions (probe `leftEdges`). Target 2-3. Snap icon, label and heading columns to shared insets.
- Column count follows item count: `grid-cols-3` with 4 items → `grid-cols-2 lg:grid-cols-4`; fix orphans.
- Grid children: `min-w-0`; tracks `minmax(0,1fr)`.
- Radius by role: control < card < sheet. Nested: `inner = outer − padding`. Pills only on small controls.

| Tell | Tailwind | Plain CSS |
|---|---|---|
| One radius on everything (CO7) | `rounded-2xl` everywhere → `rounded-control` / `rounded-card` | `--radius-*` by role |
| Everything centred (LA4) | `text-center mx-auto` on sections → left-aligned, one centred moment | `text-align: start` |
| `max-w-7xl` shell everywhere (LA6) | width by role: `max-w-[65ch]` text, wide media, full-bleed fields | `max-inline-size` by role |

## Pass 4: Icons

- One library. Remove the others from imports and package.json (after confirming nothing else uses them).
- One size step (it matches the text it sits beside) and one stroke weight.
- Emoji → an outline icon, or a colour dot (`<span class="size-2 rounded-full" style="background:var(--series-n)">`) if it encodes an entity. Reuse the dot in the legend, chart and table.
- Icon-only buttons get `aria-label`.

## Pass 5: Type and copy

| Tell | Tailwind | Plain CSS |
|---|---|---|
| Flat scale (TY4) | collapse to ≤5 sizes on the ratio, e.g. map `text-sm/base/lg/2xl/4xl` | `--step--1 … --step-3` |
| Bold everywhere (TY5) | `font-bold` on figures/titles → `font-medium` + ink tier | `font-weight` from tokens |
| Mono costume (TY6) | `font-mono` on labels → remove; numbers `tabular-nums` | `font-variant-numeric: tabular-nums` |
| Tracked caps (TY7) | `uppercase tracking-widest text-xs` → sentence case, `text-sm text-ink-muted` | remove `text-transform` |
| Display slack (TY11) | display ≥32px: slight negative tracking proportional to size | `letter-spacing: -0.0Nem` on display only |
| Measure (TY10) | `max-w-prose` / `max-w-[65ch]` | `max-inline-size: 65ch` |
| Wrap | `text-balance` on headings, `text-pretty` on paragraphs | `text-wrap: balance / pretty` |

Fonts: load only the used weights with `font-display: swap` and a same-kind fallback. Confirm in the screenshot that the face actually rendered.

Copy edits come from [copy.md](copy.md). Keep the edits in the same component strings; don't add i18n machinery.

## Pass 6: Data and charts

- Recharts: `type="linear"`, `dot={false}` (a marker only on annotated points), `strokeWidth={2}`, no `<defs>` glow filter, `CartesianGrid vertical={false}` with a faint stroke, `YAxis axisLine={false} tickLine={false}` with explicit round `ticks`, a direct `<LabelList>` at the end instead of a single-series `<Legend>`.
- Chart.js: `tension: 0`, `pointRadius: 0`, `fill: false` (or a flat ≤10% tint), `grid.color` faint, `border.display: false`.
- SVG by hand: a `polyline`, never a `cubic-bezier` path between data points.
- KPIs: one container, `divide-x divide-rule` on desktop and `divide-y` stacked on mobile. Figures `font-medium tabular-nums text-ink`; deltas `text-sm` with sign + baseline text, with colour only on the good/bad figure.
- Numbers: one dataset object feeds every view; totals are computed from the parts.

## Pass 7: Assets

- `<img>` with `width`/`height` or `aspect-ratio`, sources at 2× display size, `loading="lazy"` below the fold.
- Replace undraw/3D/clip art with a real product view or a bespoke asset drawn in the UI's tokens (inline SVG that uses `currentColor` and the token colours). Otherwise use a slot: `<figure class="slot">[screenshot: invoice run, needs real capture]</figure>`.
- One crop and one grade across a photo set.

## Pass 8: States and polish

```css
:root { accent-color: var(--action); caret-color: var(--action); }
::selection { background: color-mix(in oklch, var(--action) 30%, transparent); color: var(--ink); }
html { scrollbar-color: var(--ink-faint) transparent; }
a { text-underline-offset: 0.2em; text-decoration-thickness: from-font; }
:focus-visible { outline: 2px solid var(--action); outline-offset: 2px; }
.btn:hover { /* one step more contrast, no layout shift */ }
.btn:active { transform: translateY(1px); }
.btn:disabled { opacity: .55; cursor: not-allowed; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; } }
```

Tailwind: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action`, `active:translate-y-px`, `disabled:opacity-55`, `motion-reduce:transition-none`, `selection:bg-action/30`, `scheme-light|dark` (v4) / `[color-scheme:dark]`.

- **States switch:** add `?state=empty|loading|error` handling to each data region so screenshots can prove the states (an `uizze`-style switch; remove it or leave it dev-only per the user).
- **Reveal-safe motion:** content visible by default. Any reveal goes under `.js` plus `@media (prefers-reduced-motion: no-preference)`, and it fails toward visible.

## Ignore and protect

- Honour `/* unslop-ignore */`, `{/* unslop-ignore */}` and `<!-- unslop-ignore -->` on the line or block.
- In-situ negation: when you remove a tell that a future AI edit might re-add, leave a one-line comment at the spot, e.g. `/* no glow: elevation is a lightness step (DESIGN.md) */`. Keep them sparse: at most one per component.
