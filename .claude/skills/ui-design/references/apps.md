# Apps reference (web apps, desktop, mobile)

Contents: 1. Website vs app · 2. Goal → design priorities · 3. Shared app craft · 4. Desktop · 5. Mobile · 6. App tell clusters · 7. Direction mocks · 8. Verify per surface

## 1. Website vs app
A website persuades a visitor once; an app is a tool someone uses daily. So the premium feel comes from different places:

| | Website | App |
|---|---|---|
| Hierarchy driven by | the visitor's questions | task frequency (what the user does 20×/day sits closest) |
| Signature move | hero, scroll moment, 3D | the **hero screen** doing its core job beautifully (a live state, a transition, a data view) |
| Density | airy, big type | denser; whitespace groups, it doesn't decorate |
| Motion | storytelling, scroll | feedback and continuity: 120-250ms, never blocks input |
| Proof of quality | first impression | the 50th use: states, speed, keyboard/thumb reach, consistency |

**Website-only rules** in SKILL.md / `anti-slop.md` that don't apply to app screens: body 16-20px, measure 65-75ch as a layout driver, display up to 6rem, "section order follows visitor's questions". Use the per-surface values below instead. Everything else in the craft floor (contrast, tinted neutrals, states, max 2 families, sparing accent, no invented data) still applies.

## 2. Goal → design priorities
From the goal card (SKILL.md step 1), derive before any direction:
- **Hero screen**: the screen where the core loop happens. It gets the signature move and the most design time. Settings and empty admin screens stay quiet.
- **Context of use** sets the base: glanced at mid-task (small, peripheral, high contrast), stared at for hours (calm, low-chroma, dark mode matters), used on the move (one thumb, big targets, outdoor contrast), used once a week (more guidance, less density).
- **Core loop states**: list every state the loop passes through (idle → active → processing → success → error → offline/empty). Each gets a designed look; the active state is usually the signature.
- **What must feel fast**: pick the one interaction whose perceived speed sells the product and design its feedback first (optimistic UI, instant press state, skeleton not spinner).
- **Trust moments**: payment, permissions, API keys, deleting data. These get plain language and calm visuals, never the signature flourish.

