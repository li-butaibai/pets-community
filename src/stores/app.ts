import { ref } from 'vue'
import { defineStore } from 'pinia'
import { localCache } from '@/utils/storage'
import { THEME_KEY } from '@/constants'

export type ThemeMode = 'light' | 'dark' | 'system'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const theme = ref<ThemeMode>(localCache.get<ThemeMode>(THEME_KEY) ?? 'light')

  function toggleSidebar(): void {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function setTheme(mode: ThemeMode): void {
    theme.value = mode
    localCache.set(THEME_KEY, mode)
  }

  return { sidebarCollapsed, theme, toggleSidebar, setTheme }
})
