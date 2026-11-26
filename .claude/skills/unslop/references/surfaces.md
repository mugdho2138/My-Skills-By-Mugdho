# Surfaces: web, SaaS, desktop, mobile, native

The nine passes and the catalog apply to every surface. What changes is how you get the screen, which numbers count as "right", which tells are platform-specific, and what you can verify. Shared app craft (type, colour, states, data) lives in `app-screens.md`; this file only covers what differs.

Contents: 1. Detect · 2. Get the screen and verify · 3. Numbers by surface · 4. Desktop · 5. Mobile (web-based and native) · 6. Native code idioms · 7. What cannot be verified

## 1. Detect the surface

| Found in the project | Surface | Probe | Render route |
|---|---|---|---|
| `index.html`, Next/Vite/Astro, no app shell | **web** (site) | `--surface=web` | URL or served files |
| Next/Vite with auth, sidebar, tables | **web** (SaaS / dashboard) | `--surface=web` | URL |
| `electron`, `@tauri-apps` | **desktop** | `--surface=desktop` | renderer dev-server URL |
| `expo`, `react-native` | **mobile** | `--surface=mobile` | `npx expo start --web` |
| PWA / mobile-first web | **mobile** | `--surface=mobile` | URL |
| `pubspec.yaml` (Flutter) | **mobile or desktop** | `--surface=mobile` on a mock or `flutter run -d chrome` | web build, or a static mock (§2) |
| `*.xcodeproj`, `Package.swift` (SwiftUI) | **mobile or desktop** | on a mock | simulator screenshot, or a static mock |
| `build.gradle`, Compose, `res/layout/*.xml` | **mobile** | on a mock | emulator screenshot, or a static mock |

One product can have several surfaces (marketing site + app + desktop). Audit each separately; tokens in DESIGN.md are shared.

## 2. Get the screen and verify, per surface

| Surface | Before shots | Scan | Probe | Extra |
|---|---|---|---|---|
| web | 1440, 768, 390 | `scan_tells.py <folder>` | `probe_render.mjs <url>` | `verify.mjs <url>` |
| desktop (web renderer) | 1600, 1280, 960 | `scan_tells.py <renderer src>` | `probe_render.mjs <url> --surface=desktop` | `verify.mjs <url> --widths 960,1280,1600`; accept `body < 16px` (13-14px is right on desktop) |
| mobile (web-based) | 430, 390, 360 | `scan_tells.py <src>` | `probe_render.mjs <url> --surface=mobile` | `verify.mjs <url> --widths 360,390,430` |
| native (Flutter, SwiftUI, Compose) | simulator / emulator / device screenshots supplied by the user, else static mocks | `scan_tells.py <lib/ or Sources/ or app/src>` (reads `.dart .swift .kt .xml`) | only on a mock | Mock the hero screen and its states as HTML, shoot with `scripts/ui-design/mockshot.mjs` |

**Native screens with no way to render them here:**
1. Ask the user for screenshots from a simulator or device (1 per key screen, light and dark). Open every one with Read; that is the BEFORE.
2. No screenshots: rebuild the hero screen from the code as one static HTML file at the real size (390x844 frame for phones, an app window for desktop), matching it closely. Treat the mock as the original and say so in the report.
3. Fixes go into the real native code (theme / colour scheme / widgets), and the AFTER is a second mock. The report marks the native build **UNTESTED** until the user runs it.

## 3. Numbers by surface

| | Web site | Web app / SaaS | Desktop app | Mobile |
|---|---|---|---|---|
| Body size | 16-20px | 14-16px | 13-14px | iOS 17pt, Android 14-16sp |
| Control height | 40-48 | 32-40 | 28-36 | 44pt iOS / 48dp Android |
| Touch target | 44px at 390 | 44px at 390 | none (pointer) | 44pt / 48dp, 8px apart |
| Spacing grid | 4px | 4px | 4px | 4px (iOS 8pt rhythm ok) |
| Sizes in use | ≤6 | ≤6 | ≤6, tighter ratio (1.125-1.2) | ≤6, tighter ratio |
| Motion | 150-300ms, one signature | 120-250ms | 100-200ms, never blocks input | ≤300ms on navigation, spring ok |
| Hover | gated to `(hover: hover)` | gated | real, but never the only path | none |

