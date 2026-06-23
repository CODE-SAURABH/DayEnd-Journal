import { useState } from 'react'
import { Button } from '../atoms/Button'
import { Card } from '../atoms/Card'
import { usePWA } from '../pwa/usePWA'

export function InstallAppCard() {
  const { canInstall, isInstalled, showInstallButton, install, browserName, installHint } = usePWA()
  const [showHelp, setShowHelp] = useState(false)

  if (isInstalled) {
    return (
      <Card className="space-y-3">
        <div className="app-caption">Download App</div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text)]">DayEnd Journal is installed</h2>
            <p className="app-body">It can launch like a native app and keep working offline.</p>
          </div>
          <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-300">
            Installed
          </div>
        </div>
      </Card>
    )
  }

  if (!showInstallButton && !canInstall) {
    return null
  }

  return (
    <Card className="space-y-4">
      <div className="app-caption">Download App</div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[var(--text)]">Install DayEnd Journal</h2>
          <p className="app-body">
            Add it to your home screen or desktop for a faster, native-feeling journaling flow.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => {
              if (!canInstall) {
                setShowHelp(true)
                return
              }

              void install()
            }}
          >
            {showInstallButton ? '📱 Install DayEnd Journal' : '✅ Installed'}
          </Button>
        </div>
      </div>
      {showHelp && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-muted)] px-4 py-3 text-sm text-[var(--muted)]">
          <div className="font-medium text-[var(--text)]">{browserName} install help</div>
          <div className="mt-1">{installHint}</div>
        </div>
      )}
    </Card>
  )
}
