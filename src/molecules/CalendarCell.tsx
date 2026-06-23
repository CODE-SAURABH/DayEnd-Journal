import clsx from 'clsx'
import { parseDateKey, todayKey } from '../utils/date'

export function CalendarCell({
  dateKey,
  currentMonth,
  selected,
  complete,
  onSelect,
}: Readonly<{
  dateKey: string
  currentMonth: number
  selected: boolean
  complete: boolean
  onSelect: (dateKey: string) => void
}>) {
  const date = parseDateKey(dateKey)
  const isToday = dateKey === todayKey()
  const isOutsideMonth = date.getMonth() !== currentMonth

  const ariaLabel = `${date.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}${complete ? ', completed' : ''}${isToday ? ', today' : ''}`

  return (
    <button
      type="button"
      onClick={() => onSelect(dateKey)}
      aria-label={ariaLabel}
      aria-pressed={selected}
      className={clsx(
        'relative flex aspect-square w-full flex-col items-center justify-center rounded-xl border text-center text-sm transition-all duration-150 hover:scale-105',
        complete
          ? 'border-[color-mix(in_srgb,var(--primary)_30%,transparent)] bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-[var(--text)]'
          : 'border-[var(--border)] bg-[color-mix(in_srgb,var(--card-muted)_80%,transparent)] text-[var(--muted)]',
        isToday && !selected && 'ring-2 ring-[var(--primary)] ring-offset-1 ring-offset-[var(--bg)]',
        selected && 'ring-2 ring-[var(--secondary)] ring-offset-1 ring-offset-[var(--bg)]',
        isOutsideMonth && 'opacity-30',
      )}
    >
      <span className="text-[clamp(10px,2.2vw,14px)] font-medium leading-none">{date.getDate()}</span>
      {isToday ? (
        <span className="mt-1 h-1 w-1 rounded-full bg-[var(--primary)]" aria-hidden="true" />
      ) : null}
    </button>
  )
}
