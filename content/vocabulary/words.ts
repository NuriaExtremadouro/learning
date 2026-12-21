import type { VocabularyWord } from '../types'

// Vocabulary groups (level + tag) are computed from these words.
// `kanji` is optional: leave it out for words written only in kana.
export default [
  { id: 'konnichiwa', meaning: { es: 'hola' }, kana: 'こんにちは', level: 'N5', tags: ['greetings'] },
  { id: 'arigatou', meaning: { es: 'gracias' }, kana: 'ありがとう', level: 'N5', tags: ['greetings'] },
  { id: 'taberu', meaning: { es: 'comer' }, kana: 'たべる', kanji: '食べる', level: 'N5', tags: ['verb', 'food'] },
  { id: 'nomu', meaning: { es: 'beber' }, kana: 'のむ', kanji: '飲む', level: 'N5', tags: ['verb', 'food'] },
  { id: 'gohan', meaning: { es: 'arroz cocido; comida' }, kana: 'ごはん', kanji: 'ご飯', level: 'N5', tags: ['food'] },
  { id: 'mizu', meaning: { es: 'agua' }, kana: 'みず', kanji: '水', level: 'N5', tags: ['food'] },
  { id: 'sumu', meaning: { es: 'vivir (residir)' }, kana: 'すむ', kanji: '住む', level: 'N4', tags: ['verb'] },
  { id: 'ryouri', meaning: { es: 'cocina; plato' }, kana: 'りょうり', kanji: '料理', level: 'N4', tags: ['food'] },
] satisfies VocabularyWord[]
