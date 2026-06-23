import { useContext } from 'react'
import { PWAContext } from './PWAProvider'

export function usePWA() {
  const context = useContext(PWAContext)
  if (!context) {
    throw new Error('usePWA must be used within PWAProvider')
  }

  return context
}
