import clsx from 'clsx'
import type { TextareaHTMLAttributes } from 'react'

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={clsx(
        'app-field w-full rounded-xl px-3 py-2.5 text-sm focus:outline-none',
        className,
      )}
      {...props}
    />
  )
}
