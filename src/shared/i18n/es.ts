// All UI text, in Spanish. Labels follow docs/glossary.md ("Spanish UI labels").
export const es = {
  appName: 'Aprende japonés',
  sections: {
    course: 'Curso',
    vocabulary: 'Vocabulario',
    grammar: 'Gramática',
  },
  common: {
    back: 'Volver',
    sectionsNav: 'Secciones',
    comingSoon: 'Muy pronto',
    level: (level: string) => `Nivel ${level}`,
  },
  grammar: {
    intro: 'Consulta las explicaciones por nivel siempre que lo necesites.',
    practice: 'Practicar',
    practiceSoon: 'La práctica de gramática llegará pronto.',
    notFoundTitle: 'No encontramos este tema',
    notFoundBody: 'Puede que el enlace no sea correcto o que el tema ya no exista.',
    backToList: 'Volver a gramática',
  },
  vocabulary: {
    placeholder: 'Aquí podrás estudiar y practicar listas de palabras por nivel y categoría.',
  },
  course: {
    placeholder: 'Aquí encontrarás el curso paso a paso: lecciones, vocabulario y práctica.',
  },
  notFound: {
    title: 'Página no encontrada',
    body: 'Esta página no existe.',
    home: 'Ir al curso',
  },
}

export type Messages = typeof es
