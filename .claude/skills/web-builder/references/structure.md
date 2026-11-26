# Structure reference

Contents: 1. Section order · 2. Page types · 3. Wireframe format · 4. Content slots · 5. SEO & meta · 6. Handover files

## 1. Section order = the visitor's questions
Order sections by the questions a visitor asks, not by a template:
1. **What is this and is it for me?** Hero: specific promise, who it's for, primary action.
2. **Why should I believe you?** Proof: work, results, real testimonials, credentials (or slots).
3. **How does it work / what do I get?** Process, offer, features as outcomes.
4. **What does it cost / what's the catch?** Pricing, scope, FAQ for real objections.
5. **What do I do now?** One clear action, repeated at the end.

Not every page needs all five, and the order can flex (a portfolio leads with work, i.e. proof first). The signature section from ui-design usually sits at 1 or 3.

## 2. Page types (starting points, not templates)
| Type | Must have | Common extras |
|---|---|---|
| Landing page | hero, proof, offer, CTA | FAQ, process |
| Portfolio | work grid/list, case study pages, about, contact | process, clients |
| Service business | services, proof, about/team, contact with map/hours | pricing, FAQ |
| Product / SaaS | hero with product visual, how it works, pricing, CTA | integrations, changelog |
| Restaurant / shop | menu/products, location/hours, booking/order | story, gallery |

Multi-page: shared header (≤ 6 links + one CTA button) and footer (contact, socials, legal, credits link).

## 3. Wireframe format
One block per page, desktop first, with notes for 390px:
```
HOME (desktop 1440)
┌──────────────────────────────────────────────┐
│ Logo                     Work About  [Book]  │
├──────────────────────────────────────────────┤
│ H1 promise (left 5/12)  │  3D roaster (7/12) │  ← signature
│ sub + [Book a tasting]  │                    │
├──────────────────────────────────────────────┤
│ Proof: [Testimonial: café owner] ×2  + logos │
├──────────────────────────────────────────────┤
│ Process: pinned 3-step scroll (roast stages) │
├──────────────────────────────────────────────┤
│ Offer: 3 roast tiers + prices                │
├──────────────────────────────────────────────┤
│ CTA band  ·  Footer                          │
└──────────────────────────────────────────────┘
390px: 3D drops below H1 at 50svh; process unpinned, stacked.
```

## 4. Content slots
- Format: `[Type: what's needed, size/ratio]`, e.g. `[Photo: owner at roaster, 4:5]`, `[Stat: cups served 2025 + source]`.
- Render slots visibly in the build (a dashed box with the label) so the client sees exactly what to send.
- List all open slots in the hand-over report.
- Never fill a slot with invented proof. Placeholder copy for non-proof text is fine if it's realistic and specific to the business.

## 5. SEO & meta (every site)
- One `<h1>` per page; heading levels in order.
- `<title>` (≤ 60 chars) and meta description (≤ 155) per page; `lang` on `<html>`; `<meta name="viewport">`; `theme-color`.
- Open Graph + Twitter card (title, description, 1200×630 image); favicon (SVG + 180px apple-touch-icon).
- Semantic landmarks: `header`, `nav`, `main`, `footer`; alt text that describes, empty `alt=""` for decoration.
- Next.js: `metadata` export, `sitemap.ts`, `robots.ts`. Vite: tags in `index.html` (SPA SEO is limited; use Next if SEO matters).
- JSON-LD for local businesses (`LocalBusiness`: name, address, hours) when relevant.

## 6. Handover files
`README.md`:
```md
# <Site name>
<one line: what it is, for whom>

## Setup
npm install
cp .env.example .env   # fill values
npm run dev

## Env vars
| Name | What | Where to get it |

## Scripts
dev / build / preview (or start)

## Deploy
<host + steps + env vars to set there>

## Content still needed
- [Slot list]
```
- `.env.example`: every variable with an empty value and a comment.
- `CREDITS.md`: fonts (source, license), 3D models/HDRIs/textures/photos (from assets.mjs), icon set.
- `.gitignore` includes `.env`, `.env.local`, `node_modules`, `dist`/`.next`.
