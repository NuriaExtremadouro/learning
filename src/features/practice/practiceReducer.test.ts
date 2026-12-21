import { describe, expect, it } from 'vitest'
import { initialPracticeState, practiceReducer, type PracticeAction, type PracticeState } from './practiceReducer'

const run = (...actions: PracticeAction[]): PracticeState => actions.reduce(practiceReducer, initialPracticeState)

describe('practiceReducer', () => {
  it('stores each "draw next" as a numbered preview, in order', () => {
    const state = run({ type: 'drawNext', src: 'a' }, { type: 'drawNext', src: 'b' })
    expect(state.previews).toEqual([
      { id: 1, src: 'a' },
      { id: 2, src: 'b' },
    ])
  })

  it('deletes only the chosen preview', () => {
    const state = run({ type: 'drawNext', src: 'a' }, { type: 'drawNext', src: 'b' }, { type: 'deletePreview', id: 1 })
    expect(state.previews.map((preview) => preview.src)).toEqual(['b'])
  })

  it('keeps what is still on the canvas when pressing "done"', () => {
    const state = run({ type: 'drawNext', src: 'a' }, { type: 'done', pendingSrc: 'b' })
    expect(state.phase).toBe('revealed')
    expect(state.previews.map((preview) => preview.src)).toEqual(['a', 'b'])
  })

  it('reveals without adding anything when the canvas is empty', () => {
    const state = run({ type: 'drawNext', src: 'a' }, { type: 'done' })
    expect(state.phase).toBe('revealed')
    expect(state.previews).toHaveLength(1)
  })

  it('ignores drawing actions once revealed', () => {
    const state = run({ type: 'done' }, { type: 'drawNext', src: 'a' }, { type: 'done', pendingSrc: 'b' })
    expect(state.previews).toEqual([])
  })

  it('moves to the next word with a clean slate', () => {
    const state = run({ type: 'drawNext', src: 'a' }, { type: 'done' }, { type: 'nextWord' })
    expect(state).toMatchObject({ index: 1, phase: 'drawing', previews: [] })
  })
})
