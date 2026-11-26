# Spacing and layout

Read this in pass 1 (spacing) and pass 3 (alignment and grid).

## One scale

- Pick a base unit and build multiples (a 4- or 8-based scale is common; the project decides). Every gap, padding, inset and margin snaps to a step. Arbitrary values (`13px`, `gap-[22px]`) are spacing debt.
- **Three levels of rhythm:**
  1. **Inside a group:** tight and equal. Nav items share one pitch; a label sits close to its field.
  2. **Between groups:** one clear step up.
  3. **Between sections or chapters:** a seam, either a larger gap, a ground change or a rule. Vary the seam type across a page.
- "All gaps equal" is not the fix. The case study's AFTER had different values (one pitch per group, deliberate group steps); what was removed were the *accidental* gaps.
- **Headings:** space above ≥2× the space below, so a heading belongs to what follows.
- **Proximity carries grouping.** Before adding a border or a card, try space.

## How to run the spacing pass

1. On the 1440 BEFORE shot, list the vertical gaps down the main column and the sidebar, and the insets of the main containers. Write the numbers in the report.
2. Map each to the nearest scale step, deciding its level (inside a group / between groups / section).
3. Fix it at the source: the token, the component's padding, the layout gap. Not with per-instance margins.
   - Breakpoint trap: a `padding` shorthand in a later media query (`.wrap { padding: 0 16px }`) resets block padding another class set on the same element. Use `padding-inline` / `padding-block` for wrappers.
4. Re-shoot and compare.

## Alignment

- **2-3 shared left edges per screen.** Icon column, label column and heading column line up; the page title aligns to the content edge, not the window.
  - Count them with the probe (`leftEdges`); 6+ distinct is LA7.
- **Optical alignment:** icons align to the text's x-height or cap height, not their bounding box. Numerals align on the decimal. A play triangle shifts right slightly.
- **Grid arithmetic:** write the columns, gutters and margins in DESIGN.md, and say why that column count.
- **The column count follows the item count.** 4 items in 3 columns leaves an orphan; a lone card next to a void is LA8. Pair a narrow block with the next one.
- **Width by role:** a measure for text, wide for media, full-bleed for fields and strong images. Not one `max-w-7xl` shell for everything.
- **Centring:** one centred moment per page at most. One left edge carries the reading line.

## Containers: the surface ladder

Choose the lightest separation that works:
1. **Air:** space alone.
2. **A rule:** a 1px hairline divider.
3. **A tinted well:** a sunken surface.
4. **A card:** only for independent content (it can be moved, opened, or stands alone).
5. **A sheet / modal:** only for a focused task.

Rules:
- **Pages** separate with space and tone. **Apps** may use 1px borders.
- **Never border + shadow** on the same element (a ring counts as the shadow).
- **No card in a card.**
- Ghost cards (border + background + shadow on nothing) are CO2.

## Radius

- A scale by role: control < card < sheet, derived from the lane. Sharp lanes go small; soft, friendly lanes go larger. No fixed number in this skill.
- **Nested radius = outer − padding,** so inner corners look concentric.
- Pills only for small controls and tags. One medium radius on everything is CO7.
- Check every rounded surface in the screenshot (the case study's radius pass).

## Responsive layout

- **Mobile first.** At 390:
  - one column
  - nothing scrolls sideways
  - tap targets ≥44px
  - inputs ≥16px
- **Containment for overflow:**
  - Flex/grid children: `min-width: 0`.
  - Tracks: `minmax(0, 1fr)`.
  - Long words: `overflow-wrap: anywhere`.
  - Tables scroll inside their own wrapper.
  - `overflow-x: clip` on html/body is only a guard; fix the cause.
- **Heights:** `dvh` / `svh`, never bare `100vh` (mobile jump).
- **Real content tests:** the longest name, a 3-line title, a missing image, a 6-digit figure, the empty list. Generated layouts break on these first.
- **Breakpoints by content:** add one where the layout actually breaks, not at fixed device widths only.
- **Fluid type and space** with `clamp()` where it helps. The min and max still sit on the scale.
