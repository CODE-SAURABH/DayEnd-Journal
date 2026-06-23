import { Badge } from '../atoms/Badge'
import { Card } from '../atoms/Card'
import { ProgressBar } from '../atoms/ProgressBar'
import type { AchievementProgress } from '../types/achievement'

export function AchievementCard({ achievement }: { achievement: AchievementProgress }) {
  const progress = Math.min(100, Math.round((achievement.current / achievement.target) * 100))

  return (
    <Card className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--text)]">{achievement.title}</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{achievement.description}</p>
        </div>
        <Badge className={achievement.unlocked ? '' : 'app-pill-secondary text-[var(--muted)]'}>
          {achievement.unlocked ? 'Unlocked' : 'Locked'}
        </Badge>
      </div>
      <ProgressBar value={progress} />
      <div className="text-sm text-[var(--muted)]">
        {achievement.current} / {achievement.target}
      </div>
    </Card>
  )
}
