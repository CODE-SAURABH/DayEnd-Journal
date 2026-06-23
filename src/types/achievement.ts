export interface AchievementDefinition {
  id: string
  title: string
  description: string
  category: 'journal' | 'consistency' | 'growth' | 'awareness'
  kind: 'entries' | 'streak' | 'tree' | 'screenGoal'
  target: number
}

export interface AchievementProgress extends AchievementDefinition {
  current: number
  unlocked: boolean
  unlockedAt?: string
}
