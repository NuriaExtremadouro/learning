import { describe, expect, it } from 'vitest'
import { courseSentenceSets } from '../../../test/fixtures/content'
import { buildPhraseQuestions, cleanSentence, MAX_FILLERS, MIN_FILLERS, splitPieces } from '../phraseQuestions'

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

// Spread out: with small seeds, the first number of this generator is always close to 0.
const SEEDS = Array.from({ length: 100 }, (_, i) => (i + 1) * 7919)
const set = courseSentenceSets[0]
const sentence = (kanji: string): Sentence => ({ meaning: { es: kanji }, kanji, kana: cleanSentence(kanji) })
const allQuestions = (from: SentenceSet) => SEEDS.flatMap((seed) => buildPhraseQuestions(from, seeded(seed)))

describe('splitPieces and cleanSentence', () => {
  it('splits at every | and removes them for display', () => {
    expect(splitPieces('わたしは|学生|です')).toEqual(['わたしは', '学生', 'です'])
    expect(cleanSentence('わたしは|学生|です')).toBe('わたしは学生です')
    expect(splitPieces('はじめまして')).toEqual(['はじめまして'])
  })
})

describe('buildPhraseQuestions', () => {
  it('shows sentenceCount sentences, without repeats', () => {
    for (const seed of SEEDS) {
      const questions = buildPhraseQuestions(set, seeded(seed))
      expect(questions).toHaveLength(set.sentenceCount)
      expect(new Set(questions.map((q) => q.sentence.kanji)).size).toBe(questions.length)
    }
  })

  it('shows every sentence once when the set has fewer than sentenceCount', () => {
    const questions = buildPhraseQuestions({ ...set, sentenceCount: 50 }, seeded(1))
    expect(questions.map((q) => q.sentence.kanji).sort()).toEqual(set.sentences.map((s) => s.kanji).sort())
  })

  it('picks different sentences and orders across sessions', () => {
    const orders = new Set(SEEDS.map((seed) => buildPhraseQuestions(set, seeded(seed)).map((q) => q.sentence.kanji).join()))
    expect(orders.size).toBeGreaterThan(2)
  })

  it('includes every correct piece of the sentence', () => {
    for (const q of allQuestions(set)) {
      const texts = q.pieces.map((p) => p.text)
      for (const piece of splitPieces(q.sentence.kanji)) expect(texts).toContain(piece)
    }
  })

  it('adds 2 to 4 fillers, never identical to a correct piece and never repeated', () => {
    const counts = new Set<number>()
    for (const q of allQuestions(set)) {
      const correct = splitPieces(q.sentence.kanji)
      const fillers = q.pieces.map((p) => p.text).filter((text) => !correct.includes(text))
      expect(fillers.length).toBe(q.pieces.length - correct.length)
      expect(new Set(fillers).size).toBe(fillers.length)
      counts.add(fillers.length)
    }
    expect([...counts].sort()).toEqual([MIN_FILLERS, 3, MAX_FILLERS])
  })

  it('adds fewer fillers, or none, when the set runs out', () => {
    const few = { id: 'few', sentenceCount: 1, sentences: [sentence('水|です')], fillers: ['です', 'が'] }
    for (const q of allQuestions(few)) expect(q.pieces.map((p) => p.text).sort()).toEqual(['が', 'です', '水'].sort())
    const none = { ...few, fillers: [] }
    for (const q of allQuestions(none)) expect(q.pieces).toHaveLength(2)
  })

  it('keeps repeated correct pieces apart, each with its own id', () => {
    const repeated = { id: 'r', sentenceCount: 1, sentences: [sentence('わたしは|ねこ|は|すき')], fillers: ['は'] }
    for (const q of allQuestions(repeated)) {
      expect(q.pieces.filter((p) => p.text === 'は')).toHaveLength(1)
      expect(new Set(q.pieces.map((p) => p.id)).size).toBe(q.pieces.length)
    }
    const twice = { ...repeated, sentences: [sentence('は|は')] }
    expect(buildPhraseQuestions(twice, seeded(1))[0].pieces.filter((p) => p.text === 'は')).toHaveLength(2)
  })

  it('shuffles the pieces', () => {
    const orders = new Set(allQuestions(set).map((q) => q.pieces.map((p) => p.text).join()))
    expect(orders.size).toBeGreaterThan(5)
  })
})
