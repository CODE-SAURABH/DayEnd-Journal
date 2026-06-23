import { LEVELS } from '../constants/app'
import { longestStreak } from './consistencyEngine'
import type { JournalEntry, WeeklyReflection } from '../types/journal'
import type { XPState } from '../types/xp'

function screenGoalDays(entries: JournalEntry[]): number {
  return entries.filter((entry) => entry.values.screenTimeHours <= 2).length
}

function reminderWins(entries: JournalEntry[], reminderTime: string): number {
  return entries.filter((entry) => {
    const [, hh = '23', mm = '59'] = reminderTime.match(/^(\d{2}):(\d{2})$/) ?? []
    const reminderMinutes = Number(hh) * 60 + Number(mm)
    const updated = new Date(entry.updatedAt)
    const entryMinutes = updated.getHours() * 60 + updated.getMinutes()
    return entryMinutes <= reminderMinutes
  }).length
}

export function calculateXP(
  entries: JournalEntry[],
  weeklyReflections: WeeklyReflection[],
  reminderTime: string,
): XPState {
  const bestStreak = longestStreak(entries)
  const lowScreenCount = screenGoalDays(entries)
  const xp =
    entries.length * 10 +
    weeklyReflections.length * 100 +
    Math.floor(bestStreak / 7) * 50 +
    Math.floor(lowScreenCount / 7) * 20 +
    reminderWins(entries, reminderTime) * 10

  const level = [...LEVELS].reverse().find((candidate) => xp >= candidate.minXp) ?? LEVELS[0]
  const nextLevel = LEVELS.find((candidate) => candidate.level === level.level + 1)

  if (!nextLevel) {
    return {
      totalXp: xp,
      level,
      progressToNext: 100,
    }
  }

  const progressToNext =
    ((xp - level.minXp) / (nextLevel.minXp - level.minXp)) * 100

  return {
    totalXp: xp,
    level,
    nextLevel,
    progressToNext: Math.max(0, Math.min(100, Math.round(progressToNext))),
  }
}
