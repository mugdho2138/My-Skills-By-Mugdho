# Typography

Read this in pass 5, when choosing a face, or for Read surfaces.

## Choosing a face (criteria, never picks)

This skill never names fonts. Any list of "good alternatives" becomes the next default (in 2025-26, the "tasteful free-font cluster" did exactly that). Derive the face from the subject:

- **Era and origin:** what period and place does the subject belong to? A workshop, a lab, a ledger, a magazine, a signpost?
- **Width:** condensed faces carry density and urgency; wide faces carry calm and presence.
- **Contrast:** high stroke contrast reads editorial and formal; low contrast reads practical and sturdy.
- **x-height:** large x-heights read well small (apps, dense data); small x-heights feel literary.
- **Terminals and details:** squared, rounded, ink-trapped, humanist. Which one matches the materials in the inventory?
- **Figures:** does it have good tabular and lining numerals? This is required for Operate.
- **Language coverage:** every script and character the content needs.
- **Licence and weight:** free to use for this project; load only the weights you use.

Write the reason in DESIGN.md in one line ("narrow, low-contrast, large x-height: reads like the printed job tickets the users handle all day").

**By mode**
- **Operate:**
  - A neutral grotesk or the system stack is honest when the rest of the UI made decisions.
  - A brand face for headings is fine.
  - Never a display face for figures or tables.
- **Persuade / Experience:**
  - A point-of-view face for display, chosen as above. Inter / Geist / Roboto as the *only* decision is TY1.
  - Avoid the face the last three projects used (mirror check).
- **Read:** one reading face with real italics and a comfortable texture at body size.

Pairing: one family often suffices. If you pair two, they must differ clearly in role (display vs text), and each needs a reason. Never pair two similar sans faces.

## Scale

- **≤5 sizes total;** 2-3 do the visible work.
- **Use a ratio:**
  - about 1.2 for dense apps
  - about 1.25 for product UI
  - about 1.333 or more for expressive pages
- Write the steps as tokens.
- Merge sizes that are too close to carry different jobs (e.g. 15 and 16).
- **Hierarchy order:** position → ink tier (ink / muted / faint) → size. Weights 400 and 500, 600 at most for rare emphasis, never 700-900 headings. Big type does not need to be bold.
- **Body size:**
  - Pages: 16px+.
  - Dense apps: 14px allowed.
  - Never under 13px for running text, or under 11px for functional text.
- **Display tracking:** ≥32px may tighten slightly, in proportion to size. Never body text.

## Measure, leading, wrapping

- Prose measure 45-75ch (`max-inline-size: 65ch` as a shape).
- Leading by measure and size: tighter on display (≈1.05-1.2), looser on body (≈1.45-1.65), and looser still on long lines.
- `text-wrap: balance` on headings, `pretty` on paragraphs.
- Headlines break between phrases, at every width. Never `<br>` for looks.

## Case, mono, numbers

- **Sentence case** for headings, buttons, labels and nav. Title Case Everything is TY13.
- **Tracked caps:** none. Sentence case everywhere (`Navigation`, not `NAVIGATION`), unless the brand or DESIGN.md requires it.
- **Mono** only with a job: code, IDs, keys and keycaps, aligned figure columns, terminal-world lanes. Elsewhere, numbers use `font-variant-numeric: tabular-nums` on the text face.
- **Figures in tables and KPIs:** tabular and lining numerals, right-aligned, a consistent decimal count, units in a lighter tier.

## Micro-typography

- Curly quotes and apostrophes; the ellipsis character; an en dash for ranges; a minus sign for negatives in data.
- A non-breaking space between a number and its unit, and inside short names.
- No orphans on headlines (balance handles most).
- Links: underlined with an offset (`text-underline-offset`), thickness `from-font`; a colour change alone is not enough.

## Loading

- `font-display: swap`, a metric-compatible fallback of the same kind (serif ↔ serif), and preload only the faces used above the fold.
- **Verify in the screenshot** that the intended face rendered. A fallback in the shot is TY12.
