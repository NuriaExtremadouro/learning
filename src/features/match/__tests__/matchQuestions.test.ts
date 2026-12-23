import { describe, expect, it } from 'vitest'
import { buildMatchQuestions, japaneseText, OPTION_COUNT } from '../matchQuestions'

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const word = (id: string, meaning: string, kana: string, kanji?: string): Word => ({ id, meaning: { es: meaning }, kana, kanji })

const ie = word('ie', 'casa', 'いえ', '家')
const uchi = word('uchi', 'hogar', 'うち', '家')
const kamiPaper = word('kami-paper', 'papel', 'かみ', '紙')
const kamiGod = word('kami-god', 'dios', 'かみ', '神')
const kamiKana = word('kami-kana', 'pelo (kana)', 'かみ')
const mizu = word('mizu', 'agua', 'みず', '水')
const taberu = word('taberu', 'comer', 'たべる', '食べる')
const nomu = word('nomu', 'beber', 'のむ', '飲む')
const hai = word('hai', 'sí', 'はい')

const pool = [ie, uchi, kamiPaper, kamiGod, kamiKana, mizu, taberu, nomu, hai]
const SEEDS = Array.from({ length: 200 }, (_, i) => i + 1)

/** Every question of many seeded sessions, so the rules are checked across random choices. */
const allQuestions = (words: Word[], from: Word[] = words) => SEEDS.flatMap((seed) => buildMatchQuestions(words, from, seeded(seed)))

const sharesJapanese = (a: Word, b: Word) => a.kana === b.kana || (!!a.kanji && a.kanji === b.kanji)

describe('buildMatchQuestions', () => {
  it('asks every word once, in a shuffled order', () => {
    const questions = buildMatchQuestions(pool, pool, seeded(3))
    expect(questions.map((q) => q.word.id).sort()).toEqual(pool.map((w) => w.id).sort())
    expect(questions.map((q) => q.word.id)).not.toEqual(pool.map((w) => w.id))
  })

  it('uses both languages', () => {
    const languages = new Set(allQuestions(pool).map((q) => q.language))
    expect(languages).toEqual(new Set(['es', 'ja']))
  })

  it('shows up to four options with exactly one right answer and no repeats', () => {
    for (const q of allQuestions(pool)) {
      expect(q.options.length).toBeLessThanOrEqual(OPTION_COUNT)
      expect(q.options.filter((o) => o.id === q.word.id)).toHaveLength(1)
      expect(new Set(q.options.map((o) => o.id)).size).toBe(q.options.length)
    }
  })

  it('fills four options when the pool has enough unambiguous words', () => {
    const plenty = [mizu, taberu, nomu, hai, ie]
    for (const q of allQuestions(plenty)) expect(q.options).toHaveLength(OPTION_COUNT)
  })

  it('never offers a wrong option that shares kanji or kana with the question word', () => {
    for (const q of allQuestions(pool)) {
      for (const option of q.options.filter((o) => o.id !== q.word.id)) {
        expect(sharesJapanese(option, q.word), `${option.id} vs ${q.word.id}`).toBe(false)
      }
    }
  })

  it('never shows two Japanese options that share kanji or kana (Spanish question)', () => {
    for (const q of allQuestions(pool).filter((item) => item.language === 'es')) {
      for (const [i, a] of q.options.entries()) {
        for (const b of q.options.slice(i + 1)) expect(sharesJapanese(a, b), `${a.id} vs ${b.id}`).toBe(false)
      }
    }
  })

  it('never offers both words written 家 (casa, hogar) in one question', () => {
    for (const q of allQuestions(pool).filter((item) => item.word.id === 'ie')) {
      expect(q.options.map((o) => o.id)).not.toContain('uchi')
    }
  })

  it('keeps homophones out of a kana question (かみ)', () => {
    for (const q of allQuestions(pool).filter((item) => item.word.id === 'kami-kana')) {
      const ids = q.options.map((o) => o.id)
      expect(ids).not.toContain('kami-paper')
      expect(ids).not.toContain('kami-god')
    }
  })

  it('takes wrong options from the pool, not only from the asked words', () => {
    const asked = [mizu]
    const seen = new Set(allQuestions(asked, pool).flatMap((q) => q.options.map((o) => o.id)))
    expect(seen.size).toBeGreaterThan(OPTION_COUNT)
    for (const q of allQuestions(asked, pool)) expect(q.word.id).toBe('mizu')
  })

  it('shows fewer options when the pool is too small, down to only the right one', () => {
    expect(buildMatchQuestions([mizu, hai], undefined, seeded(1))[0].options).toHaveLength(2)
    expect(buildMatchQuestions([mizu], undefined, seeded(1))[0].options).toEqual([mizu])
    // 家 and its homophone leave nothing else to choose from.
    expect(buildMatchQuestions([ie], [ie, uchi], seeded(1))[0].options).toEqual([ie])
  })
})

describe('japaneseText', () => {
  it('prefers kanji and falls back to kana', () => {
    expect(japaneseText(ie)).toBe('家')
    expect(japaneseText(hai)).toBe('はい')
  })
})
