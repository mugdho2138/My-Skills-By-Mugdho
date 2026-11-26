# States, accessibility and browser surfaces

Read this in pass 8, and when checking the X-weight floor (focus, overflow, contrast, names, hidden content).

Missing states are the fastest tell. A generated UI shows the happy path only.

## States per region

Every data region and every form has:

| State | What it shows |
|---|---|
| Loading | a skeleton in the final layout; a spinner only after ≈150ms and with a minimum show time |
| Empty | what belongs here + the one action that fills it, in the product's words |
| Filtered-empty | which filter produced nothing + clear filters |
| Error | what failed + when it was last good + retry; field errors next to the field |
| Success | confirmation in place (a toast or inline), naming what happened ("12 reminders sent") |
| Disabled | legible, and says why (a tooltip or helper), not opacity alone |
| Partial / permission | what's missing or not allowed, and who can grant it |

**Prove the states.**
- Add a dev-only `?state=empty|loading|error` switch (or use the existing toggles) and screenshot each state.
- If no switch exists, the report says which states were *not* verified.
- Never claim a state works because the code has a branch for it.

## Interaction states

- **Hover:**
  - Only on interactive elements.
  - It invites: one step more contrast or clarity.
  - No layout shift, no hiding.
  - Touch devices get the same function by tap.
- **Focus:**
  - `:focus-visible` ring ≥3:1 against its neighbours.
  - Appears instantly.
  - Offset from the element, not built from the border.
  - Never `outline: none` without a replacement (ST3, weight 15).
- **Active:** a small, immediate press response.
- **Disabled:** stays readable; the cursor shows it; the reason is available.
- **Selected / current:** a nav or tab current state that doesn't rely on colour alone (weight, an indicator, `aria-current`).
- **Inert controls** are a tell (ST8): links to `#`, tabs that switch nothing, buttons without handlers. Wire them or remove them. Click through every visible control once in the verify round.

## Accessibility floor (all weight X when broken)

- **Contrast:**
  - Body ≥4.5:1; large text, icons, field edges and focus ≥3:1.
  - Measured per tier, per ground, per theme.
- **Names:** icon-only buttons get `aria-label`; images get meaningful `alt` (or empty for decoration); form fields get labels.
- **Colour alone** never carries status or series. Add a word, a sign or a shape.
- **Keyboard:**
  - Everything reachable and operable.
  - Logical order.
  - Visible focus.
  - Menus and dialogs trap and return focus.
  - Esc closes.
- **No horizontal scroll at 390px:** probe `document.documentElement.scrollWidth <= innerWidth`.
- **Content without JS:** sections, FAQ answers and headlines are present and visible.
- **Reduced motion:** a designed fallback for every animation.
- **No deceptive patterns:** no confirmshaming, no fake countdowns, no fake scarcity.

## Mobile

- Inputs ≥16px (iOS zoom); hit areas ≥44px on touch (≥24px minimum anywhere), extended with padding or a pseudo-element.
- `dvh`/`svh` instead of bare `100vh`.
- Essential info never only on hover.
- Safe areas: `env(safe-area-inset-*)` for fixed bars.
- Sticky elements don't cover the focused field.

## Browser surfaces (theme them all)

```css
:root { color-scheme: light; accent-color: var(--action); caret-color: var(--action); }
::selection { background: color-mix(in oklch, var(--action) 28%, transparent); color: var(--ink); }
html { scrollbar-color: var(--ink-faint) var(--surface); scrollbar-gutter: stable; }
a { text-underline-offset: .2em; text-decoration-thickness: from-font; }
:focus-visible { outline: 2px solid var(--action); outline-offset: 2px; }
input::placeholder { color: var(--ink-faint); }
```

Also cover these:
- **`<meta name="theme-color">`:** match the ground, per theme.
- **Autofill:** a background that doesn't clash with the theme.
- **Native controls:** `accent-color` on checkboxes, radios and ranges.
- **Text selection:** legible in dark mode too.
- **Favicon:** present.

Unthemed defaults are ST10 (low weight, but they show in a side-by-side).
