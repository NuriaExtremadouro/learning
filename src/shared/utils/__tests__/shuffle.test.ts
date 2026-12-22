import { describe, expect, it } from 'vitest'
import { shuffle } from '../shuffle'

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

describe('shuffle', () => {
  it('keeps every item and does not change the input', () => {
    const input = [1, 2, 3, 4, 5, 6]
    const result = shuffle(input)
    expect([...result].sort()).toEqual(input)
    expect(input).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('is deterministic with the same random function', () => {
    expect(shuffle([1, 2, 3, 4, 5, 6], seeded(42))).toEqual(shuffle([1, 2, 3, 4, 5, 6], seeded(42)))
  })

  it('handles empty and single-item lists', () => {
    expect(shuffle([])).toEqual([])
    expect(shuffle(['a'])).toEqual(['a'])
  })
})
