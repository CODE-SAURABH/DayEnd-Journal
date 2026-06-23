import { ACHIEVEMENTS } from '../constants/app'
import type { AchievementProgress } from '../types/achievement'
import type { JournalEntry } from '../types/journal'
import { calculateCurrentStreak, longestStreak } from './consistencyEngine'

export function calculateAchievements(
  entries: JournalEntry[],
  treeIndex: number,
): AchievementProgress[] {
  const currentStreak = calculateCurrentStreak(entries)
  const bestStreak = Math.max(currentStreak, longestStreak(entries))
  const screenGoalCount = entries.filter((entry) => entry.values.screenTimeHours <= 2).length

  return ACHIEVEMENTS.map((achievement) => {
    let current = 0

    switch (achievement.kind) {
      case 'entries':
        current = entries.length
        break
      case 'streak':
        current = bestStreak
        break
      case 'tree':
        current = treeIndex + 1
        break
      case 'screenGoal':
        current = screenGoalCount
        break
    }

    return {
      ...achievement,
      current,
      unlocked: current >= achievement.target,
    }
  })
}
