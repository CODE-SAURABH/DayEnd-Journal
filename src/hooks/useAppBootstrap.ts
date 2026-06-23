import { useEffect } from 'react'
import { useAchievementStore } from '../stores/achievementStore'
import { useJournalStore } from '../stores/journalStore'
import { useProfileStore } from '../stores/profileStore'
import { useSettingsStore } from '../stores/settingsStore'
import { useXPStore } from '../stores/xpStore'

export function useAppBootstrap() {
  const loadJournal = useJournalStore((state) => state.load)
  const loadSettings = useSettingsStore((state) => state.load)
  const loadProfile = useProfileStore((state) => state.load)
  const refreshXP = useXPStore((state) => state.refresh)
  const refreshAchievements = useAchievementStore((state) => state.refresh)
  const entries = useJournalStore((state) => state.entries)
  const weeklyReflections = useJournalStore((state) => state.weeklyReflections)
  const reminderTime = useSettingsStore((state) => state.reminderTime)

  useEffect(() => {
    loadJournal()
    loadSettings()
    loadProfile()
  }, [loadJournal, loadSettings, loadProfile])

  useEffect(() => {
    refreshXP()
    refreshAchievements()
  }, [entries, weeklyReflections, reminderTime, refreshAchievements, refreshXP])
}

