// The only module that reads the files in `content/`. Everything else goes through `./index.ts`.
// Tests replace this module with `src/test/fixtures/content.ts` (see `src/test/setup.ts`),
// so editing content never breaks UI tests. `content.test.ts` checks the real files.
import courseEntriesData from '../../../content/course/entries'
import wordSetsData from '../../../content/course/wordSets'
import grammarTopicsData from '../../../content/grammar/topics'
import type { CourseEntry, GrammarTopic, Tag, VocabularyWord, WordSet } from '../../../content/types'
import tagsData from '../../../content/vocabulary/tags'
import wordsData from '../../../content/vocabulary/words'

export const grammarTopics: GrammarTopic[] = grammarTopicsData
export const tags: Tag[] = tagsData
export const vocabularyWords: VocabularyWord[] = wordsData
export const wordSets: WordSet[] = wordSetsData
export const courseEntries: CourseEntry[] = courseEntriesData

/** Markdown bodies keyed by path, e.g. `/content/grammar/topics/desu/es.md`. */
export const markdownFiles: Record<string, string> = import.meta.glob<string>('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
