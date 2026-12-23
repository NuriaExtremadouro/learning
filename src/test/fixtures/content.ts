// Fixed content for tests. Replaces `src/shared/content/data.ts` in every test (see `../setup.ts`),
// so tests never depend on the real files in `content/`. Change it only together with the tests.

export const tags: Tag[] = [
  { id: 'greetings', title: { es: 'Saludos' } },
  { id: 'verb', title: { es: 'Verbos' } },
  { id: 'food', title: { es: 'Comida' } },
]

export const vocabularyWords: VocabularyWord[] = [
  { id: 'konnichiwa', meaning: { es: 'hola' }, kana: 'こんにちは', level: 'N5', tags: ['greetings'] },
  { id: 'arigatou', meaning: { es: 'gracias' }, kana: 'ありがとう', level: 'N5', tags: ['greetings'] },
  { id: 'taberu', meaning: { es: 'comer' }, kana: 'たべる', kanji: '食べる', level: 'N5', tags: ['verb', 'food'] },
  { id: 'nomu', meaning: { es: 'beber' }, kana: 'のむ', kanji: '飲む', level: 'N5', tags: ['verb', 'food'] },
  { id: 'gohan', meaning: { es: 'arroz cocido; comida' }, kana: 'ごはん', kanji: 'ご飯', level: 'N5', tags: ['food'] },
  { id: 'mizu', meaning: { es: 'agua' }, kana: 'みず', kanji: '水', level: 'N5', tags: ['food'] },
  { id: 'sumu', meaning: { es: 'vivir (residir)' }, kana: 'すむ', kanji: '住む', level: 'N4', tags: ['verb'] },
  { id: 'ryouri', meaning: { es: 'cocina; plato' }, kana: 'りょうり', kanji: '料理', level: 'N4', tags: ['food'] },
]

export const grammarTopics: GrammarTopic[] = [
  { id: 'desu', level: 'N5', title: { es: 'です: ser / estar (forma educada)' } },
  { id: 'particula-wa', level: 'N5', title: { es: 'La partícula は: el tema de la frase' } },
  { id: 'te-iru', level: 'N4', title: { es: '〜ている: acciones en curso y estados' } },
]

export const wordSets: WordSet[] = [
  {
    id: 'presentaciones',
    words: [
      { id: 'watashi', meaning: { es: 'yo' }, kana: 'わたし', kanji: '私' },
      { id: 'gakusei', meaning: { es: 'estudiante' }, kana: 'がくせい', kanji: '学生' },
      { id: 'sensei', meaning: { es: 'profesor/a' }, kana: 'せんせい', kanji: '先生' },
      { id: 'hajimemashite', meaning: { es: 'encantado/a (al conocer a alguien)' }, kana: 'はじめまして' },
    ],
  },
]

export const courseEntries: CourseEntry[] = [
  { id: 'presentarse', type: 'grammar-lesson', title: { es: 'Presentarse' } },
  { id: 'presentaciones-estudio', type: 'vocabulary-study', title: { es: 'Vocabulario: presentaciones' }, wordSetId: 'presentaciones' },
  { id: 'presentaciones-escritura', type: 'vocabulary-write', title: { es: 'Escritura: presentaciones' }, wordSetId: 'presentaciones' },
  { id: 'presentaciones-relacionar', type: 'vocabulary-match', title: { es: 'Relacionar: presentaciones' }, wordSetId: 'presentaciones' },
]

export const markdownFiles: Record<string, string> = {
  '/content/grammar/topics/desu/es.md': '# です: ser / estar\n\n> わたしは 学生です。\n',
  '/content/grammar/topics/particula-wa/es.md': '# La partícula は\n\n> わたしは アナです。\n',
  '/content/grammar/topics/te-iru/es.md': '# 〜ている\n\n> 本を 読んでいます。\n',
  '/content/course/lessons/presentarse/es.md': '# Presentarse\n\n> はじめまして。\n',
}
