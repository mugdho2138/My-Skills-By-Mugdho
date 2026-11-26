# Research protocol (research mode)

Read this when running `/unslop research [topic]`, or when the catalog's low-signal stamp is more than about 6 months old.

The catalog is a **growing library.** Tells change every year: the "tasteful" fix of 2025 is the default of 2026. Research mode keeps it current without bloating it.

## Rules

- **Read-only.** Never log in, post, comment, vote or message anyone. Use public pages, transcripts and mirrors.
- **Use the `anthropic-skills:deep-web-research` skill** for the search itself (it searches platform by platform, verifies sources and checks saturation).
- **Describe, never extract.** Note what a reference does and why it works, in words. Never copy a live site's tokens, layout, text or assets.
- **Write in our own words,** with a credit in [sources.md](sources.md).
- **Prefer evidence over opinion:**
  - measured studies (sampled sites, counted patterns)
  - repeated independent mentions
  - practitioner critique with examples
  - single posts last

## Steps

1. **Scope:** the topic ("dashboards 2027", "portfolio tells", "new second-order defaults") and the date window.
2. **Search** with deep-web-research: X, Reddit (design and vibe-coding subs), YouTube transcripts, Hacker News, dev.to / Medium / blogs, GitHub skill repos. One platform per query; snowball from the best results.
3. **Baseline sampling (optional, strong):** generate or collect 5-10 fresh outputs for a common brief (e.g. "a landing page for an invoicing tool") with current tools. Whatever repeats across most of them is a current default. Record the counts.
4. **Write the findings** to a dated notes file in the project or research folder (`research-YYYY-MM.md`). For each candidate tell:
   - the pattern
   - its evidence (sources + counts)
   - a proposed ID, severity and detection
   - **an alternative written as a procedure**
5. **Conflict check:**
   - Does a candidate contradict an existing rule or a conflict resolution? Write both sides and a proposed resolution.
   - Does an existing tell now look low-signal? Propose moving it to §12.
6. **Ask the user** before editing the catalog. Then:
   - Add the rows to the right section with the date.
   - Re-date the §12 stamp.
   - Add credits to sources.md.
   - Update scan-patterns.md if there's a new rg pattern.
7. **Budget:** one research run, 15-30 searches, saturation rule. If a source is blocked, try a mirror once; otherwise list it under gaps.

## What not to add

- Single-source opinions with no examples.
- Named replacements ("use font X", "use colour Y"). The alternative is always a procedure.
- Taste rules that only fit one lane. Those belong in a project's DESIGN.md.
- Claims that a pattern proves AI authorship.
