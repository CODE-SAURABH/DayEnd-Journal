import { AchievementCard } from '../molecules/AchievementCard'
import type { AchievementProgress } from '../types/achievement'

export function AchievementGrid({ items }: { items: AchievementProgress[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((achievement) => (
        <AchievementCard key={achievement.id} achievement={achievement} />
      ))}
    </div>
  )
}
