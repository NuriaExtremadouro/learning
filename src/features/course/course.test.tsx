// Content comes from src/test/fixtures/content.ts (mocked in src/test/setup.ts), not from content/.
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '../../test/renderRoute'

describe('Course section', () => {
  it('lists entries in order with their type', () => {
    renderRoute('/course')
    const items = screen.getAllByRole('listitem').map((item) => item.textContent)
    expect(items[0]).toContain('Presentarse')
    expect(items[0]).toContain('Lección')
    expect(items[1]).toContain('Estudio de vocabulario')
    expect(items[2]).toContain('Práctica de vocabulario')
  })

  it('toggles an entry as completed both ways', async () => {
    renderRoute('/course')
    const checkbox = screen.getByRole('checkbox', { name: 'Vocabulario: presentaciones' })
    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()
    expect(screen.getByText('Completada')).toBeInTheDocument()
    await userEvent.click(checkbox)
    expect(checkbox).not.toBeChecked()
    expect(screen.queryByText('Completada')).not.toBeInTheDocument()
  })

  it('opens a lesson, completes it and returns to the list', async () => {
    const router = renderRoute('/course')
    await userEvent.click(screen.getByRole('link', { name: /Presentarse/ }))
    expect(router.state.location.pathname).toBe('/course/presentarse')
    expect(screen.getByRole('heading', { level: 1, name: 'Presentarse' })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Completar' }))
    expect(router.state.location.pathname).toBe('/course')
    expect(screen.getByRole('checkbox', { name: 'Presentarse' })).toBeChecked()
  })

  it('shows a friendly message for an unknown id', () => {
    renderRoute('/course/unknown')
    expect(screen.getByText('No encontramos esta parte del curso')).toBeInTheDocument()
  })

  it('links every entry to its own view, by type', async () => {
    renderRoute('/course')
    expect(screen.getByRole('link', { name: /Vocabulario: presentaciones/ })).toHaveAttribute('href', '/course/presentaciones-estudio')
    await userEvent.click(screen.getByRole('link', { name: /Vocabulario: presentaciones/ }))
    expect(screen.getByRole('button', { name: 'Girar tarjeta' })).toBeInTheDocument()
  })

  it('opens a practice entry as a drawing session', () => {
    renderRoute('/course/presentaciones-practica')
    expect(screen.getByRole('img', { name: 'Zona de dibujo' })).toBeInTheDocument()
  })
})
