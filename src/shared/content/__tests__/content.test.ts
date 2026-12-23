// Safety net for content authoring: run `npm run test` after editing files in `content/`.
// Unlike every other test, this one reads the REAL files in `content/` (the setup mocks `../data` with fixtures).
import { describe, expect, it, vi } from 'vitest'

const { courseEntries, grammarTopics, markdownFiles, tags, vocabularyWords, wordSets } =
  await vi.importActual<typeof import('../data')>('../data')

function getMarkdown(folder: string, id: string): string | undefined {
  return markdownFiles[`/content/${folder}/${id}/es.md`]
}

function duplicates(ids: string[]): string[] {
  return ids.filter((id, index) => ids.indexOf(id) !== index)
}

describe('content', () => {
  it('has unique ids in every list', () => {
    expect(duplicates(grammarTopics.map((item) => item.id))).toEqual([])
    expect(duplicates(tags.map((item) => item.id))).toEqual([])
    expect(duplicates(vocabularyWords.map((item) => item.id))).toEqual([])
    expect(duplicates(wordSets.map((item) => item.id))).toEqual([])
    expect(duplicates(courseEntries.map((item) => item.id))).toEqual([])
    for (const set of wordSets) {
      expect(duplicates(set.words.map((word) => word.id)), `word set "${set.id}"`).toEqual([])
    }
  })

  it('has unique word ids across words.ts and every word set (D29)', () => {
    const allIds = [...vocabularyWords, ...wordSets.flatMap((set) => set.words)].map((word) => word.id)
    expect(duplicates(allIds)).toEqual([])
  })

  // The meaning is the prompt in Study and Write, and an answer in Match, so it must point to a single word (D29).
  // Per list: a word set may repeat a Vocabulary word, but no list may repeat a meaning.
  it('has unique Spanish meanings in words.ts and inside each word set (D29)', () => {
    expect(duplicates(vocabularyWords.map((word) => word.meaning.es))).toEqual([])
    for (const set of wordSets) {
      expect(duplicates(set.words.map((word) => word.meaning.es)), `word set "${set.id}"`).toEqual([])
    }
  })

  it('has a Spanish markdown file for every grammar topic', () => {
    for (const topic of grammarTopics) {
      expect(getMarkdown('grammar/topics', topic.id), `content/grammar/topics/${topic.id}/es.md`).toBeTruthy()
    }
  })

  it('has a Spanish markdown file for every grammar lesson in the Course', () => {
    for (const entry of courseEntries.filter((item) => item.type === 'grammar-lesson')) {
      expect(getMarkdown('course/lessons', entry.id), `content/course/lessons/${entry.id}/es.md`).toBeTruthy()
    }
  })

  it('points every Course vocabulary entry to an existing word set', () => {
    const setIds = new Set(wordSets.map((set) => set.id))
    for (const entry of courseEntries) {
      if (entry.type === 'grammar-lesson') continue
      expect(setIds.has(entry.wordSetId), `entry "${entry.id}" uses unknown word set "${entry.wordSetId}"`).toBe(true)
    }
  })

  it('uses only tags defined in tags.ts and gives every word at least one tag', () => {
    const tagIds = new Set(tags.map((tag) => tag.id))
    for (const word of vocabularyWords) {
      expect(word.tags.length, `word "${word.id}" has no tags`).toBeGreaterThan(0)
      for (const tag of word.tags) {
        expect(tagIds.has(tag), `word "${word.id}" uses unknown tag "${tag}"`).toBe(true)
      }
    }
  })

  it('gives every word a Spanish meaning and kana', () => {
    const allWords = [...vocabularyWords, ...wordSets.flatMap((set) => set.words)]
    for (const word of allWords) {
      expect(word.meaning.es.trim(), `word "${word.id}" meaning`).not.toBe('')
      expect(word.kana.trim(), `word "${word.id}" kana`).not.toBe('')
    }
  })

  it('leaves out kanji for words written only in kana (no empty string)', () => {
    const allWords = [...vocabularyWords, ...wordSets.flatMap((set) => set.words)]
    for (const word of allWords) {
      if ('kanji' in word) expect(word.kanji?.trim(), `word "${word.id}": remove \`kanji: ''\``).toBeTruthy()
    }
  })
})
