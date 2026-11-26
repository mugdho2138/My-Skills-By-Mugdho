# Scan patterns

Read this when running the code-certain half of the audit (Step 3) or the re-scan in Step 6. Each pattern maps to a catalog ID in [tells-catalog.md](tells-catalog.md).

A hit is a suspect. Open the line, confirm it renders, and check `unslop-ignore` / `slop-example` markers and DESIGN.md before you count it.

## Setup

```bash
# from the project root; set the source dirs once
SRC="src app components pages styles public index.html"   # drop what doesn't exist
G="--glob !node_modules --glob !dist --glob !build --glob !.next --glob !.unslop --glob !*.min.*"
rg -n $G -i 'unslop-ignore|slop-example' $SRC          # list ignore markers first
```

**Pipes in the tables below:** `\|` is only the markdown table escape. When you run a pattern, type a plain `|` (regex alternation or shell pipe). Never pass `\|` to rg; it matches a literal pipe character.

Windows Git Bash: run as is. PowerShell: wrap each pattern in single quotes and drop the `$G` variable for explicit `--glob` flags.

## Colour and effects

| ID | Pattern |
|---|---|
| CE1 | `rg -n $G -e 'from-(purple\|violet\|indigo\|fuchsia)-[3-7]00' -e 'linear-gradient\([^)]*(#(7c3aed\|8b5cf6\|6366f1\|a855f7\|4f46e5\|9333ea\|6d28d9))' $SRC` |
| CE2 | `rg -n $G -e 'bg-clip-text' -e 'background-clip:\s*text' -e '-webkit-text-fill-color:\s*transparent' $SRC` |
| CE3 | `rg -n $G -e '\b(bg\|text\|border\|ring)-(indigo\|violet\|purple\|blue)-(500\|600)\b' $SRC` |
| CE4 | `rg -n $G -e 'shadow-\[0_0_' -e 'box-shadow:[^;]*\b0(px)?\s+0(px)?\s+\d+px[^;]*(rgba?\(\s*(1[0-9]{2}\|2[0-9]{2})\|#[0-9a-f]{3,8})' -e 'drop-shadow-\[0_0' -e 'text-shadow:[^;]*0 0 \d+px' $SRC` |
| CE5 | `rg -n $G -e 'backdrop-blur' -e 'backdrop-filter:\s*blur' $SRC` → then check: static panel or over media? |
| CE6 | `rg -n $G -e 'blur-(2\|3)xl' -e 'radial-gradient\(' -e 'filter:\s*blur\((4\|6\|8\|1[0-9])\dpx' -e 'aurora\|blob\|orb' $SRC` |
| CE12 | `rg -n $G -i -e '#000000?\b' -e '#fff(fff)?\b' -e '\bbg-(black\|white)\b' $SRC` |
| CE13 | `rg -n $G -e '(bg\|text\|border)-\[#[0-9a-fA-F]{3,8}\]' $SRC` and hex outside the token file: `rg -n $G -c '#[0-9a-fA-F]{6}\b' $SRC` |
| CE14 | `rg -n $G -c -e 'linear-gradient\|radial-gradient\|bg-gradient-to' $SRC` (count >3 per page = suspect) |

## Typography

