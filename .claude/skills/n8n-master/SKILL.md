---
name: n8n-master
description: Private Synta-style n8n builder. Builds, validates, tests and fixes n8n workflows with n8n-MCP, the local template library and the Obsidian n8n brain (Mugdho/n8n/). Modes BUILD (client brief → plan → importable workflow JSON → validate → test → fix → lessons), DEBUG (failed execution → root cause → fix → retest), STUDY <topic> (harvest more templates + patterns), ABSORB (save one of my finished workflows + a knowledge note). Use whenever the user asks to build, design, fix, debug, test, explain or improve an n8n workflow or automation, gives a client automation brief, pastes an n8n error or execution, or says "study"/"absorb" for n8n.
---

# n8n Master

Goal: client-ready n8n workflows that import cleanly, validate with zero errors and pass a real test run. Everything is built from evidence (live node schemas, real templates, past lessons), never from memory.

Explain everything to Mugdho in **simple English**: short sentences, no jargon without a one-line meaning.

## Where things live
| What | Where |
|---|---|
| Brain (notes only, never JSON) | `Mugdho's 2nd Brain/Mugdho/n8n/`: `_index.md`, `rules.md`, `patterns/`, `lessons/`, `nodes/`, `research/`, `templates/`, `clients/` |
| Template JSON (300+, sanitized) | `library/templates/<category>/`, searchable index `library/templates/index.json` |
| My own finished workflows | `library/mine/` |
| Client deliverables | `clients/<client>/<workflow-name>.json` + `clients/<client>/SETUP.md` |
| Scripts | `scripts/n8n-master/` (Node, no packages, keys only from `.env`) |
| Secrets | `.env` in the workspace root only. Never in notes, JSON or chat. |
| Deep references | `references/n8n-skills/<topic>/GUIDE.md` (MIT, see `references/CREDITS.md`), `references/synta-rules/synta-agent-rules.md` (MIT) |

## Start of every task (always)
1. Read `Mugdho's 2nd Brain/03 Knowledge/Skill Feed - n8n.md`. Say `Feed applied: <items>` or `Feed: none fit`.
2. Read `Mugdho/n8n/_index.md` and `Mugdho/n8n/rules.md`. Then open **only** the notes you need. Never load the whole vault or whole template folders.
3. Check which n8n-MCP tools you have:
   - Only `search_nodes`, `get_node`, `validate_node`, `validate_workflow`, `search_templates`, `get_template`, `tools_documentation` → **docs-only mode**. You can design and validate, but not deploy or run.
   - `n8n_create_workflow`, `n8n_test_workflow`, `n8n_executions` … present → **live mode**: n8n is connected.
   - In docs-only mode, tell Mugdho once: "n8n isn't connected. Fill `N8N_API_URL` + `N8N_API_KEY` in `.env` and restart Claude Code to enable live testing." `node scripts/n8n-master/test-run.mjs --check` confirms the connection.

4. Run `node scripts/n8n-master/test-run.mjs --check` once (connection only). Flag if the brief is really an app (-> Next.js + Supabase).

## Quality bar (every BUILD; this is what makes it better than a template)
- **Problem first**: before any node, write 3 lines: the real problem, who is helped, what "solved" looks like. Build for that outcome, not only the literal brief.
- **Acceptance tests**: list 3-6 cases up front: 1 normal, 2+ edge/bad inputs (empty field, duplicate, wrong format, API down, AI returns junk, huge input), 1 repeat-run (no duplicates). Done only when all pass in a real run.
- **Failure paths designed, not added**: for each external call decide what happens on failure (retry, fallback, alert, safe reply) and wire it.
- **Idempotent**: the same input twice must not double-send or double-write.
- **Review pass before "done"**: re-read the finished workflow against the problem and the tests; every expression resolves, every branch ends somewhere, no dead nodes, no silent failure. Fix, retest, then report a test table (case -> result).
- **Simplest that works**: fewest nodes that meet every requirement; never drop a client requirement.

