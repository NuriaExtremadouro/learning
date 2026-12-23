// Uses the fixture rules in src/test/fixtures/content.ts. The real rules are checked in content.test.ts.
import { describe, expect, it } from 'vitest'
import { getVerbRules, getVerbSet } from '../../../shared/content'
import { buildVerbQuestions, checkVerbAnswer } from '../verbQuestions'

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const rules = getVerbRules()
const verbs = getVerbSet('verbos')!.verbs
const pairKey = (q: VerbQuestion) => `${q.verb.id}/${q.form.id}`

describe('buildVerbQuestions', () => {
  it('never repeats a verb + form pair', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const keys = buildVerbQuestions(verbs, ['present', 'negative', 'potential'], 20, rules, seeded(seed)).map(pairKey)
      expect(new Set(keys).size).toBe(keys.length)
    }
  })

  it('keeps at most the requested number of questions', () => {
    expect(buildVerbQuestions(verbs, ['present', 'negative'], 3, rules, seeded(1))).toHaveLength(3)
  })

  it('asks fewer questions when there are not enough pairs', () => {
    // 4 verbs x 2 forms
    expect(buildVerbQuestions(verbs, ['present', 'negative'], 50, rules, seeded(1))).toHaveLength(8)
  })

  it('never asks a form that does not apply to the verb', () => {
    const questions = buildVerbQuestions(verbs, ['base-1', 'potential', 'potential-negative'], 50, rules, seeded(1))
    expect(questions.filter((q) => q.verb.id === 'aru')).toEqual([])
  })

  it('ignores unknown forms and repeated verbs or forms', () => {
    const questions = buildVerbQuestions([...verbs, verbs[0]], ['present', 'present', 'nope'], 50, rules, seeded(1))
    expect(questions).toHaveLength(verbs.length)
  })

  it('shuffles the pairs', () => {
    const orders = new Set(
      [1, 2, 3, 4, 5].map((seed) => buildVerbQuestions(verbs, ['present', 'negative'], 8, rules, seeded(seed)).map(pairKey).join()),
    )
    expect(orders.size).toBeGreaterThan(1)
  })

  it('includes the calculated answer', () => {
    const [question] = buildVerbQuestions([verbs[1]], ['negative'], 1, rules)
    expect(question.answer).toEqual({ kana: 'かかない', kanji: '書かない' })
  })
})

describe('checkVerbAnswer', () => {
  const answer = { kana: 'かかない', kanji: '書かない' }

  it('accepts the kana or the kanji answer', () => {
    expect(checkVerbAnswer('かかない', answer)).toBe(true)
    expect(checkVerbAnswer('書かない', answer)).toBe(true)
  })

  it('ignores spaces at both ends, including full-width ones', () => {
    expect(checkVerbAnswer('  書かない\u3000', answer)).toBe(true)
  })

  it('rejects empty answers and other spellings', () => {
    expect(checkVerbAnswer('', answer)).toBe(false)
    expect(checkVerbAnswer('   ', answer)).toBe(false)
    expect(checkVerbAnswer('カカナイ', answer)).toBe(false)
    expect(checkVerbAnswer('書か ない', answer)).toBe(false)
  })

  it('works for kana-only verbs', () => {
    expect(checkVerbAnswer('ない', { kana: 'ない' })).toBe(true)
  })
})
