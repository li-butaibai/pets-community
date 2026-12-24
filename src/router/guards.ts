import type { Router } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'
import { usePermissionStore } from '@/stores/permission'
import { useTabsViewStore } from '@/stores/tabsView'
import { setupRefresh } from '@/utils/http/refresh'

export function setupRouterGuards(router: Router): void {
  const authStore = useAuthStore()
  const userStore = useUserStore()
  const permissionStore = usePermissionStore()
  const tabsViewStore = useTabsViewStore()

  setupRefresh(
    () => authStore.refreshAccessToken(),
    () => {
      authStore.logout()
      const redirect = router.currentRoute.value.fullPath
      void router.push({ path: '/login', query: { redirect } })
    },
  )

  router.beforeEach(async (to) => {
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
      return { path: '/login', query: { redirect: to.fullPath } }
    }

    if (to.path === '/login' && authStore.isAuthenticated) {
      return { path: '/' }
    }

    if (authStore.isAuthenticated && !userStore.isProfileLoaded) {
      try {
        await userStore.fetchUserProfile()
      } catch {
        authStore.logout()
        return { path: '/login', query: { redirect: to.fullPath } }
      }
    }

    if (to.meta.roles || to.meta.permissions) {
      const allowed =
        permissionStore.hasRole(to.meta.roles ?? []) &&
        permissionStore.hasPermission(to.meta.permissions ?? [])
      if (!allowed) return { path: '/403' }
    }

    return true
  })

  router.afterEach((to) => {
    const appTitle = import.meta.env.VITE_APP_TITLE
    document.title = to.meta.title ? `${to.meta.title} - ${appTitle}` : appTitle
    if (to.meta.keepAlive && typeof to.name === 'string') {
      tabsViewStore.addCachedView(to.name)
    }
  })
}
