---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "content/**/*.ts"
---

# Types (D27)

- File-specific types live in the file that uses them, unexported.
- A type used by 2+ files (tests included) goes in `src/shared/types/types.d.ts` and is used without importing it.
- Library types (`react`, `react-router`, `dexie`...) are still imported normally.
- `types.d.ts` must stay free of top-level `import`/`export`, or every type in it stops being global.
  Reference library types inline instead: `import('react').ReactNode`.
- Runtime values (constants like `LEVELS`, functions) can't live in a `.d.ts`; put them in a normal module.
