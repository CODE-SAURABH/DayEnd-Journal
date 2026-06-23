import { create } from 'zustand'
import { defaultProfile, profileStorage } from '../storage/profileStorage'
import type { UserProfile } from '../types/profile'

interface ProfileState extends UserProfile {
  load: () => void
  update: (patch: Partial<UserProfile>) => void
  importProfile: (profile: UserProfile) => void
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  ...defaultProfile,
  load: () => set(profileStorage.load()),
  update: (patch) => {
    const next = { ...get(), ...patch }
    profileStorage.save(next)
    set(patch)
  },
  importProfile: (profile) => {
    profileStorage.save(profile)
    set(profile)
  },
}))
