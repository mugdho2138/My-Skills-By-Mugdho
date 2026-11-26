# Icons and imagery

Read this in pass 4 (icons) and pass 7 (assets).

## Icons

- **One family.** One library, one stroke weight, one size step that matches the text beside it (an icon is usually about the cap height to the line height of its label). Two libraries, or mixed strokes, is IC2.
- **Every icon does a job:** navigation recognition, an action (collapse, sort, filter, open, copy), or status. Otherwise cut it. A bell that opens nothing, or a sparkle meaning "AI", is IC3/IC4.
- **Decorative → functional.** Look at what the spot needs:
  - A nav item with children gets a chevron.
  - A wide sidebar gets a collapse control.
  - A sortable column gets a sort glyph.
  - A copyable value gets a copy button.
- **No chips.** An icon inside a tinted rounded square, a shade darker than the square, is CO5. Put the icon at text size in the text colour, or remove it.
- **Emoji:**
  - Never as icons, bullets or nav (IC1).
  - If the emoji encoded an entity (plan, category, status), replace it with a small colour dot and **reuse that dot** in the legend, chart and table, so the colour means one thing everywhere.
- **Optical alignment:** centre an icon on the text's optical middle, not its box. Nudge where needed.
- **Accessible names:** icon-only buttons get `aria-label`; decorative icons get `aria-hidden="true"`.

## Logos and marks

- The product's own mark. If none exists, a wordmark set in the chosen face, with care given to spacing.
- Never a black square with a letter, a gradient tile behind a sparkle, or the AI-spark glyph (IC10).
- The mark can return as a quiet signature: on a card, in a loading state, in the footer, as the case study's card stack did.

## Imagery: choosing what to show

Order of preference:
1. **The real product** at true size, with real data that adds up.
2. **The real work, people and places:** photos, captures, process material.
3. **A bespoke asset** drawn in the UI's own material: inline SVG using the tokens, the product's mark and the product's real objects.
4. **Type and colour alone.** A big statement can carry a section.
5. **A labelled slot** when the real thing doesn't exist yet: `[photo: team at the workshop, needs real photo]`.

Never:
- clip art, undraw/storyset illustrations, 3D blobs, isometric people (IC5)
- stock avatars, pravatar/DiceBear faces presented as customers (IC6)
- div-based fake product UI or grey-bar "screenshots" (IC7)
- fake browser chrome with traffic lights around a mock (IC9)
- AI-generated photos presented as real people or places

**Operate screens** need no pictures. **Persuade / Experience** need real imagery or a real product view where it proves something (conflict #28).

## Quiet chrome, one rich moment

- Richness is a budget. Spend it on 1-2 content moments (the product view, the main chart, one object from the subject's world), never on nav, buttons, borders or backgrounds.
- A moment has material: weight, light, a real shadow, a real number on it. A payment card in a finance preview, a receipt next to paid revenue, a route on a delivery map.
- Physical objects an app deals with are usually better built in code (gradient within one hue, chip, figures) than generated.
- Operate screens get their moments from the product itself. Generated images there only for empty states, onboarding or when asked.

## Hero scenes (Persuade / Experience)

- Strongest landing hero: one wide image of a place or object from the lane's world fills the hero edge to edge; the subject sits to one side; the headline sits on the calm, empty part of that same image; the product view rises from the bottom edge and runs past it.
- No scene available: asymmetric split (visual ≥ half the width), or text above a large product view.
- **Prompt recipe** for a generated scene: subject from the world inventory (a thing, not a mood) · material and light (time of day, surface, lens) · composition (subject left or right, a large empty zone for text, wide 21:9 or 16:9) · palette tied to the accent · "no text, no logos, no people's faces unless supplied". Write the prompt into the report.
- Paid generation only after the user says yes to the exact prompt. Without a tool, leave a correctly sized slot with the prompt in it.

## Asset quality

- Sources at 2× display size; `width`/`height` or `aspect-ratio` reserved (no layout shift); `loading="lazy"` below the fold; meaningful `alt` text.
- **One treatment across a set:** the same crop logic, grade, corner radius and border. Mixed treatments are IC8.
- Never stretch an image. Crop on purpose at each breakpoint (`object-fit: cover` plus a chosen `object-position`).
- Check the screenshot at 390 and 1440 for blur, bad crops and text baked into images.
