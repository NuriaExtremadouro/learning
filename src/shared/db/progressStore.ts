import { create } from 'zustand'
import { createInMemoryRepository, type ProgressRepository, type ProgressSnapshot } from './progressRepository'

type IdSet = Record<string, true>

type ProgressState = {
  learnedWords: IdSet
  completedEntries: IdSet
  setWordLearned: (id: string, learned: boolean) => void
  setEntryCompleted: (id: string, completed: boolean) => void
  /** Replaces the in-memory state with what the repository has (on app start). */
  loadProgress: () => Promise<void>
  /** Replaces all progress (backup import) and saves it. */
  replaceProgress: (snapshot: ProgressSnapshot) => void
  getSnapshot: () => ProgressSnapshot
  /** Clears everything. Used by tests. */
  resetProgress: () => void
}

let repository: ProgressRepository = createInMemoryRepository()

/** Swaps the storage backend (Dexie in the app, in-memory in tests). */
export function setProgressRepository(next: ProgressRepository) {
  repository = next
}

function toggle(set: IdSet, id: string, on: boolean): IdSet {
  if (on === Boolean(set[id])) return set
  const next = { ...set }
  if (on) next[id] = true
  else delete next[id]
  return next
}

function toSnapshot(state: Pick<ProgressState, 'learnedWords' | 'completedEntries'>): ProgressSnapshot {
  return { learnedWords: Object.keys(state.learnedWords), completedEntries: Object.keys(state.completedEntries) }
}

function fromIds(ids: string[]): IdSet {
  return Object.fromEntries(ids.map((id) => [id, true as const]))
}

function persist(state: ProgressState) {
  repository.save(toSnapshot(state)).catch((error: unknown) => console.error('Could not save progress', error))
}

export const useProgressStore = create<ProgressState>()((set, get) => ({
  learnedWords: {},
  completedEntries: {},
  setWordLearned: (id, learned) => {
    set((state) => ({ learnedWords: toggle(state.learnedWords, id, learned) }))
    persist(get())
  },
  setEntryCompleted: (id, completed) => {
    set((state) => ({ completedEntries: toggle(state.completedEntries, id, completed) }))
    persist(get())
  },
  loadProgress: async () => {
    const snapshot = await repository.load()
    set({ learnedWords: fromIds(snapshot.learnedWords), completedEntries: fromIds(snapshot.completedEntries) })
  },
  replaceProgress: (snapshot) => {
    set({ learnedWords: fromIds(snapshot.learnedWords), completedEntries: fromIds(snapshot.completedEntries) })
    persist(get())
  },
  getSnapshot: () => toSnapshot(get()),
  resetProgress: () => {
    set({ learnedWords: {}, completedEntries: {} })
    persist(get())
  },
}))
