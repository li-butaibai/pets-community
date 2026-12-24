import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'
import { localCache } from '@/utils/storage'
import { REFRESH_TOKEN_KEY, TOKEN_KEY } from '@/constants'
import { cancelAllPendingRequests } from '@/utils/http'
import { login as loginApi } from '@/api/auth'
import type { LoginPayload, LoginResult } from '@/api/types/auth'

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref<string>(localCache.get<string>(TOKEN_KEY) ?? '')
  const refreshTokenValue = ref<string>(localCache.get<string>(REFRESH_TOKEN_KEY) ?? '')

  const isAuthenticated = computed(() => Boolean(accessToken.value))

  function setTokens(access: string, refresh: string): void {
    accessToken.value = access
    refreshTokenValue.value = refresh
    localCache.set(TOKEN_KEY, access)
    localCache.set(REFRESH_TOKEN_KEY, refresh)
  }

  async function login(payload: LoginPayload): Promise<void> {
    const result = await loginApi(payload)
    setTokens(result.accessToken, result.refreshToken)
  }

  async function refreshAccessToken(): Promise<string> {
    if (!refreshTokenValue.value) throw new Error('缺少刷新令牌')
    const response = await axios.post<ApiResponse<LoginResult>>(
      `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
      { refreshToken: refreshTokenValue.value },
    )
    const body = response.data
    if (body.code !== 0) throw new Error(body.message)
    setTokens(body.data.accessToken, body.data.refreshToken)
    return body.data.accessToken
  }

  function logout(): void {
    accessToken.value = ''
    refreshTokenValue.value = ''
    localCache.remove(TOKEN_KEY)
    localCache.remove(REFRESH_TOKEN_KEY)
    cancelAllPendingRequests()
  }

  return { accessToken, isAuthenticated, login, logout, refreshAccessToken, setTokens }
})
