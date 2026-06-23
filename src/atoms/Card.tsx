import clsx from 'clsx'
import type { HTMLAttributes, PropsWithChildren } from 'react'

export function Card({
  children,
  className,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={clsx(
        'app-card rounded-[1.4rem] p-5 backdrop-blur',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
