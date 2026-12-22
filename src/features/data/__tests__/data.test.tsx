import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createBackup, useProgressStore } from '../../../shared/db'
import { renderRoute } from '../../../test/renderRoute'

const progress = () => useProgressStore.getState()

function backupFile(content: string) {
  return new File([content], 'copia.json', { type: 'application/json' })
}

afterEach(() => vi.restoreAllMocks())

describe('"Tus datos" page', () => {
  it('opens from the top bar and summarises progress', async () => {
    progress().setWordLearned('mizu', true)
    progress().setEntryCompleted('presentarse', true)
    progress().setEntryCompleted('presentaciones-estudio', true)
    const router = renderRoute('/course')
    await userEvent.click(screen.getByRole('link', { name: 'Tus datos' }))
    expect(router.state.location.pathname).toBe('/data')
    expect(screen.getByText('1 palabra aprendida')).toBeInTheDocument()
    expect(screen.getByText('2 partes del curso completadas')).toBeInTheDocument()
  })

  it('downloads a backup file with the current progress', async () => {
    progress().setWordLearned('mizu', true)
    let saved: Blob | undefined
    vi.stubGlobal('URL', {
      ...URL,
      createObjectURL: (blob: Blob) => {
        saved = blob
        return 'blob:test'
      },
      revokeObjectURL: () => undefined,
    })
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined)

    renderRoute('/data')
    await userEvent.click(screen.getByRole('button', { name: 'Descargar copia' }))

    expect(click).toHaveBeenCalledOnce()
    const backup = JSON.parse(await saved!.text())
    expect(backup.progress).toEqual({ learnedWords: ['mizu'], completedEntries: [] })
    expect(screen.getByRole('status')).toHaveTextContent('Copia descargada.')
    vi.unstubAllGlobals()
  })

  it('replaces progress with an imported backup after confirming', async () => {
    progress().setWordLearned('taberu', true)
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderRoute('/data')

    const backup = createBackup({ learnedWords: ['mizu', 'nomu'], completedEntries: ['presentarse'] })
    await userEvent.upload(screen.getByTestId('backup-file'), backupFile(JSON.stringify(backup)))

    expect(window.confirm).toHaveBeenCalledOnce()
    expect(progress().learnedWords).toEqual({ mizu: true, nomu: true })
    expect(progress().completedEntries).toEqual({ presentarse: true })
    expect(screen.getByRole('status')).toHaveTextContent('Copia cargada.')
    expect(screen.getByText('2 palabras aprendidas')).toBeInTheDocument()
  })

  it('changes nothing when the user cancels the confirmation', async () => {
    progress().setWordLearned('taberu', true)
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    renderRoute('/data')
    const backup = createBackup({ learnedWords: ['mizu'], completedEntries: [] })
    await userEvent.upload(screen.getByTestId('backup-file'), backupFile(JSON.stringify(backup)))
    expect(progress().learnedWords).toEqual({ taberu: true })
  })

  it('shows a friendly error for an invalid file and changes nothing', async () => {
    progress().setWordLearned('taberu', true)
    const confirm = vi.spyOn(window, 'confirm')
    renderRoute('/data')
    await userEvent.upload(screen.getByTestId('backup-file'), backupFile('esto no es json'))
    expect(screen.getByRole('alert')).toHaveTextContent('no es una copia válida')
    expect(confirm).not.toHaveBeenCalled()
    expect(progress().learnedWords).toEqual({ taberu: true })
  })
})
