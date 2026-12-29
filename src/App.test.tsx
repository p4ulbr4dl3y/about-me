import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'
import { projects } from './data/projects'

describe('App', () => {
  it('renders all main sections', () => {
    render(<App />)

    expect(screen.getByText(/whoami/)).toBeInTheDocument()
    expect(screen.getByText('Привет! Я Егор :)')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Егор Суровцев' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'projects' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'skills' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'awards' })).toBeInTheDocument()
  })

  it('renders the header navigation and a persistent call to action', () => {
    render(<App />)

    const nav = screen.getByRole('navigation', { name: 'Разделы страницы' })
    expect(nav.querySelectorAll('a')).toHaveLength(4)

    const cta = screen.getByRole('link', { name: /написать$/ })
    expect(cta).toHaveAttribute('href', 'https://t.me/p4ulbr4dl3y')
  })

  it('renders every project title', () => {
    render(<App />)

    for (const p of projects) {
      expect(screen.getAllByText(p.title).length).toBeGreaterThan(0)
    }
  })

  it('renders project navigation buttons', () => {
    render(<App />)

    const nav = screen.getByLabelText('Навигация по проектам')
    expect(nav).toBeInTheDocument()
    expect(nav.querySelectorAll('button')).toHaveLength(projects.length)
  })

  it('opens lightbox from a project image', () => {
    render(<App />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    const firstImage = screen.getAllByRole('button', { name: /Увеличить изображение/ })[0]
    fireEvent.click(firstImage)

    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })
})
