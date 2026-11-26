#!/usr/bin/env python3
"""Static scanner for the code-certain tells in the unslop skill.

Usage: python scan_tells.py <file-or-folder> [--json] [--fail-on=X|P0|P1|P2]
Reads severities from references/tells-catalog.md, so weights never drift.
Prints one line per tell ID (ID · sev · weight · code · where · note), then the
score and band from scoring.md. Exit code 1 when an X hit exists or score > 15,
or (with --fail-on) when any hit is at or above that severity.
Honours `unslop-ignore` / `slop-example` on the hit line or the line above.
A hit is a suspect: open the line and confirm before it counts (see scan-patterns.md).
"""
import json, re, sys
from pathlib import Path

CATALOG = Path(__file__).resolve().parents[2] / ".claude/skills/unslop/references/tells-catalog.md"
EXT = {".html", ".htm", ".css", ".scss", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte"}
NATIVE_EXT = {".dart", ".swift", ".kt", ".xml"}  # Flutter, SwiftUI, Compose, Android layouts
EXT |= NATIVE_EXT
SKIP = {"node_modules", "dist", "build", ".next", ".unslop", ".git", "before", "after"}
EMOJI = "\U0001F680✨⚡\U0001F525\U0001F4CA\U0001F4A1\U0001F3AF\U0001F44B\U0001F64C\U0001F4AA⭐\U0001F31F\U0001F4C8\U0001F6E1\U0001F512\U0001F48E\U0001F389✅❤\U0001F4BB\U0001F3A8\U0001F6D2\U0001F916\U0001F4AC"

# (id, regex, note); per-line unless in MULTI
LINE = [
    ("CE1", r"from-(purple|violet|indigo|fuchsia)-[3-7]00|linear-gradient\([^)]*(#(7c3aed|8b5cf6|6366f1|a855f7|4f46e5|9333ea|6d28d9)|#00d4ff|cyan[^)]*(purple|violet))", "purple/cyan gradient"),
    ("CE2", r"bg-clip-text|background-clip:\s*text|-webkit-text-fill-color:\s*transparent", "gradient text"),
    ("CE4", r"shadow-\[0_0_|box-shadow:[^;]*\b0(px)?\s+0(px)?\s+\d+px[^;]*(rgba?\(|#[0-9a-f]{3,8})|drop-shadow-\[0_0|text-shadow:[^;]*0 0 \d+px", "glow shadow"),
    ("CE5", r"backdrop-blur|backdrop-filter:\s*blur|-webkit-backdrop-filter", "glass (check: static panel or over media?)"),
    ("CE6", r"blur-(2|3)xl|radial-gradient\(|filter:\s*blur\((4|6|8|1\d)\dpx\)|aurora|class(Name)?=[\"'][^\"']*\b(blob|orb)\b|\.(blob|orb)\s*\{", "colour haze"),
    ("CE12", r"background(-color)?:\s*#(000000?|fff(fff)?)\b|\bbg-(black|white)\b", "pure #000 / #fff ground (text on a coloured button is fine)"),
    ("TY2", r"Space Grotesk|Instrument Serif|Fraunces|Playfair|Syne|\bSora\b|Bricolage|JetBrains Mono|DM Serif|Cormorant", "default display/mono font"),
    ("TY6", r"\bfont-mono\b|font-family:[^;]*mono", "mono as costume (keep only for code/IDs)"),
    ("TY7", r"uppercase[^\"]*tracking-(wide|wider|widest|\[)|text-transform:\s*uppercase", "tracked caps label"),
    ("SD6", r">\s*0[1-9]\s*(/[^<]*)?<|content:\s*['\"]0[1-9]['\"]", "01/02/03 numbering"),
    ("LA10", r"\bh-screen\b|min-h-screen|\b100vh\b", "100vh hero"),
    ("IC1", "[" + EMOJI + "]", "emoji as icon/bullet"),
    ("IC6", r"pravatar|dicebear|randomuser\.me|ui-avatars|placehold\.(co|it)|placeholder\.com|picsum|unsplash\.it", "placeholder imagery"),
    ("CP2", r"\b(unlock|supercharge|seamless(ly)?|elevate|effortless(ly)?|empower|revolutioni[sz]e|next-gen(eration)?|all-in-one|game-?changer|cutting-edge|leverage|streamline|robust)\b", "AI buzzwords"),
    ("CP4", r">\s*(Get started|Learn more|Book a demo|Submit|Sign up free|Try it free)\s*<", "generic CTA"),
    ("CP5", r"trusted by [0-9,.]+\+?|[0-9]{2,}[,.]?[0-9]*\+ (teams|users|customers|companies)|99\.9|4\.9/5|john doe|jane doe|\bacme\b", "invented proof"),
    ("CP6", r"welcome back|hi,? i'?m|\U0001F44B", "greeting as the title"),
    ("CP17", r"\b(certainly!|great question|i hope this helps|let me know if|as an ai\b|here is an overview|oaicite|contentReference|turn0search|utm_source=chatgpt)", "chatbot residue in copy"),
    ("CP18", r'''(?:>|["'`])[^"'`<>{}]*\b(vibrant|pivotal|crucial|tapestry|multifaceted|meticulous(ly)?|paramount|transformative|groundbreaking|myriad|holistic|world-class|industry-leading|in today's|at its core|dive in)\b''', "second-tier AI vocabulary"),
    ("CP19", r'''(?:>|["'`])[^"'`<>{}]*(,\s+(ensuring|empowering|fostering|showcasing|underscoring)\b|\b(serves|stands) as\b|\bboasts\b|whether you'?re an? )''', "padded claim shape"),
    ("CO6", r"ai-powered", "AI badge"),
    ("MO1", r"whileInView|data-aos|animate-fade-(in|up)|@keyframes\s+fade(In|Up)", "fade-up on scroll"),
    ("MO5", r"hover:scale-1(0[2-9]|1\d)|hover:-translate-y|:hover[^{]*\{[^}]*(translateY\(-|scale\(1\.)", "hover lift/scale"),
    ("MO7", r"transition:\s*all|\btransition-all\b|cubic-bezier\([^)]*,\s*1\.\d", "transition: all / bounce"),
    ("MO9", r"countup|count-up|typewriter|typed\.js|scramble|preloader", "count-up / typewriter / preloader"),
    ("ST4", r"\bw-screen\b|(?<![\"'])\b100vw\b(?![\"'])", "100vw width (horizontal scroll risk; quoted next/image sizes= ignored)"),
    ("ST8", r"href=[\"']#[\"']|onClick=\{\(\)\s*=>\s*\{\s*\}\}", "inert link/control"),
    ("DA17", r"skill-?bar|progress-?bar[^>]*width|\b(9\d|8\d)%\s*<", "self-rated skill bar"),
    ("MO11", r"scale\(0\)|\bscale-0\b|\bease-in\b(?!-out)", "entrance from scale(0) / ease-in"),
    ("ST15", r"lorem ipsum|\bTODO\b|\bFIXME\b|coming soon", "stub left in the UI"),
    ("GF6", r"(?<!animate-)\bpulse\b(?!.*skeleton)|status-?dot|available for work", "pulsing/status dot"),
]
MULTI = [
    ("TY3", r"<h[1-3][^>]*>[^<]*<(em|i)(\s[^>]*)?>|<h[1-3][^>]*>[^<]*<span[^>]*(italic|font-serif|gradient)", "italic/serif word in a heading"),
    ("ST7", r"<(a|button)(?![^>]*aria-label)[^>]*>\s*(<svg[^>]*>(?:(?!</svg>).)*</svg>|<[A-Z]\w*Icon[^>]*/>)\s*</(a|button)>", "icon-only control without aria-label"),
]
# Native-only patterns (Flutter / SwiftUI / Compose / Android XML), same IDs as the web catalog
NATIVE = [
    ("CE1", r"LinearGradient\(.*(Colors\.(purple|deepPurple|indigo)|0xFF(7C3AED|8B5CF6|6366F1|A855F7)|\.(purple|indigo|violet))|Brush\.(linear|horizontal|vertical)Gradient\(.*(Purple|Indigo|Violet)", "purple gradient"),
    ("CE4", r"BoxShadow\(.*blurRadius:\s*(2\d|[3-9]\d)|\.shadow\(color:.*radius:\s*(2\d|[3-9]\d)|shadowRadius\s*=\s*(2\d|[3-9]\d)|elevation:\s*(1[2-9]|2\d)", "heavy or glowing shadow"),
    ("CE5", r"BackdropFilter|ImageFilter\.blur|\.ultraThinMaterial|\.thinMaterial|\.blur\(radius:|Modifier\.blur\(|RenderEffect\.createBlur", "glass / blur (check: static panel or over media?)"),
    ("CE6", r"RadialGradient|\.blur\(radius:\s*(3\d|[4-9]\d)", "colour haze"),
    ("CE12", r"Color\(0xFF000000\)|Colors\.black[^.]|Color\.black|Color\(0xFF(FFFFFF)\)", "pure black / white ground (text colour is fine)"),
    ("MO7", r"Curves\.(bounce\w*|elastic\w*)|\.spring\(response:[^)]*dampingFraction:\s*0\.[1-5]|bounciness|OvershootInterpolator", "bouncy motion"),
    ("MO9", r"AnimatedTextKit|TypewriterAnimatedText|\.repeatForever", "typewriter / endless loop"),
    ("ST6", r"tapTargetSize:\s*MaterialTapTargetSize\.shrinkWrap|minimumSize:\s*(const\s+)?Size\((\d+\.?\d*),\s*([1-3]\d|4[0-3])|\.frame\(minHeight:\s*([1-3]\d|4[0-3])\)", "tap target under 44pt/48dp"),
]
IGN = re.compile(r"unslop-ignore|slop-example")


def sev_map():
    out = {}
    for m in re.finditer(r"^\|\s*([A-Z]{2}\d+)\s*\|\s*(X|P0|P1|P2)\s*\|", CATALOG.read_text(encoding="utf-8"), re.M):
        out[m.group(1)] = m.group(2)
    return out


def files(target):
    p = Path(target)
    if p.is_file():
        return [p]
    return [f for f in sorted(p.rglob("*")) if f.suffix.lower() in EXT and not (set(f.parts) & SKIP)]


def scan(target):
    hits, alltext, kinds = {}, [], set()  # hits: id -> list of (file, line, note)
    for f in files(target):
        text = f.read_text(encoding="utf-8", errors="replace")
        lines = text.splitlines()
        ign = {i for i, l in enumerate(lines) if IGN.search(l)}
        add = lambda i, nid, note: None if (i in ign or i - 1 in ign) else hits.setdefault(nid, []).append((f.name, i + 1, note))
        native = f.suffix.lower() in NATIVE_EXT
        for i, line in enumerate(lines):
            if native:
                for nid, rx, note in NATIVE:
                    if re.search(rx, line):
                        add(i, nid, note)
            for nid, rx, note in LINE:
                if nid == "CE12" and re.match(r"\s*--[\w-]+\s*:", line):
                    continue
                if re.search(rx, line, re.I if nid not in ("IC1", "TY3") else 0):
                    add(i, nid, note)
        for nid, rx, note in MULTI:
            for m in re.finditer(rx, text, re.S | re.I):
                add(text.count("\n", 0, m.start()), nid, note)
        alltext.append(text)
        kinds.add(f.suffix.lower())
    big = chr(10).join(alltext)
    first = files(target)[0].name if alltext else "?"
    motion = any(i in hits for i in ("MO1", "MO5", "MO7", "MO9")) or re.search(r"@keyframes|animation:|transition:", big)
    if motion and not re.search(r"prefers-reduced-motion|motion-reduce:|useReducedMotion|disableAnimations|accessibilityReduceMotion|isReduceMotionEnabled|reduceMotion|ANIMATOR_DURATION_SCALE", big):
        hits.setdefault("MO8", []).append((first, 1, "motion with no reduced-motion fallback (project-wide)"))
    if kinds & {".html", ".htm", ".css"} and not re.search(r"::selection|color-scheme", big):
        hits.setdefault("ST10", []).append((first, 1, "no ::selection / color-scheme (project-wide)"))
    if re.search(r":hover\b", big) and not re.search(r"hover:\s*hover", big):
        hits.setdefault("MO14", []).append((first, 1, ":hover not gated to (hover: hover) devices (project-wide)"))
    arb = len(re.findall(r"\b[a-z][\w:-]*-\[[^\]\s]+\]", big))
    if arb >= 8:
        hits.setdefault("CE13", []).append((first, 1, f"{arb} Tailwind arbitrary values (project-wide, see LA17)"))
    if re.search(r"outline:\s*(none|0)|outline-none", big) and "focus-visible" not in big and "focus:ring" not in big:
        hits.setdefault("ST3", []).append((first, 1, "outline removed, no :focus-visible (project-wide)"))
    return hits


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        sys.exit(__doc__)
    sev, hits = sev_map(), scan(args[0])
    w = {"X": 15, "P0": 8, "P1": 4, "P2": 2}
    rows, score, blocked = [], 0, False
    for nid, hs in sorted(hits.items()):
        s = sev.get(nid, "P1")
        score += w[s]
        blocked |= s == "X"
        where = ", ".join(f"L{h[1]}" for h in hs[:6]) + (f" (+{len(hs) - 6})" if len(hs) > 6 else "")
        rows.append((nid, s, w[s], where, hs[0][2], hs[0][0]))
    band = "Ship" if score <= 15 else "Residue" if score <= 30 else "Heavy" if score <= 55 else "Redesign"
    if "--json" in sys.argv:
        print(json.dumps({"score": score, "band": band, "blocked": blocked, "hits": rows}, indent=1))
    else:
        for r in rows:
            print(f"{r[0]} · {r[1]} · {r[2]} · code · {r[5]} {r[3]} · {r[4]}")
        print(f"\nSCAN SCORE {score} · {band}{' (blocked by X)' if blocked and band == 'Ship' else ''} · {len(rows)} tell IDs · suspects only, confirm each line")
    order = ["X", "P0", "P1", "P2"]
    fail_on = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--fail-on=")), None)
    tier_fail = fail_on in order and any(order.index(r[1]) <= order.index(fail_on) for r in rows)
    sys.exit(1 if blocked or score > 15 or tier_fail else 0)


if __name__ == "__main__":
    main()
