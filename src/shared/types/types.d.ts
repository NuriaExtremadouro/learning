// Types shared by more than one file. They are global: use them without importing (docs/DECISIONS.md D27).
// Keep this file a *script*: a top-level `import` or `export` would turn it into a module and hide every type.
// - Library types: reference them inline, e.g. `import('react').ReactNode`.
// - Runtime values (constants, functions) can't live here; put them in a normal module.
// Types used by a single file stay in that file, unexported.

// Content (shapes for everything in `content/`; data files use `satisfies` with these, D15)

/** Text in each supported language. Only Spanish is written for now. */
type LocalizedText = {
  es: string
  en?: string
}

type Level = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'

/**
 * One entry of the Grammar section: a reference explanation with no learned state.
 * Its body lives in `content/grammar/topics/<id>/<lang>.md`.
 * Future: grammar exercises will live in `content/grammar/exercises.ts`, keyed by topic id.
 */
type GrammarTopic = {
  id: string
  level: Level
  title: LocalizedText
}

type Tag = {
  id: string
  title: LocalizedText
}

/** A vocabulary word (phrases count as words). `kanji` is optional: some words are written only in kana. */
type Word = {
  id: string
  meaning: LocalizedText
  kana: string
  kanji?: string
}

/** A word of the Vocabulary section: also has a level and one or more tags. */
type VocabularyWord = Word & {
  level: Level
  /** Tag ids from `content/vocabulary/tags.ts`. */
  tags: string[]
}

/** A small hand-picked word set used by Course entries. Defines its own words. */
type WordSet = {
  id: string
  words: Word[]
}

type CourseEntryBase = {
  id: string
  title: LocalizedText
}

type CourseEntry =
  /** Renders `content/course/lessons/<id>/<lang>.md`. */
  | (CourseEntryBase & { type: 'grammar-lesson' })
  | (CourseEntryBase & { type: 'vocabulary-study'; wordSetId: string })
  | (CourseEntryBase & { type: 'vocabulary-write'; wordSetId: string })
  | (CourseEntryBase & { type: 'vocabulary-match'; wordSetId: string })

type CourseEntryType = CourseEntry['type']

/** A Vocabulary group: words sharing a level and a tag. */
type VocabularyGroup = {
  /** Stable id, e.g. `n5-verb`. */
  id: string
  level: Level
  tag: Tag
  words: VocabularyWord[]
}

// Progress (D19, D22)

/** Everything the app remembers about the user. Also what backups contain. */
type ProgressSnapshot = {
  /** Vocabulary word ids marked as learned. */
  learnedWords: string[]
  /** Course entry ids marked as completed. */
  completedEntries: string[]
}

/** Where progress is kept: Dexie (IndexedDB) in the app, in-memory in tests. */
type ProgressRepository = {
  load(): Promise<ProgressSnapshot>
  save(snapshot: ProgressSnapshot): Promise<void>
}

/** Result of reading a backup file. */
type ParseResult = { ok: true; progress: ProgressSnapshot } | { ok: false; reason: 'not-json' | 'not-a-backup' | 'newer-version' }

// Drawing (D21, D26)

type Point = { x: number; y: number }

/** One pointer reading, already in canvas units. */
type StrokeSample = Point & { pressure: number; pointerType: string }

/** A quadratic curve piece to draw with `quadraticCurveTo`. */
type StrokeSegment = { from: Point; control: Point; to: Point; width: number }

type Stroke = {
  /** The dot drawn on pointer down, so a single tap leaves a mark. */
  dot: Point & { radius: number }
  /** Adds a sample; returns the pieces that are ready to draw (often none or one). */
  add: (sample: StrokeSample) => StrokeSegment[]
  /** Finishes the stroke exactly where the pointer was lifted. */
  end: () => StrokeSegment[]
}

type DrawingCanvasHandle = {
  clear: () => void
  /** PNG with a transparent background (the grid is not included). */
  toDataURL: () => string
}

// Write

type Preview = { id: number; src: string }

type WriteState = {
  /** Position in the (shuffled) word list. */
  index: number
  phase: 'drawing' | 'revealed'
  /** Characters drawn for the current word, in order. */
  previews: Preview[]
  nextId: number
}

type WriteAction =
  | { type: 'drawNext'; src: string }
  | { type: 'deletePreview'; id: number }
  /** `pendingSrc`: what is still on the canvas, kept as the last character. */
  | { type: 'done'; pendingSrc?: string }
  | { type: 'nextWord' }

// Match

/** Language the question word is shown in. The options are in the other one. */
type MatchLanguage = 'es' | 'ja'

type MatchQuestion = {
  word: Word
  language: MatchLanguage
  /** The question word plus up to three wrong words, shuffled. The right one has `word.id`. */
  options: Word[]
}

// UI

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

/** Shape of the UI string dictionary (D8). An `en` dictionary must match it. */
type Messages = typeof import('../i18n/es').es
