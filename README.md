# My Skills By Mugdho

Claude Code skills and agents I use to build automation, websites, UI, logos and research.

## Install
Copy `.claude/` and `scripts/` into your project root (scripts use paths relative to that root).
For `ui-design` scripts run `npm install` inside `scripts/ui-design/`.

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
