import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { localCache } from '@/utils/storage'

describe('TtlStorage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('set / get 基本类型与对象', () => {
    localCache.set('name', 'admin')
    expect(localCache.get<string>('name')).toBe('admin')

    localCache.set('profile', { id: 1, name: 'admin' })
    expect(localCache.get<{ id: number; name: string }>('profile')).toEqual({
      id: 1,
      name: 'admin',
    })
  })

  it('使用命名空间前缀隔离', () => {
    localCache.set('foo', 'bar')
    expect(window.localStorage.getItem('pets-community:local:foo')).toContain('bar')
  })

  it('过期后返回 null 并清理', () => {
    vi.useFakeTimers()
    localCache.set('token', 'abc', 1000)
    expect(localCache.get<string>('token')).toBe('abc')
    vi.advanceTimersByTime(1500)
    expect(localCache.get<string>('token')).toBeNull()
  })

  it('remove 删除指定键', () => {
    localCache.set('a', 1)
    localCache.remove('a')
    expect(localCache.get<number>('a')).toBeNull()
  })
})
