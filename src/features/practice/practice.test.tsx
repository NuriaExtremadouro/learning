// Content comes from src/test/fixtures/content.ts (mocked in src/test/setup.ts), not from content/.
import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { useProgressStore } from '../../shared/db'
import { renderRoute } from '../../test/renderRoute'

function drawStroke() {
  const canvas = screen.getByRole('img', { name: 'Zona de dibujo' })
  fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 10, clientY: 10 })
  fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 40, clientY: 40 })
  fireEvent.pointerUp(canvas, { pointerId: 1 })
}

const previews = () => within(screen.getByRole('list', { name: 'Tus caracteres' }))

describe('Practice mode', () => {
  it('opens from a vocabulary group and enables the buttons once something is drawn', async () => {
    const router = renderRoute('/vocabulary/n5-verb')
    await userEvent.click(screen.getByRole('link', { name: 'Practicar todo' }))
    expect(router.state.location.pathname).toBe('/vocabulary/n5-verb/practice/all')
    expect(screen.getByText('Palabra 1 de 2')).toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Siguiente carácter' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Borrar' })).toBeDisabled()
    drawStroke()
    expect(screen.getByRole('button', { name: 'Siguiente carácter' })).toBeEnabled()

    await userEvent.click(screen.getByRole('button', { name: 'Borrar' }))
    expect(screen.getByRole('button', { name: 'Siguiente carácter' })).toBeDisabled()
  })

  it('stores numbered previews and deletes the chosen one', async () => {
    renderRoute('/vocabulary/n5-verb/practice/all')
    drawStroke()
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente carácter' }))
    drawStroke()
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente carácter' }))
    expect(previews().getAllByRole('img')).toHaveLength(2)

    await userEvent.click(screen.getByRole('button', { name: 'Eliminar carácter 1' }))
    expect(previews().getAllByRole('img')).toHaveLength(1)
    expect(screen.queryByRole('button', { name: 'Eliminar carácter 2' })).not.toBeInTheDocument()
  })

  it('"Listo" reveals the word and all characters, including the one still on the canvas', async () => {
    renderRoute('/vocabulary/n5-verb/practice/all')
    const meaning = screen.getByRole('heading', { level: 1 }).textContent
    drawStroke()
    await userEvent.click(screen.getByRole('button', { name: 'Siguiente carácter' }))
    drawStroke()
    await userEvent.click(screen.getByRole('button', { name: 'Listo' }))

    expect(screen.getByText(meaning === 'comer' ? '食べる' : '飲む')).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: 'Zona de dibujo' })).not.toBeInTheDocument()
    const section = screen.getByRole('region', { name: 'Tus caracteres' })
    expect(within(section).getAllByRole('img')).toHaveLength(2)
  })

  it('shows a friendly line when nothing was drawn, then moves on and finishes', async () => {
    const router = renderRoute('/vocabulary/n5-verb/practice/all')
    await userEvent.click(screen.getByRole('button', { name: 'Listo' }))
    expect(screen.getByText(/no dibujaste nada/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Siguiente palabra' }))
    expect(screen.getByText('Palabra 2 de 2')).toBeInTheDocument()
    expect(screen.queryByRole('list', { name: 'Tus caracteres' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Listo' }))
    await userEvent.click(screen.getByRole('button', { name: 'Terminar' }))
    expect(router.state.location.pathname).toBe('/vocabulary/n5-verb')
  })

  it('"Practicar no aprendidas" leaves out learned words', () => {
    useProgressStore.getState().setWordLearned('taberu', true)
    renderRoute('/vocabulary/n5-verb/practice/unlearned')
    expect(screen.getByText('Palabra 1 de 1')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('beber')
  })

  it('"Practicar no aprendidas" shows a friendly message when every word is learned', () => {
    useProgressStore.getState().setWordLearned('taberu', true)
    useProgressStore.getState().setWordLearned('nomu', true)
    renderRoute('/vocabulary/n5-verb/practice/unlearned')
    expect(screen.getByText('¡Enhorabuena!')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Volver al grupo/ })).toHaveAttribute('href', '/vocabulary/n5-verb')
  })

  it('in the Course, completes the entry when finished', async () => {
    const router = renderRoute('/course/presentaciones-practica')
    for (let word = 0; word < 4; word++) {
      await userEvent.click(screen.getByRole('button', { name: 'Listo' }))
      await userEvent.click(screen.getByRole('button', { name: word === 3 ? 'Terminar' : 'Siguiente palabra' }))
    }
    expect(router.state.location.pathname).toBe('/course')
    expect(screen.getByRole('checkbox', { name: 'Práctica: presentaciones' })).toBeChecked()
  })
})
