import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { Button } from '../atoms/Button'
import { Card } from '../atoms/Card'
import { Input } from '../atoms/Input'
import { usePWA } from '../pwa/usePWA'
import type { ThemeMode } from '../types/settings'
import type { UserProfile } from '../types/profile'

const ACCENT_PRESETS = [
  { label: 'Cyan', value: '#22d3ee' },
  { label: 'Purple', value: '#8b5cf6' },
  { label: 'Amber', value: '#f59e0b' },
  { label: 'Green', value: '#22c55e' },
  { label: 'Rose', value: '#f43f5e' },
]

function SectionTitle({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex items-center gap-3 pb-1">
      <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
        {children}
      </span>
      <div className="flex-1 border-t border-[var(--border)]" />
    </div>
  )
}

function SettingsRow({ label, children }: Readonly<{ label: string; children: React.ReactNode }>) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--card-muted)] px-4 py-3">
      <span className="text-sm text-[var(--text)]">{label}</span>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function Toggle({
  checked,
  onChange,
  id,
}: Readonly<{ checked: boolean; onChange: (v: boolean) => void; id: string }>) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full border transition-colors duration-200 ${
        checked
          ? 'border-[var(--primary)] bg-[var(--primary)]'
          : 'border-[var(--border)] bg-[var(--card)]'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

function ConfirmModal({
  title,
  description,
  onConfirm,
  onCancel,
}: Readonly<{
  title: string
  description: string
  onConfirm: () => void
  onCancel: () => void
}>) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 w-full cursor-default border-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
        onKeyDown={(e) => { if (e.key === 'Escape') onCancel() }}
      />
      <div className="relative z-10 w-full max-w-sm rounded-[1.4rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.4)]">
        <h3 className="text-base font-semibold text-[var(--text)]">{title}</h3>
        <p className="mt-2 text-sm text-[var(--muted)]">{description}</p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition hover:opacity-80"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-rose-600"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}

