// Mechanics of `conjugate`, with the fixture rules in src/test/fixtures/content.ts.
// The real rules (and their answers for every verb type) are checked in content.test.ts.
import { describe, expect, it } from 'vitest'
import { getVerbRules, getVerbSet } from '..'
import { conjugate, hasKnownEnding } from '../conjugation'

const rules = getVerbRules()
const verb = (id: string) => getVerbSet('verbos')!.verbs.find((item) => item.id === id)!

describe('conjugate', () => {
  it('keeps the kanji and changes only the ending', () => {
    expect(conjugate(verb('taberu-v'), 'polite-present', rules)).toEqual({ kana: 'たべます', kanji: '食べます' })
  })

  it('uses the kanji table when there is one (来る)', () => {
    expect(conjugate(verb('kuru'), 'negative', rules)).toEqual({ kana: 'こない', kanji: '来ない' })
  })

  it('uses a per-type rule over the shared one', () => {
    expect(conjugate(verb('taberu-v'), 'potential', rules)).toEqual({ kana: 'たべられる', kanji: '食べられる' })
    expect(conjugate(verb('kaku'), 'potential', rules)).toEqual({ kana: 'かける', kanji: '書ける' })
  })

  it('replaces an ending when the rule says so, with kana only for kana-only verbs', () => {
    expect(conjugate(verb('aru'), 'negative', rules)).toEqual({ kana: 'ない' })
  })

  it('conjugates a variant as an ichidan verb', () => {
    expect(conjugate(verb('kaku'), 'potential-negative', rules)).toEqual({ kana: 'かけない', kanji: '書けない' })
    expect(conjugate(verb('kuru'), 'potential-negative', rules)).toEqual({ kana: 'こられない', kanji: '来られない' })
  })

  it('returns null when the form does not apply, a base is missing or the form is unknown', () => {
    expect(conjugate(verb('aru'), 'potential', rules)).toBeNull()
    expect(conjugate(verb('aru'), 'potential-negative', rules)).toBeNull()
    expect(conjugate(verb('aru'), 'base-1', rules)).toBeNull()
    expect(conjugate(verb('kaku'), 'nope', rules)).toBeNull()
  })

  it('returns null when the verb ending does not match its type', () => {
    expect(conjugate({ ...verb('kaku'), kana: 'かす', kanji: '貸す' }, 'negative', rules)).toBeNull()
  })
})

describe('hasKnownEnding', () => {
  it('checks the kana and the kanji form', () => {
    expect(hasKnownEnding(verb('kuru'), rules.bases)).toBe(true)
    expect(hasKnownEnding({ ...verb('kuru'), kanji: '来た' }, rules.bases)).toBe(false)
    expect(hasKnownEnding({ ...verb('kaku'), kana: 'かす' }, rules.bases)).toBe(false)
  })
})
