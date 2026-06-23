import type { PropsWithChildren } from 'react'
import { Card } from '../atoms/Card'

export function ChartCard({
  title,
  subtitle,
  children,
}: PropsWithChildren<{ title: string; subtitle?: string }>) {
  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-[var(--text)]">{title}</h2>
        {subtitle ? <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p> : null}
      </div>
      {children}
    </Card>
  )
}
