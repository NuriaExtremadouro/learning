# Japanese Learning App

A Japanese study app (grammar, vocabulary, a guided course, free-hand writing practice), built from scratch with Claude's help as an AI-workflow learning project. Code lives in this folder.

## Goals
- Three sections: Grammar (reference), Vocabulary (large word groups), Course (guided path mixing grammar and small hand-picked word sets).
- Practice writing vocabulary by free hand-drawing on a canvas (touch, mouse, stylus). The user judges their own writing.
- Remember what the user has learned (vocabulary words) and completed (Course entries).
- Works on desktop and mobile; installable as a PWA. Offline support is nice-to-have, not a blocker.

## Non-goals
- No backend, accounts or login. All data stays in the browser.
- No Figma designs. UI is designed in code, mobile-first.
- No stroke detection or handwriting recognition. Not a kanji-teaching app.
- No language switcher or English content yet (see Conventions > Languages).

## Tech stack (decided)
- Vite + React + TypeScript (strict mode)
- vite-plugin-pwa (manifest + service worker)
- Dexie (IndexedDB) for persistence
- Tailwind CSS for styling
- Zustand for state, React Router for routing
- Canvas + Pointer Events for drawing
- Vitest + Testing Library for tests
- Hosting: GitHub Pages at `https://nuriaextremadouro.github.io/learning/`, deployed by GitHub Actions on every push to `main` (D24)

Do not add dependencies or switch tools without discussing it first. Prefer the simplest option.

## Conventions
- TypeScript only; avoid `any`. Function components and hooks.
- Feature folders under `src/features/` (`grammar`, `vocabulary`, `course`, `study`, `practice`, `drawing`); shared code in `src/shared/`.
- Content lives in `content/` (TypeScript metadata + markdown bodies; shape in `docs/DECISIONS.md` D15). UI reads it only through `src/shared/content/`. Run `npm run test` after editing content.
- Mobile-first: every screen must work at 360px wide and with touch.
- The app runs under the `/learning/` base path: navigate with the router (`/course`, `/vocabulary/...`) and never hardcode `/learning/`; asset URLs come from Vite.
- All progress reads/writes go through the storage layer (`src/shared/db/`, D19/D22): components use its hooks; only `dexieRepository.ts` touches Dexie. Schema changes need a new Dexie version, never an edit to version 1.
- Languages: content is authored in Spanish only. Keep text language-keyed (e.g. `es`) so English can be added without restructuring, but do not add an i18n library or switcher. UI strings live in one dictionary (`src/shared/i18n/`), never hardcoded in components.
- Japanese text: `lang="ja"` only on pure-Japanese elements; mixed text relies on the font stack (D18). Show kanji larger in study cards.
- Terminology: use the terms in `docs/glossary.md` for UI text, identifiers and specs. If you hit an inconsistent term, flag it instead of picking silently.
- Small, focused components; add tests for storage logic and non-trivial utilities.
- UI tests use `src/test/fixtures/content.ts` (D25); never assert on real content outside `content.test.ts`.

## Working agreements
- Before working on a roadmap step, read its spec in `docs/specs/` (only that one). Propose a short plan and wait for approval before large changes.
- If a spec is ambiguous or contradicts another doc, ask instead of guessing.
- Record important tech/design decisions in `docs/DECISIONS.md` (date, decision, reason).
- Explain non-obvious choices briefly; this project is for learning.
- Git: `origin` is the public repo `NuriaExtremadouro/learning`. A `pre-push` hook refuses any other URL. Never commit personal data, machine paths or work-related information. Commit and push only when asked. Never change the remote or the hook.

## Definition of done
- `npm run build`, `npm run lint` and `npm run test` pass.
- The screen works at 360px wide with touch.
- No hardcoded UI strings; behaviour matches the spec.

## Commands
- `npm run dev` - start dev server
- `npm run build` - type-check (incl. `content/`) + production build
- `npm run test` - run tests once (`npm run test:watch` to watch)
- `npm run lint` - lint (oxlint)
- `npm run preview` - serve the production build (the only way to test the PWA/offline; the service worker is off in dev)

## Docs
- `docs/specs/` - one behaviour spec per feature (read on demand)
- `docs/glossary.md` - agreed terms and open naming decisions
- `docs/DECISIONS.md` - decision log

## Roadmap
- [x] 1. Scaffold Vite + React + TS, Tailwind, router
- [x] 2. Create the three sections (Grammar, Vocabulary, Course) with navigation
- [x] 3. Create content folders with sample files: [sections-content](docs/specs/sections-content.md)
- [x] 4. Grammar section: [grammar-section](docs/specs/grammar-section.md)
- [x] 5. Vocabulary section: [vocabulary-section](docs/specs/vocabulary-section.md)
- [x] 6. Course section: [course-section](docs/specs/course-section.md)
- [x] 7. Vocabulary Study mode: [vocabulary-study](docs/specs/vocabulary-study.md)
- [x] 8. Vocabulary Practice mode: [vocabulary-practice](docs/specs/vocabulary-practice.md)
- [x] 9. Progress storage (Dexie) + JSON export/import: persist word learned state and Course entry completion, replacing the temporary state from steps 5-8
- [x] 10. PWA install + offline caching
- [x] 11. Deploy to GitHub Pages (`404.html` fallback for deep links)
