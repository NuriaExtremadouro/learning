// Display order = array order (within each level).
// Each topic needs a markdown file at `topics/<id>/es.md`.
// `sentenceSetId` (optional): a set from sentenceSets.ts; the topic then shows a "Practicar" button.
export default [
  {
    id: 'desu',
    level: 'N5',
    title: { es: 'です: ser / estar (forma educada)' },
    sentenceSetId: 'desu-sentences',
  },
  {
    id: 'particula-wa',
    level: 'N5',
    title: { es: 'La partícula は: el tema de la frase' },
  },
  {
    id: 'te-iru',
    level: 'N4',
    title: { es: '〜ている: acciones en curso y estados' },
  },
] satisfies GrammarTopic[]