| ID | Pattern |
|---|---|
| TY1 | `rg -n $G -e "font-family:[^;]*\b(Inter\|Geist\|Roboto)\b" -e "family=(Inter\|Geist\|Roboto)" -e "next/font/google.*(Inter\|Geist)" -e "\b(Inter\|Geist)\(" $SRC` |
| TY2 | `rg -n $G -e "(Space Grotesk\|Instrument Serif\|Fraunces\|Playfair\|Syne\|Sora\|Bricolage\|JetBrains Mono\|DM Serif\|Cormorant)" $SRC` |
| TY3 | `rg -n $G -U -e '<h[1-3][^>]*>[^<]*<(em\|i\|span)[^>]*(italic\|font-serif\|gradient\|text-(purple\|violet\|indigo\|primary\|accent))' $SRC` |
| TY4 | `rg -o $G --no-filename -e 'font-size:\s*[0-9.]+(px\|rem)' -e '\btext-(xs\|sm\|base\|lg\|[2-9]?xl)\b' $SRC \| sort \| uniq -c \| sort -rn` (≥7 distinct = flat scale) |
| TY5 | `rg -n $G -e 'text-[4-7]xl[^"]*font-(bold\|extrabold\|black)[^"]*tracking-tight' $SRC` |
| TY6 | `rg -n $G -e '\bfont-mono\b' -e 'font-family:[^;]*mono' $SRC` → keep only code / IDs / keys / figure columns |
| TY7 | `rg -n $G -e 'uppercase[^"]*tracking-(wide\|wider\|widest\|\[)' -e 'tracking-(wide\|wider\|widest)[^"]*uppercase' -e 'text-transform:\s*uppercase' $SRC` (count per screen) |
| TY14 | `rg -n $G -e '\.\.\.[^.]' -e ' -- ' $SRC --glob '*.{html,jsx,tsx,vue,svelte,md,mdx}'` |

## Layout and components

| ID | Pattern |
|---|---|
| LA3 | `rg -n $G -e 'grid-cols-3' -e 'md:grid-cols-3' -e 'repeat\(3,\s*(1fr\|minmax)' $SRC` → then check for icon + h3 + p children |
| LA6 | `rg -n $G -c -e 'max-w-7xl mx-auto' $SRC` |
| LA17 | `rg -o $G --no-filename -e '(margin\|padding\|gap)[a-z-]*:\s*[0-9]+px' $SRC \| sort \| uniq -c` → values that share no base unit (e.g. 7, 11, 13, 26, 46) are suspects |
| LA10/ST5 | `rg -n $G -e '\bh-screen\b' -e 'min-h-screen' -e '\b100vh\b' $SRC` |
| CO1 | `rg -n $G -e 'rounded-lg border bg-card text-card-foreground shadow-sm' -e '--radius:\s*0\.5rem' -e '"baseColor":\s*"(slate\|zinc\|gray\|neutral)"' $SRC components.json` |
| CO2 | `rg -n $G -e 'rounded-(2xl\|3xl)[^"]*shadow-(lg\|xl\|2xl)' -e 'shadow-(lg\|xl)[^"]*rounded-(2xl\|3xl)' $SRC` and border + shadow on one element: `rg -n $G -e 'border[^"]*shadow-\|shadow-[^"]*\bborder\b' $SRC` |
| CO4 | `rg -n $G -e 'border-l-(4\|8)' -e 'border-(left\|top):\s*[3-9]px solid' $SRC` |
| CO5 | `rg -n $G -e '(rounded-(full\|lg\|xl)[^"]*bg-(red\|green\|blue\|purple\|amber\|emerald)-(50\|100\|500/10))' $SRC` |
| CO6 | `rg -n $G -i -e '✨' -e '\bnew:\s' -e 'ai-powered' $SRC` |
| CO7 | `rg -o $G --no-filename -e 'rounded-[a-z0-9]+' -e 'border-radius:\s*[0-9.]+(px\|rem)' $SRC \| sort \| uniq -c \| sort -rn` (one value ≥80% of uses = suspect) |
| CO9 | `rg -n $G -i -e 'aceternity\|magicui\|magic-ui\|spotlight\|meteors\|beams\|marquee\|shimmer\|sparkles' $SRC package.json` |

## Icons and imagery

