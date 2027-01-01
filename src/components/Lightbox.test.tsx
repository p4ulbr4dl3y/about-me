import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { LightboxProvider } from './LightboxContext'
import { ImageWithLightbox } from './ImageWithLightbox'
import { Lightbox } from './Lightbox'

function renderLightbox() {
  return render(
    <LightboxProvider>
      <ImageWithLightbox src="/assets/img.webp" alt="Скриншот" caption="Описание" width={640} height={360} />
      <Lightbox />
    </LightboxProvider>,
  )
}

describe('ImageWithLightbox + Lightbox', () => {
  it('opens lightbox on image click and shows caption', () => {
    renderLightbox()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Увеличить изображение: Скриншот' }))

    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveAttribute('aria-label', 'Просмотр изображения')
    expect(within(dialog).getByText('Описание')).toBeInTheDocument()
    expect(within(dialog).getByRole('img', { name: 'Скриншот' })).toHaveAttribute('src', '/assets/img.webp')
  })

  it('closes lightbox via close button', () => {
    renderLightbox()
    fireEvent.click(screen.getByRole('button', { name: 'Увеличить изображение: Скриншот' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Закрыть' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('links caption to dialog and locks background scroll while open', () => {
    renderLightbox()
    fireEvent.click(screen.getByRole('button', { name: 'Увеличить изображение: Скриншот' }))

    const dialog = screen.getByRole('dialog')
    const describedBy = dialog.getAttribute('aria-describedby')
    expect(describedBy).toBeTruthy()
    expect(within(dialog).getByText('Описание')).toHaveAttribute('id', describedBy)
    expect(document.body.style.overflow).toBe('hidden')
    expect(document.body.style.position).toBe('fixed')
    expect(document.documentElement.style.overflow).toBe('hidden')

    fireEvent.click(screen.getByRole('button', { name: 'Закрыть' }))

    expect(document.body.style.overflow).toBe('')
    expect(document.body.style.position).toBe('')
    expect(document.documentElement.style.overflow).toBe('')
  })

  it('closes lightbox on Escape key', () => {
    renderLightbox()
    fireEvent.click(screen.getByRole('button', { name: 'Увеличить изображение: Скриншот' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.keyDown(document, { key: 'Escape' })

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes lightbox via click on close button', () => {
    renderLightbox()
    fireEvent.click(screen.getByRole('button', { name: 'Увеличить изображение: Скриншот' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    const closeBtn = screen.getByRole('button', { name: 'Закрыть' })
    fireEvent.click(closeBtn)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes lightbox via tap on backdrop', () => {
    renderLightbox()
    fireEvent.click(screen.getByRole('button', { name: 'Увеличить изображение: Скриншот' }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()

    fireEvent.touchStart(dialog, { touches: [{ clientX: 50, clientY: 50 }] })
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 52, clientY: 51 }] })

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('traps Tab focus inside the dialog and restores focus on close', () => {
    renderLightbox()
    const trigger = screen.getByRole('button', { name: 'Увеличить изображение: Скриншот' })
    trigger.focus()
    fireEvent.click(trigger)

    const dialog = screen.getByRole('dialog')
    const closeBtn = within(dialog).getByRole('button', { name: 'Закрыть' })
    expect(closeBtn).toHaveFocus()

    // Shift+Tab from the only focusable control stays inside the dialog
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true })
    expect(closeBtn).toHaveFocus()

    fireEvent.click(closeBtn)
    expect(trigger).toHaveFocus()
  })
})
