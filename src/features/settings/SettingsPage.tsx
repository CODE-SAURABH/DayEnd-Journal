import { APP_VERSION } from '../../constants/app'
import { InstallAppCard } from '../../components/InstallAppCard'
import { exportService } from '../../services/exportService'
import { clearAppStorage } from '../../storage/localStorage'
import { useJournalStore } from '../../stores/journalStore'
import { useAchievementStore } from '../../stores/achievementStore'
import { useProfileStore } from '../../stores/profileStore'
import { useSettingsStore } from '../../stores/settingsStore'
import { useXPStore } from '../../stores/xpStore'
import { SettingsPanel } from '../../organisms/SettingsPanel'
import type { ExportPayload } from '../../types/appData'
import type { AppSettings } from '../../types/settings'

function buildPayload(settings: AppSettings): ExportPayload {
  const { entries, weeklyReflections, drafts } = useJournalStore.getState()
  const profile = useProfileStore.getState()
  const xp = useXPStore.getState().snapshot
  const achievements = useAchievementStore.getState().items
  return {
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    journalEntries: entries,
    weeklyReflections,
    settings,
    profile,
    drafts,
    xp,
    achievements,
  }
}

function clearAppCache() {
  if ('caches' in globalThis) {
    void caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
  }
}

function resetAllData() {
  clearAppStorage()
  globalThis.location.reload()
}

export function SettingsPage() {
  const theme = useSettingsStore((state) => state.theme)
  const reminderTime = useSettingsStore((state) => state.reminderTime)
  const notificationsEnabled = useSettingsStore((state) => state.notificationsEnabled)
  const setTheme = useSettingsStore((state) => state.setTheme)
  const setReminderTime = useSettingsStore((state) => state.setReminderTime)
  const setNotificationsEnabled = useSettingsStore((state) => state.setNotificationsEnabled)
  const importSettings = useSettingsStore((state) => state.importSettings)
  const importData = useJournalStore((state) => state.importData)
  const importProfile = useProfileStore((state) => state.importProfile)
  const profile = useProfileStore()
  const updateProfile = useProfileStore((state) => state.update)
  const updateAvailable = false

  const settings = { theme, reminderTime, notificationsEnabled }

  return (
    <div className="space-y-6">
      <div>
        <div className="app-title">Settings</div>
        <h1 className="app-display">Preferences and data</h1>
      </div>

      <InstallAppCard />

      <SettingsPanel
        theme={theme}
        reminderTime={reminderTime}
        notificationsEnabled={notificationsEnabled}
        profile={profile}
        onThemeChange={setTheme}
        onReminderTimeChange={setReminderTime}
        onToggleNotifications={(enabled) => {
          void setNotificationsEnabled(enabled)
        }}
        onProfileChange={updateProfile}
        onExportJson={() => exportService.exportJson(buildPayload(settings))}
        onExportXlsx={() => exportService.exportXlsx(buildPayload(settings))}
        onExportPdf={() => exportService.exportPdf(buildPayload(settings))}
        onImportJson={(file) => {
          if (!file) return
          file
            .text()
            .then((content) => JSON.parse(content) as ExportPayload)
            .then((payload) => {
              importData(payload.journalEntries, payload.weeklyReflections, payload.drafts ?? [])
              importSettings(payload.settings)
              if (payload.profile) {
                importProfile(payload.profile)
              }
            })
            .catch(() => undefined)
        }}
        onClearCache={clearAppCache}
        onResetData={resetAllData}
        version={APP_VERSION}
        updateAvailable={updateAvailable}
      />
    </div>
  )
}
