# Tells catalog

Read this when auditing (Step 3), scoring (Step 6), or checking a DESIGN.md plan for second-order defaults (Step 4).

## How to use the catalog

**A tell is a default nobody overrode.** A row here is a *suspect*, not a verdict.
- The brief, the brand, or a reason written in DESIGN.md turns a tell into a decision.
- Judge combinations. One hit never condemns a page.

**Columns**
- **ID**
- **Sev**
  - **X** = blocker (critical, weight 15)
  - **P0** = high (8)
  - **P1** = medium (4)
  - **P2** = low (2)
  - See [scoring.md](scoring.md).
- **Detect**
  - `code` = code-certain: rg or a computed-style probe ([scan-patterns.md](scan-patterns.md)).
  - `render` = seen in a screenshot you opened.
  - `inferred` = judgement; say why.
- **Alternative**
  - Every ban carries one. It is a *procedure*, never a named product, font or hex.
  - A published "use X instead" list becomes next year's tell.

**Modes**
- **O**perate (apps, dashboards, tools)
- **P**ersuade (landing, marketing)
- **E**xperience (portfolio, immersive)
- **R**ead (docs, articles)
- A blank mode cell = all modes.

**Ignore markers.** Honour `unslop-ignore` / `slop-example` comments and anything DESIGN.md lists under "Don't change".

---

## 1. Colour and effects (CE)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| CE1 | P0 | Purple→blue / purple→pink / cyan-on-dark gradient as the brand | code: gradient + violet/indigo/fuchsia stops | Pick one hue from the subject's world (its materials, signage, packaging) and use it flat. A gradient is allowed only as one focal point that the brand owns. | |
| CE2 | P0 | Gradient text on a headline (`background-clip:text`) | code | Solid ink. Emphasis comes from size, weight or position, never from a fill. | |
| CE3 | P0 | Framework stock swatch as accent (indigo-500, violet-600, blue-600 CTA) | code: utility/hex list | Mix the accent for this product in OKLCH; name the token by its job (`--signal-risk`, `--action`). | |
| CE4 | P1 | Coloured glow / zero-offset coloured shadow / neon halo | code: `0 0 Npx`, `shadow-[0_0_` | Elevation by a lightness step or a real offset shadow (y-offset + blur, low alpha). On dark, lighter surfaces; never light. | |
| CE5 | P1 | Glass by reflex (`backdrop-blur` + white/10 + border-white/20) on static panels | code | Solid surface one tone step from the ground. Glass only over moving media where legibility needs it. Context-dependent: Unslop UI comment data (Oct 2026) found glass/bento/mesh less common than assumed, so score it only when it is the page's main idea (S2), not as a lone nav blur. | |
| CE6 | P1 | Aurora blobs, orbs, radial haze or noise as the main idea of the hero | render | Let the subject carry the hero (a real product view, the work, a photo, a big statement in type). | P/E |
| CE7 | P1 | Accent spent everywhere (accent in >~5% of a screen, or 10+ places) | render: name the proportions | Accent on the primary action and ≤1 recurring thing; everything else is neutral. | |
| CE8 | P1 | Grey body text, or muted text below AA (4.5:1) on its *own* ground | code + render | Running text at full ink. Muted tones get a value per ground and are measured on each ground. | |
| CE9 | P1 | Grey text on a coloured surface | render | Secondary text tinted from that surface's hue, checked for contrast. | |
| CE10 | P1 | Dark mode chosen by category ("dev tool = dark") or navy/slate "dark" | inferred | Choose light or dark from the usage scene. Dark = a tinted near-neutral, elevation by +L steps. | |
| CE11 | P1 | One hue pretending to be two (accent and secondary <20° apart, different saturations) | code | One accent hue plus neutrals. A second hue only with a different job, clearly apart. | |
| CE12 | P1 | Pure #000 / #fff grounds and ink outside the tokens | code | Tint ground and ink a touch toward the anchor hue. | |
| CE13 | P1 | Raw hex / arbitrary values after tokens exist (mid-render improvisation) | code: `bg-\[#`, hex outside `:root` | Add the token first, then use it. One token contract. | |
| CE14 | P2 | Gradient wallpaper (stacked linear + radial gradients on several sections) | code | One gradient max per page, drawing the eye to one place, or none. | |
| CE15 | P0 | Glass + glow + gradient on the same surface | render | Never together. Keep at most one, only if the lane calls for it. | |
| CE16 | P1 | Coloured or dark sidebar on a light canvas | render | The sidebar is the same ground or one tone step; the active item is a neutral pill or ink change. | O |
| CE17 | P2 | Status colour on a zero/unchanged value, or up = green by reflex | render | Colour means good or bad for *this* metric (falling cost is good); zero is grey. | O |

