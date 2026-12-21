import type { GrammarTopic } from '../types'

// Display order = array order (within each level).
// Each topic needs a markdown file at `topics/<id>/es.md`.
export default [
  {
    id: 'desu',
    level: 'N5',
    title: { es: 'です: ser / estar (forma educada)' },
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
