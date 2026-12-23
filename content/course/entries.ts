// The Course path, in display order.
// - grammar-lesson: needs `lessons/<id>/es.md`
// - vocabulary-study / vocabulary-write / vocabulary-match: need a `wordSetId` from wordSets.ts
// - grammar-phrases: needs a `sentenceSetId` from sentenceSets.ts
// - grammar-verbs: needs `verbSetIds` from verbSets.ts, `forms` (ids from grammar/conjugation/forms.ts) and `questionCount`
export default [
  { id: 'introduction', type: 'grammar-lesson', title: { es: 'Introducción' } },
  { id: 'introduction-study', type: 'vocabulary-study', title: { es: 'Vocabulario: introducción' }, wordSetId: 'introduction' },
  { id: 'introduction-write', type: 'vocabulary-write', title: { es: 'Escritura: introducción' }, wordSetId: 'introduction' },
  { id: 'introduction-match', type: 'vocabulary-match', title: { es: 'Relacionar: introducción' }, wordSetId: 'introduction' },
  { id: 'introduction-phrases', type: 'grammar-phrases', title: { es: 'Formar frases: presentaciones' }, sentenceSetId: 'introduction-sentences' },
  { id: 'greetings', type: 'grammar-lesson', title: { es: 'Saludos' } },
  { id: 'greetings-study', type: 'vocabulary-study', title: { es: 'Vocabulario: saludos' }, wordSetId: 'greetings' },
  { id: 'greetings-write', type: 'vocabulary-write', title: { es: 'Escritura: saludos' }, wordSetId: 'greetings' },
  { id: 'greetings-match', type: 'vocabulary-match', title: { es: 'Relacionar: saludos' }, wordSetId: 'greetings' },
  {
    id: 'verbs-basic',
    type: 'grammar-verbs',
    title: { es: 'Conjugar verbos: formas básicas' },
    verbSetIds: ['first-verbs'],
    forms: ['polite-present', 'polite-negative', 'polite-past', 'polite-past-negative', 'present', 'negative', 'past', 'past-negative'],
    questionCount: 10,
  },
] satisfies CourseEntry[]
