import {
  createContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

interface PWAContextValue {
  canInstall: boolean
  isInstalled: boolean
  showInstallButton: boolean
  isIos: boolean
  browserName: string
  installHint: string
  updateAvailable: boolean
  offlineReady: boolean
  install: () => Promise<void>
  applyUpdate: () => Promise<void>
  dismissUpdate: () => void
}

const PWAContext = createContext<PWAContextValue | null>(null)

function detectInstalled() {
  if (typeof window === 'undefined') {
    return false
  }

  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    (typeof navigator !== 'undefined' && 'standalone' in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  )
}

function detectBrowserName(userAgent: string) {
  if (/edg\//.test(userAgent)) return 'Edge'
  if (/opr\//.test(userAgent) || /opera/.test(userAgent)) return 'Opera'
  if (/firefox\//.test(userAgent)) return 'Firefox'
  if (/samsungbrowser\//.test(userAgent)) return 'Samsung Internet'
  if (/chrome\//.test(userAgent) && !/edg\//.test(userAgent) && !/opr\//.test(userAgent)) {
    return 'Chrome'
  }
  if (/safari\//.test(userAgent) && !/chrome\//.test(userAgent) && !/chromium\//.test(userAgent)) {
    return 'Safari'
  }

  return 'Browser'
}

function buildInstallHint(browserName: string, isIos: boolean) {
  if (isIos) {
    return 'Open this site in Safari, tap Share, then choose Add to Home Screen.'
  }

  switch (browserName) {
    case 'Chrome':
      return 'Open the Chrome menu or the install icon in the address bar, then choose Install DayEnd Journal.'
    case 'Edge':
      return 'Open the Edge menu or the app icon in the address bar, then choose Apps > Install this site as an app.'
    case 'Opera':
      return 'Use Opera’s install or app option from the address bar or browser menu if available.'
    case 'Samsung Internet':
      return 'Open the browser menu and choose Add page to, then Home screen.'
    case 'Safari':
      return 'On macOS Safari, install prompts are limited. For the best desktop app install experience, use Chrome or Edge.'
    case 'Firefox':
      return 'Firefox desktop does not offer the same install-as-app flow. For a native desktop install, open DayEnd Journal in Chrome or Edge.'
    default:
      return 'If this browser does not show an install prompt, use its site or app menu. Chrome and Edge provide the best desktop install support.'
  }
}

export function PWAProvider({ children }: PropsWithChildren) {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(detectInstalled)
  const [isIos, setIsIos] = useState(false)
  const [browserName, setBrowserName] = useState('Browser')
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady],
    updateServiceWorker,
  } = useRegisterSW()

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase()
    const nextIsIos = /iphone|ipad|ipod/.test(userAgent)
    setIsIos(nextIsIos)
    setBrowserName(detectBrowserName(userAgent))
    setIsInstalled(detectInstalled())

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as BeforeInstallPromptEvent)
    }

    const handleInstalled = () => {
      setInstallPrompt(null)
      setIsInstalled(true)
    }

    const mediaQuery = window.matchMedia('(display-mode: standalone)')
    const handleDisplayMode = () => setIsInstalled(detectInstalled())

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleInstalled)
    mediaQuery.addEventListener('change', handleDisplayMode)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleInstalled)
      mediaQuery.removeEventListener('change', handleDisplayMode)
    }
  }, [])

  const value = useMemo<PWAContextValue>(
    () => ({
      canInstall: Boolean(installPrompt) || isIos,
      isInstalled,
      showInstallButton: !isInstalled,
      isIos,
      browserName,
      installHint: buildInstallHint(browserName, isIos),
      updateAvailable: needRefresh,
      offlineReady,
      install: async () => {
        if (!installPrompt) {
          return
        }

        await installPrompt.prompt()
        const choice = await installPrompt.userChoice
        if (choice.outcome !== 'dismissed') {
          setInstallPrompt(null)
        }
      },
      applyUpdate: async () => {
        await updateServiceWorker(true)
      },
      dismissUpdate: () => setNeedRefresh(false),
    }),
    [browserName, installPrompt, isInstalled, isIos, needRefresh, offlineReady, setNeedRefresh, updateServiceWorker],
  )

  return <PWAContext.Provider value={value}>{children}</PWAContext.Provider>
}

export { PWAContext }
