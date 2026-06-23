import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { AppProviders } from './providers/AppProviders'
import { useAppBootstrap } from './hooks/useAppBootstrap'

function App() {
  useAppBootstrap()

  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  )
}

export default App
