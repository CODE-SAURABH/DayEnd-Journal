import type { AppSettings } from '../types/settings'
import { loadFromStorage, saveToStorage } from './localStorage'

const SETTINGS_KEY = 'dayend:settings'

export const defaultSettings: AppSettings = {
  theme: 'dark',
  reminderTime: '21:30',
  notificationsEnabled: false,
}

export const settingsStorage = {
  load: (): AppSettings => loadFromStorage(SETTINGS_KEY, defaultSettings),
  save: (settings: AppSettings) => saveToStorage(SETTINGS_KEY, settings),
}
