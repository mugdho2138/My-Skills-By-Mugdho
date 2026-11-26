# App screens (Operate)

Read this for dashboards, admin panels, SaaS app screens, settings, tables, forms and mobile app screens.

Operate users come back daily. They want calm, density, speed and trust. Distinctiveness matters less than on a landing page. **The floor is the same:** states, a11y, truth and alignment all count in full.

## What separates a designed app from a generated one

1. **One question per screen.** Name it ("Which invoices need chasing today?"). Everything on the screen serves that question or moves behind a click.
2. **Who's looking:**
   - The **operator** acts on rows and needs tables, filters and bulk actions.
   - The **analyst** compares and needs charts with baselines.
   - The **exec** glances and needs 3-5 figures with deltas.
   - Design for one; give the others a path.
3. **The words of the trade.** Use labels the users say ("Overdue", "Chase", "Net 30"), never generic "Items", "Activity" or "Insights".
4. **Density by choice.** Rows, padding and type size are set by how long the user stays. A long-session tool is denser than a once-a-week report.
5. **Shell is quiet.** The sidebar and top bar are the same ground or one tone step away. The active item gets a neutral pill or an ink change. No coloured sidebar, no gradient logo tile.
6. **Progressive disclosure.** Show what this step of the job needs. Advanced filters, bulk tools and secondary metrics sit behind one clear control.
7. **Real state only.**
   - Live/pulse indicators: ≤2 per view, on things that are actually live.
   - Status chips: one per object.
8. **Every region has states.** Empty, loading, error, success; partial and permission-denied where they apply.

## Shell

- **Sidebar:**
  - Nav items on one equal pitch.
  - Group headings in sentence case, muted, small.
  - Counts as plain right-aligned muted numbers, not badges.
  - Chevrons only for items with children.
  - A collapse control if the sidebar is wide.
- **Top bar:**
  - Only if it holds something real (a breadcrumb, global search, the account).
  - Never a reflex cluster of search + bell + avatar + Export/Share.
  - One date range: at page level OR per card, never both.
- **Page title:**
  - A context noun: the period, the entity or the view name ("October 2026", "Acme Ltd", "Invoices").
  - An optional muted second part.
  - No greeting, no emoji.
- **Mobile:**
  - The sidebar becomes a drawer or a bottom bar with ≤5 items.
  - Tables become stacked rows with the two key fields on top.
  - Touch targets ≥44px.

## KPIs

- **Default:** one container split by dividers (horizontal on desktop, stacked on mobile).
- A **hairline card** only when it groups a figure with its context (baseline, period, trend), as in the case study.
- **Never:**
  - coloured tiles
  - tinted icon circles
  - card-in-card
- **Figure:**
  - Medium weight, in ink, tabular numerals.
  - The answer figure is the largest, ≥1.3× its siblings.
- **Delta:**
  - A sign plus words ("+12% vs last month"), so it doesn't rely on colour.
  - Colour only on good/bad for *this* metric (falling cost is good).
  - Zero or unchanged is grey.
- **Count:** 3-5 on one row. More than 5 means two questions; split the screen or demote some.
- **Sparkline** only where the shape is the point.

## Charts

Follow [data-viz.md](data-viz.md). In apps specifically:
- The chart title states the finding or the question.
- One date range control.
- A comparison series in grey.
- Hover shows the exact value with its unit and date.

## Tables

- **Alignment:** text left, numbers right and tabular, dates in one format.
- **Header:** sentence case, muted, no fill band, no uppercase.
- **Rows:**
  - Rules between them, or none. No zebra unless the rows are very wide.
  - Hover = a subtle surface step or an outline.
  - Row height by density need.
- **Actions:** visible primary per row (a link or button with a verb); the rest in one overflow menu. Not a kebab on every row by reflex.
- **Bulk:** select-all plus a bar that appears with the count and actions.
- **States:**
  - Empty: what belongs here + the one action.
  - Filtered-empty: "No invoices match 'overdue + EU'", with a clear-filters action.
  - Loading: skeleton rows in the final layout.

## Forms

- Labels above the fields, sentence case. One name per thing (no label + placeholder + helper that all repeat).
- The placeholder shows the format, never the label.
- Helper text only where needed. Errors sit next to the field and say what's wrong + how to fix it.
- One primary action, named with its verb + object ("Save invoice", "Send 12 reminders").
- Inputs ≥16px on mobile; group related fields; single column on mobile.
- Destructive: undo for reversible actions; a confirm that names the object for irreversible ones.

## Type and colour in apps

- A neutral grotesk or the system stack is honest here when the rest of the UI made decisions (conflict #2). A brand face for headings is fine; never for figures or tables.
- Base size 14-16px; ≤5 sizes; hierarchy by weight and ink tier.
- Colour: neutrals + the action + semantic signals. Dark only when the usage scene asks for it (night ops, long sessions, media). Dark = tinted near-neutral, elevation by lightness steps.

## Generated-dashboard tells to hunt first

- 4 equal KPI tiles with icon circles (DA1, CO5)
- "Welcome back, Name 👋" (CP6)
- Gradient or neon chart (DA5, DA6)
- Activity feed of fake events with stock avatars (IC6, DA11)
- Donut in the corner (DA12)
- Status chips everywhere (CO10)
- Sparkline on every card (DA4)
- 3-step onboarding with dots (ST2)
- Illustration + "No data yet" empty state (ST2)
- Coloured sidebar (CE16)
- Search + bell + avatar top bar (DA15)

## Allowed with limits

- **Hairline cards:** when they group context.
- **A dark theme:** when the scene asks for it.
- **Mono:** for IDs, codes, keys and aligned figure columns.
- **Serif headings:** when they come from the brand.
- **≤2 live dots.**
- **A colour per entity:** when the entity set is fixed and the colour is reused everywhere that entity appears (legend, chart, table).
