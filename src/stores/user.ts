import { ref } from 'vue'
import { defineStore } from 'pinia'
import { fetchProfile } from '@/api/auth'
import type { UserProfile } from '@/api/types/auth'

export const useUserStore = defineStore('user', () => {
  const profile = ref<UserProfile | null>(null)
  const roles = ref<string[]>([])
  const permissions = ref<string[]>([])
  const isProfileLoaded = ref(false)

  async function fetchUserProfile(): Promise<void> {
    const data = await fetchProfile()
    profile.value = data
    roles.value = data.roles ?? []
    permissions.value = data.permissions ?? []
    isProfileLoaded.value = true
  }

  function reset(): void {
    profile.value = null
    roles.value = []
    permissions.value = []
    isProfileLoaded.value = false
  }

  return { profile, roles, permissions, isProfileLoaded, fetchUserProfile, reset }
})
