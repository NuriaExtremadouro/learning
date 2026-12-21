import { useRef, useState, type ChangeEvent } from 'react'
import { backupFileName, createBackup, parseBackup, useProgressCounts, useProgressStore } from '../../shared/db'
import { t } from '../../shared/i18n'
import { Button, Card, PageHeader } from '../../shared/ui'

type Message = { kind: 'success' | 'error'; text: string }

function downloadJson(data: unknown, fileName: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}

/** "Tus datos": progress summary plus backup export/import. */
export function DataPage() {
  const counts = useProgressCounts()
  const fileInput = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<Message | null>(null)

  function exportBackup() {
    downloadJson(createBackup(useProgressStore.getState().getSnapshot()), backupFileName())
    setMessage({ kind: 'success', text: t.data.downloaded })
  }

  async function importBackup(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = '' // allow choosing the same file again
    if (!file) return

    let text: string
    try {
      text = await file.text()
    } catch {
      setMessage({ kind: 'error', text: t.data.errors.unreadable })
      return
    }
    const result = parseBackup(text)
    if (!result.ok) {
      setMessage({ kind: 'error', text: t.data.errors[result.reason] })
      return
    }
    if (!window.confirm(t.data.confirmReplace)) return
    useProgressStore.getState().replaceProgress(result.progress)
    setMessage({ kind: 'success', text: t.data.imported })
  }

  return (
    <>
      <PageHeader title={t.data.title} description={t.data.intro} />
      <div className="space-y-4">
        <Card>
          <h2 className="mb-2 font-bold">{t.data.summaryTitle}</h2>
          <ul className="space-y-1 text-ink-soft">
            <li>{t.data.learnedWords(counts.words)}</li>
            <li>{t.data.completedEntries(counts.entries)}</li>
          </ul>
        </Card>

        <Card className="space-y-4">
          <div>
            <h2 className="mb-2 font-bold">{t.data.backupTitle}</h2>
            <p className="text-ink-soft">{t.data.backupBody}</p>
          </div>
          <div className="grid gap-3">
            <Button onClick={exportBackup}>{t.data.download}</Button>
            <Button variant="secondary" onClick={() => fileInput.current?.click()}>
              {t.data.upload}
            </Button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={importBackup}
              data-testid="backup-file"
            />
          </div>
          {message && (
            <p
              role={message.kind === 'error' ? 'alert' : 'status'}
              className={`rounded-xl px-4 py-3 text-sm font-medium ${
                message.kind === 'error' ? 'bg-n1-bg text-n1-fg' : 'bg-mint-100 text-n5-fg'
              }`}
            >
              {message.text}
            </p>
          )}
        </Card>
      </div>
    </>
  )
}
