import { computed, watchEffect } from 'vue'
import { useAppStore } from '@/stores/app'
import type { ThemeMode } from '@/stores/app'

export function useTheme() {
  const appStore = useAppStore()

  const isDark = computed(() => {
    const mode = appStore.theme
    if (mode === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return mode === 'dark'
  })

  function setTheme(mode: ThemeMode): void {
    appStore.setTheme(mode)
  }

  function toggle(): void {
    setTheme(isDark.value ? 'light' : 'dark')
  }

  watchEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', isDark.value)
    root.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
  })

  return { isDark, theme: appStore.theme, setTheme, toggle }
}