| ID | Pattern |
|---|---|
| IC1 | `rg -n $G -e '[🚀✨⚡🔥📊💡🎯👋🙌💪⭐🌟📈🛡️🔒💎🎉✅❤️]' $SRC` |
| IC2 | `rg -n $G -o --no-filename -e "from ['\"](lucide-react\|react-icons[^'\"]*\|@heroicons[^'\"]*\|@tabler[^'\"]*\|@phosphor[^'\"]*\|@radix-ui/react-icons\|react-feather)['\"]" $SRC \| sort -u` (>1 library = hit) |
| IC3 | `rg -n $G -w -e 'Sparkles' -e 'Zap' -e 'Rocket' -e 'Shield' -e 'CheckCircle2' -e 'Wand2' $SRC` |
| IC5 | `rg -n $G -i -e 'undraw\|storyset\|humaaans\|blush\.design\|isometric' $SRC` |
| IC6 | `rg -n $G -i -e 'pravatar\|dicebear\|randomuser\.me\|ui-avatars\|placehold\|picsum\|unsplash\.it' $SRC` |

## Copy

| ID | Pattern |
|---|---|
| CP2 | `rg -n $G -i -w -e 'unlock' -e 'supercharge' -e 'seamless(ly)?' -e 'elevate' -e 'effortless(ly)?' -e 'empower' -e 'revolutioni[sz]e' -e 'next-gen(eration)?' -e 'all-in-one' -e 'game-?changer' -e 'cutting-edge' -e 'leverage' -e 'streamline' -e 'robust' $SRC` |
| CP3 | `rg -n $G -i -e "not just (a\|an)?\s*\w+[.,]" -e "it's not \w+[.,] it's" $SRC` |
| CP4 | `rg -n $G -i -e '>\s*(Get started\|Learn more\|Book a demo\|Submit\|Sign up free\|Try it free)\s*<' $SRC` |
| CP5 | `rg -n $G -i -e 'trusted by [0-9,.]+\+?' -e '[0-9]{2,}[,.]?[0-9]*\+ (teams\|users\|customers\|companies)' -e '99\.9' -e '4\.9/5' -e 'john doe\|jane doe\|acme' $SRC` |
| CP6 | `rg -n $G -i -e 'welcome back' -e "hi,? i'?m" -e '👋' $SRC` |
| CP9 | `rg -n $G -i -e 'something went wrong' -e 'an error occurred' -e 'oops' $SRC` |
| CP10 | `rg -n $G -e '—' -e ' · ' -e '→' $SRC --glob '*.{html,jsx,tsx,vue,svelte}'` (count; UI copy only) |
| CP17 | `rg -n $G -i -e 'certainly!' -e 'great question' -e 'i hope this helps' -e 'let me know if' -e 'as an ai\b' -e 'oaicite' -e 'contentReference' -e 'turn0search' -e 'utm_source=chatgpt' $SRC` |
| CP18 | `rg -n $G -i -e '(?:>\|["\x27\x60])[^"\x27\x60<>{}]*\b(vibrant\|pivotal\|crucial\|tapestry\|multifaceted\|meticulous\|paramount\|transformative\|groundbreaking\|myriad\|holistic\|world-class\|industry-leading\|in today.s\|at its core\|dive in)\b' $SRC` (text nodes and quoted strings only; `realm` and `beacon` are render checks; `landscape`, `navigate`, `just`, `simply` are code words, never scanned) |
| CP19 | `rg -n $G -i -e '(?:>\|["\x27\x60])[^"\x27\x60<>{}]*(, (ensuring\|empowering\|fostering\|showcasing\|underscoring)\b\|(serves\|stands) as\|boasts\|whether you.?re an? )' $SRC` |

## Data and motion

| ID | Pattern |
|---|---|
| DA5 | `rg -n $G -e "type=\"(monotone\|natural\|basis)\"" -e 'curve(Monotone\|Natural\|Basis\|CatmullRom)' -e 'tension:\s*0\.[1-9]' -e 'smooth:\s*true' -e 'cubic-bezier' $SRC` (the last one only inside SVG paths) |
| DA6 | same as CE4, applied to chart files plus `filter="url(#glow` / `feGaussianBlur` |
| MO1 | `rg -n $G -e 'whileInView' -e 'data-aos' -e 'initial=\{\{\s*opacity:\s*0' -e 'animate-fade-(in\|up)' -e '@keyframes\s+fade(In\|Up)' -e 'IntersectionObserver' $SRC` |
| MO5 | `rg -n $G -e 'hover:scale-1(0[2-9]\|1[0-9])' -e 'hover:-translate-y' -e ':hover[^{]*\{[^}]*translateY\(-' $SRC` |
| MO7 | `rg -n $G -e 'transition:\s*all' -e '\btransition-all\b' -e 'cubic-bezier\([^)]*1\.[0-9]' -e 'bounce\|elastic\|spring' $SRC` |
| MO8 | `rg -n $G -c -e 'prefers-reduced-motion' -e 'motion-reduce:' -e 'useReducedMotion' $SRC` (0 while MO1/MO5 hit = MO8) |
| MO9 | `rg -n $G -i -e 'countup\|count-up\|typewriter\|typed\.js\|scramble\|preloader' $SRC` |

