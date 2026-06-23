import { create } from 'zustand'
import { notificationService } from '../services/notificationService'
import { defaultSettings, settingsStorage } from '../storage/settingsStorage'
import type { AppSettings, ThemeMode } from '../types/settings'

interface SettingsState extends AppSettings {
  load: () => void
  setTheme: (theme: ThemeMode) => void
  setReminderTime: (reminderTime: string) => void
  setNotificationsEnabled: (enabled: boolean) => Promise<boolean>
  importSettings: (settings: AppSettings) => void
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...defaultSettings,
  load: () => set(settingsStorage.load()),
  setTheme: (theme) => {
    const next = { ...get(), theme }
    settingsStorage.save(next)
    set({ theme })
  },
  setReminderTime: (reminderTime) => {
    const next = { ...get(), reminderTime }
    settingsStorage.save(next)
    set({ reminderTime })
    if (get().notificationsEnabled) {
      notificationService.scheduleDailyReminder(reminderTime)
    }
  },
  async setNotificationsEnabled(enabled) {
    const granted = enabled ? await notificationService.requestPermission() : false
    const notificationsEnabled = enabled ? granted : false
    const next = { ...get(), notificationsEnabled }
    settingsStorage.save(next)
    set({ notificationsEnabled })

    if (notificationsEnabled) {
      notificationService.scheduleDailyReminder(get().reminderTime)
    } else {
      notificationService.cancelReminder()
    }

    return notificationsEnabled
  },
  importSettings: (settings) => {
    settingsStorage.save(settings)
    set(settings)
  },
}))