## Mugdho's stack rules (never break)
- Latest node `typeVersion` from `get_node` (it prints "Use typeVersion: X"). Never old versions copied from templates.
- No "Config"/"Settings" Set node holding constants. Use credentials or plain node parameters.
- Code nodes: plain JavaScript only, and only as a last resort when no built-in node can do the job.
- Google resources (Sheets, Drive, Docs, Calendar): `mode: "list"` resource locators ("From list"), empty `value` in deliverables.
- LLM: OpenRouter Chat Model (`lmChatOpenRouter`) by default; OpenAI if the client insists. Voice: OpenAI Whisper. RAG: Supabase PGVector + OpenAI embeddings.
- WhatsApp: Wasender API via HTTP Request. **Never Meta's WhatsApp nodes.** Debounce or cache: Upstash Redis. Light CRM: Google Sheets.
- Never GoHighLevel. No LangChain code or Langflow outside n8n's own AI nodes.
- SaaS or web backends are **not** n8n: they go to Next.js/Node + Supabase. Say so if a brief really is an app.

## Build standards (Synta-style, from `synta-agent-rules.md` + n8n-skills)
- **Set every parameter explicitly.** Defaults hide bugs (Webhook defaults to GET; Sheets mapping defaults to auto).
- **Name nodes by action**: "Summarize Message", "Append Lead Row", never "HTTP Request1".
- **Error handling on every risky node**: `onError: "continueErrorOutput"` on HTTP, AI, Sheets and external-API nodes. Wire the error output to a fallback, alert or error response. Retry (`retryOnFail`, `maxTries: 3`, `waitBetweenTries: 2000`) only on calls that are safe to repeat. See `patterns/Pattern - Error Handling.md`.
- **AI workflows**: read `patterns/Pattern - AI Agent with Tools.md` + `Pattern - AI Structured Output.md` (and `references/n8n-skills/n8n-agents/GUIDE.md` for detail) before planning. Sub-nodes connect via `ai_languageModel` / `ai_outputParser` / `ai_memory` / `ai_tool`, never `main`.
- **Expressions**: webhook data is at `$json.body.*`. Reference earlier nodes with `$('Node Name').item.json.x`. Check `references/n8n-skills/n8n-expression-syntax/GUIDE.md` when unsure.
- **Sticky notes**: one overview note (what it does, setup steps, the credentials to add) + one per section.
- **No credentials in deliverables**: no `credentials` blocks, no IDs, no keys, no `webhookId`, empty `pinData`. The client attaches credentials after import.
- Only original builds for clients. Templates are for learning and must never be resold as copies.

## Mode BUILD — client brief → tested workflow
1. **Brief**: restate it in 3–5 bullets (trigger, inputs, steps, outputs, who gets what). Ask **at most 3** questions, only about things that change the build (e.g. "Which sheet columns?", "Reply on WhatsApp or email?"). Otherwise state your assumption in one line and go.
2. **Client note**: check `Mugdho/n8n/clients/` and `02 Clients/` for an existing note.
3. **Research**: spawn the `n8n-researcher` agent with the brief. It returns ≤ 40 lines: matching patterns, 1–3 example templates (paths), relevant lessons and rules, node types with their latest versions. For small builds you can instead run `node scripts/n8n-master/find-template.mjs <words>` yourself and read 1–2 pattern notes.
4. **Plan**: spawn the `n8n-architect` agent with the brief + research. It returns a node-by-node plan (name, type, typeVersion, key params, connections, error handling) and a mermaid diagram. **Show Mugdho the mermaid + a short plan** before building anything big (8+ nodes, or anything that sends messages or payments).
5. **Build** the workflow JSON yourself, from the plan and `get_node` schemas. Never guess a parameter: if the plan lacks a value, call `get_node` (`mode: "search_properties"` for one field). Save it to `clients/<client>/<workflow-name>.json` as `{name, nodes, connections, settings: {executionOrder: "v1"}, pinData: {}}`.
6. **Validate loop**: `validate_workflow` on the JSON → fix every error → repeat until **0 errors**. Read the warnings: fix the real ones, list the ones you accept.
7. **Deploy + test** (live mode only):
   - `n8n_create_workflow` (or `n8n_update_full_workflow` if it already exists), then `n8n_validate_workflow` with its id.
   - Spawn `n8n-tester` with the workflow id + sample input. It runs the workflow and reads every node's output.
   - **Ask Mugdho before activating** anything that sends real emails, messages or payments, or that needs credentials he hasn't added yet.
8. **Fix**: if the test fails, spawn `n8n-debugger` (max 5 rounds). It finds the root cause, fixes it, retests and writes a lesson note.
9. **Deliver** (see Deliverables below).
10. **Learn**: after every build update the vault: a lesson note per real bug, the patterns that taught you something, the client note, and `rules.md` when a lesson has repeated 2+ times. Add `_index.md` lines for new notes.

