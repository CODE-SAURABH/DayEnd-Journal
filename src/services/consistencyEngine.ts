import type { JournalEntry } from '../types/journal'
import { daysBetween, formatDateKey, getPastDateKeys, parseDateKey, todayKey } from '../utils/date'

export function calculateConsistency(entries: JournalEntry[]): number {
  const keys = new Set(entries.map((entry) => entry.date))
  const last90 = getPastDateKeys(90)
  const completed = last90.filter((day) => keys.has(day)).length
  return Math.round((completed / 90) * 100)
}

export function calculateCurrentStreak(entries: JournalEntry[]): number {
  const keys = new Set(entries.map((entry) => entry.date))
  let streak = 0
  let cursor = parseDateKey(todayKey())

  if (!keys.has(formatDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1)
  }

  while (keys.has(formatDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  return streak
}

export function longestStreak(entries: JournalEntry[]): number {
  const sorted = [...entries].sort((left, right) => left.date.localeCompare(right.date))
  if (sorted.length === 0) return 0
  let best = 1
  let current = 1

  for (let index = 1; index < sorted.length; index += 1) {
    const gap = daysBetween(sorted[index - 1].date, sorted[index].date)
    current = gap === 1 ? current + 1 : 1
    best = Math.max(best, current)
  }

  return best
}