## 2. Typography (TY)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| TY1 | P0 | Inter / Geist / Roboto / system as the *display* face on a Persuade/Experience surface, with no other decision | code: font-family | Choose a face from the subject: era, width, contrast and x-height that fit its world. State the reason in DESIGN.md. | P/E |
| TY2 | P1 | The "tasteful free-font cluster" picked because it is not Inter (Space Grotesk, Instrument Serif, Fraunces, Playfair, Syne, Sora, Bricolage, JetBrains Mono as personality) | code | These are examples of a *kind*, never picks. If one fits the subject, write why; never ship what the last three projects shipped. | P/E |
| TY3 | P0 | One word italic / serif / coloured / underlined inside a roman headline | code + render | The whole headline in one voice. If one idea needs weight, rewrite the line so it lands at the end. | |
| TY4 | P1 | Flat scale: ~7-9 near-equal sizes; two sizes too close to carry different jobs | code: count font-size values | 2-3 sizes do the visible work; ≤5 total; a ratio (≈1.2 dense apps, ≈1.25 product, ≈1.333+ expressive). Merge near-identical sizes. | |
| TY5 | P1 | Reflex `text-5xl font-bold tracking-tight` everywhere; hierarchy by size only | code | Hierarchy by weight + ink tier first, size second. Big type need not be bold. | |
| TY6 | P1 | Mono as costume (mono labels, kickers, meta on a non-technical product) | code + render | Mono only with a job: code, IDs, keys, aligned figure columns. Numbers elsewhere: `tabular-nums` in the text face. | |
| TY7 | P1 | Tracked ALL-CAPS labels scattered (more than 1 per screen) | code: `uppercase` + `tracking-` | Sentence case, one step smaller, untracked. No tracked-uppercase labels unless the brand or DESIGN.md requires them. | |
| TY8 | P1 | Hero extra text styles (4th/5th style: "Meet X" label + logotype + H1 + sub + kicker) | render: count styles above the fold | ≤3 text styles above the fold: headline, one sentence, action. | P |
| TY9 | P1 | Headline 3-4 lines / full sentence set as display | render at 390 + 1440 | Headline ≤2 lines at every width (~32 chars safe). The sentence goes in the supporting line. | P |
| TY10 | P1 | Prose measure outside 45-75ch, or text <13px running, <11px functional | code + render | Constrain the measure in `ch`; body 16px+ on pages, 14px allowed in dense apps. | |
| TY11 | P2 | Slack tracking on large display type | render | Display ≥32px tightened slightly in proportion to size; body tracking untouched. | |
| TY12 | P1 | Font declared but never loaded (the screenshot shows a fallback) | render + code | Load only the weights you use, `font-display: swap`, and a same-kind fallback. Confirm in the screenshot. | |
| TY13 | P2 | Title Case Everything | code + render | Sentence case for headings, buttons and labels. | |
| TY14 | P2 | Straight quotes, `...`, `--` | code | Curly quotes, the ellipsis character, real dashes. Nbsp between a number and its unit. | |

