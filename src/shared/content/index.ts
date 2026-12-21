// Read-only access to everything in `content/`. UI code imports from here, never from `content/` directly.
import courseEntriesData from '../../../content/course/entries'
import wordSetsData from '../../../content/course/wordSets'
import grammarTopicsData from '../../../content/grammar/topics'
import {
  LEVELS,
  type CourseEntry,
  type GrammarTopic,
  type Level,
  type Tag,
  type VocabularyWord,
  type WordSet,
} from '../../../content/types'
import tagsData from '../../../content/vocabulary/tags'
import wordsData from '../../../content/vocabulary/words'
import { LANG } from '../i18n'

export const grammarTopics: GrammarTopic[] = grammarTopicsData
export const tags: Tag[] = tagsData
export const vocabularyWords: VocabularyWord[] = wordsData
export const wordSets: WordSet[] = wordSetsData
export const courseEntries: CourseEntry[] = courseEntriesData

const markdownFiles = import.meta.glob<string>('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

type MarkdownFolder = 'grammar/topics' | 'course/lessons'

/** Markdown for `content/<folder>/<id>/<lang>.md`, falling back to Spanish. */
export function getMarkdown(folder: MarkdownFolder, id: string): string | undefined {
  return markdownFiles[`/content/${folder}/${id}/${LANG}.md`] ?? markdownFiles[`/content/${folder}/${id}/es.md`]
}

export type LevelGroup<T> = { level: Level; items: T[] }

/** Groups items by level, easiest level first, keeping the original order inside each level. */
export function groupByLevel<T extends { level: Level }>(items: T[]): LevelGroup<T>[] {
  return LEVELS.map((level) => ({ level, items: items.filter((item) => item.level === level) })).filter(
    (group) => group.items.length > 0,
  )
}

// Grammar

export function getGrammarTopicsByLevel(topics: GrammarTopic[] = grammarTopics): LevelGroup<GrammarTopic>[] {
  return groupByLevel(topics)
}

export function getGrammarTopic(id: string): (GrammarTopic & { markdown: string }) | undefined {
  const topic = grammarTopics.find((item) => item.id === id)
  if (!topic) return undefined
  return { ...topic, markdown: getMarkdown('grammar/topics', id) ?? '' }
}

// Vocabulary

export type VocabularyGroup = {
  /** Stable id, e.g. `n5-verb`. */
  id: string
  level: Level
  tag: Tag
  words: VocabularyWord[]
}

/** Groups by level, then by tag (tag order from tags.ts). A word with several tags appears in several groups. */
export function getVocabularyGroups(
  words: VocabularyWord[] = vocabularyWords,
  tagList: Tag[] = tags,
): LevelGroup<VocabularyGroup>[] {
  return LEVELS.map((level) => ({
    level,
    items: tagList
      .map((tag) => ({
        id: `${level.toLowerCase()}-${tag.id}`,
        level,
        tag,
        words: words.filter((word) => word.level === level && word.tags.includes(tag.id)),
      }))
      .filter((group) => group.words.length > 0),
  })).filter((group) => group.items.length > 0)
}

export function getVocabularyGroup(id: string): VocabularyGroup | undefined {
  return getVocabularyGroups()
    .flatMap((group) => group.items)
    .find((group) => group.id === id)
}

// Course

export function getCourseEntries(): CourseEntry[] {
  return courseEntries
}

/** A Course grammar lesson with its markdown. Undefined for unknown ids and for other entry types. */
export function getCourseLesson(id: string): (CourseEntry & { type: 'grammar-lesson'; markdown: string }) | undefined {
  const entry = courseEntries.find((item) => item.id === id)
  if (!entry || entry.type !== 'grammar-lesson') return undefined
  return { ...entry, markdown: getMarkdown('course/lessons', id) ?? '' }
}

export function getWordSet(id: string): WordSet | undefined {
  return wordSets.find((set) => set.id === id)
}
