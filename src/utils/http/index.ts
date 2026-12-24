import axios from 'axios'
import type { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios'
import feedback from '@/utils/feedback'
import { localCache } from '@/utils/storage'
import { TOKEN_KEY } from '@/constants'
import { addPending, cancelAllPendingRequests, removePending } from './cancel'
import { shouldRetry, sleepWithBackoff } from './retry'
import { refreshToken, setupRefresh } from './refresh'

declare module 'axios' {
  interface AxiosRequestConfig {
    silentError?: boolean
    retry?: number
    rawResponse?: boolean
  }
  interface InternalAxiosRequestConfig {
    _retryCount?: number
    _retried?: boolean
  }
}

export class AppHttpError extends Error {
  readonly code: number
  readonly status: number | undefined

  constructor(code: number, message: string, status?: number) {
    super(message)
    this.name = 'AppHttpError'
    this.code = code
    this.status = status
  }
}

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 15000,
})

http.interceptors.request.use((config) => {
  const token = localCache.get<string>(TOKEN_KEY)
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }
  addPending(config)
  return config
})

http.interceptors.response.use(
  (response) => {
    removePending(response.config)
    return response
  },
  async (error: AxiosError) => {
    const config = error.config as
      (InternalAxiosRequestConfig & { _retryCount?: number; _retried?: boolean }) | undefined

    if (!config) return Promise.reject(error)

    removePending(config)

    if (shouldRetry(error, config)) {
      config._retryCount = (config._retryCount ?? 0) + 1
      await sleepWithBackoff(config._retryCount)
      return http.request(config)
    }

    if (error.response?.status === 401 && !config._retried && !isRefreshRequest(config.url)) {
      config._retried = true
      try {
        await refreshToken()
        return http.request(config)
      } catch {
        return Promise.reject(error)
      }
    }

    return Promise.reject(normalizeError(error, config))
  },
)

function isRefreshRequest(url: string | undefined): boolean {
  return Boolean(url?.includes('/auth/refresh'))
}

function normalizeError(error: AxiosError, config: AxiosRequestConfig): AppHttpError {
  if (error.code === 'ERR_CANCELED') {
    return new AppHttpError(-1, '请求已取消')
  }
  const response = error.response
  const body = response?.data as Partial<ApiResponse> | undefined
  if (body && typeof body.code === 'number' && body.code !== 0) {
    const message = body.message || '请求失败'
    if (!config.silentError) feedback.error(message)
    return new AppHttpError(body.code, message, response?.status)
  }
  const message = error.message || '网络异常'
  if (!config.silentError) feedback.error(message)
  return new AppHttpError(-1, message, response?.status)
}

export function request<T>(config: AxiosRequestConfig): Promise<T> {
  return http.request<ApiResponse<T>>(config).then((response) => {
    const body = response.data
    if (config.rawResponse) {
      return body as unknown as T
    }
    if (body.code !== 0) {
      const err = new AppHttpError(body.code, body.message, response.status)
      if (!config.silentError) feedback.error(body.message)
      return Promise.reject(err)
    }
    return body.data
  })
}

export { cancelAllPendingRequests, setupRefresh }
export default http