## 3. Layout and macrostructure (LA)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| LA1 | P0 | Stock section waterfall: hero → logo bar → 3 features → how it works → testimonials → pricing → FAQ → CTA → footer (≥6 stock sections) | render: silhouette list | Order the sections by what this audience must believe before acting. One structural idea (live demo first, comparison as spine, long argument, single story). | P |
| LA2 | P0 | Centred hero + pill badge + gradient headline + 2 buttons + screenshot | render | The first screen answers the visitor's first question in large type. One primary action named for what it does. Left-aligned or a composition from the subject. | P |
| LA3 | P0 | 3 equal icon-topped feature cards | code: `md:grid-cols-3` + icon + h3 + p | Real features are uneven: size by weight, show the feature working, or a list/ledger. | P |
| LA4 | P1 | Everything centred (>2 centred groups per page) | render | One left edge carries the reading line; centre one moment at most. | |
| LA5 | P1 | Same padding and same gap for every section, one repeated gap everywhere (monotone rhythm) | code + render | Tight inside a group, one larger step between groups, a different seam (ground change, rule, air) between chapters. | |
| LA6 | P1 | `max-w-7xl mx-auto` shell on every block | code | Width by role: measure for text, wide for media, full-bleed for fields; data tables get the full width. | P/R |
| LA7 | P1 | Near-miss alignment: many left x-positions (6+), icon/label/heading columns off by a few px | render: count edges | 2-3 shared edges; snap insets to the spacing scale; write the grid arithmetic. | |
| LA8 | P1 | Grid does not fit the item count (4 KPIs in 3 columns, a lone card next to a void, orphan on the last row) | render | Make the column count follow the item count; pair a narrow block with the next one. | |
| LA9 | P1 | Hole: blank stretch > half a screen, text in one half with the other empty, a short block stretched to 100vh | render, full-page slices | Close the space with the main element at a larger size, or cut the section. One deliberate rest per page. | P/E |
| LA10 | P2 | 100vh hero that locks the visitor | render | Height `min(100svh, content)` and let the next section peek in. | P |
| LA11 | P1 | Crowded heading (space above ≤ space below) | code: computed margins | Space above a heading ≥2× the space below. | |
| LA12 | P1 | The AI nav: wordmark left, 4-5 links, CTA right, full-width sticky with a bottom hairline, by reflex | render | Choose the nav from the genre: masthead, command bar, edge-aligned minimal, slab or none. If the standard nav fits, make it on purpose and quiet. | P/E |
| LA13 | P1 | The AI footer: 4 link columns + socials + © | render | A designed close: one line, a colophon, a statement or a letter. The name returns. | P/E |
| LA14 | P2 | Pricing: 3 cards, the middle one "Most Popular", tiers shown twice; "Contact us" as the only price | render | Price by how this buyer decides (a calculator, one plan plus add-ons, a table only). | P |
| LA15 | P1 | Different visual language per section (drift), or across pages (X1) | render side by side | One token contract, shared nav/footer, sections recomposed from the same parts. | |
| LA16 | P2 | Bento grid where cell size doesn't follow content weight | render | Cells sized by content, or a different structure. (Bento itself is low-signal.) | |
| LA17 | P1 | Off-scale gaps: spacing values with no shared base (26 / 44 / 46 / 30 / 38), insets like 13 / 11 / 7, stray extra space above single items | code: list margin/padding/gap values | Pick a base unit and its multiples; snap every gap and inset; one pitch inside a group, one larger step between groups. | |

## 4. Components (CO)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| CO1 | P0 | Untouched shadcn / MUI / Bootstrap / Chakra (stock card recipe, `--radius: 0.5rem`, default baseColor) | code | Keep the library and theme it: radius, surfaces, type, focus and density from DESIGN.md. | |
| CO2 | P1 | `rounded-2xl shadow-lg` + border on every card; ghost card (border + bg + shadow on nothing) | code | Surface ladder: air → hairline → tinted well → card only for independent content. Border OR shadow, never both. Keep shadows faint (total alpha ≈0.12 or less). | |
| CO3 | P1 | Card in card / bordered box inside a well | render | Group by proximity and dividers inside one container. | |
| CO4 | P1 | Coloured left/top stripe border on rounded cards or alerts | code: `border-l-4`, `border-left: [3-9]px` | State in the content (an icon plus words), or a full 1px tinted outline. | |
| CO5 | P1 | Icon in a tinted rounded chip, the icon a shade darker than the chip (red/green/blue/purple set) | code + render | No chip. If the icon earns a place, an outline icon at text size in the text colour. | |
| CO6 | P2 | ✨ "New: AI-powered" pill badge above the H1 | code + render | Cut it. Put a real announcement in a line of copy with a date, or nothing. | P |
| CO7 | P1 | One medium radius (12-16px) on everything | code | A radius scale by role (control < card < sheet) from the lane; nested radius = outer − padding; pills only for small controls. | |
| CO8 | P1 | Two filled primary buttons side by side, or mixed button styles | render | One filled primary per view; the second action is a quiet button or a text link; one height per row. | |
| CO9 | P1 | Aceternity / Magic UI effects shipped as-is (spotlight cards, beams, meteors, marquee logos) | code | The effort test: would you build this if it cost a week? Otherwise cut it. | |
| CO10 | P2 | Status-chip soup (a chip on every row and field) | render | One status per object; words of the trade; real state only. | O |
| CO11 | P1 | Modal by reflex for things that fit inline | render | Inline edit, a side panel, or a page. A modal is the last answer. | O |
| CO12 | P1 | Reinvention: div onClick, a hand-rolled dropdown with no keyboard support, one-off classes duplicating a component | code | Native → headless primitive → hand-roll with the full keyboard/ARIA contract. | O |
| CO13 | P1 | Radius out of proportion: a big radius (>16px) on small chips or cards, 5+ distinct radii on one page, inner corner not concentric with the outer one | code: probe (distinct radii, radius vs height) | Radius grows with the element; 2-3 radius tokens; inner = outer − padding. | |

