import type { FormEvent } from 'react'
import { useState } from 'react'
import { useProfileStore } from '../../stores/profileStore'
import { useSettingsStore } from '../../stores/settingsStore'
import { Button } from '../../atoms/Button'
import { Input } from '../../atoms/Input'
import { Card } from '../../atoms/Card'
import type { ThemeMode } from '../../types/settings'

export function OnboardingPage() {
  const profile = useProfileStore()
  const updateProfile = useProfileStore((state) => state.update)
  const reminderTime = useSettingsStore((state) => state.reminderTime)
  const theme = useSettingsStore((state) => state.theme)
  const setReminderTime = useSettingsStore((state) => state.setReminderTime)
  const setTheme = useSettingsStore((state) => state.setTheme)

  const [name, setName] = useState(profile.name || '')
  const [preferredName, setPreferredName] = useState(profile.preferredName || '')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!name.trim()) return

    updateProfile({
      name: name.trim(),
      preferredName: preferredName.trim() || name.trim(),
      startDate: new Date().toISOString().slice(0, 10),
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-[1.4rem] border border-[var(--border-strong)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--primary)_15%,transparent),transparent)] shadow-2xl">
            <img src="/logo-1.png" alt="DayEnd Logo" className="h-full w-full object-cover" />
          </div>
          <h1 className="app-display mb-2">Welcome to DayEnd</h1>
          <p className="app-body">Let&apos;s get everything set up for your daily reflections.</p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[var(--text)]">Full Name</span>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Jane Doe"
                autoFocus
                required
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[var(--text)]">Preferred Name (Optional)</span>
              <Input
                value={preferredName}
                onChange={(e) => setPreferredName(e.target.value)}
                placeholder="What should we call you?"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[var(--text)]">Daily Reminder Time</span>
              <Input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[var(--text)]">Theme Preference</span>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as ThemeMode)}
                className="app-field w-full rounded-xl px-3 py-2.5 text-sm"
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="system">System</option>
              </select>
            </label>
            
            <div className="pt-2">
              <Button type="submit" className="w-full" disabled={!name.trim()}>
                Start Journaling
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
