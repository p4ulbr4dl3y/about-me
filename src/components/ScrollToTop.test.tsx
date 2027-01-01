import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { ScrollToTop } from './ScrollToTop'

const originalScrollY = Object.getOwnPropertyDescriptor(window, 'scrollY')

afterEach(() => {
  if (originalScrollY) {
    Object.defineProperty(window, 'scrollY', originalScrollY)
  }
})

describe('ScrollToTop', () => {
  it('is hidden until the page is scrolled and has a Russian label', async () => {
    render(<ScrollToTop />)
    const button = screen.getByRole('button', { name: 'Наверх' })
    expect(button).not.toHaveClass('visible')

    Object.defineProperty(window, 'scrollY', { value: 500, writable: true, configurable: true })
    fireEvent.scroll(window)

    await waitFor(() => expect(button).toHaveClass('visible'))
  })
})