## 3. Shared app craft
- **Type**: one family is often enough for UI; a second only for brand moments (onboarding, empty states, the hero screen's key text). Tabular numbers for any changing number. Script coverage matters: check the font has the user's language (Bangla → Hind Siliguri, Noto Sans Bengali, Tiro Bangla, Anek Bangla), including currency signs like ৳ in the numeral font.
- **Scale**: tighter ratio than sites (1.125-1.2). Few sizes, used consistently.
- **Color**: neutrals carry 90% of the UI; accent marks the primary action and live/selected state only. Semantic colors (success, warning, danger, info) defined as tokens in both modes and never reused as decoration.
- **Elevation**: 2-3 levels expressed by surface tone + border in dark mode (shadows vanish on dark), soft shadow in light.
- **Icons**: one library, one stroke weight, sized to the text (16/20/24). Lucide, Phosphor, Tabler, or native SF Symbols / Material Symbols.
- **States**: every list/view designs empty (with the one action that fills it), loading (skeleton matching the layout), error (what happened + retry), offline, and permission-denied.
- **Data**: real or realistic content in mocks (real names of features, plausible lengths, long strings, Bangla text if the product is Bangla). Never fake metrics presented as real.
- **Dark and light**: apps nearly always need both, following the OS setting by default.

## 4. Desktop (Electron, Tauri, web apps in a window)
- **Base sizes**: body 13-14px (Windows 14px Segoe-sized, macOS 13pt), controls 28-36px tall, row height 32-40px. Min window ~960×600; design at 1280×800, check 960 and 1600+.
- **Window**: decide native title bar vs custom (`titleBarStyle: hidden` / Tauri `decorations: false`). Custom bars need a drag region (`-webkit-app-region: drag`, buttons `no-drag`), real window controls on the correct side per OS (Windows right, macOS left traffic lights), and ≥ 32px height.
- **Layout patterns**: sidebar + content, split view (list/detail), inspector panel, or a single focused surface. Sidebars 200-260px, collapsible. Resizable panes where content varies.
- **Keyboard first**: every primary action has a shortcut shown in menus/tooltips; focus is always visible; `Ctrl/⌘+K` command palette if there are more than ~10 actions; Esc closes the top layer.
- **Small surfaces**: tray/menu-bar popovers, floating overlays and HUDs (e.g. a dictation pill) are often the real hero. Design them at actual pixel size, test on both light and dark wallpapers, keep them ≤ 2 lines of info, and make them click-through when passive.
- **OS feel**: respect system accent and reduced-motion/transparency settings; don't fake macOS chrome on Windows. Mica/acrylic/vibrancy only when it reads as native, not as glass decoration.
- **Hover**: desktop has hover; use it for reveal-on-hover secondary actions, but keep anything essential visible.

## 5. Mobile (Expo / React Native, PWA, Flutter, native)
- **Base sizes**: iOS body 17pt, Android body 14-16sp; touch targets ≥ 44pt (iOS) / 48dp (Android) with 8px between. Design at 390×844 (iPhone), check 360×800 (small Android) and 430×932.
- **Safe areas**: notch/Dynamic Island, home indicator, Android gesture bar. Use `react-native-safe-area-context` / `env(safe-area-inset-*)`; nothing tappable in the bottom 34pt except the tab bar.
- **Thumb zone**: primary actions in the bottom third; top bar for title and secondary actions. Bottom tab bar 3-5 items for top-level nav; one FAB at most.
- **Platform conventions**: follow HIG / Material 3 for navigation, back behaviour, sheets, switches, pickers and system dialogs: users' muscle memory lives there. Be distinctive in type, color, imagery, the hero screen and motion personality, not in reinventing a back button.
- **Motion**: shared-element/continuity transitions, spring physics (Reanimated, Moti), haptics on meaningful moments (expo-haptics: light on select, success on complete). No motion longer than ~300ms on navigation.
- **Text**: support Dynamic Type / font scaling up to ~1.3× without breaking layout; no text baked into images.
- **Offline & slow network**: assume it; design the cached state and the retry.
- **First run**: onboarding ≤ 3 screens that show the core loop, and ask permissions (mic, notifications) at the moment they're needed with one line of why.

## 6. App tell clusters (read as "AI made this app")
| Cluster | Signature |
|---|---|
| **shadcn default** | Zinc/slate neutrals + Inter + `rounded-lg` cards on everything + default black primary button + no brand color decisions at all |
| **KPI dashboard kit** | Left sidebar + 4 stat cards with % change chips in a row + one area chart + "Recent activity" table, regardless of what the product does |
| **Linear-clone dark** | #0A0A0B bg + violet/indigo accent + 1px white/8% borders + small gray text everywhere + command palette as decoration |
| **Fintech gradient** | Purple → blue gradient balance card, glass card on top, neon chart line, rounded 24px everything |
| **Generic mobile kit** | Greeting header ("Good morning, Alex 👋") + avatar top-right + horizontal pill chips + card carousel + 5-tab bar with outline icons |

Two or more traits from one row → rework. Client brand rules (logo colors, required fonts) win over a cluster match: keep them and make the difference in layout, the signature move and type scale, and say so in one line. A stat row is fine when the product's job *is* monitoring numbers; then make it the hero and design it specifically.

## 7. Direction mocks (how the user picks)
For apps, a table of hexes isn't enough to choose from. After the direction table (SKILL.md step 3), render the **hero surface** once per direction as a static HTML file (the hero screen, plus the small overlay/pill/widget at real size if that is where the core loop happens):
- One file per direction in `projects/ui-design/<project>-directions/<n>-<name>.html`, self-contained (inline CSS, Google Fonts link), tokens as CSS variables, `[data-theme=light|dark]` overrides, and this line in a `<script>` so the shooter can switch theme: `document.documentElement.dataset.theme = new URLSearchParams(location.search).get('theme') || 'dark';`
- Same content in every mock (same real feature names and copy) so only the direction differs.
- If the user asks for a single mock, mock only the recommended direction and keep the others as table rows.
- Mock tokens are provisional (both modes, inline). Step 4 turns only the picked direction's tokens into the real token file.
- Desktop: draw the app window on a neutral desk background at real size. Mobile: draw a 390×844 device frame with status bar and home indicator.
- Shoot them all:
  ```bash
  node scripts/ui-design/mockshot.mjs projects/ui-design/<project>-directions --size 1280x900 --full
  node scripts/ui-design/mockshot.mjs projects/ui-design/<project>-directions --size 430x932 --scale 2 --full   # mobile
  ```
- Open the PNGs with Read before showing them; fix anything broken, then give the user the paths and the table.
- Reference apps the user names: screenshot them (or use their screenshots) into `refs/` and describe what works in concrete terms. Never copy a layout or brand.

## 8. Verify per surface
| Surface | How |
|---|---|
| Web app / SaaS | `verify.mjs <url> --widths 390,1024,1440` (390 only if mobile use is real) |
| Desktop renderer (Electron/Tauri) | Run the renderer dev server (Vite URL) and `verify.mjs <url> --widths 960,1280,1600`. Add a viewport meta to `index.html` (harmless in a window) or accept the `viewport-meta` FAIL with that reason. Native chrome, tray and global hotkeys can't be screenshotted here: check them in the real app window and say what was checked by hand. |
| Expo / React Native | `npx expo start --web` then `verify.mjs <url> --widths 360,390,430`. Web rendering approximates native (fonts, shadows, safe areas differ): say so in the hand-over; check on a device/simulator via Expo Go when possible. |
| Flutter / Swift / Kotlin / any native-only | Build static HTML mocks of the hero screen + key states (§7) and run `mockshot.mjs`; hand over tokens + specs for the native code. Mark the real build as unverified. |

Expected WARNs on app screens: `body < 16px` on desktop (13-14px is correct there: accept with that reason). Tap targets, contrast, overflow and font-loading FAILs still have to be fixed.

Design-critic for apps: pass the surface, the goal card, the hero screen URL/route and the widths above; Functionality is judged on whether the core-loop path is obvious and every loop state is designed.
