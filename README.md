# Aprende japonés

A small Japanese study app for Spanish speakers: grammar reference, vocabulary groups, a guided course, flashcards, free-hand writing, translation matching, verb conjugation and sentence building. It works offline and can be installed on a phone (PWA). Progress is saved only in your browser.

**Live:** https://nuriaextremadouro.github.io/learning/

Built from scratch with Claude as a learning exercise in AI-assisted development, from brainstorming to deployment.

## Stack

Vite, React, TypeScript, Tailwind CSS, React Router, Zustand, Dexie (IndexedDB) and vite-plugin-pwa. Tests use Vitest and Testing Library.

## Scripts

```sh
npm install
npm run dev      # development server (http://localhost:5173/learning/)
npm run test     # tests
npm run lint     # lint
npm run build    # production build in dist/
npm run preview  # serve the build (needed to try offline / install)
```

Every push to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Content

Content lives in `content/`: TypeScript files for titles, words and order, and markdown for explanations. Run `npm run test` after editing it; a validation test checks ids, files and references.

## Docs

- `CLAUDE.md`: project context and working rules for Claude
- `docs/specs/`: behaviour of each feature
- `docs/DECISIONS.md`: decision log
- `docs/glossary.md`: agreed terms and Spanish UI labels
