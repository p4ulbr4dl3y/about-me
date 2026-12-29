import { createContext, type ReactNode } from 'react'

export interface LightboxItem {
  src: string
  alt: string
  caption?: ReactNode
}

export interface LightboxContextValue {
  isOpen: boolean
  src: string
  alt: string
  caption: ReactNode
  index: number
  count: number
  openLightbox: (
    src: string,
    alt: string,
    caption?: ReactNode,
    gallery?: LightboxItem[],
    startIndex?: number,
  ) => void
  goNext: () => void
  goPrev: () => void
  closeLightbox: () => void
}

export const LightboxContext = createContext<LightboxContextValue | null>(null)
