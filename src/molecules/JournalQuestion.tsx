import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'
import { Input } from '../atoms/Input'
import { Textarea } from '../atoms/Textarea'

export function JournalQuestion({
  label,
  type,
  register,
  min,
  max,
  step,
  error,
}: {
  label: string
  type: 'text' | 'textarea' | 'number'
  register: UseFormRegisterReturn
  min?: number
  max?: number
  step?: number
  error?: FieldError
}) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium text-[var(--text)]">{label}</span>
      {type === 'textarea' ? (
        <Textarea rows={4} {...register} />
      ) : (
        <Input type={type} min={min} max={max} step={step} {...register} />
      )}
      {error ? <span className="text-xs text-rose-400">{error.message}</span> : null}
    </label>
  )
}
