import type { WeeklyReflection, JournalEntry, JournalDraft } from './journal'
import type { UserProfile } from './profile'
import type { AchievementProgress } from './achievement'
import type { AppSettings } from './settings'
import type { XPState } from './xp'

export interface ExportPayload {
  version: string
  exportedAt: string
  journalEntries: JournalEntry[]
  weeklyReflections: WeeklyReflection[]
  settings: AppSettings
  profile: UserProfile
  drafts: JournalDraft[]
  xp: XPState
  achievements: AchievementProgress[]
}
