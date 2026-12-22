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
