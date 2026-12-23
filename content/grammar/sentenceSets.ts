// Sentence sets used by grammar topics (`sentenceSetId` in topics.ts). Separate from the Course ones.
// Same shape and rules as content/course/sentenceSets.ts.
export default [
  {
    id: 'desu-sentences',
    sentenceCount: 5,
    sentences: [
      { meaning: { es: 'Soy estudiante.' }, kanji: 'わたし|は|学生|です', kana: 'わたしはがくせいです' },
      { meaning: { es: 'Esto es un libro.' }, kanji: 'これ|は|本|です', kana: 'これはほんです' },
      { meaning: { es: 'Eso es agua.' }, kanji: 'それ|は|水|です', kana: 'それはみずです' },
      { meaning: { es: 'El profesor está bien.' }, kanji: '先生|は|元気|です', kana: 'せんせいはげんきです' },
      { meaning: { es: 'Aquí es la escuela.' }, kanji: 'ここ|は|学校|です', kana: 'ここはがっこうです' },
      { meaning: { es: 'No soy estudiante.' }, kanji: '学生|では|ありません', kana: 'がくせいではありません' },
    ],
    fillers: ['が', 'を', 'に', 'ます', 'だった', '猫'],
  },
] satisfies SentenceSet[]
