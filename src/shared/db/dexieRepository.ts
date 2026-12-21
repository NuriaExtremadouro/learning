import Dexie, { type EntityTable } from 'dexie'
import type { ProgressRepository, ProgressSnapshot } from './progressRepository'

type IdRow = { id: string }

class ProgressDatabase extends Dexie {
  learnedWords!: EntityTable<IdRow, 'id'>
  completedEntries!: EntityTable<IdRow, 'id'>

  constructor(name: string) {
    super(name)
    // Bump the version and add an upgrade when the schema changes; never edit version 1.
    this.version(1).stores({
      learnedWords: 'id',
      completedEntries: 'id',
    })
  }
}

/** Progress kept in IndexedDB (one row per learned word / completed entry). */
export function createDexieRepository(name = 'aprende-japones'): ProgressRepository {
  const db = new ProgressDatabase(name)
  return {
    async load() {
      const [learnedWords, completedEntries] = await Promise.all([
        db.learnedWords.toArray(),
        db.completedEntries.toArray(),
      ])
      return {
        learnedWords: learnedWords.map((row) => row.id),
        completedEntries: completedEntries.map((row) => row.id),
      }
    },
    async save(snapshot: ProgressSnapshot) {
      // The data is small, so each save rewrites both tables in one transaction (all or nothing).
      await db.transaction('rw', db.learnedWords, db.completedEntries, async () => {
        await db.learnedWords.clear()
        await db.completedEntries.clear()
        await db.learnedWords.bulkPut(snapshot.learnedWords.map((id) => ({ id })))
        await db.completedEntries.bulkPut(snapshot.completedEntries.map((id) => ({ id })))
      })
    },
  }
}