## 5. Icons and imagery (IC)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| IC1 | P0 | Emoji as icons, bullets or nav (🚀 ✨ ⚡ 🔥 📊 👋) | code | One outline icon family at one size and one stroke. If the emoji encoded an entity, make it a small colour dot reused in the data. | |
| IC2 | P1 | Two icon libraries, mixed strokes or sizes | code + render | One family, one stroke weight, one size step, optically aligned. | |
| IC3 | P2 | Overused glyphs as feature art (Sparkles, Zap, Rocket, Shield, ArrowRight, CheckCircle2, ✦ as "AI") | code | An icon that does a job (collapse, sort, open), or no icon. | |
| IC4 | P1 | Decorative icons where a functional one belongs (a bell that does nothing) | render | Replace with the function the spot needs (collapse sidebar, chevron for children), or cut. | O |
| IC5 | P1 | Clip art / undraw / storyset / 3D blobs / isometric people | code + render | A bespoke asset made in the UI's own material and carrying the product's mark, a real photo, or type and colour alone. | |
| IC6 | P1 | Placeholder identities presented as real (pravatar, DiceBear, `bg-muted aspect-video` box) | code | A labelled slot (`[photo: founder]`) that reads as a slot. | |
| IC7 | P1 | Div-based fake product UI / grey bars as a "screenshot" | render | A real HTML fragment at true size with real labels and numbers that add up, or a capture of the real product. | P |
| IC8 | P1 | Blurry, low-res or stretched assets; mixed photo treatments | render | Assets at 2× display size, one crop and grade across a set, a reserved aspect ratio. | |
| IC9 | P2 | Device frames / fake browser chrome with traffic lights around a mock | render | The product content without the frame, or one real device frame with real content. | P |
| IC10 | P2 | Generic logo: black square with a letter, or a gradient tile behind a sparkle | render | The product's own mark. If none exists, a wordmark set in the chosen face. | |

