// The 7 bases of every verb type (spec: docs/specs/grammar-verbs.md).
// Each row replaces `ending` (the end of the dictionary form) with the text of each base.
// - Godan: one row per last kana. The kanji form uses the same rows (its last kana is the same).
// - `kanji`: only when the kanji form changes differently from the kana (来る keeps 来).
// - `null`: the base doesn't exist for that verb.
// `src/shared/content/__tests__/content.test.ts` checks the conjugations: run `npm run test` after editing.
export default {
  ichidan: {
    kana: [{ ending: 'る', bases: { 1: '', 2: '', 3: 'る', 4: 'れ', 5: 'よう', te: 'て', ta: 'た' } }],
  },
  godan: {
    kana: [
      { ending: 'う', bases: { 1: 'わ', 2: 'い', 3: 'う', 4: 'え', 5: 'おう', te: 'って', ta: 'った' } },
      { ending: 'つ', bases: { 1: 'た', 2: 'ち', 3: 'つ', 4: 'て', 5: 'とう', te: 'って', ta: 'った' } },
      { ending: 'る', bases: { 1: 'ら', 2: 'り', 3: 'る', 4: 'れ', 5: 'ろう', te: 'って', ta: 'った' } },
      { ending: 'ぶ', bases: { 1: 'ば', 2: 'び', 3: 'ぶ', 4: 'べ', 5: 'ぼう', te: 'んで', ta: 'んだ' } },
      { ending: 'む', bases: { 1: 'ま', 2: 'み', 3: 'む', 4: 'め', 5: 'もう', te: 'んで', ta: 'んだ' } },
      { ending: 'ぬ', bases: { 1: 'な', 2: 'に', 3: 'ぬ', 4: 'ね', 5: 'のう', te: 'んで', ta: 'んだ' } },
      { ending: 'く', bases: { 1: 'か', 2: 'き', 3: 'く', 4: 'け', 5: 'こう', te: 'いて', ta: 'いた' } },
      { ending: 'ぐ', bases: { 1: 'が', 2: 'ぎ', 3: 'ぐ', 4: 'げ', 5: 'ごう', te: 'いで', ta: 'いだ' } },
      { ending: 'す', bases: { 1: 'さ', 2: 'し', 3: 'す', 4: 'せ', 5: 'そう', te: 'して', ta: 'した' } },
    ],
  },
  // Also every noun + する verb (勉強する): only the する part changes.
  suru: {
    kana: [{ ending: 'する', bases: { 1: 'し', 2: 'し', 3: 'する', 4: 'すれ', 5: 'しよう', te: 'して', ta: 'した' } }],
  },
  kuru: {
    kana: [{ ending: 'くる', bases: { 1: 'こ', 2: 'き', 3: 'くる', 4: 'くれ', 5: 'こよう', te: 'きて', ta: 'きた' } }],
    kanji: [{ ending: '来る', bases: { 1: '来', 2: '来', 3: '来る', 4: '来れ', 5: '来よう', te: '来て', ta: '来た' } }],
  },
  // Like a godan く verb, except base te and ta. 行 never changes.
  iku: {
    kana: [{ ending: 'く', bases: { 1: 'か', 2: 'き', 3: 'く', 4: 'け', 5: 'こう', te: 'って', ta: 'った' } }],
  },
  // No base 1: its negatives use ない (see forms.ts). Written in kana only.
  aru: {
    kana: [{ ending: 'ある', bases: { 1: null, 2: 'あり', 3: 'ある', 4: 'あれ', 5: 'あろう', te: 'あって', ta: 'あった' } }],
  },
  // Like a godan る verb, except base 2 (い instead of り).
  irassharu: {
    kana: [{ ending: 'る', bases: { 1: 'ら', 2: 'い', 3: 'る', 4: 'れ', 5: 'ろう', te: 'って', ta: 'った' } }],
  },
  kudasaru: {
    kana: [{ ending: 'る', bases: { 1: 'ら', 2: 'い', 3: 'る', 4: 'れ', 5: 'ろう', te: 'って', ta: 'った' } }],
  },
} satisfies VerbBases
