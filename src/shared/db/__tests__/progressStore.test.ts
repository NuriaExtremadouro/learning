import { describe, expect, it } from 'vitest'
import { createInMemoryRepository } from '../progressRepository'
import { setProgressRepository, useProgressStore } from '../progressStore'

const store = () => useProgressStore.getState()

describe('progress store', () => {
  it('marks words as learned and unlearned', () => {
    store().setWordLearned('taberu', true)
    expect(store().learnedWords).toEqual({ taberu: true })
    store().setWordLearned('taberu', false)
    expect(store().learnedWords).toEqual({})
  })

  it('marks Course entries as completed and not completed', () => {
    store().setEntryCompleted('presentarse', true)
    expect(store().completedEntries).toEqual({ presentarse: true })
    store().setEntryCompleted('presentarse', false)
    expect(store().completedEntries).toEqual({})
  })

  it('saves every change through the repository and can load it back', async () => {
    const repository = createInMemoryRepository()
    setProgressRepository(repository)
    store().setWordLearned('mizu', true)
    store().setEntryCompleted('presentarse', true)
    await Promise.resolve()
    expect(await repository.load()).toEqual({ learnedWords: ['mizu'], completedEntries: ['presentarse'] })

    useProgressStore.setState({ learnedWords: {}, completedEntries: {} })
    await store().loadProgress()
    expect(store().learnedWords).toEqual({ mizu: true })
    expect(store().completedEntries).toEqual({ presentarse: true })
  })
})
