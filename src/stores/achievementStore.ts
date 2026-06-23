import { create } from 'zustand'
import type { AchievementProgress } from '../types/achievement'
import { calculateAchievements } from '../services/achievementEngine'
import { calculateConsistency } from '../services/consistencyEngine'
import { calculateTreeStage } from '../services/treeEngine'
import { useJournalStore } from './journalStore'

interface AchievementStoreState {
  items: AchievementProgress[]
  refresh: () => void
}

export const useAchievementStore = create<AchievementStoreState>((set) => ({
  items: [],
  refresh: () => {
    const entries = useJournalStore.getState().entries
    const consistency = calculateConsistency(entries)
    const tree = calculateTreeStage(entries.length, consistency)
    set({ items: calculateAchievements(entries, tree.index) })
  },
}))
