import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('routing', () => {
  it('shows the home page at /', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: 'Serena Juchnowski' })).toBeInTheDocument()
  })

  it('shows the High Power page at /shooting/high-power', () => {
    renderAt('/shooting/high-power')
    expect(screen.getByRole('heading', { level: 1, name: 'High Power' })).toBeInTheDocument()
  })

  it('shows a not-found page for an unknown path', () => {
    renderAt('/does-not-exist')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  })

  it('navigates from the primary nav to the Shooting page', async () => {
    const user = userEvent.setup()
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: 'Primary' })
    await user.click(within(nav).getByRole('link', { name: 'Shooting' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Shooting' })).toBeInTheDocument()
  })
})

describe('header', () => {
  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    renderAt('/')
    const toggle = screen.getByRole('button', { name: 'Menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