## States and accessibility

| ID | Pattern |
|---|---|
| ST3 | `rg -n $G -e 'outline-none' -e 'outline:\s*(none\|0)' $SRC` then `rg -n $G -c -e 'focus-visible' $SRC` (outline removed and 0 focus-visible = X) |
| ST4 | `rg -n $G -e '\bw-screen\b' -e '\b100vw\b' $SRC` (plus the render probe below) |
| ST6 | `rg -n $G -e '<input[^>]*text-(xs\|sm)' -e 'input[^{]*\{[^}]*font-size:\s*(1[0-5]\|[0-9])px' $SRC` |
| ST7 | `rg -n $G -U -e '<button[^>]*>\s*<(svg\|[A-Z]\w*Icon\|[A-Z]\w*\s*/>)' $SRC` → check for aria-label |
| ST8 | `rg -n $G -e 'href="#"' -e "href='#'" -e 'onClick=\{\(\)\s*=>\s*\{\s*\}\}' $SRC` |
| ST10 | `rg -n $G -c -e '::selection' -e 'scrollbar-(color\|width)' -e '::-webkit-scrollbar' -e 'caret-color' -e 'text-underline-offset' -e 'color-scheme' $SRC` (missing ones = ST10) |
| ST11 | `rg -n $G -c -e ':active\|active:' -e ':disabled\|disabled:' $SRC` |

## Computed-style probe (render, through the playwright-cli session)

Run on the served page after `open`. One eval; paste the JSON into the report. Commands live in [playwright-loop.md](playwright-loop.md).

```js
JSON.stringify((()=>{const q=s=>[...document.querySelectorAll(s)],cs=e=>getComputedStyle(e),c={};
const tally=(sel,f)=>{const m={};q(sel).forEach(e=>{const v=f(cs(e));m[v]=(m[v]||0)+1});return m};
return {sw:document.documentElement.scrollWidth,iw:innerWidth,
fonts:tally('body *',s=>s.fontFamily.split(',')[0]),
sizes:tally('body *',s=>s.fontSize),
radii:tally('div,section,article,button,a,input',s=>s.borderRadius),
caps:q('body *').filter(e=>cs(e).textTransform==='uppercase'&&e.textContent.trim()).length,
glow:q('body *').filter(e=>/0px 0px \d+px/.test(cs(e).boxShadow)).length,
bgclip:q('body *').filter(e=>cs(e).backgroundClip==='text'||cs(e).webkitBackgroundClip==='text').length,
hidden:q('main *,section *').filter(e=>cs(e).opacity==='0').length,
leftEdges:new Set(q('h1,h2,h3,p,button').map(e=>Math.round(e.getBoundingClientRect().left))).size}})())
```

Read the probe like this:
- `sw > iw` → ST4.
- More than 2 font families → check TY.
- Many distinct sizes → TY4.
- One radius dominating → CO7.
- `caps` > 1 visible → TY7.
- `glow` > 0 → CE4.
- `bgclip` > 0 → CE2.
- `hidden` > 0 at load → MO2.
- `leftEdges` ≥ 6 → LA7.

Contrast: for each text tier, read `color` and the nearest opaque `backgroundColor` and compute the WCAG ratio by hand or in the same eval. Report the lowest pair.
