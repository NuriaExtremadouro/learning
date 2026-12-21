import type { WordSet } from '../types'

// Small hand-picked sets used by Course entries (`wordSetId`).
// They define their own words; they don't reference the Vocabulary section.
export default [
  {
    id: 'presentaciones',
    words: [
      { id: 'watashi', meaning: { es: 'yo' }, kana: 'わたし', kanji: '私' },
      { id: 'gakusei', meaning: { es: 'estudiante' }, kana: 'がくせい', kanji: '学生' },
      { id: 'sensei', meaning: { es: 'profesor/a' }, kana: 'せんせい', kanji: '先生' },
      { id: 'hajimemashite', meaning: { es: 'encantado/a (al conocer a alguien)' }, kana: 'はじめまして' },
    ],
  },
] satisfies WordSet[]
