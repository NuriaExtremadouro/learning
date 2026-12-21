import type { ProgressSnapshot } from './progressRepository'

const APP_ID = 'aprende-japones'
const FORMAT_VERSION = 1

export type Backup = {
  app: typeof APP_ID
  version: number
  exportedAt: string
  progress: ProgressSnapshot
}

export function createBackup(progress: ProgressSnapshot, now = new Date()): Backup {
  return { app: APP_ID, version: FORMAT_VERSION, exportedAt: now.toISOString(), progress }
}

export function backupFileName(now = new Date()): string {
  return `${APP_ID}-progreso-${now.toISOString().slice(0, 10)}.json`
}

export type ParseResult = { ok: true; progress: ProgressSnapshot } | { ok: false; reason: 'not-json' | 'not-a-backup' | 'newer-version' }

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

/** Validates a backup file's text. Never throws. */
export function parseBackup(text: string): ParseResult {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, reason: 'not-json' }
  }
  if (typeof data !== 'object' || data === null) return { ok: false, reason: 'not-a-backup' }
  const backup = data as Partial<Backup>
  if (backup.app !== APP_ID || typeof backup.version !== 'number') return { ok: false, reason: 'not-a-backup' }
  if (backup.version > FORMAT_VERSION) return { ok: false, reason: 'newer-version' }
  const progress = backup.progress
  if (!progress || !isStringArray(progress.learnedWords) || !isStringArray(progress.completedEntries)) {
    return { ok: false, reason: 'not-a-backup' }
  }
  return {
    ok: true,
    progress: {
      learnedWords: [...new Set(progress.learnedWords)],
      completedEntries: [...new Set(progress.completedEntries)],
    },
  }
}
