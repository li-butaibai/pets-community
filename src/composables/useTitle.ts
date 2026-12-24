import { watch } from 'vue'

export function useTitle(title: string): void {
  watch(
    () => title,
    (value) => {
      const appTitle = import.meta.env.VITE_APP_TITLE
      document.title = value ? `${value} - ${appTitle}` : appTitle
    },
    { immediate: true },
  )
}