The probe applies the right widths and the right target rule from `--surface`. Do not copy web section rules (hero, centred stack, 65-75ch measure) onto an app screen.

## 4. Desktop

Slop tells specific to desktop apps, scored with the same IDs:
- **Website in a window:** marketing-page spacing, 16-20px body, big hero, scroll-reveal inside an app shell (LA, TY, MO).
- **Fake platform chrome:** macOS traffic lights on Windows, a custom title bar with no drag region, no real window controls (ST).
- **Vibrancy / acrylic / glass as decoration:** blur on every panel instead of one native-looking sidebar (CE5).
- **Cockpit dashboard as the first screen** for a tool whose job is one task (the KPI-kit cluster in `app-screens.md`).
- **No keyboard path:** primary actions without a shortcut, invisible focus, no Esc to close (ST).
- **Small surfaces done carelessly:** a tray popover or HUD pill that is a shrunk web page (design it at real size, ≤2 lines of info, test on light and dark wallpapers).

What a person would add: a density that fits the task, platform-correct chrome, shortcuts shown in tooltips, one designed live state on the hero screen.

## 5. Mobile (web-based and native)

Slop tells specific to phone apps:
- **Generic mobile kit:** greeting header + avatar top right + pill chips + card carousel + 5-tab bar with outline icons (CP6, GF).
- **Gradient onboarding** with 3D blob, "Welcome" and a purple button (CE1, CE6).
- **Floating glass tab bar / sheet** with blur on a flat background (CE5).
- **Reinvented platform controls:** custom back button, switch, picker or system dialog that does not behave like the platform's (users' muscle memory lives there).
- **Targets and reach:** tappable things under 44pt/48dp, primary action in the top corner, nothing safe-area aware.
- **Text that breaks at 1.3x font scale**, text baked into images, nothing under 11px.
- **No states:** no empty, loading, error or offline design (ST1).
- **Motion:** bouncy springs everywhere, endless loops, no haptics on the one moment that earns them.

What a person would add: the one interaction that sells the product made to feel instant, a designed empty state with the one action that fills it, the platform's own navigation with a distinct type, colour and hero screen.

## 6. Native code idioms (where the fix goes)

Fix the token, not the widget. One place per framework:

| Framework | Colour and type live in | Fix by |
|---|---|---|
| Flutter | `ThemeData` / `ColorScheme`, `TextTheme` | Replace `Colors.deepPurple` seeds and per-widget colours with named scheme roles; one `TextTheme`; `BoxShadow` and `BackdropFilter` only where the design needs them |
| SwiftUI | Asset catalog colour sets, a `Theme` struct, `Font` extensions | Named colours with light/dark variants; `.shadow` and `.ultraThinMaterial` removed from static cards; `@Environment(\.accessibilityReduceMotion)` around animations |
| Compose | `MaterialTheme` (`colorScheme`, `typography`, `shapes`) | Roles instead of literals; `shapes` as a scale by role; `LocalReduceMotion`-style check via `Settings.Global.ANIMATOR_DURATION_SCALE` |
| React Native | a `theme.ts` + `StyleSheet` | Same as web tokens; `shadowColor`/`elevation` from one scale; `AccessibilityInfo.isReduceMotionEnabled()` |
| Android XML | `themes.xml`, `colors.xml`, `dimens.xml` | Named colours and dimens on the 4dp grid; Material 3 components |

Scanner coverage for native files: gradients, heavy shadows, blur, bouncy curves, typewriter/loops, small tap targets, plus copy and proof tells (emoji, greetings, buzzwords, invented numbers, chatbot residue CP17, second-tier vocabulary CP18, padded claim shapes CP19) matched inside quoted strings, because strings are plain text. It does not see computed layout, so spacing, alignment and hierarchy are judged from the screenshots.

## 7. What cannot be verified here

State it plainly in the report's NOT verified line:
- Native rendering (fonts, shadows, safe areas, Dynamic Type) when only a mock was shot.
- Native chrome, tray, global hotkeys, haptics, gestures and real FPS.
- Anything the user supplied only as a screenshot: label it "supplied", never "rendered by me".
- Platform guideline compliance beyond what the screenshots show (HIG / Material 3 are checked by eye).
