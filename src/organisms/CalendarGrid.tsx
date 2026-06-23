import { Button } from '../atoms/Button'
import { monthLabel, parseDateKey } from '../utils/date'
import { CalendarCell } from '../molecules/CalendarCell'

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

export function CalendarGrid({
  currentMonth,
  selectedDate,
  grid,
  completedDates,
  onSelect,
  onPreviousMonth,
  onNextMonth,
}: Readonly<{
  currentMonth: string
  selectedDate: string
  grid: string[]
  completedDates: Set<string>
  onSelect: (dateKey: string) => void
  onPreviousMonth: () => void
  onNextMonth: () => void
}>) {
  const monthIndex = parseDateKey(currentMonth).getMonth()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="text-lg font-semibold text-[var(--text)]">{monthLabel(currentMonth)}</div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onPreviousMonth} aria-label="Previous month">
            ←
          </Button>
          <Button variant="secondary" onClick={onNextMonth} aria-label="Next month">
            →
          </Button>
        </div>
      </div>

      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5 md:gap-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--faint)]">
        {DAY_LABELS.map((label) => (
          <span key={label} className="py-1">{label}</span>
        ))}
      </div>

      {/* Calendar cells — equal squares, responsive gaps */}
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5 md:gap-2">
        {grid.map((dateKey) => (
          <CalendarCell
            key={dateKey}
            dateKey={dateKey}
            currentMonth={monthIndex}
            selected={selectedDate === dateKey}
            complete={completedDates.has(dateKey)}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}
