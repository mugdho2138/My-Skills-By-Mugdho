# Playwright loop

Read this before taking any screenshot (Steps 2 and 6).

**Use the existing `playwright-cli` skill** (`.claude/skills/playwright-cli/SKILL.md`) for command syntax. Read it if a command below fails. Don't copy its full command list here, never run `playwright-cli install --skills`, and never install a second browser skill.

## Loop shape

1. **Serve:**
   - Local files go over http, because playwright blocks `file://`.
   - Static HTML: `python -m http.server <port>` from the folder, in the background.
   - Apps: the project's own dev command (`npm run dev`), at the URL it prints.
   - Pick a free port; reuse a running server if it's already up.
2. **Open a named session:** `playwright-cli -s=unslop open <url>`.
3. **For each viewport** (1440×900, 768×1024, 390×844):
   - `resize <w> <h>`, then wait for fonts and images (a short `eval "document.fonts.ready.then(()=>1)"`).
   - `screenshot --filename <abs path>` → `.unslop/<before|after>/<screen>-<w>.png`.
4. **Full page** at 1440: `screenshot --full-page --filename <abs path>`.
   - If the page is taller than about 4 screens, also take viewport slices by scrolling (`eval "scrollTo(0, N)"`), so detail stays readable.
5. **Probe:** run the computed-style probe from [scan-patterns.md](scan-patterns.md) at 1440 and 390 (`--raw eval "<js>"`). Save the JSON to the report.
6. **Interaction checks:**
   - Hover the primary action, `press Tab` to reach the first focusable element, and screenshot both.
   - Click every visible control once (inert-control check).
   - Load each `?state=` value and screenshot it.
7. **Open every PNG with Read** and write one line per image in the report, under "Screenshots opened". A shot you didn't open is not evidence.
8. **Close** at the end: `playwright-cli -s=unslop close`, and stop the server you started.

## Windows notes (Git Bash)

- Prefix commands with `MSYS_NO_PATHCONV=1` so paths and `--flags` aren't rewritten.
- Use absolute `--filename` paths with forward slashes (`F:/proj/.unslop/before/home-390.png`).
- Start the server from the folder that contains the HTML, or pass `--directory`.

## Reading screenshots honestly

- Look at the whole image, then each region: nav, first screen, each section, footer.
- At 390, look for these:
  - sideways overflow
  - wrapped nav
  - cramped tap targets
  - headline lines (≤2-3)
  - cropped images
  - text over images
- **Compare BEFORE and AFTER** of the same width side by side (open both), and write what changed.
- If a render looks different from what the code suggests (a missing font, a fallback colour, a layout jump), trust the render and find out why.
- Stop the verify loop when a round finds nothing new, after the round budget, or when the same failure repeats twice.

## When playwright-cli is unavailable

Say so. Run only the code scan and the catalog walk against the source. Mark every render-tagged check, every state and every contrast value as **NOT verified** in the report. Never estimate a visual result.
