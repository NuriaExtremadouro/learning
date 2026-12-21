/** Everything the app remembers about the user. Also the shape for JSON export/import (step 9). */
export type ProgressSnapshot = {
  /** Vocabulary word ids marked as learned. */
  learnedWords: string[]
  /** Course entry ids marked as completed. */
  completedEntries: string[]
}

/** Where progress is kept. In-memory for now; a Dexie (IndexedDB) version replaces it in step 9. */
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
