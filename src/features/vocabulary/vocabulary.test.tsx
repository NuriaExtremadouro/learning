// Content comes from src/test/fixtures/content.ts (mocked in src/test/setup.ts), not from content/.
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../../test/renderRoute'

describe('Vocabulary section', () => {
  it('lists groups by level, then by tag, with a learned count', () => {
    renderRoute('/vocabulary')
    const levels = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)
    expect(levels).toEqual(['N5', 'N4'])

    const n5 = screen.getByRole('region', { name: 'Nivel N5' })
    const groupNames = within(n5)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
    expect(groupNames).toEqual(['/vocabulary/n5-greetings', '/vocabulary/n5-verb', '/vocabulary/n5-food'])
    expect(within(n5).getByRole('link', { name: 'Comida, 0 de 4 aprendidas' })).toBeInTheDocument()
  })

  it('shows each word with its kanji, or its kana when it has no kanji', () => {
    renderRoute('/vocabulary/n5-greetings')
    expect(screen.getByText('hola')).toBeInTheDocument()
    expect(screen.getByText('こんにちは')).toHaveAttribute('lang', 'ja')

    renderRoute('/vocabulary/n5-verb')
    expect(screen.getByText('食べる')).toBeInTheDocument()
    expect(screen.queryByText('たべる')).not.toBeInTheDocument()
  })

  it('toggles a word as learned and keeps it after leaving the group', async () => {
    const router = renderRoute('/vocabulary/n5-food')
    const checkbox = screen.getByRole('checkbox', { name: 'agua' })
    expect(checkbox).not.toBeChecked()
    expect(screen.getAllByText('No aprendida')).toHaveLength(4)

    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()
    expect(screen.getByText('Aprendida')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('link', { name: /Volver a vocabulario/ }))
    expect(router.state.location.pathname).toBe('/vocabulary')
    expect(screen.getByText(/1 de 4 aprendidas/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('link', { name: 'Comida, 1 de 4 aprendidas' }))
    expect(screen.getByRole('checkbox', { name: 'agua' })).toBeChecked()
  })

  it('shares learned state between groups for words with several tags', async () => {
    renderRoute('/vocabulary/n5-food')
    await userEvent.click(screen.getByRole('checkbox', { name: 'comer' }))
    await userEvent.click(screen.getByRole('link', { name: /Volver a vocabulario/ }))
    expect(screen.getByText(/1 de 2 aprendidas/)).toBeInTheDocument()
  })

  it('links to the Study and Practice sessions of the group', () => {
    renderRoute('/vocabulary/n5-food')
    expect(screen.getByRole('link', { name: 'Estudiar' })).toHaveAttribute('href', '/vocabulary/n5-food/study')
    expect(screen.getByRole('link', { name: 'Practicar todo' })).toHaveAttribute('href', '/vocabulary/n5-food/practice/all')
    expect(screen.getByRole('link', { name: 'Practicar no aprendidas' })).toHaveAttribute(
      'href',
      '/vocabulary/n5-food/practice/unlearned',
    )
  })

  it('shows a friendly message for an unknown group', () => {
    renderRoute('/vocabulary/unknown')
    expect(screen.getByText('No encontramos este grupo')).toBeInTheDocument()
  })
})
