# Decisions

Newest last. Format: **ID. Decision** (status, date). Why. Consequences.
Status: Accepted (you decided it) or Proposed (Claude's suggestion, confirm or change).

## Project and scope

**D1. Vite + React + TypeScript, no Next.js** (Accepted, 2026-12-21)
No backend and no server rendering needed. Vite is the simplest path to a PWA.

**D2. No backend, accounts or login; browser storage only** (Accepted, 2026-12-21)
Data is basic progress. IndexedDB through Dexie, because localStorage is small and synchronous.
Safari can evict storage for sites that are not installed, so JSON export/import is required.

**D3. Focus on grammar and vocabulary; drawing is free-hand only** (Accepted, 2026-12-21)
Specialised apps teach kanji better. No stroke detection or recognition; the user judges their own writing. KanjiVG, KANJIDIC2 and perfect-freehand were dropped from the stack.

**D4. No Figma; UI designed in code, mobile-first** (Accepted, 2026-12-21)
There are no designs to follow; screens are designed directly in code.

## Content and behaviour

**D5. Grammar topics have no learned state** (Accepted, 2026-12-21)
Grammar is a reference. Grammar progress is tracked through Course entries, where grammar is used in real situations.

**D6. Course vocabulary is hand-picked and small; Vocabulary groups are often large** (Accepted, 2026-12-21)
Course word sets (about 10 words) go with grammar lessons and exercises. Vocabulary groups (often larger sets) are for users who want volume. Course word sets define their own words.

**D7. Content is written in Spanish only, structured so English can be added** (Accepted, 2026-12-21)
Text fields and markdown files are language-keyed (e.g. `es`), so adding `en` means adding files, not changing structure. English fields are optional. No i18n library and no language switcher yet.

**D8. UI strings go through one dictionary, Spanish only** (Accepted, 2026-12-21)
Cheap to do from the start, expensive to retrofit. It also leaves room for a bilingual UI later. Needs glossary decision 10.

**D9. Persistence is deferred to step 9; steps 5-8 use temporary state** (Accepted, 2026-12-21)
To get something functional first. To limit rework: all progress access goes through a storage interface from the start, with an in-memory implementation until Dexie arrives.

## Process

**D10. Git: local repo with a personal GitHub remote, pushes guarded** (Accepted, 2026-12-21)
`origin` is `github.com/NuriaExtremadouro/learning`. A `pre-push` hook (in `.git/hooks`, not versioned) refuses a push to any other URL. Commits and pushes happen only when asked.

**D11. Docs layout** (Accepted, 2026-12-21)
`CLAUDE.md` holds only what every session needs (goals, stack, conventions, rules, roadmap checklist). Per-feature behaviour lives in `docs/specs/` and is read on demand. Terms in `docs/glossary.md`. This file is the decision log.

**D12. Model per phase** (Accepted, 2026-12-21)
Plan with a stronger model (Opus 5.5, or Sonnet 5.5 at high effort) because plans fix the data shape. Implement with Sonnet 5.5 at low or medium effort. Raise effort for design-heavy pieces such as the drawing canvas.

**D13. Naming decisions from the glossary** (Accepted, 2026-12-21)
Words are learned / not learned; Course entries are completed / not completed; "Study" means only the flashcard mode. Buttons: "Practice unlearned", card back "Learned" / "Needs study". Entry types: `grammar-lesson`, `vocabulary-study`, `vocabulary-practice`. Kanji is optional on a word. One constant language (`es`); UI text is Spanish from a dictionary. Details in `docs/glossary.md`.
