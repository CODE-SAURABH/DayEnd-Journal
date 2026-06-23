import { memo } from 'react'
import { Card } from '../atoms/Card'
import { ProgressBar } from '../atoms/ProgressBar'

export const StatCard = memo(function StatCard({
  label,
  value,
  meta,
  progress,
}: {
  label: string
  value: string
  meta?: string
  progress?: number
}) {
  return (
    <Card className="space-y-3">
      <div className="app-caption">{label}</div>
      <div className="text-2xl font-semibold text-[var(--text)]">{value}</div>
      {meta ? <div className="text-sm text-[var(--muted)]">{meta}</div> : null}
      {typeof progress === 'number' ? <ProgressBar value={progress} /> : null}
    </Card>
  )
})
