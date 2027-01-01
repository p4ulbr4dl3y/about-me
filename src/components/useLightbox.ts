import { useContext } from 'react'
import {
  LightboxActionsContext,
  LightboxStateContext,
  type LightboxActions,
  type LightboxContextValue,
} from './lightboxContextValue'

export function useLightbox(): LightboxContextValue {
  const actions = useContext(LightboxActionsContext)
  const state = useContext(LightboxStateContext)
  if (!actions || !state) throw new Error('useLightbox must be used within LightboxProvider')
  return { ...state, ...actions }
}

export function useLightboxActions(): LightboxActions {
  const actions = useContext(LightboxActionsContext)
  if (!actions) throw new Error('useLightboxActions must be used within LightboxProvider')
  return actions
}
