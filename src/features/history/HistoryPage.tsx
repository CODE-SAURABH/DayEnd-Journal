import { useEffect, useMemo, useState } from 'react'
import { Card } from '../../atoms/Card'
import { SearchBar } from '../../molecules/SearchBar'
import { CalendarGrid } from '../../organisms/CalendarGrid'
import { useJournalStore } from '../../stores/journalStore'
import { formatLongDate, formatDateKey, getMonthGrid, parseDateKey, todayKey } from '../../utils/date'

export function HistoryPage() {
  const entries = useJournalStore((state) => state.entries)
  const [selectedDate, setSelectedDate] = useState(entries[0]?.date ?? todayKey())
  const [search, setSearch] = useState('')
  const [currentMonth, setCurrentMonth] = useState(selectedDate)

  useEffect(() => {
    setCurrentMonth(selectedDate)
  }, [selectedDate])

  const completedDates = useMemo(() => new Set(entries.map((entry) => entry.date)), [entries])
  const grid = useMemo(() => getMonthGrid(currentMonth), [currentMonth])

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return entries
    return entries.filter((entry) =>
      Object.values(entry.values).some((value) =>
        String(value).toLowerCase().includes(query),
      ),
    )
  }, [entries, search])

  const entry =
    filtered.find((item) => item.date === selectedDate) ??
    entries.find((item) => item.date === selectedDate)

  return (
    <div className="space-y-6">
      <div>
        <div className="app-title">History</div>
        <h1 className="app-display">Calendar and entry archive</h1>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <CalendarGrid
            currentMonth={currentMonth}
            selectedDate={selectedDate}
            grid={grid}
            completedDates={completedDates}
            onSelect={setSelectedDate}
            onPreviousMonth={() =>
              setCurrentMonth((current) =>
                formatDateKey(new Date(parseDateKey(current).getFullYear(), parseDateKey(current).getMonth() - 1, 1)),
              )
            }
            onNextMonth={() =>
              setCurrentMonth((current) =>
                formatDateKey(new Date(parseDateKey(current).getFullYear(), parseDateKey(current).getMonth() + 1, 1)),
              )
            }
          />
        </Card>

        <Card className="space-y-4">
          <SearchBar value={search} onChange={setSearch} />
          {entry ? (
            <div className="space-y-4">
              <div className="app-card-soft rounded-2xl p-4">
                <h2 className="text-lg font-semibold text-[var(--text)]">{formatLongDate(entry.date)}</h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Mood {entry.values.moodScore}/10 • Focus {entry.values.focusScore}/5 • Screen {entry.values.screenTimeHours}h
                </p>
              </div>
              <div className="grid gap-3">
                <section className="app-card-soft rounded-2xl p-4">
                  <div className="text-sm font-semibold text-[var(--text)]">Biggest win</div>
                  <p className="mt-2 text-sm text-[var(--muted)]">{entry.values.biggestWin}</p>
                </section>
                <section className="app-card-soft rounded-2xl p-4">
                  <div className="text-sm font-semibold text-[var(--text)]">What got done</div>
                  <p className="mt-2 text-sm text-[var(--muted)]">{entry.values.completedToday}</p>
                </section>
                <section className="app-card-soft rounded-2xl p-4">
                  <div className="text-sm font-semibold text-[var(--text)]">Lesson</div>
                  <p className="mt-2 text-sm text-[var(--muted)]">{entry.values.learnedToday}</p>
                </section>
                <section className="app-card-soft rounded-2xl p-4">
                  <div className="text-sm font-semibold text-[var(--text)]">Goal for tomorrow</div>
                  <p className="mt-2 text-sm text-[var(--muted)]">{entry.values.feelTomorrow}</p>
                </section>
              </div>
            </div>
          ) : (
            <p className="app-body">Select a completed day or search your archive to open an entry.</p>
          )}
        </Card>
      </div>

      <Card className="space-y-4">
        <div>
          <div className="app-caption">Search Results</div>
          <h2 className="mt-1 text-lg font-semibold text-[var(--text)]">Matching entries</h2>
        </div>
        {filtered.length === 0 ? (
          <p className="app-body">No entries matched your search.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((item) => (
              <button
                key={item.date}
                type="button"
                onClick={() => setSelectedDate(item.date)}
                className="app-card-soft rounded-2xl p-4 text-left transition hover:translate-y-[-1px]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold text-[var(--text)]">{formatLongDate(item.date)}</div>
                  <span className="text-xs uppercase tracking-[0.16em] text-[var(--faint)]">
                    {parseDateKey(item.date).toLocaleDateString(undefined, { weekday: 'short' })}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">{item.values.dayWord}</p>
              </button>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
