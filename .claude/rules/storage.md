---
paths:
  - "src/shared/db/**"
---

# Storage (D19, D22)

- All progress reads/writes go through the storage layer (`src/shared/db/`); `index.ts` exposes the hooks UI code uses.
- Only `dexieRepository.ts` touches Dexie.
- Schema changes need a new Dexie version and never an edit to version 1.
- Storage logic needs tests.
