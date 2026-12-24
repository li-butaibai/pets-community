import type { AxiosError, InternalAxiosRequestConfig } from 'axios'

type RetryableConfig = InternalAxiosRequestConfig & { _retryCount?: number }

export function isRetryableError(error: AxiosError): boolean {
  if (error.code === 'ECONNABORTED' || error.code === 'ERR_NETWORK') return true
  const status = error.response?.status
  return status !== undefined && status >= 500 && status <= 599
}

export function isIdempotent(method: string | undefined): boolean {
  const normalized = (method ?? 'get').toUpperCase()
  return normalized === 'GET' || normalized === 'HEAD' || normalized === 'OPTIONS'
}

export function shouldRetry(error: AxiosError, config: RetryableConfig): boolean {
  const maxRetries = config.retry ?? (isIdempotent(config.method) ? 2 : 0)
  const attempt = config._retryCount ?? 0
  return maxRetries > 0 && attempt < maxRetries && isRetryableError(error)
}

export async function sleepWithBackoff(attempt: number): Promise<void> {
  const delay = Math.min(1000 * 2 ** attempt, 5000)
  await new Promise((resolve) => setTimeout(resolve, delay))
}
