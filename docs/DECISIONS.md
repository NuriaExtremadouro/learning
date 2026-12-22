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

**D10. Git: personal GitHub remote, pushes guarded** (Accepted, 2026-12-21)
`origin` is the public repo `github.com/NuriaExtremadouro/learning`. Commits use the GitHub noreply email (set in this repo's git config). A `pre-push` hook (in `.git/hooks`, not versioned) refuses a push to any other URL. Commits and pushes happen only when asked.

**D11. Docs layout** (Accepted, 2026-12-21)
`CLAUDE.md` holds only what every session needs (goals, stack, conventions, rules, roadmap checklist). Per-feature behaviour lives in `docs/specs/` and is read on demand. Terms in `docs/glossary.md`. This file is the decision log.

**D12. Model per phase** (Accepted, 2026-12-21)
Plan with a stronger model (Opus 5.5, or Sonnet 5.5 at high effort) because plans fix the data shape. Implement with Sonnet 5.5 at low or medium effort. Raise effort for design-heavy pieces such as the drawing canvas.

**D13. Naming decisions from the glossary** (Accepted, 2026-12-21)
Words are learned / not learned; Course entries are completed / not completed; "Study" means only the flashcard mode. Buttons: "Practice unlearned", card back "Learned" / "Needs study". Entry types: `grammar-lesson`, `vocabulary-study`, `vocabulary-practice`. Kanji is optional on a word. One constant language (`es`); UI text is Spanish from a dictionary. Details in `docs/glossary.md`.

**D14. Course completion: the Complete button and the checkbox** (Accepted, 2026-12-21)
"Complete" at the end of a grammar lesson marks the entry as completed. The checkbox in the Course list also toggles it both ways, so users can skip lessons or flag weak ones.

**D15. Content shape** (Accepted, 2026-12-21)
Metadata is written in TypeScript (`content/**/*.ts`, each list ending in `satisfies <Type>[]`), and explanations in markdown (`<folder>/<id>/es.md`). Types live in `content/types.ts`.
- Display order is the array order. Vocabulary groups (level + tag) are computed from `words.ts`, ordered by `tags.ts`.
- Course: `entries.ts` (ordered, typed by `type`), `wordSets.ts` (own words, referenced by `wordSetId`), `lessons/<id>/es.md`.
- The UI reads content only through `src/shared/content/`. `content.test.ts` checks ids, markdown files, tags and word sets.
Why TypeScript: typos and missing fields show in the editor and fail the build.

**D16. Markdown rendering via react-markdown** (Accepted, 2026-12-21)
It renders without raw HTML, so content stays safe. A custom parser isn't worth it. Example blockquotes keep line breaks via CSS (`white-space: pre-line`), so authors write one line per line.

**D17. oxlint instead of ESLint** (Proposed, 2026-12-21)
The current Vite template ships oxlint: faster, and it needs almost no config. `npm run lint` works the same. Switch to ESLint only if we need a rule oxlint lacks.

**D18. Japanese fonts via the font stack, not `lang="ja"` on mixed text** (Proposed, 2026-12-21)
Markdown and titles mix Spanish and Japanese. Marking them `lang="ja"` would make screen readers read Spanish as Japanese. Instead, the font stack lists Japanese fonts (Hiragino, Yu Gothic, Noto Sans JP) before generic sans, so kanji get Japanese glyphs. Pure-Japanese elements (like the 日本語 logo, and later the study cards) do use `lang="ja"`.

**D19. Progress state: Zustand store over a repository interface** (Accepted, 2026-12-21)
`src/shared/db/progressStore.ts` holds learned words and completed Course entries, keyed by their content ids. Every change is written through a `ProgressRepository` (`load`/`save` of a `ProgressSnapshot`). For now it's in memory, so state survives navigation but not a reload. In step 9, a Dexie repository replaces it via `setProgressRepository`, and the snapshot doubles as the JSON export/import format. Components use only the hooks in `src/shared/db/index.ts`.
Open for step 7: Course word-set words have their own ids. Should "Learned" in a Course study session share state with the Vocabulary section?

**D20. Study and Practice session behaviour** (Accepted, 2026-12-21)
- Words are shuffled once when a session starts. "Practice unlearned" picks its words at that moment.
- "Aprendida" / "Necesito estudiarla" set the word's state to the answer and move to the next card.
- In the Course, the card buttons store nothing (no shared state with Vocabulary). Finishing any Course entry (lesson, study or practice) marks it as completed.
- One `StudySession` and one `PracticeSession` serve both sections; small page wrappers supply the words, the back link and what finishing does.
Resolves the open question in D19.

**D21. Drawing canvas** (Accepted, 2026-12-21)
- Plain `<canvas>` with Pointer Events (mouse, touch, stylus) and `setPointerCapture`; no library.
- Fixed 512×512 internal size scaled by CSS, so it stays sharp enough and needs no resize handling.
- `touch-action: none` stops scrolling while drawing. The grid is a CSS/SVG overlay, so saved drawings are transparent PNGs without it.
- Drawings exist only during the session (not stored).

**D22. Saved progress and backups** (Accepted, 2026-12-21)
- `dexieRepository.ts` keeps progress in IndexedDB: one table per kind (learned words, completed entries), one row per id. Each save rewrites both tables in one transaction (the data is small).
- Progress loads before the first render. If IndexedDB is unavailable, the app falls back to in-memory (works, doesn't save). It asks the browser for persistent storage (best effort).
- Backups live on a "Tus datos" page (top-bar icon): download a versioned JSON (`app`, `version`, `exportedAt`, `progress`); importing validates the file and **replaces** progress after a confirmation. Invalid files change nothing.
- Tests use `fake-indexeddb`.

**D23. PWA** (Accepted, 2026-12-21)
- `vite-plugin-pwa` (generateSW): manifest in `vite.config.ts`, every built file precached, so the whole app works offline. Any route falls back to `index.html`.
- Updates install automatically and apply on the next visit (no prompt).
- Icons are generated at build time from `public/favicon.svg` (`pwa-assets.config.ts`). Replace that SVG to change the icon.
- The plugin is skipped in tests. Test the PWA with `npm run build && npm run preview`.

**D24. Hosting: GitHub Pages** (Accepted, 2026-12-21)
- Free with no usage limits that would take a small static site down; requires the repo to be public.
- Served from `/learning/`: Vite `base`, the router `basename` (from `import.meta.env.BASE_URL`) and the PWA `start_url`/`scope`/`navigateFallback` all use it.
- GitHub Pages has no rewrites, so the build copies `index.html` to `404.html`: deep links load the app (with a 404 status on the very first load), then the service worker serves every route.
- `.github/workflows/deploy.yml` runs lint, tests and build, then deploys, on every push to `main`.

**D25. Tests use fixture content** (Accepted, 2026-12-22)
- `src/shared/content/data.ts` is the only module that reads `content/`. `src/test/setup.ts` mocks it with `src/test/fixtures/content.ts` for every test.
- UI tests assert on the fixture, so adding or editing real content never breaks them.
- Only `src/shared/content/content.test.ts` reads the real files (`vi.importActual`): it checks ids, tags, markdown files, word sets and that `kanji` is left out rather than empty.

**D26. Drawing: stroke smoothing and pen pressure** (Accepted, 2026-12-22)
- `src/features/drawing/strokeSmoothing.ts`, a pure module: ignores moves under `MIN_DISTANCE`, stabilizes with a moving average (`SMOOTHING`), and draws quadratic curves through midpoints. The stroke finishes at the exact lift point.
- The canvas reads coalesced pointer events, so it gets every reading between frames.
- Width follows pressure only for `pointerType === 'pen'` (0.5–1.5 × `LINE_WIDTH`). Mouse and fingers don't report useful pressure and keep a fixed width.
- Tune the feel with `SMOOTHING`: lower is smoother but trails the pen more.
