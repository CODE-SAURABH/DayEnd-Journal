import clsx from 'clsx'
import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

export function Button({
  children,
  className,
  variant = 'primary',
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50',
        {
          'text-slate-950 shadow-sm hover:opacity-95': variant === 'primary',
          'app-card-soft hover:opacity-95': variant === 'secondary',
          'hover:opacity-95': variant === 'ghost',
          'bg-rose-500 text-white hover:bg-rose-400': variant === 'danger',
        },
        variant === 'primary' && 'bg-[var(--primary)]',
        {
          'text-[var(--text)]':
            variant === 'secondary',
          'text-[var(--muted)] hover:bg-[color-mix(in_srgb,var(--card)_92%,transparent)]': variant === 'ghost',
        },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
