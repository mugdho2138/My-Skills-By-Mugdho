# Motion

Read this when any motion exists or is planned.

## The rule by mode

- **Operate:**
  - Motion is feedback: press, hover, state change, a panel opening, an item added or removed.
  - Short (≤200ms for feedback, a little longer for larger surfaces), ease-out, transform/opacity only.
  - Nothing decorative.
- **Persuade / Experience:**
  - **One signature moment** chosen from the concept (a transition between projects, an artefact that responds, a typographic idea). Everything else is still or near-still.
  - The moment passes the **effort test**: would you build it if it cost a week? If it exists only because a library made it easy, cut it.
- **Read:** nothing moves while the user reads.

## Always

- **Content is present at load.** It's in the DOM and visible with JS off. Reveals go under a `.js` class plus `prefers-reduced-motion: no-preference`, and they fail toward visible. Hidden-until-scroll content is MO2 (weight 15).
- **A reduced-motion fallback** for every motion: drop travel, scale and parallax; keep opacity or colour changes; the content stays complete. No fallback is MO8 (weight 15).
- **Motion explains a state change.** If you can't say which change it explains, it's decoration.
- **Native scroll.**
  - No scroll-jacking.
  - No smooth-scroll library that takes over the scrollbar.
  - No pinned build-ups, unless the scene explains something and the scrollbar still maps to the page.
- **Stillness while reading.**
  - No looping marquees, floating shapes or pulsing dots next to text.
  - Any loop pauses off-screen and has a pause control if it runs >5s.

## Craft

- **Easing:** ease-out for entrances; ease-in-out for moves; no bounce or elastic on UI (MO7). A spring only for direct manipulation (drag, swipe) where physics is the point.
- **Properties:**
  - Animate `transform` and `opacity`.
  - Never `width/height/top/left`.
  - Never `transition: all`; name the properties.
- **Durations:** tokens (`--dur-fast`, `--dur-base`) set in DESIGN.md, short and consistent. Larger distance or a larger surface gets slightly longer.
- **Hover:**
  - Only on interactive things.
  - It invites: one step more contrast or clarity.
  - It never fades or hides the target, and never shifts the layout.
  - Non-interactive cards don't lift (MO5).
- **Press:** a small, immediate response (`:active`), e.g. a scale just under 1 (≈0.97).
- **Timing numbers** (starting points; DESIGN.md owns the final tokens):
  - press feedback ≈100-160ms; tooltips under ≈200ms; menus and dropdowns under ≈250ms; no UI transition over ≈300ms
  - stagger between list items ≈30-80ms, and only for a first appearance
  - exits shorter than entrances (MO12)
  - entrances start near full size (≈0.95) with opacity, never from `scale(0)` (MO11)
  - write our own ease-out and drawer curves as tokens (`--ease-out`, `--ease-drawer`); a steep start, a long soft settle
- **Frequency:** an action used many times a day (command palette, keyboard list moves, toggles) gets no animation (MO13).
- **Origin:** popovers, menus and tooltips grow from their trigger via `transform-origin`, not from their own centre (MO15).
- **Hover on touch:** gate hover styles with `@media (hover: hover) and (pointer: fine)` so they don't stick after a tap (MO14).
- **Focus:** the ring appears instantly, never fading in.
- **Loading:**
  - Skeletons in the final layout.
  - A spinner only after a short delay (≈150ms) and with a minimum show time, so it doesn't flash.
  - No preloader gates (MO9).
- **Numbers:**
  - Show the final value.
  - Count-up animations, typewriter and scramble text are MO9.

## Remove on sight

- the same fade-up on every section (`whileInView`, `data-aos`, `initial={{opacity:0}}`)
- `hover:scale-105` on every card
- cursor followers, buttons that chase the cursor, magnetic everything
- meteors, beams, spotlight borders, shimmer on static content
- auto-rotating carousels without a pause control
- parallax on text
- entrances from `scale(0)`, ease-in on UI, exits as slow as entrances (MO11, MO12)
- animated keyboard actions, centre-scaled popovers, ungated hover (MO13-MO15)
