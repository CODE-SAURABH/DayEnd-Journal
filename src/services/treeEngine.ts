import { TREE_STAGES } from '../constants/app'

export function calculateTreeStage(totalEntries: number, consistency: number) {
  const score = totalEntries + Math.floor(consistency / 10)

  if (score >= 120) return { stage: TREE_STAGES[5], index: 5 }
  if (score >= 70) return { stage: TREE_STAGES[4], index: 4 }
  if (score >= 35) return { stage: TREE_STAGES[3], index: 3 }
  if (score >= 15) return { stage: TREE_STAGES[2], index: 2 }
  if (score >= 5) return { stage: TREE_STAGES[1], index: 1 }
  return { stage: TREE_STAGES[0], index: 0 }
}
