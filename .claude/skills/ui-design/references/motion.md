# Motion reference

Contents: 1. Budget · 2. Timing · 3. Stack & versions · 4. GSAP + Lenis setup · 5. Patterns · 6. Mistakes

## 1. Budget
- **1 hero moment** (the signature: a pinned scroll sequence, a 3D object reacting to scroll, a type lockup assembling) + **2-3 supporting motions** (section reveals, hover/press feedback, one transition).
- Everything else is still. If every section fades up, nothing is noticed.
- Motion must mean something: reveal hierarchy, show cause→effect, or express the subject (ink pressing, metal sliding). "It looks cool" isn't a reason.

## 2. Timing
| Kind | Duration | Easing |
|---|---|---|
| Micro (hover, press, toggle) | 120-250ms | `cubic-bezier(0.22, 1, 0.36, 1)` (expo-out-ish) |
| Reveal / enter | 400-700ms, stagger 40-80ms | expo/quart out (`power3.out`, `expo.out`) |
| Hero / page transition | 700-1200ms | custom curve, or scroll-linked (scrub) |
| Exit | ~70% of enter duration | in/in-out |

- Animate `transform` and `opacity` only (plus `clip-path`/filters sparingly). Never animate width/height/top/left.
- Press feedback: `scale(0.96)` on `:active`. Hover only inside `@media (hover:hover)`.
- No bounce/elastic unless the subject is playful. No infinite loops except one ambient element at most.

## 3. Stack & versions (verified 2026-10-29)
- `gsap@3.15.0` (all plugins incl. ScrollTrigger, SplitText, MorphSVG are free since 3.13) + `@gsap/react@2.1.2`
- `motion@14.7.1` (Motion for React, `import { motion } from "motion/react"`): good for component enter/exit, layout and gestures
- `lenis@1.3.27` for smooth scroll
- Pick one main engine per project: GSAP for scroll-driven/timeline work, Motion for component state animation. Using both is fine only if they own separate areas.

## 4. GSAP + Lenis setup (React)
```jsx
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useSmoothScroll() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time) => lenis.raf(time * 1000); // gsap time is seconds
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
  });
}

// In a section: always scope, always gate by reduced motion
function Hero() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({ reduce: "(prefers-reduced-motion: reduce)", ok: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
      if (ctx.conditions.reduce) return; // static final state
      gsap.from(".hero-line", { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.06 });
    });
  }, { scope: root });
  return <section ref={root}>…</section>;
}
```

## 5. Patterns
- **Pinned scroll sequence**: `ScrollTrigger.create({ trigger, pin: true, scrub: 1, end: "+=150%" })` driving one timeline. Keep end distance ≤ 2-3 viewports; test at 390px where pinning often breaks (use `mm.add("(min-width: 768px)")` for desktop-only pins).
- **Text reveal**: SplitText by lines with a mask (`mask: "lines"`), `yPercent: 100 → 0`. Re-split on resize (`autoSplit: true`).
- **Scroll-linked 3D**: read ScrollTrigger progress into a ref, consume it in `useFrame` (see 3d.md). Don't call setState per scroll event.
- **CSS-only option**: `animation-timeline: view()` for simple reveals in modern browsers; wrap in `@supports`.
- **Reduced motion**: content must be fully visible with no motion. Replace movement with an instant state or a short opacity fade; stop smooth scroll.

## 6. Mistakes
- `useGSAP` / `useEffect` without scope or cleanup → duplicate tweens in React StrictMode.
- `gsap.from` on elements hidden via CSS → flash of final state; set the initial state in CSS or use `immediateRender`.
- ScrollTrigger positions measured before fonts/images load → call `ScrollTrigger.refresh()` after `document.fonts.ready` and after the 3D canvas mounts.
- Lenis without `lenis.css` → anchor jumps and iframes misbehave.
- Animating everything on load: the hero can't lead if 20 things move at once.
