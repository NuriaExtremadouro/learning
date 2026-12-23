---
paths:
  - "content/vocabulary/**"
  - "content/course/wordSets.ts"
  - "content/course/verbSets.ts"
  - "content/grammar/conjugation/**"
  - "content/**/sentenceSets.ts"
---

# Words content (D15, D29, D32, D33)

- Word ids are unique across `words.ts`, every word set and every verb set (verbs use `vb-N`).
- Spanish meanings are unique within `words.ts`, and within each word set (a word set may repeat a Vocabulary word).
  Why: the meaning must unequivocally tell the user which Japanese word they should write (Write mode) or pick (Match mode).
- `kanji` is omitted for kana-only words.
- Every Vocabulary word (`words.ts`) has a level and a section tag. Word-set words have neither.
- Use only existing tag ids.
- Every verb has a `type`; never guess it from the ending (帰る is godan). ある is written in kana only.
- Conjugation rules (`content/grammar/conjugation/`) are checked against expected answers in `content.test.ts`: add a case there for every new form or verb type.
- Sentence sets: `kanji` marks every piece with `|` (2+ pieces, none empty), `kana` has no `|`. Course and Grammar sets live in separate files.
- Run `npm run test` after editing: `content.test.ts` checks ids, meanings, empty `kanji` and unknown tags (not the section tag).
