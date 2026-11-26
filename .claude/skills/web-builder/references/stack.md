# Stack reference

Contents: 1. Versions · 2. Vite scaffold · 3. Next.js scaffold · 4. Fonts · 5. Libraries · 6. Supabase · 7. Deploy · 8. Gotchas

## 1. Versions (verified on npm 2026-10-29; scaffolds tested on Node 24)
| Package | Version | Note |
|---|---|---|
| vite / create-vite | 8.3.5 / 9.3.3 | Rolldown bundler; `tsc -b` uses TypeScript 7 |
| next | 16.4.3 | React 19, App Router |
| react / react-dom | 19.3.1 | R3F 9 needs `>=19 <19.4` |
| tailwindcss / @tailwindcss/vite | 4.3.3 | CSS-first config (`@theme`), no tailwind.config.js |
| typescript | 7.0.2 | scaffolded by create-vite |
| three / @types/three | 0.186.1 | |
| @react-three/fiber / drei | 9.8.2 / 10.7.9 | not the v10 alpha |
| gsap / @gsap/react | 3.15.0 / 2.1.2 | all plugins free |
| lenis | 1.3.27 | import `lenis/dist/lenis.css` |
| motion | 14.7.1 | `import { motion } from "motion/react"` |
| shadcn (CLI) | 4.23.0 | `npx shadcn@latest init` |
| @supabase/supabase-js / @supabase/ssr | 2.118.0 / 0.12.7 | |

Tested with `create-vite@9.3.3` and `create-next-app@16.4.3`; the commands below use `@latest`. Re-check with `npm view <pkg> version` if this file is more than ~2 months old, and pin the scaffold version if `@latest` changes the flags.

## 2. Vite + React + TS + Tailwind (tested)
```bash
npm create vite@latest my-site -- --template react-ts --no-interactive
cd my-site && npm install
npm install tailwindcss @tailwindcss/vite
# only what the design needs:
npm install three @react-three/fiber @react-three/drei && npm install -D @types/three
npm install gsap @gsap/react lenis
npm install motion
```
`vite.config.ts`:
```ts
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({ plugins: [react(), tailwindcss()] })
```
`src/index.css` (delete `App.css` and the demo content):
```css
@import "tailwindcss";
@import "lenis/dist/lenis.css"; /* only with Lenis */

@theme {
  --color-bg: #…;  --color-ink: #…;  --color-accent: #…;
  --font-display: "<Family> Variable", serif;
  --font-body: "<Family> Variable", sans-serif;
}
```
3D: `const Scene = lazy(() => import('./components/Scene'))` inside `<Suspense>`, so three.js (~260 KB gzip) is a separate chunk. Vite's "> 500 kB chunk" warning for that chunk is expected.

## 3. Next.js + TS + Tailwind (tested)
```bash
npx create-next-app@latest my-site --ts --tailwind --app --src-dir --eslint --import-alias "@/*" --use-npm --yes
```
- R3F in Next: the Canvas component has `'use client'`, and a small client wrapper loads it with `dynamic(() => import('./Scene'), { ssr: false })`. `ssr: false` isn't allowed in Server Components, hence the wrapper.
- Use `next/font` (`next/font/google` or `next/font/local`) for fonts, `next/image` for images, `metadata` export for SEO.
- Server-only secrets: no `NEXT_PUBLIC_` prefix; use them only in Server Components, Route Handlers or Server Actions.

## 4. Fonts (must actually load)
A family named in CSS but never loaded silently falls back to a system font, and `verify.mjs` FAILs it (`font-not-loaded`).
- Vite: Fontsource, self-hosted: `npm install @fontsource-variable/<name>` and `import '@fontsource-variable/<name>'` in `main.tsx`; the family is `"<Name> Variable"`. Non-variable: `@fontsource/<name>`.
- Next: `next/font/google` with `variable: '--font-display'`, then map in `@theme`.
- Fontshare / licensed files: put woff2 in `public/fonts`, write `@font-face` with `font-display: swap`.

## 5. Libraries: when to add
| Need | Add | Skip when |
|---|---|---|
| 3D object/scene | three + R3F + drei | a video or image does the job |
| Scroll story, pinning, text splits | gsap + ScrollTrigger (+ SplitText) | only simple reveals: CSS `animation-timeline: view()` |
| Smooth scroll | lenis (driven by gsap.ticker) | short pages, app-like UIs |
| Component enter/exit, layout, gestures | motion | GSAP already owns that area |
| Forms, dialogs, menus, app UI | shadcn/ui (`npx shadcn@latest init`, then `add button form…`) | pure marketing page with 1 form |
| Icons | one of lucide-react / @phosphor-icons/react | |
| Form backend | Supabase table, or a webhook to the user's n8n | |

## 6. Supabase (Next.js sites with data)
- One Supabase project per product. Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (browser-safe with RLS on), `SUPABASE_SERVICE_ROLE_KEY` (server only, never `NEXT_PUBLIC_`).
- Use `@supabase/ssr` (`createServerClient` / `createBrowserClient`). Enable RLS on every table; a contact-form table gets an insert-only policy for `anon`.

## 7. Deploy
- Vercel (Next or Vite) or Netlify/Cloudflare Pages (Vite static). Env vars set in the host's dashboard, never committed.
- Vite SPA with client routes needs a rewrite to `index.html` (Vercel `vercel.json` rewrites / Netlify `_redirects`).

## 8. Gotchas
- Don't commit `.env*` except `.env.example`.
- `useGSAP` needs `scope`; Lenis + ScrollTrigger refresh after fonts load (`document.fonts.ready.then(() => ScrollTrigger.refresh())`).
- React StrictMode double-mounts in dev: effects must clean up (GSAP contexts, Lenis, R3F handles itself).
- Tailwind v4 has no `tailwind.config.js` by default; don't create one out of habit.
- npm may print `allow-scripts` warnings (install scripts blocked by default). Builds above work without approving any; approve a package only if something actually breaks (`npm install-scripts approve <pkg>`).
- create-next-app's starter `globals.css` sets `font-family: Arial` on body; replace it with your `@theme` font tokens.
