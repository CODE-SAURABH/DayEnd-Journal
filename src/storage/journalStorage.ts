import type { JournalDraft, JournalEntry, WeeklyReflection } from '../types/journal'
import { loadFromStorage, saveToStorage } from './localStorage'

const ENTRY_KEY = 'dayend:entries'
const REFLECTION_KEY = 'dayend:weekly-reflections'
const DRAFT_KEY = 'dayend:drafts'

export const journalStorage = {
  loadEntries: (): JournalEntry[] => loadFromStorage(ENTRY_KEY, []),
  saveEntries: (entries: JournalEntry[]) => saveToStorage(ENTRY_KEY, entries),
  loadWeeklyReflections: (): WeeklyReflection[] => loadFromStorage(REFLECTION_KEY, []),
  saveWeeklyReflections: (reflections: WeeklyReflection[]) =>
    saveToStorage(REFLECTION_KEY, reflections),
  loadDrafts: (): JournalDraft[] => loadFromStorage(DRAFT_KEY, []),
  saveDrafts: (drafts: JournalDraft[]) => saveToStorage(DRAFT_KEY, drafts),
}
