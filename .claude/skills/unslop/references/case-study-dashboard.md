# Case study: the EmberAI dashboard

Read this when the target is a dashboard, admin panel or app shell, or when you want to see the eight passes applied to one real screen.

Source: a 9.8-second "unslop" clip (frame-by-frame analysis in the build research). It shows one dark SaaS dashboard ("EmberAI") going from generated to deliberate, one pass at a time.

**The numbers below are what was right for *that* screen.** They are an example, never rules. Your project's values come from its own scale and live in its DESIGN.md.

## BEFORE (what the generated screen had)

- **Product name:** "EmberAI PRO", on a gradient logo tile with a sparkle.
- **Search:** "Search anything… ⌘K" in one string.
- **Sidebar:**
  - "NAVIGATION" in tracked caps.
  - Emoji nav icons.
  - Purple count badges.
  - A "New ✨" badge on Projects.
  - A bell that did nothing.
- **Title:** gradient "Welcome back, Damir! 👋".
- **Cards:**
  - Purple glow, gradient surfaces.
  - Uneven gaps (26 / 44 / 46 / 30 / 38 px down the rail).
  - Insets of 11 and 7 px.
  - The title not aligned with the cards.
- **Plans:** listed with emoji.
- **Chart:** a bar chart with no axis.
- **Card art:** a clip-art gold credit card.
- **Deltas:** no baseline.

Score this with the catalog and it lands deep in "Redesign": CE1, CE2, CE4, CE7, TY7, IC1, IC4, IC5, IC10, CP6, CP11, DA3, DA8, LA7, LA17 (the "New ✨" badge counts under IC1 and CP11; CO6 is a Persuade-only tell). Signatures: S3 Dashboard theatre and S6 Emoji-driven.

## The passes as the video ran them

| # | Pass | What changed | The lesson |
|---|---|---|---|
| 1 | Spacing | Gaps 26/44/46/30/38 → 16/24/36/18/32; top offset 13 → 20; nav items on one equal pitch; the stray extra gaps above three items removed | One pitch inside a group, one larger step between groups. Not "all gaps equal" |
| 1b | Radius | Corner markers on the search field, active pill and cards, then confirmed | One radius family, checked on every surface |
| 2 | Colour strip | Purple drained to true neutral darks in steps (ground < sidebar < content < card); 1px hairlines; no glow; the gradient title became solid; badges became grey; the logo tile removed | Colour off the chrome. Elevation by lightness steps |
| 3 | Alignment | Insets 11/7 → 16/10; the icon column, labels, section heads and search icon share edges; the title aligns to the card edge | Shared edges, insets on the scale |
| 4 | Icons | Emoji became one outline set; the plan emoji became small colour dots; the bell became a collapse-sidebar icon; "New ✨" was deleted and a chevron (children) added; the logo became a custom two-lobe mark | Every icon does a job. An emoji that encodes an entity becomes a dot reused in the data |
| 5 | Type + copy | "EmberAI PRO" → "Ember"; search → "Search" + separate ⌘ K keycaps; "NAVIGATION" → "Navigation"; badges → plain muted right-aligned numbers; "Welcome back, Damir! 👋" → "October 2026" (regular weight, 2026 muted) | Plain names, sentence case, a context noun as the title |
| 6 | Data | Bars → a line chart with ticks 0/40k/80k/120k/160k and months Aug-Jan; five series in the plan-dot colours; a mirrored grey comparison set; deltas "+12% vs last month", "4.2% ↑ vs September", "3 fewer" | A real axis, round ticks, series mapped to the legend, every delta with a baseline, correct grammar |
| 7 | Assets | The clip-art gold card → a bespoke dark card stack, "•••• 4821", carrying the Ember mark | Clip art → an asset made in the UI's own material |
| 8 | Polish | Figures in medium weight, in ink with no colour; the green only on the delta figure | Colour means good or bad, not "important" |

## What to take from it

- **Order matters.** Spacing came before decoration because glow and gradients hid the bad rhythm. Type and copy came after icons because the icons set the row height.
- **Colour budget:** in the AFTER, hue appears only on 5 plan dots, 5 chart series and the green delta figures. Everything else is greyscale, well under 5% of pixels.
- **Mono had a tight job:** quiet section heads, counts, deltas, axis ticks, keycaps, card digits. The card labels went to sentence-case sans.
  - In your project, mono needs its own job ([typography.md](typography.md)). Don't copy the section-head use unless the lane is technical.
- **KPIs stayed in hairline cards** because each card grouped a figure with its baseline and trend. That is the allowed case (conflict #13). The default is still one container split by dividers.
- **Promotional badges are deleted, not restyled.**

## What NOT to copy

- **The chart glow.** The AFTER kept a faint glow on the lines (yellow especially). It's decoration on data. Use a solid line, an optional flat area tint at ≤10%, and a direct end label ([data-viz.md](data-viz.md)).
- **Five hues in one chart.** It works there because the five plans are a fixed, legend-coded entity set reused across the screen. Without that reason, use one hue plus neutrals.
- **The exact values** (16/24/36/18/32, 20px offset, "•••• 4821", the two-lobe mark). Derive yours.
- **Near-black + neutral as the universal answer.** Dark was right for that product's scene. Choose from your scene ([color.md](color.md)).

## Applying it to your dashboard (checklist)

1. Measure every gap down the sidebar and between cards. Write them in the report. Snap to the scale.
2. Mark every rounded corner. Is there one family by role?
3. Count the hue-bearing elements. Is it more than the action plus one recurring entity? Strip.
4. Draw the shared edges on the 1440 shot. Count the distinct left x-positions.
5. For each icon: what does it do? If nothing, cut or replace it with a functional one.
6. Rename: product name, greeting → period, labels → sentence case, search placeholder → the verb.
7. For each figure: baseline? period? Do the numbers add up? Is the chart the right form, with an axis?
8. Replace every clip-art or stock asset with a real view, a bespoke one, or a slot.
9. States for each card and the chart: empty, loading, error.
