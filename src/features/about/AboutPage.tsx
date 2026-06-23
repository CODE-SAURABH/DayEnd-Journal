import { Card } from '../../atoms/Card'

const sections = [
  {
    title: 'How XP Works',
    body:
      'Daily journal entries award 10 XP. Weekly reflections award 100 XP. Longer streaks, low screen-time runs, and entries finished before your reminder add bonus XP.',
  },
  {
    title: 'How Levels Work',
    body:
      'Levels are threshold based, from Observer through Sage. XP never decreases while your saved journal history remains intact.',
  },
  {
    title: 'How Tree Growth Works',
    body:
      'Tree stage is based on total journal entries plus your consistency across the last 90 days, so a single missed day does not erase long-term progress.',
  },
  {
    title: 'How Achievements Work',
    body:
      'Achievements unlock from real application data: total entries, streaks, tree stage, and low screen-time days.',
  },
  {
    title: 'Privacy',
    body:
      'All application data is stored locally in your browser through a storage abstraction layer. There is no backend, no account, and no external API.',
  },
  {
    title: 'Philosophy',
    body:
      'Progress over perfection. The app is designed to make nightly reflection repeatable, searchable, and useful over time.',
  },
]

export function AboutPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="app-title">About</div>
        <h1 className="app-display">How DayEnd Journal works</h1>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {sections.map((section) => (
          <Card key={section.title} className="space-y-3">
            <h2 className="text-lg font-semibold text-[var(--text)]">{section.title}</h2>
            <p className="text-sm text-[var(--muted)]">{section.body}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
