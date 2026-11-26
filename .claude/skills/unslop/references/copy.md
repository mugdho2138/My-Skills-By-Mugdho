# Copy

Read this in pass 5 and in the proof-honesty pass. Generated copy is the fastest tell to spot and the cheapest to fix.

## The rules

1. **Say what it is, for whom, and why it matters,** in the product's own nouns. Cover-the-logo test: if a competitor could print the sentence unchanged, rewrite it.
2. **Specific beats impressive.**
   - Replace each buzzword with the noun or number it was hiding. "Seamless invoicing" becomes "Invoices go out the moment a job is marked done".
   - One real-number sentence per page does more than ten adjectives.
3. **Plain names.** The product name has no "AI", "PRO", tier badge or emoji. The plan lives in the account area.
4. **Titles are context nouns** in apps: the period, the entity, the view ("October 2026", "Acme Ltd"). No greetings, no emoji.
5. **Buttons name the action and its object,** and the same verb carries through the flow ("Send reminders" → toast "12 reminders sent"). Not "Get started", "Learn more" or "Submit".
6. **One name per thing:**
   - The label names it.
   - The placeholder shows the format ("name@company.com").
   - Helper text appears only when it adds something.
   - Never all three saying the same.
7. **Errors:** what happened + why (if known) + what to do. "Card declined by your bank. Try another card or contact your bank." Not "Something went wrong".
8. **Empty states:** what belongs here + the one action. Not "No data yet" next to an illustration.
9. **Sentence case** everywhere: headings, buttons, labels, nav, table headers.
10. **Cut the scaffolding:**
    - a subtitle that repeats the title
    - "Click the button below"
    - design notes leaking into UI ("This card shows your revenue")
    - performative labels ("Field notes", "Quietly trusted by", "Hand-crafted in…")

11. **Say what it does, not how it feels.** "Invoicing that feels effortless" names a feeling. Restate each line as an instruction, a fact or a number ("Marked done at 16:40, invoice sent at 16:41"). If it cannot be restated, cut it.
12. **Swap test.** Change the nouns in a sentence to another product's. If it still reads true, it says nothing about this one; give it a fact, a decision, a number or a consequence only this product has.
13. **Put the actor back.** "This ensures timely payment" becomes "Flowpilot sends a reminder at 7 and 14 days." Prefer "is" and "has" over "serves as", "stands as", "boasts". Cut participle riders (", ensuring…", ", empowering…").
14. **Vary the shape across a set.** Cards, steps and FAQ answers take the length their content needs. Equal-length triads, a bold label that restates its line ("Fast: fast invoicing") and a symbol shorthand in running copy ("Draft → send → paid") are layout talking, not content.
15. **Strings are for the user, not a reply.** No "Certainly!", "I hope this helps", "Let me know if", "Here is an overview of" in the product, and no leftover tool markup (`oaicite`, `turn0search`, `utm_source=chatgpt`).

## Guards against over-editing

- **Keep a real voice.** A founder's blunt line, a trade term, an honest "we don't do X", a deliberate short sentence the brand repeats: leave them. A tell is a default nobody chose; a choice someone can defend is not one.
- **No replacement formula.** Do not swap one slop shape for another (a punchy fragment, a tidy triad, a forced contrast). Plain and specific wins.
- **Do not invent to be specific.** If the real number, name or mechanism is not supplied, write a labelled slot, not a plausible fact (CP5).
- **Evidence, not authorship.** Report the pattern, the quoted line and the fix. Never say "this was written by AI"; a pattern cannot prove who wrote it.

## Banned patterns, with their replacements

| Pattern | Replace with |
|---|---|
| "The AI-powered platform for modern teams" | What it does + for whom + the result, in their nouns |
| unlock, supercharge, seamless, elevate, effortless, empower, revolutionize, next-generation, all-in-one, game-changer, cutting-edge, leverage, streamline, robust | The specific action, object or number |
| "Not just X. It's Y." / "Not a tool. A platform." | One plain claim + its proof |
| "Build faster. Ship smarter. Scale effortlessly." staccato slogans | One full sentence that says something checkable |
| "✨ New: AI-powered" pill | A dated line of real news, or nothing |
| "Welcome back, Damir! 👋" | "October 2026" + an optional muted line about the data |
| "Let's build something amazing together" | What working together involves, and the next step |
| Em dash in UI copy | A full stop, colon or comma. Never spaced hyphens |
| "Read more →" with arrows stapled to links | A plain link that names its destination |
| Middle-dot meta strings ("5 min · Design · 2026") | Meta written as words or set in separate fields |
| Hype punctuation (!!, ✨, 🚀) | Plain punctuation |
| Leading with what it is *not*, or with competitor names | Lead with what it does |
| Picking a fight: "no fluff", "unlike other agencies", "no BS" | Say what you do; let the reader compare |
| Swappable benefit triplets ("Save time. Work smarter. Scale faster.") | One benefit only this product can claim, with its number |
| Intensifiers: real, actually, truly, already, literally, genuinely | Delete; reread; keep only if meaning is lost (CP15) |
| Redundant owners: "your existing tools", "your own data" | "your tools", "your data" |
| Staged run-ups ("Here's the thing:", "The best part?") and one-line mic-drop closers | Start with the point; end on the fact |
| The same action labelled three ways ("Get started" / "Try it" / "Start free") | One action = one label on every page (CP16) |
| "Certainly!", "Great question!", "I hope this helps", "Let me know if" in the UI | Delete; write to the user, not as a reply (CP17) |
| vibrant, pivotal, crucial, tapestry, realm, beacon, multifaceted, meticulous, paramount, transformative, groundbreaking, myriad, holistic, world-class, industry-leading | The plain word or the fact (CP18) |
| ", ensuring seamless…", "serves as a hub for…", "from startups to enterprises", "whether you're a X or a Y" | Who does what, for whom, named (CP19) |
| Three cards of equal length, a bold label restating its line | Each item at its own length; the line adds a new fact (CP20) |

## Proof

- **Never invent proof:** no user counts, uptime, ratings, logos, testimonials, case-study numbers or names. This is CP5, weight 15.
- **Proof has a period, a unit and a source:** "1,240 invoices sent in September 2026 (our data)".
- **Missing proof becomes a labelled slot** that reads as a slot in the UI and in the report:
  - `[metric: teams using it weekly, needs real number + period]`
  - `[quote: customer name, role, company, needs a real quote]`
  - `[logos: 3-5 real customers, need permission]`
- **Explanation comes before proof.** Each testimonial sits next to the claim it supports and includes one specific detail. No trust-badge pile (CP12).
- **No conversion promises** in this skill's reports. Talk about clarity and trust.

## Micro-copy checks

- Numbers: consistent format; the unit next to the number with a non-breaking space; "fewer" for counts.
- Dates: one format per product; relative ("2 h ago") only where recency matters, with the absolute date on hover.
- Truncation: ellipsis with the full text available (tooltip or expand); never mid-word on names.
- Search placeholder: the verb ("Search"), or "Search invoices". Shortcut keys go in separate keycaps, not inside the string.
- Confirmation dialogs name the object and the consequence ("Delete 'Q3 report'? This removes it for everyone.").
