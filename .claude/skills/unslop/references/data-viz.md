# Data and charts

Read this in pass 6, or whenever a screen shows numbers, KPIs, charts or tables.

## First, the question

Name the question the chart answers ("Is revenue recovering since August?"). The form follows from it:

| Question | Form |
|---|---|
| Change over time | line (straight segments); bars for few, discrete periods |
| Compare categories | sorted horizontal bars, labels left |
| Part of a whole | stacked horizontal bar, or a sorted bar list; a thin ring only with ≤5 parts |
| Distribution | histogram, strip or dot plot |
| Relationship | scatter, labelled points |
| A single value against a target | the figure + delta + a bullet bar |
| Ranking | an ordered list with inline bars |

A fat donut, pie or gauge by reflex is DA12. A 3D anything is DA9.

## Marks

- **Lines:**
  - Straight segments (linear interpolation). Smoothing invents values between points (DA5); monotone smoothing only with a stated reason.
  - About 2px.
  - **Solid, never glowing** (DA6).
  - Markers only at annotated points.
- **Area:** none, or one flat tint of the series colour at ≤10-14%. Never a gradient fade.
- **Bars:** a zero baseline, always. Gaps narrower than bars. Rounded tops only small and consistent, if the lane wants them.
- **Colour:**
  - One hue per chart (the accent + neutrals), or a lightness ramp.
  - Comparison and prior periods in grey.
  - More than 4 hues is DA7, *unless* the series are a fixed entity set reused across the screen (the case study's 5 plans with matching legend dots).
  - Never colour-only coding: add direct labels, dashes or markers.

## Scaffolding

- **Y axis:**
  - 4-7 round ticks, with the top tick above the max.
  - No axis line; tick labels are muted and tabular.
  - Units in the first or last tick, or in the axis title.
- **X axis:** 4-8 labels, unrotated, in a real period format ("Aug", "Sep" or "Aug 2026").
- **Gridlines:** 3-5 faint 1px horizontal lines, or none. No frame box, no vertical grid by default, no thick axes, no shadows.
- **Legend:**
  - Direct labels at the line ends beat a legend.
  - No legend on a single series.
  - If a legend exists, its swatches match the marks exactly and sit near the data.
- **Title:** states the finding ("Revenue back above August by December") or the question. Never "Line chart of revenue" (DA10).
- **Tooltip:** the exact value with its unit and date; follows the pointer without hiding the point; keyboard reachable where it matters.

## KPIs and figures

- **Default:** one container split by dividers. A hairline card only when it groups a figure with its context.
- **Figure:** medium weight, in ink, tabular numerals. The answer figure ≥1.3× its siblings. Not a big bold brand-coloured number (DA2).
- **Delta:**
  - A sign + value + baseline in words ("+12% vs last month", "3 fewer than September").
  - The good/bad colour only on the delta figure; zero is grey.
  - Correct grammar: "fewer" for counts, "less" for amounts.
- **Sparkline** only where the shape is the point (DA4).
- **Format:**
  - Consistent decimals.
  - Thousands separators or a compact form ("1.2k") used the same way everywhere.
  - Units in a lighter tier.
  - A minus sign for negatives.

## Truth

- **One dataset** feeds every view on the screen. Totals are computed from the displayed parts. Dates run in sequence. Percentages of a whole add up to 100 (DA11, weight 15).
- Demo data looks real but is plausible and consistent. Labelled demo data is fine; invented "real" results are not.
- Live indicators: ≤2 per view, only on live data (DA14).

## Tables

- **Alignment:** numbers right-aligned and tabular, text left, headers aligned with their data.
- **Header:** sentence case, muted, no fill band, no uppercase.
- **Rows:** rules or air between them, no zebra by default. Hover is a surface step. One status per row.
- **Narrow screens:** sticky first column on wide tables, or a stacked card view with the two key fields on top.

## States for data regions

- **Loading:** a skeleton in the final layout (axis + faint bars/lines), not a spinner in a void.
- **Empty:** what will appear here + the action that makes it appear ("No invoices yet. Create your first invoice.").
- **Error:** what failed, when it was last good ("Showing data from 09:40"), and retry.
- **Partial data:** mark the missing range on the chart; never draw a line through missing points.
