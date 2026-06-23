import { Link } from 'react-router-dom'
import { Icon } from '../atoms/Icon'

export function QuickActionCard({
  to,
  icon,
  title,
  subtitle,
}: {
  to: string
  icon: 'journal' | 'history' | 'insights' | 'achievements'
  title: string
  subtitle: string
}) {
  return (
    <Link
      to={to}
      className="app-card-soft flex items-center gap-3 rounded-2xl p-4 transition hover:translate-y-[-1px]"
    >
      <Icon name={icon} />
      <div>
        <div className="text-sm font-semibold text-[var(--text)]">{title}</div>
        <div className="mt-1 text-xs text-[var(--muted)]">{subtitle}</div>
      </div>
    </Link>
  )
}
