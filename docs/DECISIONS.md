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
`CLAUDE.md` holds only what every session needs (goals, non-goals, stack, definition of done, commands, roadmap checklist). Conventions and working rules live in `.claude/rules/` (D30). Per-feature behaviour lives in `docs/specs/` and is read on demand. Terms in `docs/glossary.md`. This file is the decision log.

**D12. Model per phase** (Accepted, 2026-12-21)
Plan with a stronger model (Opus 5.5, or Sonnet 5.5 at high effort) because plans fix the data shape. Implement with Sonnet 5.5 at low or medium effort. Raise effort for design-heavy pieces such as the drawing canvas.

**D13. Naming decisions from the glossary** (Accepted, 2026-12-21)
Words are learned / not learned; Course entries are completed / not completed; "Study" means only the flashcard mode. Buttons: "Practice unlearned", card back "Learned" / "Needs study". Entry types: `grammar-lesson`, `vocabulary-study`, `vocabulary-practice`. (Practice was renamed to Write in D31.) Kanji is optional on a word. One constant language (`es`); UI text is Spanish from a dictionary. Details in `docs/glossary.md`.

**D14. Course completion: the Complete button and the checkbox** (Accepted, 2026-12-21)
"Complete" at the end of a grammar lesson marks the entry as completed. The checkbox in the Course list also toggles it both ways, so users can skip lessons or flag weak ones.

**D15. Content shape** (Accepted, 2026-12-21)
Metadata is written in TypeScript (`content/**/*.ts`, each list ending in `satisfies <Type>[]`), and explanations in markdown (`<folder>/<id>/es.md`). Types are global, in `src/shared/types/types.d.ts` (D27; until 2026-12-22 they lived in `content/types.ts`).
- Display order is the array order. Vocabulary groups (level + tag) are computed from `words.ts`, ordered by `tags.ts`.
- Course: `entries.ts` (ordered, typed by `type`), `wordSets.ts` (own words, referenced by `wordSetId`), `verbSets.ts` (own verbs, referenced by `verbSetIds`, D32), `sentenceSets.ts` (D33), `lessons/<id>/es.md`.
- Grammar: `conjugation/bases.ts` and `conjugation/forms.ts` hold the conjugation rules (D32). `sentenceSets.ts` holds the topics' sentence sets, linked by an optional `sentenceSetId` on a topic (D33).
- The UI reads content only through `src/shared/content/`. `content.test.ts` checks ids, meanings (D29), markdown files, tags and word sets.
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

**D20. Study and Practice session behaviour** (Accepted, 2026-12-21; Practice is Write since D31, which also adds Match)
- Words are shuffled once when a session starts. "Practice unlearned" picks its words at that moment.
- "Aprendida" / "Necesito estudiarla" set the word's state to the answer and move to the next card.
- In the Course, cards have no "Aprendida" / "Necesito estudiarla" buttons and "Saltar" reads "Siguiente" (since 2026-12-23; before, the buttons were shown and stored nothing). No shared state with Vocabulary. Finishing any Course entry (lesson, study or practice) marks it as completed.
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
- Tests assert on the fixture, so adding or editing real content never breaks them. Since D28, the only UI test left is `data.test.tsx`.
- Only `src/shared/content/__tests__/content.test.ts` reads the real files (`vi.importActual`): it checks ids, meanings (D29), tags, markdown files, word sets and that `kanji` is left out rather than empty.

**D26. Drawing: stroke smoothing and pen pressure** (Accepted, 2026-12-22)
- `src/features/drawing/strokeSmoothing.ts`, a pure module: ignores moves under `MIN_DISTANCE`, stabilizes with a moving average (`SMOOTHING`), and draws quadratic curves through midpoints. The stroke finishes at the exact lift point.
- The canvas reads coalesced pointer events, so it gets every reading between frames.
- Width follows pressure only for `pointerType === 'pen'` (0.5–1.5 × `LINE_WIDTH`). Mouse and fingers don't report useful pressure and keep a fixed width.
- Tune the feel with `SMOOTHING`: lower is smoother but trails the pen more.

## Conventions

**D27. Shared types are global, in one `types.d.ts`** (Accepted, 2026-12-22)
Avoids type imports between project files. Replaces `content/types.ts` (D15).
- A type used by 2+ files (tests included) lives in `src/shared/types/types.d.ts` and is used without importing it. Types used by one file stay in that file, unexported.
- The file is a script: no top-level `import`/`export`, or its types stop being global. Library types are referenced inline (`import('react').ReactNode`); runtime values can't live there (`LEVELS` moved to `src/shared/content/index.ts`).
- Library types (`react`, `react-router`, `dexie`) are still imported normally.
- `skipLibCheck` is off in `tsconfig.app.json`, otherwise TypeScript would skip errors inside `types.d.ts`.
- Cost: every global name shares one namespace, so names must stay specific.
- `src/test/__tests__/structure.test.ts` fails on any relative type import, or if `types.d.ts` gains an `import`/`export`.

**D28. Tests cover core logic only, in `__tests__/` folders** (Accepted, 2026-12-22)
Screen tests broke with every UI redesign, and tests mixed in with source files made folders harder to scan.
- Tested: utilities, reducers, content loaders and validation, storage (Dexie, store, backups).
- The grammar, vocabulary, course, study and practice screen tests were deleted. `data.test.tsx` stays: it guards the backup import/export flow, where a bug loses user data.
- Each test lives in a `__tests__/` folder next to the file it tests. Shared helpers (setup, fixtures, `renderRoute`) stay in `src/test/`.
- `src/test/__tests__/structure.test.ts` fails on any test file outside a `__tests__/` folder.

