import { useMemo } from 'react'
import { Card } from '../../atoms/Card'
import { InsightsPanel } from '../../organisms/InsightsPanel'
import { useJournalStore } from '../../stores/journalStore'

function topPhrases(values: string[]): Array<{ label: string; count: number }> {
  const counts = new Map<string, number>()
  values
    .flatMap((value) => value.split(/[,.]/))
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
    .forEach((item) => counts.set(item, (counts.get(item) ?? 0) + 1))

  return [...counts.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 5)
    .map(([label, count]) => ({ label, count }))
}

export function InsightsPage() {
  const entries = useJournalStore((state) => state.entries)

  const moodTrend = useMemo(
    () =>
      [...entries]
        .reverse()
        .map((entry) => ({ label: entry.date.slice(5), mood: entry.values.moodScore })),
    [entries],
  )

  const consistencyTrend = useMemo(() => {
    const sorted = [...entries].reverse()
    let completed = 0
    return sorted.map((entry, index) => {
      completed += 1
      return {
        label: entry.date.slice(5),
        consistency: Math.round((completed / (index + 1)) * 100),
      }
    })
  }, [entries])

  const screenTimeTrend = useMemo(
    () =>
      [...entries]
        .reverse()
        .map((entry) => ({ label: entry.date.slice(5), screenTime: entry.values.screenTimeHours })),
    [entries],
  )

  const commonMood = topPhrases(entries.map((entry) => entry.values.dayWord))
  const commonLessons = topPhrases(entries.map((entry) => entry.values.learnedToday))
  const commonWins = topPhrases(entries.map((entry) => entry.values.biggestWin))

  if (entries.length === 0) {
    return (
      <Card>
        <h1 className="app-display">Insights</h1>
        <p className="mt-2 app-body">Insights appear automatically once you start saving journal entries.</p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="app-title">Insights</div>
        <h1 className="app-display">Trends from saved entries</h1>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <InsightsPanel title="Mood Trend" data={moodTrend} dataKey="mood" stroke="var(--primary)" />
        <InsightsPanel
          title="Consistency Trend"
          data={consistencyTrend}
          dataKey="consistency"
          stroke="var(--secondary)"
        />
        <InsightsPanel
          title="Screen Time Trend"
          data={screenTimeTrend}
          dataKey="screenTime"
          stroke="#f59e0b"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="space-y-3">
          <div className="app-caption">Most Common Mood</div>
          {commonMood.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-[var(--text)]">{item.label}</span>
              <span className="text-[var(--muted)]">{item.count}</span>
            </div>
          ))}
        </Card>
        <Card className="space-y-3">
          <div className="app-caption">Most Common Lessons</div>
          {commonLessons.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-[var(--text)]">{item.label}</span>
              <span className="text-[var(--muted)]">{item.count}</span>
            </div>
          ))}
        </Card>
        <Card className="space-y-3">
          <div className="app-caption">Most Common Wins</div>
          {commonWins.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-[var(--text)]">{item.label}</span>
              <span className="text-[var(--muted)]">{item.count}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}