## 6. Copy (CP)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| CP1 | P0 | Mad-lib headline: "The AI-powered platform for modern teams", "Build faster. Ship smarter." | render | Say what it is, who it's for and why it matters, in the product's own nouns. Cover-the-logo test: if a competitor could print it, rewrite. | P |
| CP2 | P1 | Buzzwords: unlock, supercharge, seamless, elevate, effortless, empower, revolutionize, next-generation, all-in-one, game-changer | code: rg list | A specific noun and a real number only this product can say. | |
| CP3 | P1 | Rebuttal cadence ("Not just X. It's Y.", "Not a feature. A platform.") and staccato slogans; swappable benefit triplets ("Save time. Work smarter. Scale faster.") | code + render | One plain claim followed by its proof. Competitor test: if a rival could print the line unchanged, rewrite it. | |
| CP4 | P1 | Generic CTAs: Get started / Learn more / Book a demo / Submit | code | The button names the action and its object ("Create invoice run", "Compare plans"); the same verb through the flow. | |
| CP5 | X | Invented proof: "Trusted by 10,000+ teams", 99.9%, 4.9/5, fake logos, a "John Doe, CEO" quote, invented bio facts (years, city, team size, availability) | code + render | Only supplied truth. Otherwise a labelled slot (`[testimonial — needs a real customer quote]`). Proof needs period, unit and source. | |
| CP6 | P1 | Greeting with emoji as the title ("Welcome back, Damir! 👋", "Hi, I'm Alex 👋") | render | A context noun (period, entity) as the title, with an optional second line about the data. On a portfolio: the line only this person could write (what they make, for whom). | O/E |
| CP7 | P1 | Subtitle reflex (a sub restating the title), botsplaining ("Click the button above"), leaked design notes ("This card shows…") | render | Cut it. If a sub stays, it says something the title doesn't. | |
| CP8 | P1 | Labelling everything (label + placeholder + helper all say the same) | render | One name per thing; the placeholder shows the format; the helper only when needed. | |
| CP9 | P1 | Vague polite errors ("Something went wrong") | code + render | What happened + why, if known + the next action. | |
| CP10 | P2 | Em-dash habit in UI copy; middle-dot meta strings; "→" stapled to links | code | A full stop, colon or comma; plain links; meta written as words. | |
| CP11 | P2 | Hype punctuation, "AI" or tier badges in the product name ("EmberAI PRO") | render | The plain name. Plan or tier lives in the account area. | |
| CP12 | P1 | A pile of trust badges, or proof shown before the product is explained | render | Explanation first, then proof next to the claim it supports. | P |
| CP13 | P2 | Performative labels ("Field notes", "Quietly trusted by", "hand-crafted in…") | render | A plain section heading in the reader's words, or none. | |
| CP14 | P2 | Leading with what the product is *not*, or with comparisons to other products; picking a fight ("no fluff", "unlike other agencies") | render | Lead with what it does. | P |
| CP15 | P2 | Filler tics: presumptive intensifiers ("real", "actually", "truly", "already"), redundant owners ("your existing", "your own"), staged run-ups ("Here's the thing:") and one-line mic-drop closers | code + render | Delete the word and reread; keep it only if the sentence loses meaning. End on the fact, not a punchline. | |
| CP16 | P2 | One action, many labels: the same action is "Get started", "Try it" and "Start free" on one page | render | One action = one label everywhere, and the confirmation reuses its verb. | |
| CP17 | P1 | Chatbot residue in product copy: "Certainly!", "Great question!", "I hope this helps", "Let me know if", "As an AI", "Here is an overview of", or tool leftovers (`oaicite`, `contentReference`, `turn0search`, `utm_source=chatgpt`) | code: rg | Delete it. UI strings are written to the user of the product, never as a reply to a prompt. | |
| CP18 | P2 | Second-tier model vocabulary in UI copy: vibrant, pivotal, crucial, tapestry, realm, beacon, multifaceted, meticulous, paramount, transformative, groundbreaking, myriad, holistic, world-class, industry-leading, "in today's…", "at its core", "dive in" | code: rg (text context only) | The plain word, or the fact it stood in for. One hit is noise; three on a page is a pattern. | |
| CP19 | P2 | Padded claim shapes: participle riders (", ensuring seamless…", ", empowering teams"), "serves as / stands as / boasts" for "is / has", "whether you're a X or a Y", false ranges ("from startups to enterprises"), actorless "this enables…" | code + render | Say who does what: "You mark the job done. Flowpilot sends the invoice." Name the real audience or drop the range. | |
| CP20 | P2 | Uniform feature copy: every card the same sentence shape and length, a triad by reflex, a bold label that restates its line ("Fast: fast invoicing"), symbol-speak micro-copy ("Draft → send → paid") | render | Let each item take the length its content needs; the label names the thing and the line adds a new fact; whole words in running copy. | |

