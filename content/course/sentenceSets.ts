// Sentence sets used by `grammar-phrases` Course entries (`sentenceSetId`). Separate from the Grammar ones.
// - `kanji`: the sentence with `|` between pieces. Each piece becomes a button. `kana`: the same sentence, no `|`.
// - `fillers`: wrong pieces (kanji or kana). 2 to 4 are mixed into each sentence; one identical to a correct piece is skipped.
// - `sentenceCount`: sentences per session, picked at random (all of them if the set has fewer).
// Run `npm run test` after editing: content.test.ts checks every sentence has 2+ non-empty pieces.
export default [
  {
    id: 'introduction-sentences',
    sentenceCount: 5,
    sentences: [
      { meaning: { es: 'Yo soy estudiante.' }, kanji: '私|は|学生|です', kana: 'わたしはがくせいです' },
      { meaning: { es: 'Tú eres profesor.' }, kanji: 'あなた|は|先生|です', kana: 'あなたはせんせいです' },
      { meaning: { es: 'Él es médico.' }, kanji: '彼|は|医者|です', kana: 'かれはいしゃです' },
      { meaning: { es: 'Ella es estudiante.' }, kanji: '彼女|は|学生|です', kana: 'かのじょはがくせいです' },
      { meaning: { es: 'Esto es una manzana.' }, kanji: 'これ|は|りんご|です', kana: 'これはりんごです' },
      { meaning: { es: 'Esto es un escritorio.' }, kanji: 'これ|は|机|です', kana: 'これはつくえです' },
    ],
    fillers: ['が', 'を', 'に', 'の', 'ます', '椅子'],
  },
] satisfies SentenceSet[]
