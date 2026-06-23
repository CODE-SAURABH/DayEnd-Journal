import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Icon } from '../atoms/Icon'

const PRIMARY_NAV = [
  { label: 'Dashboard', to: '/', icon: 'dashboard' },
  { label: 'Journal', to: '/journal', icon: 'journal' },
  { label: 'History', to: '/history', icon: 'history' },
  { label: 'Insights', to: '/insights', icon: 'insights' },
] as const

const MORE_ITEMS = [
  { label: 'Achievements', to: '/achievements', icon: 'achievements' },
  { label: 'About', to: '/about', icon: 'about' },
  { label: 'Settings', to: '/settings', icon: 'settings' },
] as const

export function BottomNavigation() {
  const [sheetOpen, setSheetOpen] = useState(false)
  const sheetRef = useRef<HTMLElement>(null)
  const location = useLocation()

  // Close sheet when route changes
  useEffect(() => {
    setSheetOpen(false)
  }, [location.pathname])

  // Close sheet on outside click or Escape key
  useEffect(() => {
    if (!sheetOpen) return
    function onMouseDown(e: MouseEvent) {
      if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
        setSheetOpen(false)
      }
    }
    function onKeyboard(e: KeyboardEvent) {
      if (e.key === 'Escape') setSheetOpen(false)
    }
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyboard)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyboard)
    }
  }, [sheetOpen])

  const isMoreActive = MORE_ITEMS.some((item) => {
    const p = location.pathname
    return p === item.to || p.startsWith(item.to + '/')
  })

  const sheetClass = `fixed inset-x-0 z-40 mx-3 rounded-[1.4rem] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[0_-8px_40px_rgba(0,0,0,0.28)] transition-all duration-300 lg:hidden ${
    sheetOpen
      ? 'translate-y-0 opacity-100 pointer-events-auto'
      : 'pointer-events-none translate-y-4 opacity-0'
  }`

  return (
    <>
      {/* Backdrop — keyboard-accessible button */}
      <button
        type="button"
        aria-label="Close navigation sheet"
        tabIndex={sheetOpen ? 0 : -1}
        className={`fixed inset-0 z-30 w-full cursor-default border-0 transition-all duration-300 lg:hidden ${
          sheetOpen
            ? 'pointer-events-auto bg-black/50 backdrop-blur-sm'
            : 'pointer-events-none bg-transparent'
        }`}
        onClick={() => setSheetOpen(false)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSheetOpen(false) }}
      />

      {/* More sheet */}
      <section
        ref={sheetRef}
        id="more-sheet"
        aria-label="More navigation options"
        aria-hidden={!sheetOpen}
        className={sheetClass}
        style={{ bottom: 'calc(76px + env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="mb-2 px-1 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
          More
        </div>
        <div className="flex flex-col gap-1">
          {MORE_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] text-[var(--text)]'
                    : 'text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--card)_80%,transparent)] hover:text-[var(--text)]'
                }`
              }
            >
              <Icon name={item.icon} className="h-5 w-5 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </section>

      {/* Bottom navigation bar */}
      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-30 lg:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="app-bottom-nav mx-3 mb-3 grid grid-cols-5 gap-1 rounded-[1.4rem] border border-[var(--border)] bg-[var(--nav)] p-1.5 backdrop-blur-xl">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2.5 text-[10px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'app-nav-link-active text-[var(--text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    name={item.icon}
                    className={`h-5 w-5 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`}
                  />
                  <span className={`transition-colors duration-200 ${isActive ? 'text-[var(--primary)]' : ''}`}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}

          {/* More tab */}
          <button
            type="button"
            aria-label="More navigation options"
            aria-expanded={sheetOpen}
            aria-controls="more-sheet"
            onClick={() => setSheetOpen((p) => !p)}
            className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2.5 text-[10px] font-medium transition-all duration-200 ${
              isMoreActive || sheetOpen
                ? 'app-nav-link-active text-[var(--text)]'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="5" cy="12" r="1.5" />
              <circle cx="12" cy="12" r="1.5" />
              <circle cx="19" cy="12" r="1.5" />
            </svg>
            <span className={isMoreActive || sheetOpen ? 'text-[var(--primary)]' : ''}>More</span>
          </button>
        </div>
      </nav>
    </>
  )
}