**D29. Unique word ids and meanings** (Accepted, 2026-12-22)
Study and Write show the meaning as the prompt, and Match shows it as a question or an answer option, so it must point to exactly one word.
- Word ids are unique across `words.ts`, all word sets and all verb sets (verb ids since D32).
- Spanish meanings are unique within `words.ts` and within each word set. A word set may repeat a Vocabulary word, since the two never share a session.
- Checked in `content.test.ts`.

**D30. Claude rules in `.claude/rules/`, path-scoped** (Accepted, 2026-12-22)
A single large `CLAUDE.md` loads everything in every session. Split rules keep the always-loaded context small.
- `CLAUDE.md`: project overview only (D11). `.claude/rules/global.md`: process and architecture rules for every session (no `paths`).
- Topic files (`storage`, `testing`, `types`, `ui`, `routing`, `words-content`) use `paths:` globs, so they load only when Claude works on matching files.
- Rules point to D-entries instead of repeating them. A rule that tooling can check also gets a test or lint guard (D27, D28, D29).
- `.claude/` is committed (shared project config), except `settings.local.json`.

## V2

**D31. Practice renamed to Write; Match mode** (Accepted, 2026-12-23)
"Practice" was too generic once a second vocabulary exercise existed. Spec: `docs/specs/vocabulary-match.md`.
- The drawing session is Write mode: folder `src/features/write/`, entry type `vocabulary-write`, routes `.../write/{all,unlearned}`. "Practice" stays reserved for grammar exercises (`grammar-practice`; retired in D33, the grammar exercise is `grammar-phrases`).
- Course entry ids were renamed too (`introduction-practice` -> `introduction-write`). No migration: nobody used the app yet. Rows stored under old ids stay in IndexedDB, unused.
- Match mode lives in `src/features/match/`. `buildMatchQuestions` (pure, tested) builds the whole session at the start: question order, a random language per question and shuffled options. They stay fixed, so the session can't change under the user.
- Wrong options come from a `pool`: the whole vocabulary group (even in "Match unlearned") or the Course word set. A wrong option never shares kanji, kana or meaning with the question word. Japanese options never share kanji or kana with each other, Spanish options never share a meaning.
- If the pool runs out, fewer options show (down to only the right one). Nothing is repeated.
- Japanese questions show only the kanji (kana when there is none), to keep the exercise harder.
- New theme tokens `error-100` / `error-600` for wrong answers; coral is the button colour, so it would read as a normal button. Right answers use the existing mint tokens.

**D32. Verb conjugation: rules as content, one pure engine** (Accepted, 2026-12-23)
The `grammar-verbs` Course exercise asks for a verb in a form and checks the answer by calculating it. Spec: `docs/specs/grammar-verbs.md`.
- The rules are content, so new forms are added without code: `content/grammar/conjugation/bases.ts` (per verb type, the ending to replace and the text of each base; `null` = no such base) and `forms.ts` (id, Spanish label, rule). `kuru` has a separate kanji table, so 来 stays.
- A form rule is "base + suffix" or "replace the ending" (ある -> ない, する -> できる). `rule` applies to every verb type unless `byType` overrides it; `byType: { type: null }` means the form isn't asked for that type.
- Variants (`derived: { of, as }`): Potencial, Pasiva and Causativa make a new ichidan verb, which is then conjugated with `as`. 21 variants, no repeated rules.
- `conjugate(verb, formId, rules)` in `src/shared/content/conjugation.ts` is pure (rules come in as an argument), and returns kana and kanji answers, or `null`.
- The real rules are tested in `content.test.ts` (the only test allowed to read real content, D25): about 100 expected conjugations covering every type, every godan ending and the forms that don't apply. The mechanics are tested with fixture rules.
- A session is built once at the start (`buildVerbQuestions`): every existing verb + form pair, shuffled, cut to `questionCount`. Pairs never repeat, so sessions can be shorter. Answers are trimmed and must equal the kana or kanji answer.
- Verbs use ids `vb-N`, unique with all word ids (D29). `japaneseText` moved to `src/shared/utils/`, shared by Match and Verbs.

**D33. Sentence building (grammar-phrases)** (Accepted, 2026-12-23)
Practises grammar by translating a Spanish sentence with tappable pieces. Spec: `docs/specs/grammar-phrases.md`.
- Content: `content/course/sentenceSets.ts` and `content/grammar/sentenceSets.ts`, separate like word sets and vocabulary (D6). A `SentenceSet` has `sentences`, `fillers` and `sentenceCount` (sentences per session). A sentence has `meaning` (language-keyed, D7), `kanji` with `|` between pieces, and `kana`.
- Course entries point to a set with `sentenceSetId`. Grammar topics have an optional `sentenceSetId`: with one, the topic shows "Practicar" (route `/grammar/:topicId/phrases`); without, no button. The "coming soon" placeholder (`SoonActions`) was deleted.
- `buildPhraseQuestions` (pure, tested) builds the session at the start: random sentences without repeats, each with its `|` pieces plus 2-4 fillers (never identical to a correct piece, never repeated, fewer if they run out), shuffled. Pieces carry an id so identical ones stay separate.
- No verdict: Japanese allows several translations, so the user compares their sentence with the suggested one. Nothing is stored in the Grammar section (D5); the Course entry is completed on "Terminar".
- `content.test.ts` checks the real sets: 2+ non-empty pieces per sentence, no `|` in kana, unique Spanish sentences per set, valid links.

