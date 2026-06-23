import type { AchievementDefinition } from '../types/achievement'
import type { LevelDefinition } from '../types/xp'

export const APP_NAME = 'DayEnd Journal'
export const APP_VERSION = __APP_VERSION__

export const NAV_ITEMS = [
  { label: 'Dashboard', to: '/' },
  { label: 'Journal', to: '/journal' },
  { label: 'History', to: '/history' },
  { label: 'Insights', to: '/insights' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'About', to: '/about' },
  { label: 'Settings', to: '/settings' },
] as const

export const JOURNAL_QUESTIONS = [
  { name: 'moodScore', label: 'How did today feel overall?', type: 'number', min: 1, max: 10, category: 'Overview' },
  { name: 'dayWord', label: 'One word that describes today', type: 'text', category: 'Overview' },
  { name: 'biggestWin', label: 'What was your biggest win today?', type: 'textarea', category: 'Achievements' },
  { name: 'completedToday', label: 'What did you actually get done today?', type: 'textarea', category: 'Productivity' },
  { name: 'avoidedWhy', label: 'What did you avoid and why?', type: 'textarea', category: 'Resistance' },
  { name: 'focusScore', label: 'Deep work or busy?', type: 'number', min: 1, max: 5, category: 'Focus' },
  { name: 'learnedToday', label: 'What did you learn today?', type: 'textarea', category: 'Growth' },
  { name: 'regretReaction', label: 'Did you react to something you regret?', type: 'textarea', category: 'Emotional Control' },
  { name: 'screenTimeHours', label: 'How many hours on phone or reels?', type: 'number', min: 0, max: 24, step: 0.5, category: 'Digital Habits' },
  { name: 'connection', label: 'Who did you genuinely connect with?', type: 'textarea', category: 'Connections' },
  { name: 'didForOthers', label: 'Did you do something for someone else?', type: 'textarea', category: 'Contribution' },
  { name: 'treatedPeople', label: 'How did you treat people around you?', type: 'textarea', category: 'Behavior' },
  { name: 'doDifferentlyTomorrow', label: 'One thing to do differently tomorrow', type: 'textarea', category: 'Improvement' },
  { name: 'protectHabit', label: 'One habit to protect tomorrow', type: 'textarea', category: 'Discipline' },
  { name: 'feelTomorrow', label: 'How do you want to feel tomorrow?', type: 'textarea', category: 'Intentions' },
] as const

export const LEVELS: LevelDefinition[] = [
  { level: 1, name: 'Observer', minXp: 0 },
  { level: 2, name: 'Learner', minXp: 120 },
  { level: 3, name: 'Builder', minXp: 300 },
  { level: 4, name: 'Disciplined', minXp: 560 },
  { level: 5, name: 'Focused', minXp: 900 },
  { level: 6, name: 'Resilient', minXp: 1320 },
  { level: 7, name: 'Elite', minXp: 1820 },
  { level: 8, name: 'Master', minXp: 2400 },
  { level: 9, name: 'Sage', minXp: 3060 },
]

export const TREE_STAGES = [
  'Seedling',
  'Sapling',
  'Young Tree',
  'Mature Tree',
  'Ancient Tree',
  'World Tree',
] as const

export const ACHIEVEMENTS: AchievementDefinition[] = [
  { id: 'first-reflection', title: 'First Reflection', description: 'Complete your first journal entry.', category: 'journal', kind: 'entries', target: 1 },
  { id: 'entries-7', title: '7 Entries', description: 'Reach seven total journal entries.', category: 'journal', kind: 'entries', target: 7 },
  { id: 'entries-30', title: '30 Entries', description: 'Reach thirty total journal entries.', category: 'journal', kind: 'entries', target: 30 },
  { id: 'entries-100', title: '100 Entries', description: 'Reach one hundred total journal entries.', category: 'journal', kind: 'entries', target: 100 },
  { id: 'entries-365', title: '365 Entries', description: 'Reach three hundred sixty-five total journal entries.', category: 'journal', kind: 'entries', target: 365 },
  { id: 'streak-7', title: '7 Day Streak', description: 'Maintain a seven day journaling streak.', category: 'consistency', kind: 'streak', target: 7 },
  { id: 'streak-30', title: '30 Day Streak', description: 'Maintain a thirty day journaling streak.', category: 'consistency', kind: 'streak', target: 30 },
  { id: 'streak-100', title: '100 Day Streak', description: 'Maintain a one hundred day journaling streak.', category: 'consistency', kind: 'streak', target: 100 },
  { id: 'streak-365', title: '365 Day Streak', description: 'Maintain a three hundred sixty-five day journaling streak.', category: 'consistency', kind: 'streak', target: 365 },
  { id: 'tree-sapling', title: 'Sapling', description: 'Grow your reflection tree to Sapling.', category: 'growth', kind: 'tree', target: 2 },
  { id: 'tree-young', title: 'Young Tree', description: 'Grow your reflection tree to Young Tree.', category: 'growth', kind: 'tree', target: 3 },
  { id: 'tree-mature', title: 'Mature Tree', description: 'Grow your reflection tree to Mature Tree.', category: 'growth', kind: 'tree', target: 4 },
  { id: 'tree-ancient', title: 'Ancient Tree', description: 'Grow your reflection tree to Ancient Tree.', category: 'growth', kind: 'tree', target: 5 },
  { id: 'screen-7', title: 'Under Screen Goal 7 Days', description: 'Log seven days with screen time at or under two hours.', category: 'awareness', kind: 'screenGoal', target: 7 },
  { id: 'screen-30', title: 'Under Screen Goal 30 Days', description: 'Log thirty days with screen time at or under two hours.', category: 'awareness', kind: 'screenGoal', target: 30 },
]
