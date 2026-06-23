import type { UserProfile } from '../types/profile'
import { loadFromStorage, saveToStorage } from './localStorage'

const PROFILE_KEY = 'dayend:profile'

export const defaultProfile: UserProfile = {
  name: '',
  preferredName: '',
  location: '',
  bio: '',
  startDate: new Date().toISOString().slice(0, 10),
  avatarColor: '#22d3ee',
}

export const profileStorage = {
  load: (): UserProfile => loadFromStorage(PROFILE_KEY, defaultProfile),
  save: (profile: UserProfile) => saveToStorage(PROFILE_KEY, profile),
}
