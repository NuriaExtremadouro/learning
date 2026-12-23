---
name: new-feature-spec
description: Writes a new spec based on user input, following the spec template. This skill will trigger when the user asks for a spec or describes a new feature.
argument-hint: [feature description]
---

# New feature spec

## Goal

A new spec has been generated, with the instructions received from the user and following the template.

## Inputs

The description of the new feature in plain language.

## Steps

1. Verify the description is clear and, if not, ask for clarifications.
2. Check the project's [glossary](../../../docs/glossary.md) and [DECISIONS.md](../../../docs/DECISIONS.md). If any conflicts are found, escalate them in the chat.
3. Create a new spec file under docs/specs, named in kebab-case after the feature (e.g. `vocabulary-practice.md`). Never overwrite an existing spec; ask if the name is unclear or already taken.
4. Describe the new spec based on the user input following the [template](template.md). Take [vocabulary-practice](../../../docs/specs/vocabulary-practice.md) as a tone/details example.
5. If something is ambiguous, add an `# Open questions` section at the end of the spec instead of inventing behaviour.
6. Add the new roadmap step in [CLAUDE.md](../../../CLAUDE.md). Place it under the latest roadmap section (e.g. Roadmap V2) as the last step, unchecked and numbered after the previous one (first step is 1), in the same format as the others: `- [ ] N. Title: [name](docs/specs/name.md)`.

## Rules and limits

- Follow the rules at .claude/rules.
- Do not implement the feature, only write its spec.

## Output

Return the resulting spec doc and wait for user input.

## Done check

- Verify the new spec file exists under docs/specs with a kebab-case name that reflects the feature.
- Verify the roadmap line in CLAUDE.md links to that file.
- Compare each behaviour the user mentioned with a line in the spec.
