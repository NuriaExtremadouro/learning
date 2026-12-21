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
    intro: 'Grupos de palabras por nivel y categoría. Marca las que ya sabes.',
    backToList: 'Volver a vocabulario',
    learnedCount: (learned: number, total: number) => `${learned}/${total}`,
    learnedCountLabel: (learned: number, total: number) => `${learned} de ${total} aprendidas`,
    learned: 'Aprendida',
    notLearned: 'No aprendida',
    study: 'Estudiar',
    practiceAll: 'Practicar todo',
    practiceUnlearned: 'Practicar no aprendidas',
    modesSoon: 'El estudio y la práctica llegarán pronto.',
    notFoundTitle: 'No encontramos este grupo',
    notFoundBody: 'Puede que el enlace no sea correcto o que el grupo ya no exista.',
  },
  course: {
    intro: 'Tu camino paso a paso: lecciones, vocabulario y práctica.',
    entryTypes: {
      'grammar-lesson': 'Lección',
      'vocabulary-study': 'Estudio de vocabulario',
      'vocabulary-practice': 'Práctica de vocabulario',
    },
    soon: 'Pronto',
    completed: 'Completada',
    notCompleted: 'Sin completar',
    complete: 'Completar',
    backToList: 'Volver al curso',
    notFoundTitle: 'No encontramos esta lección',
    notFoundBody: 'Puede que el enlace no sea correcto o que la lección ya no exista.',
  },
  notFound: {
    title: 'Página no encontrada',
    body: 'Esta página no existe.',
    home: 'Ir al curso',
  },
}

export type Messages = typeof es
