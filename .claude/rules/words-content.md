---
paths:
  - "content/vocabulary/**"
  - "content/course/wordSets.ts"
---

# Words content (D15, D29)

- Word ids are unique across `words.ts` and every word set.
- Spanish meanings are unique within `words.ts`, and within each word set (a word set may repeat a Vocabulary word).
  Why: the meaning must unequivocally tell the user which Japanese word they should write (Write mode) or pick (Match mode).
- `kanji` is omitted for kana-only words.
- Every Vocabulary word (`words.ts`) has a level and a section tag. Word-set words have neither.
- Use only existing tag ids.
- Run `npm run test` after editing: `content.test.ts` checks ids, meanings, empty `kanji` and unknown tags (not the section tag).