## 7. Dashboards and data (DA)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| DA1 | P0 | Dashboard theatre: 4 equal KPI tiles with tinted icon circles + generic chart + activity feed | render | One question per screen. Default to one container split by dividers; a hairline card only when it groups a figure with its context. | O |
| DA2 | P1 | Big bold brand-coloured KPI figures (36-48px+, 700+) | code + render | Medium weight in ink; the answer figure ≥1.3× its siblings; colour only on a good/bad delta. | O |
| DA3 | P1 | Deltas with no baseline ("+12.5%" pill everywhere) | render | Every delta names its window ("+12% vs last month"); a sign in the text, not only in the colour. | O |
| DA4 | P1 | Sparkline on every KPI | render | A sparkline only where the shape is the point; otherwise the figure + delta. | O |
| DA5 | P1 | Smoothed spline + gradient area + dots on every point | code: `curve`, `tension`, `monotone` | Straight segments, 2px, markers only at annotated points, fill none or ≤14% flat tint. | |
| DA6 | P1 | Glow on chart lines | code + render | A solid line. A direct end label instead of a glow for emphasis. | |
| DA7 | P1 | Rainbow series (>4 hues) / colour-only series coding | render | One hue per chart (accent + neutrals), a lightness ramp, direct labels or a non-colour cue (dash, marker). | |
| DA8 | P1 | No scale: chart without y ticks, or ticks that don't top the max, rotated x labels | render | 4-7 round ticks, the top tick above the max, a zero baseline for bars, 4-8 x labels, unrotated. | |
| DA9 | P1 | Chart scaffolding: frame box, dense/dark gridlines, thick axes, 3D, shadows; a legend on a single series | render | 3-5 faint 1px gridlines or none, no y-axis line, no legend for one series. | |
| DA10 | P1 | A chart title that names the chart ("Line chart of weekly users"), reading instructions | render | The title states the finding; the axis labels carry the rest. | |
| DA11 | X | Numbers that don't add up, totals ≠ parts, impossible dates, the same date or day count told two ways, state copy that contradicts another region | inferred: recompute | One dataset; totals from displayed parts; dates in sequence. | |
| DA12 | P1 | Fat donut / pie / gauge for part-whole | render | A stacked horizontal bar, a sorted bar list, or a thin ring with ≤5 parts. | |
| DA13 | P1 | Tables: zebra rows, uppercase header band, left-aligned numbers, a chip/avatar/kebab on every row | render | Rules + alignment; numbers right-aligned and tabular; one status per row; hover = outline. | O |
| DA14 | P2 | More than 2 live/pulse indicators per view | render | ≤2, and only on real live state. | O |
| DA15 | P1 | Top bar of search + bell + avatar + Export/Share/date cluster by reflex | render | A top bar only if it holds something real; one date range at page level OR per card. | O |
| DA16 | P1 | Everything visible at once (no progressive disclosure) | render | Show what this step of the job needs; the rest behind a clear, discoverable control. | O |
| DA17 | P1 | Self-rated skill bars, percentage rings or star ratings ("React 95%") | code + render | Numbers need a unit and a source. Show what was built with each tool (project, year, role), or list the tools plainly. | E |

## 8. Motion (MO)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| MO1 | P0 | The same fade-up on every section (`whileInView`, `data-aos`, `initial={{opacity:0`) | code | Content is present at load. P/E: one signature moment from the concept. O: feedback only. | |
| MO2 | X | Content hidden until JS/scroll fires (blank bands, an FAQ that shows one question) | render with JS off + fast scroll | Visible by default; reveal only under `.js` / no-preference, and it fails toward visible. | |
| MO3 | P1 | Scroll-jacking, pinned build-ups, smooth-scroll libraries taking over the scrollbar | render | Native scroll. A scroll scene only if it explains something and the scrollbar still maps to the page. | |
| MO4 | P1 | Effects that exist because they were easy: cursor-follower, a button that chases the cursor, a line that follows the scroll, meteors, spotlight edges | code + render | The effort test. Keep only an effect that carries the product's message. | |
| MO5 | P1 | Hover lift / `hover:scale-105` on every card, including non-interactive ones | code | Hover only on interactive things; the target gets a little brighter or clearer, with no layout shift. | |
| MO6 | P1 | Hover that fades or hides the target, or shifts the layout | render: hover | Hover invites: one step more contrast. | |
| MO7 | P1 | Bounce/elastic easing on UI, `transition: all`, animating width/height/top/left | code | Ease-out on entrance, transform/opacity only, named properties. | |
| MO8 | X | No `prefers-reduced-motion` fallback while motion exists | code | Design the reduced state: drop travel, scale and parallax; keep opacity/colour; content complete. | |
| MO9 | P2 | Count-up stats, typewriter/scramble text, preloaders, auto-rotating carousels without pause | code + render | Show the final number; static text; pause controls; no gates. | |
| MO10 | P2 | Things moving while the user reads (looping marquees, pulsing dots, floating shapes) | render | Stillness during reading. A loop pauses off-screen and has a pause control if it lasts >5s. | |
| MO11 | P1 | Entrances that grow from nothing (`scale(0)`) or start slow (ease-in on UI) | code: `scale(0)`, `ease-in` on transitions | Start close to final size with opacity; ease-out so the first frames already respond. | |
| MO12 | P2 | Exit as long as (or longer than) the entrance; UI transitions over ~300ms | code + render | Exits shorter than entrances; UI feedback stays under ~300ms (see [motion.md](motion.md)). | |
| MO13 | P1 | Animating high-frequency or keyboard-driven actions (command palette, list navigation, toggles used all day) | render | Actions done many times a day respond instantly, with no animation. | O |
| MO14 | P2 | Hover styles not gated to devices that can hover (they stick after a tap on touch) | code: `:hover` with no `(hover: hover)` media | Wrap hover effects in `@media (hover: hover) and (pointer: fine)`. | |
| MO15 | P2 | Popovers, menus and tooltips that scale from their own centre | code + render | `transform-origin` at the trigger, so the surface grows out of what opened it. | |

