export interface LevelDefinition {
  level: number
  name: string
  minXp: number
}

export interface XPState {
  totalXp: number
  level: LevelDefinition
  nextLevel?: LevelDefinition
  progressToNext: number
}
