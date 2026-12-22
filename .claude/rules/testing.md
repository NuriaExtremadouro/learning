---
paths:
  - "src/**/__tests__/**"
  - "src/**/*.test.ts"
  - "src/**/*.test.tsx"
  - "src/test/**"
  - "src/shared/**/*.ts"
  - "src/features/**/*.ts"
---

# Testing (D25, D28)

- Test only core logic: utilities, reducers, DB and progress storage. Skip UI details (colors, snapshots, screen flows).
  Why: UI is redesigned often, and those tests would just break.
  Exception: `src/features/data/__tests__/data.test.tsx`, because it guards the backup import/export flow (user data).
- Put tests in a `__tests__/` folder next to the file under test (e.g. `src/shared/db/__tests__/backup.test.ts`).
- Shared test helpers live in `src/test/` (setup, fixtures, `renderRoute.tsx`), not next to features.
- Use fixtures from `src/test/fixtures/content.ts`. Never import real `/content`
  (only `src/shared/content/__tests__/content.test.ts` may), because content changes often.
- `src/test/__tests__/structure.test.ts` enforces the folder and type-import rules: fix the code, don't loosen the guard.
