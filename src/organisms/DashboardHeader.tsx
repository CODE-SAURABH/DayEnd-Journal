import { Avatar } from '../atoms/Avatar'
import { Badge } from '../atoms/Badge'
import { useProfileStore } from '../stores/profileStore'
import { formatLongDate } from '../utils/date'

export function DashboardHeader({
  levelName,
  streak,
  today,
}: {
  levelName: string
  streak: number
  today: string
}) {
  const profile = useProfileStore()
  const name = profile.preferredName || profile.name || 'Friend'
  const firstName = name.split(' ')[0]
  
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-2">
        <div className="app-title">Dashboard</div>
        <h1 className="app-display">{greeting}, {firstName}</h1>
        <p className="app-body">{formatLongDate(today)}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Badge>{levelName}</Badge>
        <Badge className="app-pill-secondary">{streak} day streak</Badge>
        <Avatar label={name} color={profile.avatarColor} />
      </div>
    </header>
  )
}
