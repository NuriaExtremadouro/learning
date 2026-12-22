// Small hand-picked sets used by Course entries (`wordSetId`).
// They define their own words; they don't reference the Vocabulary section.
export default [
  {
    id: 'introduction',
    words: [
      { id: 'c-1', meaning: { es: 'Yo' }, kana: 'わたし', kanji: '私' },
      { id: 'c-2', meaning: { es: 'Tú' }, kana: 'あなた' },
      { id: 'c-3', meaning: { es: 'Él' }, kana: 'かれ', kanji: '彼' },
      { id: 'c-4', meaning: { es: 'Ella' }, kana: 'かのじょ', kanji: '彼女' },
      { id: 'c-5', meaning: { es: 'Estudiante' }, kana: 'がくせい', kanji: '学生' },
      { id: 'c-6', meaning: { es: 'Profesor' }, kana: 'せんせい', kanji: '先生' },
      { id: 'c-7', meaning: { es: 'Médico' }, kana: 'いしゃ', kanji: '医者' },
      { id: 'c-8', meaning: { es: 'Silla' }, kana: 'いす', kanji: '椅子' },
      { id: 'c-9', meaning: { es: 'Escritorio' }, kana: 'つくえ', kanji: '机' },
      { id: 'c-10', meaning: { es: 'Manzana' }, kana: 'りんご' },
    ],
  },
  {
    id: 'greetings',
    words: [
      { id: 'c-11', meaning: { es: 'Buenos días (por la mañana, casual)' }, kana: 'おはよう', kanji: '' },
      { id: 'c-12', meaning: { es: 'Buenos días (por la mañana, formal)' }, kana: 'おはようございます', kanji: '' },
      { id: 'c-13', meaning: { es: 'Buenas tardes; buenos días' }, kana: 'こんにちは' },
      { id: 'c-14', meaning: { es: 'Buenas noches (como saludo)' }, kana: 'こんばんは' },
      { id: 'c-15', meaning: { es: 'Perro' }, kana: 'いぬ', kanji: '犬' },
      { id: 'c-16', meaning: { es: 'Gato' }, kana: 'ねこ', kanji: '猫' },
      { id: 'c-17', meaning: { es: 'Casa' }, kana: 'いえ', kanji: '家' },
      { id: 'c-18', meaning: { es: 'Colegio' }, kana: 'がっこう', kanji: '学校' },
      { id: 'c-19', meaning: { es: 'Libro' }, kana: 'ほん', kanji: '本' },
      { id: 'c-20', meaning: { es: 'Agua' }, kana: 'みず', kanji: '水' },
    ],
  },
] satisfies WordSet[]
