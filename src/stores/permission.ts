import { computed } from 'vue'
import { defineStore } from 'pinia'
import type { RouteRecordRaw } from 'vue-router'
import { constantRoutes } from '@/router/routes'
import { useUserStore } from './user'

export const usePermissionStore = defineStore('permission', () => {
  const userStore = useUserStore()

  function hasRole(roles: string[]): boolean {
    if (roles.length === 0) return true
    return roles.some((role) => userStore.roles.includes(role))
  }

  function hasPermission(codes: string[]): boolean {
    if (codes.length === 0) return true
    return codes.some((code) => userStore.permissions.includes(code))
  }

  function isRouteAllowed(route: RouteRecordRaw): boolean {
    const meta = route.meta
    if (!meta?.requiresAuth) return true
    return hasRole(meta.roles ?? []) && hasPermission(meta.permissions ?? [])
  }

  function filterRoutes(routes: RouteRecordRaw[]): RouteRecordRaw[] {
    return routes.filter(isRouteAllowed).map((route) => {
      if (route.children && route.children.length > 0) {
        return { ...route, children: filterRoutes(route.children) }
      }
      return route
    })
  }

  const accessibleRoutes = computed(() => filterRoutes(constantRoutes))

  return { accessibleRoutes, hasRole, hasPermission }
})
