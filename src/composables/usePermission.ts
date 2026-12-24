import { usePermissionStore } from '@/stores/permission'

export function usePermission() {
  const permissionStore = usePermissionStore()

  function hasRole(role: string | string[]): boolean {
    return permissionStore.hasRole(Array.isArray(role) ? role : [role])
  }

  function hasPermission(code: string | string[]): boolean {
    return permissionStore.hasPermission(Array.isArray(code) ? code : [code])
  }

  return { hasRole, hasPermission }
}
