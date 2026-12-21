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

const primaryNav = () => screen.getByRole('navigation', { name: /Primary|Principal/ })

describe('routing', () => {
  it('shows the home page at /', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: 'Serena Juchnowski' })).toBeInTheDocument()
  })

  it('shows the Shooting page at /shooting', () => {
    renderAt('/shooting')
    expect(screen.getByRole('heading', { level: 1, name: 'Shooting' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Disciplines' })).toBeInTheDocument()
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
    await user.click(within(primaryNav()).getByRole('link', { name: 'Shooting' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Shooting' })).toBeInTheDocument()
  })
})

describe('home page', () => {
  it('renders every section of the original, in order', () => {
    renderAt('/')
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(headings).toEqual([
      'Latest from the Feed',
      'About Serena',
      'Services',
      'Published Portfolio',
      'Photography Showcase',
      'Journal',
      'Latest from Shooting Insider',
      'Follow Serena Shoots',
      'Join My Newsletter',
    ])
  })

  it('formats dates the way the original shows them', () => {
    renderAt('/')
    expect(screen.getByText('March 24, 2022 · 3 min read')).toBeInTheDocument()
    expect(screen.getByText('Mar 2022')).toBeInTheDocument()
    expect(screen.getByText('Oct 19, 2023')).toBeInTheDocument()
  })

  it('has no Shooting link in the footer on the home page, as in the original', () => {
    renderAt('/')
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).queryByRole('link', { name: 'Shooting' })).not.toBeInTheDocument()
  })

  it('has a Shooting link in the footer on sub pages', () => {
    renderAt('/shooting')
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: 'Shooting' })).toBeInTheDocument()
  })
})

describe('published portfolio', () => {
  it('links each published article from a Read more link named after it', () => {
    renderAt('/')
    const link = screen.getByRole('link', { name: 'Read more: Field Test: Sightron S-TAC 1–4.5×24 SR1' })
    expect(link).toHaveAttribute('href', 'https://shoot-on.com/field-test-sightron-s-tac-1-4-5x24-sr1/')
    expect(screen.getAllByRole('link', { name: /^Read more: / })).toHaveLength(4)
  })

  it('shows the publication date and summary with each article', () => {
    renderAt('/')
    const card = screen.getByRole('heading', { name: 'The Daisy Model 25 — 108 Years and Counting' }).closest('article')
    expect(card).not.toBeNull()
    const inCard = within(card as HTMLElement)
    expect(inCard.getByText('Oct 19, 2022')).toBeInTheDocument()
    expect(inCard.getByText('Most hunters and shooters today started out with a Daisy Red Ryder.')).toBeInTheDocument()
  })

  it('makes the newest article the featured one', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 3, name: 'Field Test: Sightron S-TAC 1–4.5×24 SR1' })).toBeInTheDocument()
  })

  it('shows articles without a public link as plain text', () => {
    renderAt('/')
    const title = screen.getByRole('heading', { name: 'Student Handgunner: A Rifle Competitor Takes On…Handguns' })
    expect(title.closest('a')).toBeNull()
    expect(within(title.closest('li') as HTMLElement).queryByRole('link')).not.toBeInTheDocument()
  })

  it('translates the summary and link text in Spanish, but not the article title', () => {
    renderAt('/es')
    expect(screen.getByText('¿Buscas una mira para competir en High Power Service Rifle?')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Leer más: Field Test: Sightron S-TAC 1–4.5×24 SR1' }),
    ).toBeInTheDocument()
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

describe('languages', () => {
  it('shows Spanish under /es', () => {
    renderAt('/es')
    expect(screen.getByRole('heading', { level: 2, name: 'Servicios' })).toBeInTheDocument()
    expect(within(primaryNav()).getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
    expect(document.documentElement).toHaveAttribute('lang', 'es')
  })

  it('formats dates in Spanish under /es', () => {
    renderAt('/es')
    expect(screen.getByText(/24 de marzo de 2022 · 3 min de lectura/)).toBeInTheDocument()
  })

  it('keeps Spanish visitors in Spanish when they follow a link', async () => {
    const user = userEvent.setup()
    renderAt('/es')
    const link = within(primaryNav()).getByRole('link', { name: 'Tiro' })
    expect(link).toHaveAttribute('href', '/es/shooting')
    await user.click(link)
    expect(screen.getByRole('heading', { level: 1, name: 'Tiro' })).toBeInTheDocument()
  })

  it('switches the current page to Spanish and back', async () => {
    const user = userEvent.setup()
    renderAt('/shooting/high-power')
    expect(document.documentElement).toHaveAttribute('lang', 'en')
    await user.click(screen.getByRole('link', { name: 'Español' }))
    expect(screen.getByText('Mi historia')).toBeInTheDocument()
    expect(document.documentElement).toHaveAttribute('lang', 'es')
    await user.click(screen.getByRole('link', { name: 'English' }))
    expect(screen.getByText('My story')).toBeInTheDocument()
  })

  it('shows the Spanish not-found page for an unknown /es path', () => {
    renderAt('/es/no-existe')
    expect(screen.getByRole('heading', { level: 1, name: 'Página no encontrada' })).toBeInTheDocument()
  })
})
