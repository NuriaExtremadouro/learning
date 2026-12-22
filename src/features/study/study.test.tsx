// Content comes from src/test/fixtures/content.ts (mocked in src/test/setup.ts), not from content/.
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { useProgressStore } from '../../shared/db'
import { renderRoute } from '../../test/renderRoute'

const progress = () => useProgressStore.getState()

describe('Study mode', () => {
  it('opens from a vocabulary group and flips a card to show the Japanese', async () => {
    const router = renderRoute('/vocabulary/n5-verb')
    await userEvent.click(screen.getByRole('link', { name: 'Estudiar' }))
    expect(router.state.location.pathname).toBe('/vocabulary/n5-verb/study')
    expect(screen.getByText('Tarjeta 1 de 2')).toBeInTheDocument()

    const meaning = screen.getByRole('heading', { level: 1 }).textContent
    expect(['comer', 'beber']).toContain(meaning)
    expect(screen.queryByText(/食べる|飲む/)).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Girar tarjeta' }))
    expect(screen.getByText(meaning === 'comer' ? '食べる' : '飲む')).toHaveAttribute('lang', 'ja')
    expect(screen.getByText(meaning === 'comer' ? 'たべる' : 'のむ')).toBeInTheDocument()
  })

  it('marks words with the card buttons, moves on, and returns to the group at the end', async () => {
    const router = renderRoute('/vocabulary/n5-verb/study')
    await userEvent.click(screen.getByRole('button', { name: 'Girar tarjeta' }))
    await userEvent.click(screen.getByRole('button', { name: 'Aprendida' }))
    expect(screen.getByText('Tarjeta 2 de 2')).toBeInTheDocument()
    expect(Object.keys(progress().learnedWords)).toHaveLength(1)

    await userEvent.click(screen.getByRole('button', { name: 'Girar tarjeta' }))
    await userEvent.click(screen.getByRole('button', { name: 'Necesito estudiarla' }))
    expect(router.state.location.pathname).toBe('/vocabulary/n5-verb')
    expect(Object.keys(progress().learnedWords)).toHaveLength(1)
  })

  it('"Necesito estudiarla" unmarks a word that was learned', async () => {
    progress().setWordLearned('konnichiwa', true)
    progress().setWordLearned('arigatou', true)
    renderRoute('/vocabulary/n5-greetings/study')
    await userEvent.click(screen.getByRole('button', { name: 'Girar tarjeta' }))
    await userEvent.click(screen.getByRole('button', { name: 'Necesito estudiarla' }))
    expect(Object.keys(progress().learnedWords)).toHaveLength(1)
  })

  it('shows kana large when the word has no kanji', async () => {
    renderRoute('/vocabulary/n5-greetings/study')
    const meaning = screen.getByRole('heading', { level: 1 }).textContent
    await userEvent.click(screen.getByRole('button', { name: 'Girar tarjeta' }))
    expect(screen.getByText(meaning === 'hola' ? 'こんにちは' : 'ありがとう')).toHaveClass('text-5xl')
  })

  it('skips without marking; "Saltar" becomes "Terminar" on the last card', async () => {
    const router = renderRoute('/vocabulary/n5-verb/study')
    await userEvent.click(screen.getByRole('button', { name: 'Saltar' }))
    expect(screen.queryByRole('button', { name: 'Saltar' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Terminar' }))
    expect(router.state.location.pathname).toBe('/vocabulary/n5-verb')
    expect(progress().learnedWords).toEqual({})
  })

  it('in the Course, marks nothing in Vocabulary and completes the entry when finished', async () => {
    const router = renderRoute('/course/presentaciones-estudio')
    expect(screen.getByText('Tarjeta 1 de 4')).toBeInTheDocument()
    for (let card = 0; card < 4; card++) {
      await userEvent.click(screen.getByRole('button', { name: 'Girar tarjeta' }))
      await userEvent.click(screen.getByRole('button', { name: 'Aprendida' }))
    }
    expect(router.state.location.pathname).toBe('/course')
    expect(progress().learnedWords).toEqual({})
    expect(screen.getByRole('checkbox', { name: 'Vocabulario: presentaciones' })).toBeChecked()
  })
})
