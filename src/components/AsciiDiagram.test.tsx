import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AsciiDiagram } from './AsciiDiagram'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('AsciiDiagram', () => {
  it('loads the diagram only after expanding and exposes a status region', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('┌──┐\n│ok│\n└──┘\n', { status: 200 }),
    )
    render(<AsciiDiagram file="demo.txt" title="Демо" />)

    expect(fetchMock).not.toHaveBeenCalled()
    const toggle = screen.getByRole('button', { name: /Демо/ })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls')

    fireEvent.click(toggle)

    await waitFor(() =>
      expect(screen.getByRole('region', { name: 'Диаграмма: Демо' })).toHaveTextContent('┌──┐'),
    )
    expect(screen.getByRole('status')).toHaveTextContent('Диаграмма загружена')
  })

  it('treats non-ok responses as errors and retries after reopening', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('not found', { status: 404 }))
      .mockResolvedValueOnce(new Response('┌──┐\n│ok│\n└──┘\n', { status: 200 }))
    vi.spyOn(console, 'error').mockImplementation(() => {})

    render(<AsciiDiagram file="demo.txt" title="Демо" />)
    const toggle = screen.getByRole('button', { name: /Демо/ })

    fireEvent.click(toggle)
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Ошибка загрузки диаграммы'))
    expect(screen.getByRole('region', { name: 'Диаграмма: Демо' })).toHaveTextContent(
      'Ошибка загрузки диаграммы',
    )

    fireEvent.click(toggle)
    fireEvent.click(toggle)

    await waitFor(() =>
      expect(screen.getByRole('region', { name: 'Диаграмма: Демо' })).toHaveTextContent('┌──┐'),
    )
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(screen.getByRole('status')).toHaveTextContent('Диаграмма загружена')
  })
})
