import clsx from 'clsx'

export function ProgressBar({
  value,
  className,
}: {
  value: number
  className?: string
}) {
  return (
    <div
      className={clsx(
        'h-2.5 w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--muted)_18%,transparent)]',
        className,
      )}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] via-sky-400 to-[var(--secondary)]"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  )
}