Never say "done" without a passing test, or an honest reason it couldn't be tested (e.g. "docs-only mode: validated 0 errors, not run").

## Mode DEBUG — failed run → fix
1. Get the failure: an execution id/URL, a pasted error, or the latest failed execution (`n8n_executions` action `list` with status error, then `get` with mode `error`). Or run `node scripts/n8n-master/test-run.mjs --execution <id>`.
2. Grep `Mugdho/n8n/lessons/` for the key words of the error. If a lesson exists, apply its fix first.
3. Spawn `n8n-debugger` with the workflow id/JSON path + error. It fixes the **root cause** (not a symptom), retests, and writes or updates the lesson.
4. Report in simple English: what broke, why, what changed, and the test result.

## Mode STUDY <topic> — grow the library
1. Harvest: `node scripts/n8n-master/harvest-templates.mjs --category <cat> --query "<a>,<b>" --limit 25`. A new category needs `--query`. It keeps free templates only, removes secrets, writes JSON to `library/templates/<cat>/` and summary notes to `Mugdho/n8n/templates/<cat>/`.
2. Read the top 3–5 new summary notes, then (only if needed) their JSON.
3. Put what's new into `patterns/`: update a note, or create `Pattern - <Name>.md` (When to use · Nodes + key settings · Common mistakes · Examples). Use our own words, never pasted template text.
4. Update `_index.md` (the category line and any new pattern lines). Report: how many were added, the 3 best, and what was learned.

## Mode ABSORB — save my finished workflow
1. Export it: `node scripts/n8n-master/export-workflows.mjs --id <id>` (writes sanitized JSON to `library/mine/`). Or take the JSON Mugdho pastes or points to, and clean it the same way (no credentials or keys).
2. Write a vault note `Mugdho/n8n/templates/mine/M<id> <Name>.md` (type `template`, tag `mine`): purpose, trigger, nodes with versions, flow, the clever parts, the JSON path. Add a line to `_index.md` under Templates.
3. If it shows a reusable trick, add it to the matching pattern note.

## Deliverables (every client build)
1. `clients/<client>/<workflow-name>.json`: imports via n8n → Import from File, with no credentials (empty slots), clear node names and sticky notes.
2. `clients/<client>/SETUP.md`: what it does · credentials to add (by node) · setup steps · how to test (exact curl or sample input) · known limits.
3. `Mugdho/n8n/clients/<client>.md` (type `client`, status): requirements, decisions, the JSON path, test status. **No personal data, no JSON.**

## Safety rules
- Ask before: activating workflows that send real emails/messages/payments, deleting workflows, turning on "Available in MCP" for a workflow, or running a `direct`/`pinned` test on a workflow with side effects.
- Never print, write or commit secrets. If a key shows up in a template, an execution or a paste, redact it and tell Mugdho.
- Never edit `Raw/` in the vault or anything in the old `mugdho-1` workspace.

## Reference map (read only what the task needs)
| Need | File |
|---|---|
| Which pattern? | `Mugdho/n8n/patterns/` via `_index.md` |
| Agents, memory, tools, RAG, structured output | `references/n8n-skills/n8n-agents/` |
| Expressions `{{ }}` | `references/n8n-skills/n8n-expression-syntax/` |
| Node config, operations, resource locators | `references/n8n-skills/n8n-node-configuration/` |
| Validation errors and false positives | `references/n8n-skills/n8n-validation-expert/` |
| Error outputs, error workflows, API responses | `references/n8n-skills/n8n-error-handling/` |
| Code node (JS), Code tool | `references/n8n-skills/n8n-code-javascript/`, `n8n-code-tool/` |
| Sub-workflows, binary data | `references/n8n-skills/n8n-subworkflows/`, `n8n-binary-and-data/` |
| n8n-MCP tool usage (diff ops, test modes) | `references/n8n-skills/n8n-mcp-tools-expert/`, `using-n8n-mcp-skills/` |
| Workflow architecture patterns | `references/n8n-skills/n8n-workflow-patterns/` |
| Self-hosting n8n | `references/n8n-skills/n8n-self-hosting/` |
| Synta's original agent rules | `references/synta-rules/synta-agent-rules.md` |

The n8n-skills guides sometimes say "invoke skill X". Here that means: read `references/n8n-skills/X/GUIDE.md`.