export function SettingsPanel({
  theme,
  reminderTime,
  notificationsEnabled,
  profile,
  onThemeChange,
  onReminderTimeChange,
  onToggleNotifications,
  onProfileChange,
  onExportJson,
  onExportXlsx,
  onExportPdf,
  onImportJson,
  onClearCache,
  onResetData,
  version,
  updateAvailable,
}: Readonly<{
  theme: ThemeMode
  reminderTime: string
  notificationsEnabled: boolean
  profile: UserProfile
  onThemeChange: (theme: ThemeMode) => void
  onReminderTimeChange: (value: string) => void
  onToggleNotifications: (enabled: boolean) => void
  onProfileChange: (patch: Partial<UserProfile>) => void
  onExportJson: () => void
  onExportXlsx: () => void
  onExportPdf: () => void
  onImportJson: (file: File | null) => void
  onClearCache: () => void
  onResetData: () => void
  version: string
  updateAvailable: boolean
}>) {
  const [resetModal, setResetModal] = useState(false)
  const [cacheModal, setCacheModal] = useState(false)
  const importRef = useRef<HTMLInputElement>(null)
  const { updateAvailable: pwaUpdateAvailable, applyUpdate } = usePWA()

  const avatarInitials = (profile.preferredName || profile.name || '?')
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')

  return (
    <div className="space-y-8">
      {/* ── PROFILE ── */}
      <section className="space-y-4">
        <SectionTitle>Profile</SectionTitle>

        {/* Avatar + basic identity */}
        <Card className="space-y-5">
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white shadow-lg"
              style={{ background: `linear-gradient(135deg, ${profile.avatarColor ?? '#22d3ee'}, color-mix(in srgb, ${profile.avatarColor ?? '#22d3ee'} 60%, #8b5cf6))` }}
              aria-label="Profile avatar"
            >
              {avatarInitials || '?'}
            </div>
            <div>
              <div className="text-base font-semibold text-[var(--text)]">
                {profile.preferredName || profile.name || 'Your Name'}
              </div>
              {profile.location ? (
                <div className="mt-0.5 flex items-center gap-1 text-sm text-[var(--muted)]">
                  <span>📍</span>
                  <span>{profile.location}</span>
                </div>
              ) : null}
              {profile.startDate ? (
                <div className="mt-0.5 text-xs text-[var(--faint)]">
                  Journey started {new Date(profile.startDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              ) : null}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Name</span>
              <Input
                value={profile.name}
                placeholder="Your full name"
                onChange={(e) => onProfileChange({ name: e.target.value })}
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Preferred Name</span>
              <Input
                value={profile.preferredName}
                placeholder="What should we call you?"
                onChange={(e) => onProfileChange({ preferredName: e.target.value })}
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Location</span>
              <Input
                value={profile.location}
                placeholder="City, Country"
                onChange={(e) => onProfileChange({ location: e.target.value })}
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Journey Start Date</span>
              <Input
                type="date"
                value={profile.startDate}
                onChange={(e) => onProfileChange({ startDate: e.target.value })}
              />
            </label>
            <label className="space-y-1.5 sm:col-span-2">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Short Bio</span>
              <textarea
                value={profile.bio}
                placeholder="A line about yourself…"
                rows={2}
                onChange={(e) => onProfileChange({ bio: e.target.value })}
                className="app-field w-full rounded-xl px-3 py-2.5 text-sm"
              />
            </label>
          </div>

          {/* Avatar color presets */}
          <div className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Avatar Color</span>
            <div className="flex gap-2">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  aria-label={`Set avatar color to ${preset.label}`}
                  onClick={() => onProfileChange({ avatarColor: preset.value })}
                  className={`h-7 w-7 rounded-full transition-transform hover:scale-110 ${
                    profile.avatarColor === preset.value ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[var(--card)]' : ''
                  }`}
                  style={{ background: preset.value }}
                />
              ))}
            </div>
          </div>
        </Card>
      </section>

      {/* ── APPEARANCE ── */}
      <section className="space-y-3">
        <SectionTitle>Appearance</SectionTitle>
        <Card className="space-y-3">
          <label className="space-y-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Theme</span>
            <select
              value={theme}
              onChange={(e) => onThemeChange(e.target.value as ThemeMode)}
              className="app-field w-full rounded-xl px-3 py-2.5 text-sm"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="system">System</option>
            </select>
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Accent Color</span>
            <div className="flex flex-wrap gap-2">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  aria-label={`Set accent to ${preset.label}`}
                  title={preset.label}
                  className={`flex h-8 items-center gap-2 rounded-xl border px-3 text-xs font-medium transition-all ${
                    profile.avatarColor === preset.value
                      ? 'border-[var(--primary)] text-[var(--text)]'
                      : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--primary)] hover:text-[var(--text)]'
                  }`}
                >
                  <span className="h-3 w-3 rounded-full" style={{ background: preset.value }} />
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </Card>
      </section>

      {/* ── NOTIFICATIONS ── */}
      <section className="space-y-3">
        <SectionTitle>Notifications</SectionTitle>
        <Card className="space-y-3">
          <label className="space-y-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--faint)]">Daily Reminder Time</span>
            <Input
              type="time"
              value={reminderTime}
              onChange={(e) => onReminderTimeChange(e.target.value)}
            />
          </label>
          <SettingsRow label="Browser Notifications">
            <Toggle
              id="notifications-toggle"
              checked={notificationsEnabled}
              onChange={onToggleNotifications}
            />
          </SettingsRow>
        </Card>
      </section>

      {/* ── DATA ── */}
      <section className="space-y-3">
        <SectionTitle>Data</SectionTitle>
        <Card className="space-y-4">
          <p className="text-sm text-[var(--muted)]">Export your journal in multiple formats or restore from a backup.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              id="export-json-btn"
              onClick={onExportJson}
              className="app-card-soft flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text)] transition hover:opacity-80"
            >
              <span className="text-base">📄</span> Export JSON
            </button>
            <button
              type="button"
              id="export-xlsx-btn"
              onClick={onExportXlsx}
              className="app-card-soft flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text)] transition hover:opacity-80"
            >
              <span className="text-base">📊</span> Export XLSX
            </button>
            <button
              type="button"
              id="export-pdf-btn"
              onClick={onExportPdf}
              className="app-card-soft flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text)] transition hover:opacity-80"
            >
              <span className="text-base">📑</span> Export PDF
            </button>
            <button
              type="button"
              id="import-json-btn"
              onClick={() => importRef.current?.click()}
              className="app-card-soft flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text)] transition hover:opacity-80"
            >
              <span className="text-base">📥</span> Import JSON
            </button>
            <input
              ref={importRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e: ChangeEvent<HTMLInputElement>) => onImportJson(e.target.files?.[0] ?? null)}
            />
          </div>
        </Card>
      </section>

      {/* ── APPLICATION ── */}
      <section className="space-y-3">
        <SectionTitle>Application</SectionTitle>
        <Card className="space-y-3">
          <SettingsRow label="Version">
            <div className="flex items-center gap-2">
              <span className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs font-mono text-[var(--muted)]">
                v{version}
              </span>
              {(updateAvailable || pwaUpdateAvailable) ? (
                <button
                  type="button"
                  onClick={() => {
                    void applyUpdate()
                  }}
                  className="rounded-lg border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] px-2.5 py-1 text-xs font-semibold text-[var(--text)]"
                >
                  Version {version} Available
                </button>
              ) : null}
            </div>
          </SettingsRow>
          <SettingsRow label="Clear Cache">
            <Button variant="secondary" onClick={() => setCacheModal(true)}>Clear</Button>
          </SettingsRow>
          <SettingsRow label="Reset All Data">
            <button
              type="button"
              onClick={() => setResetModal(true)}
              className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/20"
            >
              Reset
            </button>
          </SettingsRow>
        </Card>
      </section>

      {/* ── ABOUT ── */}
      <section className="space-y-3">
        <SectionTitle>About DayEnd</SectionTitle>
        <Card className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-lg">
              🌙
            </div>
            <div>
              <div className="text-sm font-semibold text-[var(--text)]">DayEnd Journal</div>
              <div className="text-xs text-[var(--muted)]">Reflect. Grow. Become better.</div>
            </div>
          </div>
          <p className="text-sm text-[var(--muted)]">
            A personal journaling app designed to help you reflect on your day, build consistency,
            and grow with intention. All your data stays on your device.
          </p>
          <div className="flex gap-2 text-xs text-[var(--faint)]">
            <span>🔒 Private by design</span>
            <span>·</span>
            <span>📵 No tracking</span>
            <span>·</span>
            <span>💾 Works offline</span>
          </div>
        </Card>
      </section>

      {/* Modals */}
      {cacheModal && (
        <ConfirmModal
          title="Clear Cache?"
          description="This will clear temporary data. Your journal entries will not be affected."
          onConfirm={() => { onClearCache(); setCacheModal(false) }}
          onCancel={() => setCacheModal(false)}
        />
      )}
      {resetModal && (
        <ConfirmModal
          title="Reset All Data?"
          description="This permanently deletes all your journal entries, settings, and profile. This action cannot be undone."
          onConfirm={() => { onResetData(); setResetModal(false) }}
          onCancel={() => setResetModal(false)}
        />
      )}
    </div>
  )
}
