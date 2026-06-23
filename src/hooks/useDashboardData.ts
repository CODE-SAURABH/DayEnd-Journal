import { useMemo } from 'react'
import { calculateConsistency, calculateCurrentStreak } from '../services/consistencyEngine'
import { calculateTreeStage } from '../services/treeEngine'
import { useAchievementStore } from '../stores/achievementStore'
import { useJournalStore } from '../stores/journalStore'
import { useSettingsStore } from '../stores/settingsStore'
import { useXPStore } from '../stores/xpStore'
import { formatLongDate, getWeekKey, todayKey } from '../utils/date'

export function useDashboardData() {
  const entries = useJournalStore((state) => state.entries)
  const weeklyReflections = useJournalStore((state) => state.weeklyReflections)
  const reminderTime = useSettingsStore((state) => state.reminderTime)
  const achievements = useAchievementStore((state) => state.items)
  const xp = useXPStore((state) => state.snapshot)

  return useMemo(() => {
    const today = todayKey()
    const consistency = calculateConsistency(entries)
    const streak = calculateCurrentStreak(entries)
    const tree = calculateTreeStage(entries.length, consistency)
    const latestEntry = entries[0]
    const latestAchievement = achievements.find((item) => item.unlocked)
    const weeklyStatus = weeklyReflections.find((item) => item.weekKey === getWeekKey(today))

    return {
      today,
      consistency,
      streak,
      tree,
      xp,
      latestEntry,
      latestAchievement,
      weeklyStatus,
      reminderTime,
      recentEntries: entries.slice(0, 5).map((entry) => ({
        ...entry,
        label: formatLongDate(entry.date),
      })),
    }
  }, [achievements, entries, reminderTime, weeklyReflections, xp])
}
