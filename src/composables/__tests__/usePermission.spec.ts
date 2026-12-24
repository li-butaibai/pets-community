import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { usePermission } from '@/composables/usePermission'
import { useUserStore } from '@/stores/user'

describe('usePermission', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('hasRole 校验角色', () => {
    const userStore = useUserStore()
    userStore.roles = ['admin']

    const { hasRole } = usePermission()
    expect(hasRole('admin')).toBe(true)
    expect(hasRole('user')).toBe(false)
  })

  it('hasPermission 校验权限码', () => {
    const userStore = useUserStore()
    userStore.permissions = ['item:read']

    const { hasPermission } = usePermission()
    expect(hasPermission('item:read')).toBe(true)
    expect(hasPermission('item:write')).toBe(false)
  })
})
