import { Outlet } from 'react-router-dom'
import { UpdateBanner } from '../components/UpdateBanner'
import { BottomNavigation } from '../organisms/BottomNavigation'
import { Sidebar } from '../organisms/Sidebar'
import { useProfileStore } from '../stores/profileStore'
import { OnboardingPage } from '../features/onboarding/OnboardingPage'

export function AppShell() {
  const profile = useProfileStore()

  if (!profile.name) {
    return <OnboardingPage />
  }

  return (
    <div className="app-shell">
      <div className="mx-auto grid min-h-screen max-w-[1500px] grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar />

        <main
          className="min-w-0 lg:pb-10"
          style={{
            paddingBottom: 'calc(88px + env(safe-area-inset-bottom, 0px))',
          }}
        >
          <div className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">
            <UpdateBanner />
            <Outlet />
          </div>
        </main>
      </div>

      <BottomNavigation />
    </div>
  )
}
