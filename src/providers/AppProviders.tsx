import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'
import { notificationService } from '../services/notificationService'
import { PWAProvider } from '../pwa/PWAProvider'
import { useSettingsStore } from '../stores/settingsStore'

function resolveTheme(theme: 'dark' | 'light' | 'system'): 'dark' | 'light' {
  if (theme !== 'system') return theme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function AppProviders({ children }: PropsWithChildren) {
  const theme = useSettingsStore((state) => state.theme)
  const reminderTime = useSettingsStore((state) => state.reminderTime)
  const notificationsEnabled = useSettingsStore((state) => state.notificationsEnabled)

  useEffect(() => {
    document.documentElement.dataset.theme = resolveTheme(theme)
  }, [theme])

  useEffect(() => {
    if (notificationsEnabled) {
      notificationService.scheduleDailyReminder(reminderTime)
    }
  }, [notificationsEnabled, reminderTime])

  return <PWAProvider>{children}</PWAProvider>
}
