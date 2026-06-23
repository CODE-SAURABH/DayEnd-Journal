import { create } from 'zustand'
import { journalStorage } from '../storage/journalStorage'
import type { JournalDraft, JournalEntry, JournalFormValues, WeeklyReflection } from '../types/journal'
import { todayKey } from '../utils/date'

interface JournalState {
  entries: JournalEntry[]
  weeklyReflections: WeeklyReflection[]
  drafts: JournalDraft[]
  selectedDate: string
  load: () => void
  setSelectedDate: (date: string) => void
  saveEntry: (date: string, values: JournalFormValues) => void
  saveDraft: (date: string, values: Partial<JournalFormValues>) => void
  clearDraft: (date: string) => void
  saveWeeklyReflection: (reflection: Omit<WeeklyReflection, 'createdAt' | 'updatedAt'>) => void
  importData: (entries: JournalEntry[], reflections: WeeklyReflection[], drafts: JournalDraft[]) => void
}

function upsertBy<T, K extends keyof T>(
  items: T[],
  key: K,
  value: T[K],
  nextItem: T,
): T[] {
  const index = items.findIndex((item) => item[key] === value)
  if (index === -1) return [nextItem, ...items]
  const next = [...items]
  next[index] = nextItem
  return next
}

export const useJournalStore = create<JournalState>((set, get) => ({
  entries: [],
  weeklyReflections: [],
  drafts: [],
  selectedDate: todayKey(),
  load: () =>
    set({
      entries: journalStorage.loadEntries(),
      weeklyReflections: journalStorage.loadWeeklyReflections(),
      drafts: journalStorage.loadDrafts(),
    }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  saveEntry: (date, values) => {
    const existing = get().entries.find((entry) => entry.date === date)
    const timestamp = new Date().toISOString()
    const nextEntry: JournalEntry = {
      date,
      createdAt: existing?.createdAt ?? timestamp,
      updatedAt: timestamp,
      values,
    }
    const entries = upsertBy(get().entries, 'date', date, nextEntry).sort((left, right) =>
      right.date.localeCompare(left.date),
    )
    journalStorage.saveEntries(entries)
    set({ entries })
    get().clearDraft(date)
  },
  saveDraft: (date, values) => {
    const existing = get().drafts.find((draft) => draft.date === date)
    if (existing && JSON.stringify(existing.values) === JSON.stringify(values)) {
      return
    }

    const nextDraft: JournalDraft = {
      date,
      values,
      updatedAt: new Date().toISOString(),
    }
    const drafts = upsertBy(get().drafts, 'date', date, nextDraft)
    journalStorage.saveDrafts(drafts)
    set({ drafts })
  },
  clearDraft: (date) => {
    const drafts = get().drafts.filter((draft) => draft.date !== date)
    journalStorage.saveDrafts(drafts)
    set({ drafts })
  },
  saveWeeklyReflection: (reflection) => {
    const current = get().weeklyReflections.find((item) => item.weekKey === reflection.weekKey)
    const timestamp = new Date().toISOString()
    const nextReflection: WeeklyReflection = {
      ...reflection,
      createdAt: current?.createdAt ?? timestamp,
      updatedAt: timestamp,
    }
    const weeklyReflections = upsertBy(
      get().weeklyReflections,
      'weekKey',
      reflection.weekKey,
      nextReflection,
    ).sort((left, right) => right.weekKey.localeCompare(left.weekKey))
    journalStorage.saveWeeklyReflections(weeklyReflections)
    set({ weeklyReflections })
  },
  importData: (entries, reflections, drafts) => {
    journalStorage.saveEntries(entries)
    journalStorage.saveWeeklyReflections(reflections)
    journalStorage.saveDrafts(drafts)
    set({ entries, weeklyReflections: reflections, drafts })
  },
}))
