import { createContext, type ReactNode } from 'react'

export interface LightboxActions {
  openLightbox: (
    src: string,
    alt: string,
    caption?: ReactNode,
    trigger?: HTMLElement | null,
  ) => void
  closeLightbox: () => void
}

export interface LightboxState {
  isOpen: boolean
  src: string
  alt: string
  caption: ReactNode
  triggerElement: HTMLElement | null
}

export type LightboxContextValue = LightboxState & LightboxActions

export const LightboxActionsContext = createContext<LightboxActions | null>(null)
export const LightboxStateContext = createContext<LightboxState | null>(null)