## 9. States and accessibility (ST)

| ID | Sev | Tell | Detect | Alternative | Mode |
|---|---|---|---|---|---|
| ST1 | P0 | Missing states: no loading / empty / error / success / disabled per data region and form | code + render via the `?state=` switch | Every region has 4 states. Empty = what belongs + the one action. Error = what broke + when it was last good + retry. | |
| ST2 | P1 | In-product defaults: 3-step onboarding with dots, illustration + "No data yet" empty state, a spinner that flashes | render | States in the product's own words. Skeletons in the final layout. A spinner delayed ~150ms or shown for a minimum time. | O |
| ST3 | X | `outline-none` with no replacement; no visible `:focus-visible` | code | A focus ring ≥3:1 contrast, instant (never fading in), not built from the border. | |
| ST4 | X | Horizontal scroll at 390px; `100vw` widths; missing `min-width:0` on flex/grid children | code + render: `scrollWidth > innerWidth` | `overflow-x: clip` on html/body only as a guard; fix the cause (`min-width:0`, `minmax(0,1fr)`, `overflow-wrap`). | |
| ST5 | P1 | Bare `100vh` / `h-screen` (mobile jump) | code | `dvh` / `svh`. | |
| ST6 | P1 | Inputs under 16px on mobile (iOS zoom); hit targets <24px (44 on touch) | code | 16px inputs on mobile; a hit area ≥44 via padding or a pseudo-element. | |
| ST7 | X | Icon-only buttons without an accessible name; colour-only status | code | `aria-label`; status in words or a shape too. | |
| ST8 | P1 | Inert controls: links to `#`, dead tabs, fake buttons, decorative form fields | code + click-through | Wire it, or remove it. Never ship a control whose result is not visible. | |
| ST9 | P1 | Essential info or function only on hover | render: touch/390 | Visible by default, or a tap/focus equivalent. | |
| ST10 | P2 | Unthemed browser surfaces: default `::selection`, scrollbar, caret, underline offset; no `color-scheme` | code | Theme all of them from the tokens (see [states-a11y.md](states-a11y.md)). | |
| ST11 | P1 | Missing `:active` / `:disabled`; disabled by opacity only with no reason given | code | A press state; disabled stays legible and says why. | |
| ST12 | X | Body text contrast below 4.5:1, or large text/icons/field edges below 3:1 | code: probe + render | Measure each tier on each ground and in both themes. | |
| ST13 | P1 | Destructive action with no undo or confirmation, or a confirm dialog on a reversible action | render | Undo for reversible actions; a confirmation that names the object for irreversible ones. | O |
| ST14 | X | Deceptive patterns: confirmshaming, fake scarcity or countdowns | render | Plain choices, real stock and time only. | |
| ST15 | P1 | Unfinished work shipped: lorem ipsum, TODO / FIXME text, "Coming soon" links, internal notes or prompts visible in the UI | code: `lorem`, `TODO`, `coming soon` in markup | Real content, a labelled slot in the report, or remove the element. | |

## 10. Second-order defaults, 2025-26 (SD)

"The fix that became the look." Each one is a tell when it is picked *because it is not the first-order default*. Any two of them together is a strong signal.

