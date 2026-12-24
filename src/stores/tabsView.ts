import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useTabsViewStore = defineStore('tabsView', () => {
  const cachedViews = ref<string[]>([])

  function addCachedView(name: string): void {
    if (!cachedViews.value.includes(name)) {
      cachedViews.value.push(name)
    }
  }

  function removeCachedView(name: string): void {
    const index = cachedViews.value.indexOf(name)
    if (index !== -1) cachedViews.value.splice(index, 1)
  }

  function reset(): void {
    cachedViews.value = []
  }

  return { cachedViews, addCachedView, removeCachedView, reset }
})
