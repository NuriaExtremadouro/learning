import type { CourseEntry } from '../types'

// The Course path, in display order.
// - grammar-lesson: needs `lessons/<id>/es.md`
// - vocabulary-study / vocabulary-practice: need a `wordSetId` from wordSets.ts
export default [
  { id: 'presentarse', type: 'grammar-lesson', title: { es: 'Presentarse' } },
  { id: 'presentaciones-estudio', type: 'vocabulary-study', title: { es: 'Vocabulario: presentaciones' }, wordSetId: 'presentaciones' },
  { id: 'presentaciones-practica', type: 'vocabulary-practice', title: { es: 'Práctica: presentaciones' }, wordSetId: 'presentaciones' },
] satisfies CourseEntry[]
