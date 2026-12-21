// Shapes for all app content. Data files use `satisfies` with these types,
// so a typo or a missing field fails in the editor and in `npm run build`.
// See docs/DECISIONS.md D15.

/** Text in each supported language. Only Spanish is written for now. */
export type LocalizedText = {
  es: string
  en?: string
}

export type Level = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'

/** Easiest first. Used to order levels in every list. */
export const LEVELS: readonly Level[] = ['N5', 'N4', 'N3', 'N2', 'N1']

/**
 * One entry of the Grammar section: a reference explanation with no learned state.
 * Its body lives in `content/grammar/topics/<id>/<lang>.md`.
 * Future: grammar exercises will live in `content/grammar/exercises.ts`, keyed by topic id.
 */
export type GrammarTopic = {
  id: string
  level: Level
  title: LocalizedText
}

export type Tag = {
  id: string
  title: LocalizedText
}

/** A vocabulary word (phrases count as words). `kanji` is optional: some words are written only in kana. */
export type Word = {
  id: string
  meaning: LocalizedText
  kana: string
  kanji?: string
}

/** A word of the Vocabulary section: also has a level and one or more tags. */
export type VocabularyWord = Word & {
  level: Level
  /** Tag ids from `content/vocabulary/tags.ts`. */
  tags: string[]
}

/** A small hand-picked word set used by Course entries. Defines its own words. */
export type WordSet = {
  id: string
  words: Word[]
}

type CourseEntryBase = {
  id: string
  title: LocalizedText
}

export type CourseEntry =
  /** Renders `content/course/lessons/<id>/<lang>.md`. */
  | (CourseEntryBase & { type: 'grammar-lesson' })
  | (CourseEntryBase & { type: 'vocabulary-study'; wordSetId: string })
  | (CourseEntryBase & { type: 'vocabulary-practice'; wordSetId: string })

export type CourseEntryType = CourseEntry['type']
