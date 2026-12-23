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
  { id: 'desu', level: 'N5', title: { es: 'です: ser / estar (forma educada)' }, sentenceSetId: 'frases-desu' },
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
  {
    id: 'verbos-basicos',
    type: 'grammar-verbs',
    title: { es: 'Conjugar: básicos' },
    verbSetIds: ['verbos'],
    forms: ['present', 'negative'],
    questionCount: 5,
  },
  { id: 'presentaciones-frases', type: 'grammar-phrases', title: { es: 'Formar frases: presentaciones' }, sentenceSetId: 'frases-curso' },
]

// Small conjugation rules: enough to test the mechanics. The real rules are checked in content.test.ts.
const row = (ending: string, b: [string | null, string, string, string, string, string, string]): VerbEnding => ({
  ending,
  bases: { 1: b[0], 2: b[1], 3: b[2], 4: b[3], 5: b[4], te: b[5], ta: b[6] },
})

export const verbBases: VerbBases = {
  ichidan: { kana: [row('る', ['', '', 'る', 'れ', 'よう', 'て', 'た'])] },
  godan: {
    kana: [row('く', ['か', 'き', 'く', 'け', 'こう', 'いて', 'いた']), row('む', ['ま', 'み', 'む', 'め', 'もう', 'んで', 'んだ'])],
  },
  suru: { kana: [row('する', ['し', 'し', 'する', 'すれ', 'しよう', 'して', 'した'])] },
  kuru: {
    kana: [row('くる', ['こ', 'き', 'くる', 'くれ', 'こよう', 'きて', 'きた'])],
    kanji: [row('来る', ['来', '来', '来る', '来れ', '来よう', '来て', '来た'])],
  },
  iku: { kana: [row('く', ['か', 'き', 'く', 'け', 'こう', 'って', 'った'])] },
  aru: { kana: [row('ある', [null, 'あり', 'ある', 'あれ', 'あろう', 'あって', 'あった'])] },
  irassharu: { kana: [row('る', ['ら', 'い', 'る', 'れ', 'ろう', 'って', 'った'])] },
  kudasaru: { kana: [row('る', ['ら', 'い', 'る', 'れ', 'ろう', 'って', 'った'])] },
}

export const verbForms: VerbForm[] = [
  { id: 'base-1', label: { es: 'Base 1' }, rule: { base: '1' } },
  { id: 'present', label: { es: 'Presente' }, rule: { base: '3' } },
  {
    id: 'negative',
    label: { es: 'Presente negativo' },
    rule: { base: '1', suffix: 'ない' },
    byType: { aru: { replaceEnding: 'ある', with: 'ない' } },
  },
  { id: 'polite-present', label: { es: 'Presente cortés' }, rule: { base: '2', suffix: 'ます' } },
  {
    id: 'potential',
    label: { es: 'Potencial' },
    rule: { base: '4', suffix: 'る' },
    byType: { ichidan: { base: '1', suffix: 'られる' }, kuru: { base: '1', suffix: 'られる' }, aru: null },
  },
  { id: 'potential-negative', label: { es: 'Potencial negativo' }, derived: { of: 'potential', as: 'negative' } },
]

export const verbSets: VerbSet[] = [
  {
    id: 'verbos',
    verbs: [
      { id: 'taberu-v', meaning: { es: 'comer' }, kana: 'たべる', kanji: '食べる', type: 'ichidan' },
      { id: 'kaku', meaning: { es: 'escribir' }, kana: 'かく', kanji: '書く', type: 'godan' },
      { id: 'kuru', meaning: { es: 'venir' }, kana: 'くる', kanji: '来る', type: 'kuru' },
      { id: 'aru', meaning: { es: 'haber' }, kana: 'ある', type: 'aru' },
    ],
  },
]

export const courseSentenceSets: SentenceSet[] = [
  {
    id: 'frases-curso',
    sentenceCount: 2,
    sentences: [
      { meaning: { es: 'Soy estudiante.' }, kanji: 'わたしは|学生|です', kana: 'わたしはがくせいです' },
      { meaning: { es: 'Soy profesor.' }, kanji: 'わたしは|先生|です', kana: 'わたしはせんせいです' },
      { meaning: { es: 'Encantado.' }, kanji: 'はじめまして', kana: 'はじめまして' },
    ],
    fillers: ['が', 'を', 'です', 'ます', 'あなた'],
  },
]

export const grammarSentenceSets: SentenceSet[] = [
  {
    id: 'frases-desu',
    sentenceCount: 5,
    sentences: [{ meaning: { es: 'Es agua.' }, kanji: '水|です', kana: 'みずです' }],
    fillers: [],
  },
]

export const markdownFiles: Record<string, string> = {
  '/content/grammar/topics/desu/es.md': '# です: ser / estar\n\n> わたしは 学生です。\n',
  '/content/grammar/topics/particula-wa/es.md': '# La partícula は\n\n> わたしは アナです。\n',
  '/content/grammar/topics/te-iru/es.md': '# 〜ている\n\n> 本を 読んでいます。\n',
  '/content/course/lessons/presentarse/es.md': '# Presentarse\n\n> はじめまして。\n',
}
