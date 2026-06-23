import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '../constants/app'
import { Icon } from '../atoms/Icon'

const iconByLabel = {
  Dashboard: 'dashboard',
  Journal: 'journal',
  History: 'history',
  Insights: 'insights',
  Achievements: 'achievements',
  About: 'about',
  Settings: 'settings',
} as const

export function Sidebar() {
  return (
    <aside className="app-sidebar hidden sticky top-0 border-r px-5 py-6 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--primary)_10%,transparent),transparent)] shadow-lg">
          <img src="/logo-1.png" alt="DayEnd Logo" className="h-full w-full object-cover" />
        </div>
        <div>
          <div className="text-base font-semibold text-[var(--text)]">DayEnd Journal</div>
          <p className="text-xs text-[var(--muted)]">Reflect. Grow. Become better.</p>
        </div>
      </div>

      <nav className="space-y-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `app-nav-link flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition ${
                isActive ? 'app-nav-link-active' : ''
              }`
            }
          >
            <Icon name={iconByLabel[item.label]} />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>


    </aside>
  )
}
