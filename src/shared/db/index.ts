// Progress access for UI code. Components use these hooks, never the store's shape or the repository.
import { useProgressStore } from './progressStore'

export type { ProgressRepository, ProgressSnapshot } from './progressRepository'
export { setProgressRepository, useProgressStore } from './progressStore'

export function useWordLearned(id: string): boolean {
  return useProgressStore((state) => Boolean(state.learnedWords[id]))
}

export function useEntryCompleted(id: string): boolean {
  return useProgressStore((state) => Boolean(state.completedEntries[id]))
}

/** How many of the given word ids are learned. */
export function useLearnedCount(ids: string[]): number {
  return useProgressStore((state) => ids.filter((id) => state.learnedWords[id]).length)
}

export function useProgressActions() {
  const setWordLearned = useProgressStore((state) => state.setWordLearned)
  const setEntryCompleted = useProgressStore((state) => state.setEntryCompleted)
  return { setWordLearned, setEntryCompleted }
}
