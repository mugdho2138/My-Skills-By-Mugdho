---
name: web-builder
description: Plan and build production frontend websites end to end: brief, sitemap and page wireframes, stack choice (Vite + React or Next.js + Supabase), project scaffold, components, content slots, SEO, performance and client handover (.env.example, README, CREDITS). Use whenever the user asks to build, code, scaffold or ship a website, landing page, portfolio, multi-page marketing site or frontend for a client or demo, including sites with 3D (three.js / React Three Fiber) or scroll animation, even if they only say "make a site for X". Works together with the ui-design skill: web-builder owns structure and code, ui-design owns the look.
---

# Web Builder

Goal: a working, deployable site with a clear structure, real or clearly-slotted content, and clean handover, built fast enough to be a demo today and solid enough to hand to a client.

This skill owns **structure and code**. All visual decisions (direction, tokens, type, color, motion feel, 3D look) come from the `ui-design` skill. Don't invent a look here; if no direction exists yet, run ui-design steps 1-4 first.

## References
| File | Read when |
|---|---|
| `references/stack.md` | Choosing the stack, scaffolding, installing libs, fonts, deploy. Tested commands + versions. |
| `references/structure.md` | Planning pages and sections, wireframes, content slots, SEO, handover files. |

## Workflow

### 1. Brief
From the request (and the vault's `02 Clients/` or `01 Projects/` note if a client is named), pin down in ≤ 6 lines: business, audience, the one action the site must drive, pages needed, content available, deadline/budget, 3D yes/no. Ask one question only if something expensive to redo is unknown (e.g. "Does this need a CMS / login?"). Otherwise state your assumption and go.
Read `Mugdho's 2nd Brain/03 Knowledge/Skill Feed - Web Builder.md` (Mugdho's curated patterns) and apply items that fit. In the reply, say in one line `Feed applied: <items>` or `Feed: none fit`, and add 1 to `used` on each applied item.

### 2. Site map + wireframes
- List the pages and, for each, the sections in the order the visitor's questions arise (see `structure.md`).
- Draw one ASCII wireframe per page (desktop; note what changes at 390px). Mark the signature section from ui-design.
- Content you don't have becomes a labelled slot: `[Client testimonial: name, role, quote]`, `[Product photo: hero, 3:2]`, `[Stat: number + source]`. Never invent testimonials, numbers, logos or awards.
- Show the map + wireframes to the user before coding when it's a client site or more than one page. Skip for a quick single-page demo.

### 3. Stack
Pick by need, state the choice in one line (details in `stack.md`):
- **Vite + React + TS + Tailwind**: single-page demos, portfolios, 3D/scroll-heavy landing pages, anything without SEO-critical content or a backend.
- **Next.js (App Router) + TS + Tailwind**: multi-page marketing sites where SEO matters, blogs, anything with forms saved to Supabase, auth or server logic.
- Add only what the design needs: R3F/drei for 3D, GSAP + ScrollTrigger + Lenis for scroll stories, Motion for component animation, shadcn/ui for forms and app-like UI.
- Supabase: one project per product, keys in env, never cross-connect products.

### 4. Direction & tokens (from ui-design)
Run ui-design steps 1-4 (visual thesis → 4 directions → user picks → token plan), or take the direction the user already chose. Put the tokens in one place: Tailwind v4 `@theme` in the main CSS file. Components use tokens only; no raw hex in components.

### 5. Build
Order matters, because it lets you see the site early:
1. Scaffold (tested commands in `stack.md`), fonts loaded, tokens in `@theme`, base layout (header, main, footer), routes.
2. **Signature section** first, at real quality (it carries the page).
3. Remaining sections top to bottom with real copy or labelled slots.
4. Responsiveness at 390 / 768 / 1440 as you go, not at the end.
5. Motion and 3D last, following ui-design's `motion.md` and `3d.md` (code-split the 3D scene with `lazy()` / `dynamic(..., { ssr: false })`).
6. SEO and meta (see `structure.md`), favicon, OG image, 404.

Code rules:
- Components small and named by what they are (`RoastProcess`, not `Section3`). One folder per page section in larger sites.
- Every key, URL and ID in env vars (`VITE_*` / `NEXT_PUBLIC_*` only for values safe in the browser). Write `.env.example` as you add them.
- Forms: validation, loading, success and error states; never a dead submit button.
- Images: correct dimensions, lazy below the fold, modern formats; 3D models optimized (`3d.md`).
- No unrequested features (dark-mode toggle, CMS, i18n, analytics) unless the brief needs them; mention them as options in the hand-over.

### 6. Verify
1. `npm run build` must pass with no type errors.
2. Serve the production build (`npm run preview` / `npm run start`) and run `node scripts/ui-design/verify.mjs <url>`. Fix every FAIL; fix WARNs or justify them by the visual thesis.
3. Open the 390 and 1440 screenshots and check them yourself.
4. Spawn the `design-critic` agent (URL, visual thesis, direction, audience, pass number). Apply its fixes, re-run verify, at most one more critic pass. If still REVISE after pass 2, stop and show the user.
5. 3D sites: FPS can only be judged headed in the user's Brave (`bash scripts/playwright/brave-attach.sh` + `playwright-cli -s=mybrave`); say so if not done.

### 7. Hand over
- Files: `README.md` (what it is, setup, env vars, scripts, deploy steps), `.env.example`, `CREDITS.md` (fonts, assets, licenses). `.env` in `.gitignore`.
- Report to the user in 3-5 lines: what was built, stack, verify + critic result, open slots that need client content, anything untested.
- Append the project line to `projects/ui-design/variety-log.md` (ui-design step 7).
- If it's a client project, update its vault note (no secrets or personal data).
