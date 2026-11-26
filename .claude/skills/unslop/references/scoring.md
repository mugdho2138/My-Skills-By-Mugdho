# Scoring

Read this when you score an audit (Step 3), re-score after fixes (Step 6), or review someone else's score.

The score measures **un-overridden defaults**, not "was this made by AI". Never claim a model made the work. A single hit never condemns a page.

## Weights

| Catalog sev | Weight | Meaning |
|---|---|---|
| X (critical) | 15 | Breaks trust, access or truth: invented proof, hidden content, no focus, horizontal scroll, numbers that don't add up |
| P0 (high) | 8 | A first-glance tell; most people would call it templated |
| P1 (medium) | 4 | A visible default; a designer would notice |
| P2 (low) | 2 | Residue; noticeable in a side-by-side |

**Counting rules**
1. One hit per tell ID per surface (page or screen), even if it repeats. Repetition goes in the note ("×7 cards"), not in the sum.
   - Exception: an X-weight tell counts once per *distinct instance type* (two different invented-proof blocks = 2 hits).
2. Low-signal items ([tells-catalog.md §12](tells-catalog.md)) score 0 unless they are part of a signature.
3. A tell that DESIGN.md justifies with a written reason scores 0. List it under "kept on purpose".
4. `inferred` hits count only when the report states the reason in one line. If you can't write the reason, drop the hit.
5. Score each surface you shot. A multi-page site reports per page plus the worst page.

**Score = sum of weights.** No cap. 100+ is possible on a full template page.

## Bands

| Score | Band | Action |
|---|---|---|
| 0-15 | **Ship** | Polish only. Residue is a taste call. |
| 16-30 | **Residue** | Fix the listed tells in pass order; no direction change. |
| 31-55 | **Heavy** | All eight passes. Write or refresh DESIGN.md first. |
| 56+ | **Redesign** | Step 4 direction work (lane + 3 directions) before any pass. Treat it as new work that keeps the content. |

**Blockers.** Any X hit blocks "Ship", whatever the sum. A page at 15 with one X hit is "Residue (blocked)".

## Signatures

A signature is a named cluster. It needs **≥3 co-occurring tells**; report it by name, because people recognise names faster than lists. A signature adds no weight, since its tells are already counted.

| # | Signature | Typical tells |
|---|---|---|
| S1 | Purple SaaS starter | CE1, CE2, CO6, LA2, LA3, CP1, CP4, TY1 |
| S2 | Glass-and-glow | CE4, CE5, CE6, CE15, MO4 |
| S3 | Dashboard theatre | DA1, DA2, DA3, DA4, CO5, CP6, DA15 |
| S4 | Untouched component kit | CO1, CO2, CO7, TY5, CE3 |
| S5 | Template waterfall | LA1, LA3, LA13, LA14, CP5, MO1 |
| S6 | Emoji-driven | IC1, CP6, CO6, CP11 |
| S7 | Fake proof | CP5, IC6, IC7, DA11 |
| S8 | Tasteful-alternative (second-order) | 2+ of SD1-SD9 + TY2 or TY3 |
| S9 | Developer portfolio kit | CP6, SD6, TY6, TY7, CE4, DA17, GF3, GF6 |
| S10 | Motion boilerplate | MO1, MO2, MO5, MO9, MO10 |

If no signature has ≥3 hits, write "no signature".

## Report format (each hit on one line, recomputable)

```
ID · sev · weight · tag · where · note
CE1 · P0 · 8 · code · hero bg (index.html:42) · violet-600 → blue-500
CP5 · X · 15 · code · testimonials · "John Doe, CEO" — invented
...
Sum: 87 → band Redesign (blocked by CP5)
Signatures: S1 (CE1, CE2, CO6, LA2, CP1), S7 (CP5, IC6)
Kept on purpose: CE10 — dark chosen for night ops (DESIGN.md §Scene)
```

A reviewer must reach the same sum from the list alone. If a hit has no location, it isn't a hit.

## Calibration

- **Operate internal tools:** same floor (every X and P0 counts), with a lower distinctiveness bar. Don't flag TY1, LA12 or the neutral-face choice on O surfaces when the rest of the UI made decisions.
- **Mode scope:** a tell whose Mode cell excludes the surface's mode scores 0.
- **Brief wins:** a brand that mandates a stock colour or font is not a tell. Say "brand-mandated".
- **After a fix:** re-run every code detection and re-open every screenshot. Never carry a "fixed" mark forward from memory.

## Critique questions (ask after scoring, before choosing passes)

Answer each in one line in the report. A "no" or a blank becomes a finding or a pass target.

1. **Swap:** if the logo were changed to a competitor's, would anything look wrong? (It should.)
2. **Squint:** blurred, is there one clear first thing, then a second? Or even grey?
3. **Silhouette:** list the sections as shapes. Is the sequence the stock waterfall?
4. **Signature:** what is the one element only this product would have? Point at it.
5. **Token:** do the token names describe jobs (`--surface-raised`) or values (`--gray-800`)?
6. **Proof:** does every number have a period, unit and source, or a labelled slot?
7. **Effort:** would each effect still be built if it cost a week?
8. **States:** can I see empty, loading, error and success for each data region?
9. **Reading:** at 390px, does anything scroll sideways, cramp or hide on hover?
10. **Mirror:** is this the same macrostructure as the last thing this skill produced? (Check earlier `.unslop/` reports.)
11. **Distinctness:** next to two other outputs of this skill, would someone think the same studio made all three?
12. **Truth:** did I invent anything (metric, quote, logo, name)? It must become a slot.
