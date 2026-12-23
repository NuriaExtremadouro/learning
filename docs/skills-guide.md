# Writing skills - guide

## What a skill is
A folder in `.claude/skills/<name>/` with a `SKILL.md` file. Claude loads it when you type `/<name>` or when the `description` matches what you ask. It is a procedure written for Claude, not documentation for you.

## File layout
```
.claude/skills/<name>/
  SKILL.md        required: frontmatter + instructions
  template.md     optional: files the skill refers to (templates, checklists)
```
The folder name must match `name:` in the frontmatter.

## Frontmatter
```
---
name: new-feature-spec
description: What it does and WHEN to use it.
---
```
- `description` is the most important line. Claude reads only this to decide whether to use the skill. Say what it does and the situations that trigger it ("Use when the user describes a new feature...").
- Optional: `disable-model-invocation: true` makes the skill run only when you type `/name`. Useful for skills that start real work (like roadmap-step), so Claude never starts one on its own.
- Optional: `argument-hint: [text]` is a hint shown when typing the command. Inside the body, `$ARGUMENTS` is replaced by what you typed after the command.

## Body: what to include
1. **Goal**: one sentence on what a good result looks like.
2. **Inputs**: what Claude receives (`$ARGUMENTS`) and what to do if it is missing or vague.
3. **Steps**: numbered, in order, each concrete. Name the exact files to read (e.g. `docs/glossary.md`) instead of "check the docs".
4. **Rules and limits**: what NOT to do (e.g. don't commit, don't touch files outside X). Point to existing rules rather than copying them.
5. **Output**: exactly what to hand back, and where to stop and wait for you.
6. **Done check**: how Claude verifies its own work (a command to run, a list to compare).

## Tips
- Write instructions, not explanations. Short imperative sentences.
- Don't duplicate `CLAUDE.md` or `.claude/rules/`; reference them. One source of truth.
- Be specific about stop points ("wait for approval") - Claude won't stop unless told.
- Keep it under ~100 lines. Move long templates to a separate file next to `SKILL.md` and link it.
- Test with a real task, note where Claude guessed or went wrong, and fix the instructions.

## For your two skills
- **new-feature-spec**: input is a natural-language feature description. Decide: which existing spec to copy the format from, which docs to check for naming and decision conflicts, where the file goes, what to do with ambiguity (ask vs. guess), and that it stops for your review.
- **roadmap-step**: input is a spec or roadmap step. Decide: what to read (only that spec?), the plan-and-wait step, how to implement within your rules, which commands prove it is done, what to update afterwards (roadmap checkbox, DECISIONS.md), and that it never commits.
