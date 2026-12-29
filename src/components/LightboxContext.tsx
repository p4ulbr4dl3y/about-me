import { useState, useCallback, useEffect, useMemo, type ReactNode } from 'react'
import {
  LightboxContext,
  type LightboxContextValue,
  type LightboxItem,
} from './lightboxContextValue'

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [items, setItems] = useState<LightboxItem[]>([])
  const [index, setIndex] = useState(0)

  const openLightbox = useCallback(
    (
      src: string,
      alt: string,
      caption: ReactNode = null,
      gallery?: LightboxItem[],
      startIndex = 0,
    ) => {
      const list = gallery && gallery.length > 0 ? gallery : [{ src, alt, caption: caption ?? undefined }]
      setItems(list)
      setIndex(Math.min(Math.max(startIndex, 0), list.length - 1))
      setIsOpen(true)
    },
    [],
  )

  const closeLightbox = useCallback(() => {
    setIsOpen(false)
  }, [])

  const goNext = useCallback(() => {
    setIndex(current => (current + 1) % Math.max(items.length, 1))
  }, [items.length])

  const goPrev = useCallback(() => {
    setIndex(current => (current - 1 + Math.max(items.length, 1)) % Math.max(items.length, 1))
  }, [items.length])

  // Lock background scroll while the dialog is open
  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const current = items[index]

  const value: LightboxContextValue = useMemo(
    () => ({
      isOpen,
      src: current?.src ?? '',
      alt: current?.alt ?? '',
      caption: current?.caption ?? null,
      index,
      count: items.length,
      openLightbox,
      goNext,
      goPrev,
      closeLightbox,
    }),
    [isOpen, current, index, items.length, openLightbox, goNext, goPrev, closeLightbox],
  )

  return <LightboxContext.Provider value={value}>{children}</LightboxContext.Provider>
}
