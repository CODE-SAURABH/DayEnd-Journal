import { z } from 'zod'
import type { JournalFormValues } from '../types/journal'

export const journalSchema = z.object({
  moodScore: z.coerce.number().min(1).max(10),
  dayWord: z.string().trim().min(1),
  biggestWin: z.string().trim().min(1),
  completedToday: z.string().trim().min(1),
  avoidedWhy: z.string().trim().min(1),
  focusScore: z.coerce.number().min(1).max(5),
  learnedToday: z.string().trim().min(1),
  regretReaction: z.string().trim().min(1),
  screenTimeHours: z.coerce.number().min(0).max(24),
  connection: z.string().trim().min(1),
  didForOthers: z.string().trim().min(1),
  treatedPeople: z.string().trim().min(1),
  doDifferentlyTomorrow: z.string().trim().min(1),
  protectHabit: z.string().trim().min(1),
  feelTomorrow: z.string().trim().min(1),
  freeReflection: z.string().trim().optional().or(z.literal('')),
})

export function emptyJournalValues(): JournalFormValues {
  return {
    moodScore: 5,
    dayWord: '',
    biggestWin: '',
    completedToday: '',
    avoidedWhy: '',
    focusScore: 3,
    learnedToday: '',
    regretReaction: '',
    screenTimeHours: 0,
    connection: '',
    didForOthers: '',
    treatedPeople: '',
    doDifferentlyTomorrow: '',
    protectHabit: '',
    feelTomorrow: '',
    freeReflection: '',
  }
}
