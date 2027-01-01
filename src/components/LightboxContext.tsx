import { useState, useCallback, useEffect, useMemo, type ReactNode } from 'react'
import {
  LightboxActionsContext,
  LightboxStateContext,
  type LightboxActions,
  type LightboxState,
} from './lightboxContextValue'

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [src, setSrc] = useState('')
  const [alt, setAlt] = useState('')
  const [caption, setCaption] = useState<ReactNode>(null)
  const [triggerElement, setTriggerElement] = useState<HTMLElement | null>(null)

  const openLightbox = useCallback(
    (newSrc: string, newAlt: string, newCaption: ReactNode = null, trigger?: HTMLElement | null) => {
      setSrc(newSrc)
      setAlt(newAlt)
      setCaption(newCaption)
      setTriggerElement(
        trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null),
      )
      setIsOpen(true)
    },
    [],
  )

  const closeLightbox = useCallback(() => {
    setIsOpen(false)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const body = document.body
    const root = document.documentElement
    const scrollY = window.scrollY
    const previousBody = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    }
    const previousHtmlOverflow = root.style.overflow
    const scrollbarWidth = window.innerWidth - root.clientWidth

    // Fix the page in place while the modal is open. This is the reliable
    // scroll-lock on iOS Safari, where overflow: hidden alone still scrolls.
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    body.style.overflow = 'hidden'
    root.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      body.style.overflow = previousBody.overflow
      body.style.position = previousBody.position
      body.style.top = previousBody.top
      body.style.left = previousBody.left
      body.style.right = previousBody.right
      body.style.width = previousBody.width
      body.style.paddingRight = previousBody.paddingRight
      root.style.overflow = previousHtmlOverflow

      const previousScrollBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      window.scrollTo(0, scrollY)
      root.style.scrollBehavior = previousScrollBehavior
    }
  }, [isOpen])

  const actions = useMemo<LightboxActions>(
    () => ({ openLightbox, closeLightbox }),
    [openLightbox, closeLightbox],
  )
  const state = useMemo<LightboxState>(
    () => ({ isOpen, src, alt, caption, triggerElement }),
    [isOpen, src, alt, caption, triggerElement],
  )

  return (
    <LightboxActionsContext.Provider value={actions}>
      <LightboxStateContext.Provider value={state}>
        {children}
      </LightboxStateContext.Provider>
    </LightboxActionsContext.Provider>
  )
}
