import { reactive, ref, watch } from 'vue'

export interface UseTableOptions<T, Q extends object> {
  fetchApi: (query: Q & PageParams) => Promise<PageResult<T>>
  defaultQuery: Q
  pageSize?: number
}

export function useTable<T, Q extends object>(options: UseTableOptions<T, Q>) {
  const query = reactive(
    Object.assign({}, options.defaultQuery, {
      page: 1,
      pageSize: options.pageSize ?? 10,
    }) as Q & PageParams,
  )

  const list = ref<T[]>([])
  const total = ref(0)
  const loading = ref(false)

  async function search(): Promise<void> {
    loading.value = true
    try {
      const result = await options.fetchApi({ ...query } as Q & PageParams)
      list.value = result.list
      total.value = result.total
    } finally {
      loading.value = false
    }
  }

  function reset(): void {
    Object.assign(query, options.defaultQuery, { page: 1 })
    void search()
  }

  function refresh(): void {
    void search()
  }

  watch(
    () => [query.page, query.pageSize],
    () => {
      void search()
    },
  )

  return { query, list, total, loading, search, reset, refresh }
}
