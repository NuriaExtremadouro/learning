import { describe, expect, it } from 'vitest'
import { createDexieRepository } from '../dexieRepository'
import { setProgressRepository, useProgressStore } from '../progressStore'
import { createInMemoryRepository } from '../progressRepository'

let dbCount = 0
const freshName = () => `test-db-${++dbCount}`

describe('Dexie repository', () => {
  it('starts empty and returns what was saved', async () => {
    const repository = createDexieRepository(freshName())
    expect(await repository.load()).toEqual({ learnedWords: [], completedEntries: [] })
    await repository.save({ learnedWords: ['mizu', 'taberu'], completedEntries: ['presentarse'] })
    const loaded = await repository.load()
    expect(loaded.learnedWords.sort()).toEqual(['mizu', 'taberu'])
    expect(loaded.completedEntries).toEqual(['presentarse'])
  })

  it('replaces the previous save (unchecking removes the row)', async () => {
    const repository = createDexieRepository(freshName())
    await repository.save({ learnedWords: ['mizu', 'taberu'], completedEntries: [] })
    await repository.save({ learnedWords: ['taberu'], completedEntries: [] })
    expect((await repository.load()).learnedWords).toEqual(['taberu'])
  })

  it('keeps progress across a "reload" (a new connection to the same database)', async () => {
    const name = freshName()
    setProgressRepository(createDexieRepository(name))
    useProgressStore.getState().setWordLearned('nomu', true)
    useProgressStore.getState().setEntryCompleted('presentarse', true)
    await new Promise((resolve) => setTimeout(resolve, 50))

    useProgressStore.setState({ learnedWords: {}, completedEntries: {} })
    setProgressRepository(createDexieRepository(name))
    await useProgressStore.getState().loadProgress()
    expect(useProgressStore.getState().learnedWords).toEqual({ nomu: true })
    expect(useProgressStore.getState().completedEntries).toEqual({ presentarse: true })

    setProgressRepository(createInMemoryRepository())
  })
})
