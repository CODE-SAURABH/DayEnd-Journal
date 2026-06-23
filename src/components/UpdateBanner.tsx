import { APP_VERSION } from '../constants/app'
import { usePWA } from '../pwa/usePWA'

export function UpdateBanner() {
  const { updateAvailable, applyUpdate, dismissUpdate } = usePWA()

  if (!updateAvailable) {
    return null
  }

  return (
    <div className="sticky top-3 z-40 mb-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--surface)_96%,transparent)] px-4 py-3 shadow-[0_16px_44px_rgba(2,6,23,0.28)] backdrop-blur">
        <div>
          <div className="text-sm font-semibold text-[var(--text)]">New version available</div>
          <div className="text-sm text-[var(--muted)]">Version {APP_VERSION} update is ready to install.</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={dismissUpdate}
            className="rounded-xl border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
          >
            Later
          </button>
          <button
            type="button"
            onClick={() => {
              void applyUpdate()
            }}
            className="rounded-xl bg-[var(--primary)] px-3 py-2 text-sm font-semibold text-slate-950 transition hover:opacity-95"
          >
            Update Now
          </button>
        </div>
      </div>
    </div>
  )
}
