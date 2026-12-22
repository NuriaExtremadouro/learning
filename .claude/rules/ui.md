---
paths:
  - "src/features/**"
  - "src/shared/ui/**"
---

- Read and change progress only through the hooks in `src/shared/db` (never the store or Dexie directly).
- No hardcoded strings. UI strings live in one dictionary (`src/shared/i18n/`).
- Keep text language-keyed (e.g. `es`) so English can be added without restructuring, but do not add an i18n library or switcher.
- Use `lang="ja"` only on pure-Japanese elements. Mixed text relies on the font stack.
- Show kanji larger in study cards (`src/features/study/**`).
- Mobile-first: every screen must work at 360px wide and with touch.
- Use Tailwind only.
- Small, focused components.
