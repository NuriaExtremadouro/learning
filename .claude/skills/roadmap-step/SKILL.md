---
name: roadmap-step
description: Creates a plan for a given roadmap step based on its spec and, after approval, implements it.
disable-model-invocation: true
argument-hint: [version-step]
---

# Roadmap step

## Goal

A plan is generated from the spec of a given roadmap step and, once approved, implemented and verified against the spec.

## Inputs

The roadmap version (e.g. V1, V2, etc.) and the step to implement (1, 2, etc.) in a single input with the format `{version}-{step}`.

## Steps

1. Read the [CLAUDE.md](../../../CLAUDE.md) file to find the spec associated to the given roadmap step. E.g. `v2-3` would be the step 3 inside the `Roadmap (V2)` section. If the step has already been implemented (checked) or has no spec linked, ask the user what to do before proceeding.
2. Read the [glossary](../../../docs/glossary.md).
3. Read the [DECISIONS.md](../../../docs/DECISIONS.md).
4. Read the associated spec from step 1.
5. Create a plan based on the spec. If any terms or decisions defy the docs read at steps 2 and 3, escalate it instead of silently choosing.
6. If any glossary or decisions need to be updated based on step 5, include those changes as part of the plan.
7. Wait for user approval of the plan.
8. If approval is received, implement the plan. If something unexpected comes up that the plan doesn't cover, stop and ask instead of improvising.
9. Verify the work (see Done check). Fix any failures.
10. Only when verification passes, tick the roadmap checkbox in CLAUDE.md and report what was checked.

## Rules and limits

- Follow the rules at .claude/rules.
- Do not implement the feature until the plan has been approved.
- Do not commit or push. Do not add dependencies without asking.
- Record important tech/design decisions in `docs/DECISIONS.md`.

## Output

- Return the resulting plan for revision and approval.
- If approved, the implemented plan.

## Done check

- The implementation follows the approved plan.
- `npm run build`, `npm run lint` and `npm run test` pass.
- Each behaviour in the spec has been checked against the code, and the result is reported (met / not met / not verifiable).
- The screen works at 360px wide with touch.
