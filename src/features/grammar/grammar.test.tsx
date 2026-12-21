import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from '../../app/routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

describe('Grammar section', () => {
  it('lists topics grouped by level, N5 first', () => {
    renderAt('/grammar')
    const levelHeadings = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)
    expect(levelHeadings).toEqual(['N5', 'N4'])
    expect(screen.getByRole('link', { name: /です/ })).toBeInTheDocument()
  })

  it('opens a topic and goes back to the list', async () => {
    const router = renderAt('/grammar')
    await userEvent.click(screen.getByRole('link', { name: /です/ }))
    expect(router.state.location.pathname).toBe('/grammar/desu')
    expect(screen.getByRole('heading', { level: 1, name: /です/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Practicar' })).toBeDisabled()

    await userEvent.click(screen.getByRole('link', { name: /Volver a gramática/ }))
    expect(router.state.location.pathname).toBe('/grammar')
  })

  it('shows a friendly message for an unknown topic', () => {
    renderAt('/grammar/unknown')
    expect(screen.getByText('No encontramos este tema')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Volver a gramática/ })).toBeInTheDocument()
  })
})
