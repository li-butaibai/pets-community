import type { AxiosRequestConfig } from 'axios'

const pending = new Map<string, AbortController>()

export function requestKey(config: AxiosRequestConfig): string {
  const { method = 'get', url = '', params, data } = config
  return [
    method.toUpperCase(),
    url,
    JSON.stringify(params ?? null),
    JSON.stringify(data ?? null),
  ].join('|')
}

export function addPending(config: AxiosRequestConfig): void {
  const key = requestKey(config)
  if (!config.signal && !pending.has(key)) {
    const controller = new AbortController()
    config.signal = controller.signal
    pending.set(key, controller)
  }
}

export function removePending(config: AxiosRequestConfig): void {
  pending.delete(requestKey(config))
}

export function cancelAllPendingRequests(): void {
  pending.forEach((controller) => controller.abort())
  pending.clear()
}
