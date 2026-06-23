import { create } from 'zustand'
import type { XPState } from '../types/xp'
import { calculateXP } from '../services/xpEngine'
import { useJournalStore } from './journalStore'
import { useSettingsStore } from './settingsStore'

interface XPStoreState {
  snapshot: XPState
  refresh: () => void
}

export const useXPStore = create<XPStoreState>((set) => ({
  snapshot: calculateXP([], [], '21:30'),
  refresh: () => {
    const { entries, weeklyReflections } = useJournalStore.getState()
    const { reminderTime } = useSettingsStore.getState()
    set({ snapshot: calculateXP(entries, weeklyReflections, reminderTime) })
  },
}))
