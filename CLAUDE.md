# Japanese Learning App

A Japanese study app (grammar, vocabulary, a guided course, free-hand writing practice), built from scratch with Claude's help as an AI-workflow learning project. Code lives in this folder.

## Goals
- Three sections: Grammar (reference), Vocabulary (large word groups), Course (guided path mixing grammar and small hand-picked word sets).
- Write vocabulary by free hand-drawing on a canvas (touch, mouse, stylus). The user judges their own writing.
- Match words with their translation (multiple choice).
- Practise grammar by conjugating verbs and building sentences from pieces.
- Remember what the user has learned (vocabulary words) and completed (Course entries).
- Works on desktop and mobile; installable as a PWA. Offline support is nice-to-have, not a blocker.

## Non-goals
- No backend, accounts or login. All data stays in the browser.
- No Figma designs. UI is designed in code, mobile-first.
- No stroke detection or handwriting recognition. Not a kanji-teaching app.
- No language switcher or English content yet.

## Tech stack (decided)
- Vite + React + TypeScript (strict mode)
- vite-plugin-pwa (manifest + service worker)
- Dexie (IndexedDB) for persistence
- Tailwind CSS for styling
- Zustand for state, React Router for routing
- Canvas + Pointer Events for drawing
- Vitest + Testing Library for tests
- Hosting: GitHub Pages at `https://nuriaextremadouro.github.io/learning/`, deployed by GitHub Actions on every push to `main` (D24)

## Definition of done
- `npm run build`, `npm run lint` and `npm run test` pass.
- The screen works at 360px wide with touch.
- Behaviour matches the spec.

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
- `.claude/rules/` - rules to be followed during code changes

## Roadmap (V1)
- [x] 1. Scaffold Vite + React + TS, Tailwind, router
- [x] 2. Create the three sections (Grammar, Vocabulary, Course) with navigation
- [x] 3. Create content folders with sample files: [sections-content](docs/specs/sections-content.md)
- [x] 4. Grammar section: [grammar-section](docs/specs/grammar-section.md)
- [x] 5. Vocabulary section: [vocabulary-section](docs/specs/vocabulary-section.md)
- [x] 6. Course section: [course-section](docs/specs/course-section.md)
- [x] 7. Vocabulary Study mode: [vocabulary-study](docs/specs/vocabulary-study.md)
- [x] 8. Vocabulary Write mode (called Practice until V2): [vocabulary-write](docs/specs/vocabulary-write.md)
- [x] 9. Progress storage (Dexie) + JSON export/import: persist word learned state and Course entry completion, replacing the temporary state from steps 5-8
- [x] 10. PWA install + offline caching
- [x] 11. Deploy to GitHub Pages (`404.html` fallback for deep links)

## Roadmap (V2)
- [x] 1. Rename Practice to Write and add Vocabulary Match mode: [vocabulary-match](docs/specs/vocabulary-match.md)
- [x] 2. Verb conjugation exercise (grammar-verbs): [grammar-verbs](docs/specs/grammar-verbs.md)
- [x] 3. Sentence-building exercise (grammar-phrases): [grammar-phrases](docs/specs/grammar-phrases.md)
