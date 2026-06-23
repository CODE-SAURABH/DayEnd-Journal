import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useRef } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { JOURNAL_QUESTIONS } from '../constants/app'
import { Button } from '../atoms/Button'
import { Card } from '../atoms/Card'
import { ProgressBar } from '../atoms/ProgressBar'
import { JournalQuestion } from '../molecules/JournalQuestion'
import type { JournalFormValues } from '../types/journal'
import { emptyJournalValues, journalSchema } from '../utils/journal'

function normalizeValues(values?: Partial<JournalFormValues>): JournalFormValues {
  return { ...emptyJournalValues(), ...values }
}

export function JournalForm({
  values,
  onSave,
  onAutosave,
}: Readonly<{
  values?: Partial<JournalFormValues>
  onSave: (values: JournalFormValues) => void
  onAutosave: (values: Partial<JournalFormValues>) => void
}>) {
  const initialValues = useMemo(() => normalizeValues(values), [values])
  const form = useForm<JournalFormValues>({
    resolver: zodResolver(journalSchema) as never,
    defaultValues: initialValues,
  })

  const watched = useWatch({ control: form.control })
  const lastAutosavedRef = useRef('')
  const lastResetSnapshotRef = useRef(JSON.stringify(initialValues))
  // Stable ref for onAutosave — prevents the autosave effect from re-running
  // every time the parent re-renders (which would cause an infinite loop since
  // saving a draft triggers a store update → parent re-render → new onAutosave ref)
  const onAutosaveRef = useRef(onAutosave)
  useEffect(() => {
    onAutosaveRef.current = onAutosave
  })

  const progress = useMemo(() => {
    const completed = Object.values(watched ?? {}).filter((value) => {
      if (typeof value === 'number') {
        return value > 0
      }
      return Boolean(String(value ?? '').trim())
    }).length

    return Math.round((completed / 16) * 100)
  }, [watched])

  useEffect(() => {
    const snapshot = JSON.stringify(initialValues)
    const currentSnapshot = JSON.stringify(form.getValues())

    if (snapshot !== currentSnapshot && snapshot !== lastResetSnapshotRef.current) {
      form.reset(initialValues)
    }

    lastResetSnapshotRef.current = snapshot
  }, [form, initialValues])

  // deps: only [watched] — onAutosave is accessed via stable ref
  useEffect(() => {
    const payload = watched as Partial<JournalFormValues> | undefined
    if (!payload) return

    const snapshot = JSON.stringify(payload)
    if (snapshot === lastAutosavedRef.current || snapshot === lastResetSnapshotRef.current) {
      return
    }

    const timer = globalThis.setTimeout(() => {
      lastAutosavedRef.current = snapshot
      onAutosaveRef.current(payload)
    }, 350)

    return () => globalThis.clearTimeout(timer)
  }, [watched])

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSave)}>
      <Card className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="app-caption">Today&apos;s Reflection</div>
            <h2 className="mt-1 text-xl font-semibold text-[var(--text)]">Complete tonight&apos;s entry</h2>
          </div>
          <div className="w-full max-w-60 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--muted)]">Progress</span>
              <span className="font-medium text-[var(--text)]">{progress}%</span>
            </div>
            <ProgressBar value={progress} />
          </div>
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        {JOURNAL_QUESTIONS.map((question) => (
          <Card key={question.name} className="space-y-3">
            <div className="app-caption">{question.category}</div>
            <JournalQuestion
              label={question.label}
              type={question.type}
              register={form.register(question.name)}
              min={'min' in question ? question.min : undefined}
              max={'max' in question ? question.max : undefined}
              step={'step' in question ? question.step : undefined}
              error={form.formState.errors[question.name]}
            />
          </Card>
        ))}
      </div>

      <Card className="space-y-3">
        <div className="app-caption">Optional</div>
        <JournalQuestion
          label="Anything else about today? Write anything you want future you to remember."
          type="textarea"
          register={form.register('freeReflection')}
          error={form.formState.errors.freeReflection}
        />
      </Card>

      <div className="flex justify-end">
        <Button type="submit">Save entry</Button>
      </div>
    </form>
  )
}
