export interface JournalFormValues {
  moodScore: number
  dayWord: string
  biggestWin: string
  completedToday: string
  avoidedWhy: string
  focusScore: number
  learnedToday: string
  regretReaction: string
  screenTimeHours: number
  connection: string
  didForOthers: string
  treatedPeople: string
  doDifferentlyTomorrow: string
  protectHabit: string
  feelTomorrow: string
  freeReflection?: string
}

export interface JournalEntry {
  date: string
  createdAt: string
  updatedAt: string
  values: JournalFormValues
}

export interface WeeklyReflection {
  weekKey: string
  createdAt: string
  updatedAt: string
  wentWell: string
  notWell: string
  biggestLesson: string
  nextFocus: string
}

export interface JournalDraft {
  date: string
  values: Partial<JournalFormValues>
  updatedAt: string
}
