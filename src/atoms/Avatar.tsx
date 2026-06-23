export function Avatar({ label, color }: { label: string; color?: string }) {
  const initials = label
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const background = color
    ? `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color} 60%, #8b5cf6))`
    : 'linear-gradient(to bottom right, var(--primary), var(--secondary))'

  return (
    <span
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white shadow-sm"
      style={{ background }}
    >
      {initials}
    </span>
  )
}
