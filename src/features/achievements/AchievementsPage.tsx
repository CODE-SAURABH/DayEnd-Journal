import { Card } from '../../atoms/Card'
import { AchievementGrid } from '../../organisms/AchievementGrid'
import { useAchievementStore } from '../../stores/achievementStore'

export function AchievementsPage() {
  const achievements = useAchievementStore((state) => state.items)
  const unlocked = achievements.filter((item) => item.unlocked)
  const locked = achievements.filter((item) => !item.unlocked)

  return (
    <div className="space-y-6">
      <div>
        <div className="app-title">Achievements</div>
        <h1 className="app-display">Progress tracking</h1>
      </div>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold text-[var(--text)]">Unlocked</h2>
        {unlocked.length === 0 ? (
          <p className="app-body">No achievements unlocked yet.</p>
        ) : (
          <AchievementGrid items={unlocked} />
        )}
      </Card>

      <Card className="space-y-4">
        <h2 className="text-lg font-semibold text-[var(--text)]">Locked</h2>
        {locked.length === 0 ? (
          <p className="app-body">Everything is unlocked.</p>
        ) : (
          <AchievementGrid items={locked} />
        )}
      </Card>
    </div>
  )
}
