export function formatDateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseDateKey(dateKey: string): Date {
  return new Date(`${dateKey}T00:00:00`)
}

export function todayKey(): string {
  return formatDateKey(new Date())
}

export function formatLongDate(dateKey: string): string {
  return parseDateKey(dateKey).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + amount)
  return next
}

export function daysBetween(startKey: string, endKey: string): number {
  const diff = parseDateKey(endKey).getTime() - parseDateKey(startKey).getTime()
  return Math.round(diff / 86400000)
}

export function getPastDateKeys(days: number, end = new Date()): string[] {
  return Array.from({ length: days }, (_, index) =>
    formatDateKey(addDays(end, -(days - index - 1))),
  )
}

export function getWeekKey(dateKey: string): string {
  const date = parseDateKey(dateKey)
  const day = date.getDay()
  const mondayOffset = day === 0 ? -6 : 1 - day
  return formatDateKey(addDays(date, mondayOffset))
}

export function getMonthGrid(targetDateKey: string): string[] {
  const base = parseDateKey(targetDateKey)
  const monthStart = new Date(base.getFullYear(), base.getMonth(), 1)
  const monthEnd = new Date(base.getFullYear(), base.getMonth() + 1, 0)
  const startOffset = monthStart.getDay() === 0 ? -6 : 1 - monthStart.getDay()
  const gridStart = addDays(monthStart, startOffset)
  const totalDays = 42
  return Array.from({ length: totalDays }, (_, index) => formatDateKey(addDays(gridStart, index)))
    .filter((dateKey) => {
      const date = parseDateKey(dateKey)
      return date >= addDays(monthStart, -7) && date <= addDays(monthEnd, 7)
    })
    .slice(0, 35)
}

export function monthLabel(dateKey: string): string {
  return parseDateKey(dateKey).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  })
}
