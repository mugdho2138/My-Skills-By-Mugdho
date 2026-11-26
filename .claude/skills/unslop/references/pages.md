# Pages (Persuade, and Read structure)

Read this for landing pages, marketing sites, pricing, launch pages and the macrostructure pass.

A persuade page makes one argument to one audience and ends in one action. The generated page makes no argument. It fills a template.

## Before layout: the argument

Write these four lines in the report before touching sections:
1. **Who** is the visitor, and what are they doing when they land? (Searching, referred, comparing, returning.)
2. **What must they believe** before they act? List 3-5 beliefs in the order they need them.
3. **What proves each belief?** Real proof you have, or a slot.
4. **What's the one action?** Name it with its verb + object.

The section order comes from line 2, not from the template.

## The first screen (hero)

The hero must answer four questions in large type:
- **What is it?**
- **Who is it for?**
- **Why does it matter?**
- **What do I do next?**

Rules:
- **The headline** says what, for whom and why, in ≤2 lines at every width (about 32 characters per line is safe). It's written in the product's own nouns. Cover-the-logo test: a competitor couldn't print it.
- **The supporting line** is literal: one sentence that says what it does, without metaphor.
- **≤3 text styles above the fold:** headline, one sentence, action. No "Meet X" label on top of a logotype on top of an H1.
- **One primary action.** The second action, if any, is a quiet text link.
- **Show the thing:** a real product view at true size, the work, a real photo, or a big typographic statement. Never a grey-bar fake screenshot, blobs or orbs.
- **Height:** `min(100svh, content)`. Let the next section peek in (a few pixels of its top edge or heading) instead of a scroll cue.
- **The nav stays readable** over any media (a solid or scrimmed band); it never vanishes over light imagery.

## Macrostructure: break the waterfall

The stock sequence is hero → logo bar → 3 features → how it works → testimonials → pricing → FAQ → CTA → footer. Pick one structural idea that fits the argument instead. Examples of structural ideas (not a menu to rotate):
- **Demo first:** the product working is the hero; the explanation follows.
- **Comparison as spine:** a before/after or old/new way carries the page.
- **The long argument:** one essay-like column with proof inline, for considered purchases.
- **One story:** a single customer's job told start to finish, with real data.
- **The ledger:** a dense, scannable list of what you get, for buyers who compare specs.
- **The calculator:** the visitor's own numbers drive the page.

Stamp the choice in the report's Direction line, e.g. `macro: comparison-spine`. The mirror check reads it so the next project picks differently.

## Sections

- **Features are uneven.** The most important one gets the most room and is shown working. The rest can be a compact list. Never 3 equal icon cards by reflex.
- **Break symmetry once,** where it carries meaning (the one feature that matters, the one quote that proves the claim).
- **Vary the openings.** Ways to open a section:
  - a heading that announces itself
  - a lead-in sentence
  - a change of ground
  - a full-bleed image
  - a number with its proof
  - a question the visitor has
  - a quote
  - a single line of large type
  - a list
  - a diagram
  - a demo
  - silence (no heading, just the content)

  Not a tracked eyebrow on every block.
- **Vary the seams:** a ground change, a rule, generous air, or overlapping media. One seam type for the whole page is a tell.
- **One CTA per section at most.** Most sections need none.
- **Proof after explanation.** A testimonial sits next to the claim it supports, with a name, role, company and a specific detail. No trust-badge pile.
- **Pricing:** shaped by how this buyer decides (one plan + add-ons, a calculator, a comparison table). Tiers shown once. No "Most Popular" ribbon by reflex.
- **FAQ:** real questions from sales and support, all visible or in native `<details>`. Never JS-gated so that only one shows.

## Nav and footer are designed

- **Nav:** choose from the genre. Options:
  - masthead
  - edge-aligned minimal
  - a command bar
  - a slab
  - no nav on a one-page argument

  If the standard wordmark + links + CTA fits, make it on purpose: quiet, with the right link count.
- **Footer:** a designed close. Options:
  - one line
  - a colophon
  - a last statement plus the action
  - a short letter

  The name returns. The 4-column link grid only when the site really has that many destinations.

## Proof honesty

- Every number has a period, a unit and a source ("1,240 invoices sent in September 2026, our own data"). Otherwise it becomes a slot: `[metric: invoices sent last month, needs real number]`.
- Logos only with permission and only real customers. Otherwise use `[logos: 3-5 real customers, need permission]` or cut the section.
- Quotes only from real people. Otherwise use `[quote: customer, role, company, needs a real quote]`.
- Never "Trusted by 10,000+ teams", "99.9% uptime", "4.9/5" or "John Doe, CEO" unless supplied and true.

## Read surfaces (docs, blog, changelog)

- Measure 45-75ch; body ≥16px; line-height by measure (longer lines need more).
- Navigation: a sticky table of contents on wide screens; prev/next at the end; headings linkable.
- One reading face; code in mono with a visible background step; links underlined with an offset.
- No motion while reading. No popups mid-article.

## Responsive checks for pages

- At 390: the headline ≤2-3 lines, no horizontal scroll, the CTA visible without a long scroll, images cropped on purpose (not squashed), tables scrollable inside their own container with a visible cue.
- At 768: no awkward 2-column orphans; nav either fits or collapses.
- Test with real long content: the longest name, a 3-line title, a missing image.
