import { ref, onMounted } from 'vue'

interface PagedResponse<T> {
  code: number
  data: {
    records: T[]
    total: number
  }
}

interface UsePagedListOptions<T> {
  fetchFn: (page: number, limit: number) => Promise<PagedResponse<T>>
  defaultPageSize?: number
  immediate?: boolean
}

/**
 * Composable for paginated list management.
 * Extracts the repeated pattern of pageNo, pageSize, total, data array,
 * fetch, sizeChange, and delete-then-adjust-page logic.
 */
export function usePagedList<T>(options: UsePagedListOptions<T>) {
  const { fetchFn, defaultPageSize = 5, immediate = true } = options

  const pageNo = ref<number>(1)
  const pageSize = ref<number>(defaultPageSize)
  const total = ref<number>(0)
  const list = ref<T[]>([]) as { value: T[] }

  const fetchList = async (pager = 1) => {
    pageNo.value = pager
    const result = await fetchFn(pageNo.value, pageSize.value)
    if (result.code === 200) {
      total.value = result.data.total
      list.value = result.data.records
    }
  }

  const handleSizeChange = () => {
    fetchList()
  }

  /** After a delete, adjusts page if the current page is now empty. */
  const getPageAfterDelete = () => {
    return list.value.length > 1 ? pageNo.value : pageNo.value - 1
  }

  if (immediate) {
    onMounted(() => {
      fetchList()
    })
  }

  return {
    pageNo,
    pageSize,
    total,
    list,
    fetchList,
    handleSizeChange,
    getPageAfterDelete,
  }
}
