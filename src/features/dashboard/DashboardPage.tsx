import { Card } from '../../atoms/Card'
import { Badge } from '../../atoms/Badge'
import { InstallAppCard } from '../../components/InstallAppCard'
import { DashboardHeader } from '../../organisms/DashboardHeader'
import { StatCard } from '../../molecules/StatCard'
import { TreeCard } from '../../molecules/TreeCard'
import { ProgressCard } from '../../molecules/ProgressCard'
import { useDashboardData } from '../../hooks/useDashboardData'
import { formatLongDate, getWeekKey } from '../../utils/date'

export function DashboardPage() {
  const {
    today,
    consistency,
    streak,
    tree,
    xp,
    latestAchievement,
    weeklyStatus,
    recentEntries,
  } = useDashboardData()

  const isSunday = new Date().getDay() === 0

  return (
    <div className="space-y-5">
      <DashboardHeader levelName={xp.level.name} streak={streak} today={today} />
      <InstallAppCard />

      {/* XP Progress */}
      <div className="w-full">
        <ProgressCard
          label="XP Progress"
          title={`Level ${xp.level.level} · ${xp.level.name}`}
          value={`${xp.totalXp} XP`}
          progress={xp.progressToNext}
          meta={
            xp.nextLevel
              ? `${xp.nextLevel.minXp - xp.totalXp} XP to ${xp.nextLevel.name}`
              : 'Top level reached'
          }
        />
       
      </div>

      {/* Stat cards — 1-col on sm, 3-col on md */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
       
        <StatCard
          label="Consistency"
          value={`${consistency}%`}
          meta="Last 90 days"
        />
        <StatCard label="Streak" value={`${streak}d`} meta="Current run" />
        <TreeCard
          stage={tree.stage}
          progress={Math.min(100, ((tree.index + 1) / 6) * 100)}
          detail={`${recentEntries.length} entries supporting growth`}
        />
      </div>

      {/* Achievement + Weekly Reflection */}
      <div className={`grid gap-4 ${isSunday ? 'sm:grid-cols-2' : ''}`}>
        <Card className="space-y-3">
          <div className="app-caption">Recent Achievement</div>
          <h2 className="text-lg font-semibold text-[var(--text)]">
            {latestAchievement?.title ?? 'No unlock yet'}
          </h2>
          <p className="app-body">
            {latestAchievement?.description ?? 'Complete your first entry to unlock achievements.'}
          </p>
        </Card>
        {isSunday && (
          <Card className="space-y-3">
            <div className="app-caption">Weekly Reflection</div>
            <h2 className="text-lg font-semibold text-[var(--text)]">
              {weeklyStatus ? 'Completed for this week' : 'Pending this week'}
            </h2>
            <p className="app-body">
              {weeklyStatus
                ? `Updated for the week of ${formatLongDate(getWeekKey(today))}`
                : 'Capture your weekly review from the Journal page.'}
            </p>
          </Card>
        )}
      </div>

      {/* Recent Entries */}
      <Card className="space-y-4">
        <div>
          <div className="app-caption">Recent Entries</div>
          <h2 className="mt-1 text-lg font-semibold text-[var(--text)]">Latest saved reflections</h2>
        </div>
        {recentEntries.length === 0 ? (
          <p className="app-body">No entries yet. Your saved reflections will appear here.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {recentEntries.map((entry) => (
              <div key={entry.date} className="app-card-soft rounded-2xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-[var(--text)]">{entry.label}</div>
                    <div className="mt-1 text-sm text-[var(--muted)]">{entry.values.dayWord}</div>
                  </div>
                  <Badge>Mood {entry.values.moodScore}/10</Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)] line-clamp-2">
                  {entry.values.biggestWin}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
