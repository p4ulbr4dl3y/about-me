import { useState, useEffect, useRef } from 'react'
import { motionBehavior } from '../utils/motion'

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const frameRef = useRef<number | null>(null)
  const visibleRef = useRef(false)

  useEffect(() => {
    const update = () => {
      frameRef.current = null
      const next = window.scrollY > 400
      if (visibleRef.current === next) return
      visibleRef.current = next
      setVisible(next)
    }

    const handleScroll = () => {
      if (frameRef.current !== null) return
      frameRef.current = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
    }
  }, [])

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: motionBehavior() })
    const heroHeading = document.querySelector<HTMLElement>('#about h1')
    heroHeading?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      className={`scroll-top-btn ${visible ? 'visible' : ''}`}
      onClick={handleClick}
      aria-label="Наверх"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  )
}
