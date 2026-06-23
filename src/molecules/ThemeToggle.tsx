import { Button } from '../atoms/Button'
import type { ThemeMode } from '../types/settings'

const cycle: ThemeMode[] = ['dark', 'light', 'system']

export function ThemeToggle({
  theme,
  onChange,
}: {
  theme: ThemeMode
  onChange: (next: ThemeMode) => void
}) {
  const next = cycle[(cycle.indexOf(theme) + 1) % cycle.length]

  return (
    <Button variant="secondary" onClick={() => onChange(next)} className="gap-2">
      <span>Theme</span>
      <span className="app-pill rounded-full px-2 py-0.5 text-[10px]">{theme}</span>
    </Button>
  )
}
