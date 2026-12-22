// Content comes from src/test/fixtures/content.ts (mocked in src/test/setup.ts), not from content/.
import { describe, expect, it } from 'vitest'
import type { GrammarTopic, Tag, VocabularyWord } from '../../../content/types'
import { getGrammarTopic, getGrammarTopicsByLevel, getVocabularyGroups } from '.'

const topics: GrammarTopic[] = [
  { id: 'b', level: 'N4', title: { es: 'B' } },
  { id: 'a', level: 'N5', title: { es: 'A' } },
  { id: 'c', level: 'N5', title: { es: 'C' } },
]

describe('getGrammarTopicsByLevel', () => {
  it('puts the easiest level first and keeps the authored order inside a level', () => {
    const groups = getGrammarTopicsByLevel(topics)
    expect(groups.map((group) => group.level)).toEqual(['N5', 'N4'])
    expect(groups[0].items.map((topic) => topic.id)).toEqual(['a', 'c'])
  })

  it('leaves out levels with no topics', () => {
    expect(getGrammarTopicsByLevel([])).toEqual([])
  })
})

describe('getGrammarTopic', () => {
  it('returns the topic with its markdown', () => {
    const topic = getGrammarTopic('desu')
    expect(topic?.level).toBe('N5')
    expect(topic?.markdown).toContain('です')
  })

  it('returns undefined for an unknown id', () => {
    expect(getGrammarTopic('does-not-exist')).toBeUndefined()
  })
})

describe('getVocabularyGroups', () => {
  const tags: Tag[] = [
    { id: 'verb', title: { es: 'Verbos' } },
    { id: 'food', title: { es: 'Comida' } },
  ]
  const words: VocabularyWord[] = [
    { id: 'taberu', meaning: { es: 'comer' }, kana: 'たべる', kanji: '食べる', level: 'N5', tags: ['food', 'verb'] },
    { id: 'mizu', meaning: { es: 'agua' }, kana: 'みず', level: 'N5', tags: ['food'] },
    { id: 'sumu', meaning: { es: 'vivir' }, kana: 'すむ', level: 'N4', tags: ['verb'] },
  ]

  it('groups by level, then by tag in tags.ts order', () => {
    const groups = getVocabularyGroups(words, tags)
    expect(groups.map((group) => group.level)).toEqual(['N5', 'N4'])
    expect(groups[0].items.map((group) => group.id)).toEqual(['n5-verb', 'n5-food'])
  })

  it('lists a word with several tags in each of its groups', () => {
    const n5 = getVocabularyGroups(words, tags)[0].items
    expect(n5.find((group) => group.tag.id === 'verb')?.words.map((word) => word.id)).toEqual(['taberu'])
    expect(n5.find((group) => group.tag.id === 'food')?.words.map((word) => word.id)).toEqual(['taberu', 'mizu'])
  })
})
