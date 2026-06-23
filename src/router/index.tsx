import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from '../app/AppShell'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import('../features/dashboard/DashboardPage')).DashboardPage,
        }),
      },
      {
        path: 'journal',
        lazy: async () => ({
          Component: (await import('../features/journal/JournalPage')).JournalPage,
        }),
      },
      {
        path: 'history',
        lazy: async () => ({
          Component: (await import('../features/history/HistoryPage')).HistoryPage,
        }),
      },
      {
        path: 'insights',
        lazy: async () => ({
          Component: (await import('../features/insights/InsightsPage')).InsightsPage,
        }),
      },
      {
        path: 'achievements',
        lazy: async () => ({
          Component: (await import('../features/achievements/AchievementsPage'))
            .AchievementsPage,
        }),
      },
      {
        path: 'about',
        lazy: async () => ({
          Component: (await import('../features/about/AboutPage')).AboutPage,
        }),
      },
      {
        path: 'settings',
        lazy: async () => ({
          Component: (await import('../features/settings/SettingsPage')).SettingsPage,
        }),
      },
    ],
  },
])
