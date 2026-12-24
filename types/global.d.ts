type Nullable<T> = T | null
type Optional<T> = T | undefined
type Recordable<T = unknown> = Record<string, T>
type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] }

/** 后端统一响应结构 */
interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

/** 通用分页请求参数 */
interface PageParams {
  page: number
  pageSize: number
  keyword?: string
}

/** 通用分页响应结构 */
interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}
