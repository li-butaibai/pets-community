type RefreshTokenFn = () => Promise<string>
type UnauthorizedHandler = () => void

let refreshTokenFn: RefreshTokenFn | null = null
let unauthorizedHandler: UnauthorizedHandler | null = null
let inflight: Promise<string> | null = null

export function setupRefresh(refreshFn: RefreshTokenFn, onUnauthorized: UnauthorizedHandler): void {
  refreshTokenFn = refreshFn
  unauthorizedHandler = onUnauthorized
}

export function resetRefresh(): void {
  inflight = null
}

/** 单飞（single-flight）刷新：并发 401 共享同一次刷新调用 */
export function refreshToken(): Promise<string> {
  if (!refreshTokenFn) {
    return Promise.reject(new Error('刷新令牌处理器未配置'))
  }
  if (!inflight) {
    inflight = refreshTokenFn()
      .then((token) => {
        inflight = null
        return token
      })
      .catch((err: unknown) => {
        inflight = null
        unauthorizedHandler?.()
        throw err
      })
  }
  return inflight
}
