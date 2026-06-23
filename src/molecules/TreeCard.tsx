import { Card } from '../atoms/Card'
import { ProgressBar } from '../atoms/ProgressBar'

export function TreeCard({
  stage,
  progress,
  detail,
}: {
  stage: string
  progress: number
  detail: string
}) {
  return (
    <Card className="space-y-4">
      <div className="app-caption">Growth Tree</div>
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400/18 to-lime-300/10 text-2xl shadow-sm">
          🌳
        </div>
        <div>
          <div className="text-xl font-semibold text-[var(--text)]">{stage}</div>
          <div className="text-sm text-[var(--muted)]">{detail}</div>
        </div>
      </div>
      <ProgressBar value={progress} />
    </Card>
  )
}
