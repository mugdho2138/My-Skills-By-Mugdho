# My Skills By Mugdho

Claude Code skills and agents I use to build automation, websites, UI, logos and research.

## Install (one command)
```bash
git clone https://github.com/mugdho2138/My-Skills-By-Mugdho.git
cd My-Skills-By-Mugdho
# Windows (PowerShell):
.\setup.ps1 "C:/path/to/your-project"
# macOS / Linux / Git Bash:
./setup.sh /path/to/your-project
```
Leave the path out to use the cloned folder itself as the project.
The setup copies `.claude/`, `scripts/`, `library/` (n8n templates), `.mcp.json` and `.playwright/`, creates `.env`, then installs the Node packages, Playwright Chromium, `@playwright/cli` and the Python packages (`Pillow`, `cairosvg`).

**Needs:** Node 18+, Python 3.10+, Git. logo-builder also uses Microsoft Edge (headless). The deep-research write hook is PowerShell (Windows).
Fill in `.env` (see `.env.example`) for n8n and Pexels. Skills that read an Obsidian vault (`Mugdho's 2nd Brain/`) still run without it, but skip those notes.

## Skills (`.claude/skills/`)
| Skill | What it does |
|---|---|
| asset-hunter | Finds, licence-checks and downloads real photos, 3D assets, textures, motion clips + credit lines |
| deep-research | Parallel research agents + synthesizer, sourced answer |
| logo-builder | Brief → research → SVG concepts → audit → full logo kit |
| n8n-master | Build / debug / study / absorb n8n workflows with n8n-MCP |
| playwright-cli | Browser automation, testing, screenshots |
| skill-creator | Scaffold and package new skills |
| ui-design | Art direction, tokens, 3D/motion, screenshot verification |
| unslop | Audit and fix AI-looking UI on any surface |
| web-builder | Brief → sitemap → stack → build → verify → handover |

## Agents (`.claude/agents/`)
asset-hunter, deep-researcher, research-synthesizer, design-critic, n8n-architect, n8n-researcher, n8n-tester, n8n-debugger.

## Env vars (optional)
`PEXELS_API_KEY` (ui-design assets), `PLAYWRIGHT_MCP_EXTENSION_TOKEN` (playwright Brave attach), n8n-MCP keys in `.env`. Never commit them.
