import clsx from 'clsx'

const iconMap = {
  dashboard: (
    <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z" />
  ),
  journal: (
    <>
      <path d="M7 4h9a2 2 0 0 1 2 2v14a15 15 0 0 0-6-1.2A15 15 0 0 0 6 20V5a1 1 0 0 1 1-1Z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  history: (
    <>
      <path d="M4 12a8 8 0 1 0 2.4-5.7" />
      <path d="M4 4v4h4M12 8v5l3 2" />
    </>
  ),
  insights: (
    <>
      <path d="M5 19V9M12 19V5M19 19v-8" />
      <path d="M3 19h18" />
    </>
  ),
  achievements: (
    <>
      <path d="M8 5h8v3a4 4 0 0 1-8 0z" />
      <path d="M7 8H5a2 2 0 0 1-2-2V5h5M17 8h2a2 2 0 0 0 2-2V5h-5M12 12v5M9 21h6" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 10v6M12 7h.01" />
    </>
  ),
  settings: (
    <>
      <path d="m12 3 1.3 2.6 2.9.4-2.1 2 0.5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4Z" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 15.5V21M12 3v2.5M15.5 12H21M3 12h5.5M17.3 17.3 20 20M4 4l2.7 2.7M17.3 6.7 20 4M4 20l2.7-2.7" />
    </>
  ),
  streak: <path d="M12 3c1 3-1 4.5-1 6.5S13 12 13 14a3 3 0 0 1-6 0c0-3 2-4.5 2-6.5S8 4 12 3Z" />,
  growth: (
    <>
      <path d="M12 21v-6" />
      <path d="M12 15c-2.5 0-4-1.5-4-4 2.5 0 4 1.5 4 4ZM12 13c0-3 1.8-5 5-5 0 3-1.8 5-5 5ZM12 10c-1.7 0-3-1.3-3-3 1.7 0 3 1.3 3 3Z" />
    </>
  ),
  reminder: (
    <>
      <path d="M8 20h8M10 20a2 2 0 0 0 4 0M6 16h12l-1.2-1.5A5 5 0 0 1 15.5 11V9a3.5 3.5 0 1 0-7 0v2a5 5 0 0 1-1.3 3.5z" />
    </>
  ),
}

export function Icon({
  name,
  className,
}: {
  name: keyof typeof iconMap
  className?: string
}) {
  return (
    <span
      className={clsx(
        'inline-flex h-9 w-9 items-center justify-center rounded-xl border',
        'border-[var(--border)] bg-[color-mix(in_srgb,var(--card)_92%,transparent)] text-[var(--text)]',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[18px] w-[18px]"
      >
        {iconMap[name]}
      </svg>
    </span>
  )
}
