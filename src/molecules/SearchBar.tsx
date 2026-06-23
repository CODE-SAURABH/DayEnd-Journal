import type { ChangeEvent } from 'react'
import { Input } from '../atoms/Input'

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search entries',
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  return (
    <Input
      value={value}
      onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
      placeholder={placeholder}
    />
  )
}
