import { Card } from '../atoms/Card'
import { ProgressBar } from '../atoms/ProgressBar'

export function ProgressCard({
  label,
  title,
  value,
  progress,
  meta,
}: {
  label: string
  title: string
  value: string
  progress: number
  meta?: string
}) {
  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="app-caption">{label}</div>
          <h2 className="mt-1 text-xl font-semibold text-[var(--text)]">{title}</h2>
        </div>
        <div className="text-right text-sm font-medium text-[var(--text)]">{value}</div>
      </div>
      <ProgressBar value={progress} />
      {meta ? <p className="app-body">{meta}</p> : null}
    </Card>
  )
}
