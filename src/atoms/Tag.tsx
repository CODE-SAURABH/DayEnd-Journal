import type { PropsWithChildren } from 'react'

export function Tag({ children }: PropsWithChildren) {
  return (
    <span className="app-pill inline-flex items-center rounded-lg px-2 py-1 text-xs">
      {children}
    </span>
  )
}
