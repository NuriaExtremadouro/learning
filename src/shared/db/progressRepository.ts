/** Everything the app remembers about the user. Also what backups contain. */
export type ProgressSnapshot = {
  /** Vocabulary word ids marked as learned. */
  learnedWords: string[]
  /** Course entry ids marked as completed. */
  completedEntries: string[]
}

/** Where progress is kept: Dexie (IndexedDB) in the app, in-memory in tests. */
export type ProgressRepository = {
  load(): Promise<ProgressSnapshot>
  save(snapshot: ProgressSnapshot): Promise<void>
}

export function createInMemoryRepository(): ProgressRepository {
  let stored: ProgressSnapshot = { learnedWords: [], completedEntries: [] }
  return {
    async load() {
      return structuredClone(stored)
    },
    async save(snapshot) {
      stored = structuredClone(snapshot)
    },
  }
}
