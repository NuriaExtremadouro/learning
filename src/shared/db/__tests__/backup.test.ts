import { describe, expect, it } from 'vitest'
import { backupFileName, createBackup, parseBackup } from '../backup'

const progress = { learnedWords: ['mizu'], completedEntries: ['presentarse'] }
const date = new Date('2026-12-21T10:00:00Z')

describe('backup', () => {
  it('round-trips: what is exported can be imported', () => {
    const text = JSON.stringify(createBackup(progress, date))
    expect(parseBackup(text)).toEqual({ ok: true, progress })
  })

  it('names the file with the date', () => {
    expect(backupFileName(date)).toBe('aprende-japones-progreso-2026-12-21.json')
  })

  it('rejects text that is not JSON', () => {
    expect(parseBackup('hola')).toEqual({ ok: false, reason: 'not-json' })
  })

  it('rejects JSON that is not one of our backups', () => {
    expect(parseBackup('{"foo": 1}')).toEqual({ ok: false, reason: 'not-a-backup' })
    expect(parseBackup('[]')).toEqual({ ok: false, reason: 'not-a-backup' })
    expect(parseBackup('null')).toEqual({ ok: false, reason: 'not-a-backup' })
    const broken = { ...createBackup(progress, date), progress: { learnedWords: [1], completedEntries: [] } }
    expect(parseBackup(JSON.stringify(broken))).toEqual({ ok: false, reason: 'not-a-backup' })
  })

  it('rejects backups from a newer app version', () => {
    const newer = { ...createBackup(progress, date), version: 99 }
    expect(parseBackup(JSON.stringify(newer))).toEqual({ ok: false, reason: 'newer-version' })
  })

  it('removes duplicate ids', () => {
    const text = JSON.stringify(createBackup({ learnedWords: ['a', 'a'], completedEntries: [] }, date))
    expect(parseBackup(text)).toEqual({ ok: true, progress: { learnedWords: ['a'], completedEntries: [] } })
  })
})
