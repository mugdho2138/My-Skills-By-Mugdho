---
name: deep-research
description: Use when someone asks to deeply research a question and get ranked, sourced suggestions, e.g. "/deep-research which subagents should I build", "research this and suggest". Manual only.
disable-model-invocation: true
argument-hint: <question> [depth: quick|standard|deep]
allowed-tools: Read, Glob, Grep, Agent, AskUserQuestion
---

# Deep Research

Research a question with parallel Opus agents, then give point-to-point suggestions. Read-only: never create, edit or delete files.

Question and options: $ARGUMENTS

## Step 1: Parse
- Question = the text without the depth flag. If it is too vague to research, ask ONE short question with AskUserQuestion.
- Depth: `quick` = 1-2 researchers, `standard` = 3-4 (default), `deep` = 5-6.

## Step 2: Load workspace context
Read `CLAUDE.md` (workspace root) and `~/.claude/CLAUDE.md` if not already in context. Glob `.claude/skills/*/SKILL.md` and `.claude/agents/*.md` (names + descriptions) and skim the vault `Mugdho's 2nd Brain/CLAUDE.md` and `index.md`. Summarize in ~10 lines: stack, what already exists. This goes into every agent prompt.

## Step 3: Plan angles
Pick distinct angles for the chosen depth, e.g. options/landscape, best practices, pitfalls and failure modes, latest changes (last 12 months), fit with the user's stack, examples/case studies. One angle per researcher, no overlap.

**Deep mode only:** before spawning, show the angle list and tell the user it launches 5-6 Opus agents (high cost). Ask with AskUserQuestion: proceed / reduce to standard / cancel. Do not spawn until confirmed.

## Step 4: Research (parallel)
Spawn all researchers in ONE message, using `subagent_type: "deep-researcher"`. Prompt template for each:

```
Overall question: <question>
Your ONE angle: <angle>
Depth: <depth>
Today's date: <today>
Workspace context: <the ~10 line summary>
Research this angle only. Prefer recent (last 12 months) and official sources, flag outdated info, and return sourced findings in your standard format.
```

## Step 5: Synthesize
Subagents share no context. Spawn ONE `research-synthesizer` agent and paste ALL researcher outputs into its prompt in full, with every source link intact, never summarized or dropped:

```
User question: <question>
Today's date: <today>
Workspace context: <summary>

=== Researcher 1 (angle: ...) ===
<full output>
=== Researcher 2 (angle: ...) ===
<full output>
...
Produce your standard ranked recommendation.
```

If a researcher failed or returned nothing, say so in the prompt and mention it in the final answer.

## Step 6: Answer
Show the synthesizer's result in chat to the user (English; pure Bangla in Bengali script only if asked): **TL;DR / top pick first**, then ranked numbered suggestions with sources, outdated-info flags, not-recommended, confidence, next step. Do not add a long preamble or save any file.

## Notes
- Skill runs in the main conversation (NOT `context: fork`): forked agents cannot spawn subagents.
- Both agents use `model: opus`; the main session model only orchestrates.
- Never invent sources. Unverified claims must stay marked as unverified.
- Skip this skill for simple factual questions; answer directly.