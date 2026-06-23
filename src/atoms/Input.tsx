import clsx from 'clsx'
import type { InputHTMLAttributes } from 'react'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={clsx(
        'app-field w-full rounded-xl px-3 py-2.5 text-sm focus:outline-none',
        className,
      )}
      {...props}
    />
  )
}
