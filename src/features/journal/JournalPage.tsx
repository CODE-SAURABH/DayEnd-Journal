import { useCallback, useEffect, useMemo, useState } from 'react'
import { Card } from '../../atoms/Card'
import { Input } from '../../atoms/Input'
import { Textarea } from '../../atoms/Textarea'
import { JournalForm } from '../../organisms/JournalForm'
import { useJournalStore } from '../../stores/journalStore'
import type { JournalFormValues } from '../../types/journal'
import { formatLongDate, getWeekKey, todayKey } from '../../utils/date'

interface WeeklyDraft {
  wentWell: string
  notWell: string
  biggestLesson: string
  nextFocus: string
}

export function JournalPage() {
  const selectedDate = useJournalStore((state) => state.selectedDate)
  const setSelectedDate = useJournalStore((state) => state.setSelectedDate)
  const entries = useJournalStore((state) => state.entries)
  const drafts = useJournalStore((state) => state.drafts)
  const weeklyReflections = useJournalStore((state) => state.weeklyReflections)
  const saveEntry = useJournalStore((state) => state.saveEntry)
  const saveDraft = useJournalStore((state) => state.saveDraft)
  const saveWeeklyReflection = useJournalStore((state) => state.saveWeeklyReflection)
  const [savedMessage, setSavedMessage] = useState('')
  const [weeklyDraft, setWeeklyDraft] = useState<WeeklyDraft>({
    wentWell: '',
    notWell: '',
    biggestLesson: '',
    nextFocus: '',
  })

  const isSunday = new Date().getDay() === 0

  const entry = entries.find((item) => item.date === selectedDate)
  const draft = drafts.find((item) => item.date === selectedDate)
  const initialValues = useMemo(
    () => ({ ...entry?.values, ...draft?.values }),
    [draft?.values, entry?.values],
  )

  const weekKey = getWeekKey(selectedDate)
  const weekly = weeklyReflections.find((item) => item.weekKey === weekKey)

  useEffect(() => {
    setWeeklyDraft({
      wentWell: weekly?.wentWell ?? '',
      notWell: weekly?.notWell ?? '',
      biggestLesson: weekly?.biggestLesson ?? '',
      nextFocus: weekly?.nextFocus ?? '',
    })
  }, [weekly?.biggestLesson, weekly?.nextFocus, weekly?.notWell, weekly?.wentWell, weekKey])

  const handleSave = useCallback(
    (values: JournalFormValues) => {
      saveEntry(selectedDate, values)
      setSavedMessage(`Saved ${formatLongDate(selectedDate)}`)
    },
    [saveEntry, selectedDate],
  )

  const handleAutosave = useCallback(
    (values: Partial<JournalFormValues>) => {
      saveDraft(selectedDate, values)
    },
    [saveDraft, selectedDate],
  )

  const persistWeeklyReflection = useCallback(() => {
    saveWeeklyReflection({
      weekKey,
      ...weeklyDraft,
    })
  }, [saveWeeklyReflection, weekKey, weeklyDraft])

  return (
    <div className="space-y-6">
      <div className="app-panel rounded-[1.6rem] p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <div className="app-title">Journal</div>
            <h1 className="app-display">Today&apos;s Reflection</h1>
            <p className="app-body">{formatLongDate(selectedDate)}</p>
          </div>
          <label className="space-y-2 lg:min-w-56">
            <span className="text-sm font-medium text-[var(--text)]">Entry date</span>
            <Input
              type="date"
              value={selectedDate}
              max={todayKey()}
              onChange={(event) => setSelectedDate(event.target.value)}
            />
          </label>
        </div>
      </div>

      {savedMessage ? (
        <Card className="py-3 text-sm text-[var(--primary)]">{savedMessage}</Card>
      ) : null}

      <JournalForm values={initialValues} onSave={handleSave} onAutosave={handleAutosave} />

      {isSunday && (
        <Card className="space-y-4">
          <div>
            <div className="app-caption">Weekly Reflection</div>
            <h2 className="mt-1 text-lg font-semibold text-[var(--text)]">Review this week</h2>
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--text)]">What went well?</span>
              <Textarea
                rows={4}
                value={weeklyDraft.wentWell}
                onChange={(event) =>
                  setWeeklyDraft((current) => ({ ...current, wentWell: event.target.value }))
                }
                onBlur={persistWeeklyReflection}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--text)]">What did not go well?</span>
              <Textarea
                rows={4}
                value={weeklyDraft.notWell}
                onChange={(event) =>
                  setWeeklyDraft((current) => ({ ...current, notWell: event.target.value }))
                }
                onBlur={persistWeeklyReflection}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--text)]">Biggest lesson?</span>
              <Textarea
                rows={4}
                value={weeklyDraft.biggestLesson}
                onChange={(event) =>
                  setWeeklyDraft((current) => ({
                    ...current,
                    biggestLesson: event.target.value,
                  }))
                }
                onBlur={persistWeeklyReflection}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--text)]">Focus for next week?</span>
              <Textarea
                rows={4}
                value={weeklyDraft.nextFocus}
                onChange={(event) =>
                  setWeeklyDraft((current) => ({ ...current, nextFocus: event.target.value }))
                }
                onBlur={persistWeeklyReflection}
              />
            </label>
          </div>
        </Card>
      )}
    </div>
  )
}
