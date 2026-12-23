import { describe, expect, it } from 'vitest'
import { japaneseText } from '../japaneseText'

describe('japaneseText', () => {
  it('prefers kanji and falls back to kana', () => {
    expect(japaneseText({ kana: 'いえ', kanji: '家' })).toBe('家')
    expect(japaneseText({ kana: 'はい' })).toBe('はい')
  })
})
