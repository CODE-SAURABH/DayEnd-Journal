export type ThemeMode = 'dark' | 'light' | 'system'

export interface AppSettings {
  theme: ThemeMode
  reminderTime: string
  notificationsEnabled: boolean
}
