import { Card } from '../atoms/Card'
import { Badge } from '../atoms/Badge'

export function JournalStatusCard({
  complete,
  dateLabel,
}: {
  complete: boolean
  dateLabel: string
}) {
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="app-caption">Journal Status</div>
          <div className="mt-1 text-lg font-semibold text-[var(--text)]">
            {complete ? 'Completed today' : 'Ready for tonight'}
          </div>
        </div>
        <Badge className={complete ? '' : 'app-pill-secondary'}>{complete ? 'Saved' : 'Open'}</Badge>
      </div>
      <p className="app-body">{dateLabel}</p>
    </Card>
  )
}