| ID | Sev | Tell | Detect | Alternative |
|---|---|---|---|---|
| SD1 | P1 | Cream/bone ground + terracotta/rust/clay accent + high-contrast serif display (also with sage/forest green) | code: cream hex + serif list | Ground and accent from the subject's world; if warmth is right, write what in the subject makes it warm. |
| SD2 | P1 | Near-black + one acid-green / vermilion / lime accent | code + render | The usage scene decides dark; the accent comes from the product's meaning, not from "contrast looks bold". |
| SD3 | P2 | Broadsheet cosplay: hairlines everywhere, zero radius, dense columns, small caps | render | Editorial structure only for a reading product; otherwise structure from the content's own shape. |
| SD4 | P1 | Template chrome: tracked eyebrow on every section, middle-dot meta, "WORD — fragment", #0B0B0B/#111 as black, "→" on links | code + render | Open sections in one of the ways in [pages.md](pages.md) (a heading that announces itself, a lead-in, a change of ground). |
| SD5 | P1 | One accented word per headline (the italic serif word) | code | = TY3. |
| SD6 | P1 | Decorative 01 / 02 / 03 numbering where there is no real sequence | code + render | A real `<ol>` only for a real sequence; otherwise headings that name the thing. |
| SD7 | P2 | Fake window chrome (traffic lights) or a terminal frame as ornament | code | Real content, unframed. |
| SD8 | P2 | The "emerald escape" (switching purple to emerald/teal and calling it fixed) | code | A new unspecified default is not a fix. Derive the hue. |
| SD9 | P1 | Category-coded palettes: devtools = charcoal + cyan + mono; health/HR = cream + soft blue + "trustworthy" serif | inferred | Name what *this* product's world looks like, not the category's. |
| SD10 | P1 | Specimen fall-through: the skill's own favourite macrostructure repeating across projects (big type + hairlines + numbered labels) | compare against earlier `.unslop/` reports | Stamp the macrostructure in a CSS comment; pick a different one next time; vary ground, face, macrostructure and signature. |
| SD11 | P1 | Shader, WebGL, particle or 3D-scene effects on a local-business, service or product site (cafe, restaurant, hotel, clinic, shop) where photographs should lead | render | Photographs, flat colour, type and one dealt moment. Effects only when the subject is technical (software, AI, gaming, hardware). |
| SD12 | P2 | A caption or description under every image, render or visual | render | Credits in one footer line; let the picture speak. |
| SD13 | P1 | One hero object or 3D scene carrying more than the hero plus two sections | render | Give the next sections a different kind of visual (context photo, close-up, still diagram, type moment). |
| SD14 | P1 | 3D with no static poster or fallback, a canvas as the LCP element, or scroll-scrubbed pre-rendered video presented as live 3D | inferred + render | Poster is the LCP; canvas loads after LCP; say honestly what is video and what is live. |
| SD15 | P2 | Component-library defaults left in: the library's own hex ramp (`#050505`, `#0E0E0E`, `#FAFAFA`), its brand text in a nav, its demo copy | render + rg | Re-token every colour to the site's CSS variables and replace all demo text before review. |

## 11. Gallery fashion (GF), common on award sites, still a default when unearned

| ID | Sev | Tell | Detect | Alternative |
|---|---|---|---|---|
| GF1 | P2 | Mono micro-labels and index numbering as decoration | code | See TY6 / SD6. |
| GF2 | P2 | Design-tool chrome as ornament: crosshairs, crop marks, rulers, dashed guides, visible grids | render | Never draw the grid; let alignment show it. |
| GF3 | P2 | Agency micro-meta: local time, coordinates, weather, version stamps, "©2026 — Scroll" | render | Cut it, unless it's a real fact the visitor needs. |
| GF4 | P2 | Vertical rotated text, `<br>`-broken italic headlines, a decorative text strip at the hero bottom | render | Plain horizontal type; break lines between phrases at every width. |
| GF5 | P2 | Scroll cue ("Scroll ↓", a bouncing arrow) | render | Let the next section peek in. |
| GF6 | P2 | Fake version footers, live-stock counters or status dots ("Available for work") as decoration | render | Real state only. |

## 12. Low-signal list (stamped 2026-10)

Flag these only inside a combination or a signature. Never lead an audit with them, and never put them in a score alone:
- bento grid
- glass by itself
- mesh / aurora gradient by itself
- dark mode by itself
- Tailwind / shadcn *themed*
- rounded corners by themselves
- uniform padding (S1, soft)
- Corporate Memphis (pre-AI)
- centred section headings by themselves
- a tasteful hover on cards that reinforces the brand

Over-flagging teaches people to ignore the tool. Re-date this list when research mode runs ([research-protocol.md](research-protocol.md)).
