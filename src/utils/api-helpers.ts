import request from '@/utils/request'

/**
 * Creates an add-or-update request function.
 * If the data has an `id`, it sends a PUT/POST to the update URL;
 * otherwise it sends a POST to the add URL.
 */
export function createAddOrUpdateRequest<T extends { id?: number | string }>(
  addUrl: string,
  updateUrl: string,
  updateMethod: 'put' | 'post' = 'put',
) {
  return (data: T) => {
    if (data.id) {
      return updateMethod === 'put'
        ? request.put<any, any>(updateUrl, data)
        : request.post<any, any>(updateUrl, data)
    } else {
      return request.post<any, any>(addUrl, data)
    }
  }
}

/**
 * Creates a paginated list request function.
 * Builds URL as `baseUrl + page/limit` with optional query params.
 */
export function createPagedRequest<R>(baseUrl: string) {
  return (page: number, limit: number, query?: Record<string, string | number>) => {
    let url = `${baseUrl}${page}/${limit}`
    if (query) {
      const params = Object.entries(query)
        .map(([k, v]) => `${k}=${v}`)
        .join('&')
      url += `?${params}`
    }
    return request.get<any, R>(url)
  }
}

/**
 * Creates a delete-by-id request function.
 */
export function createDeleteRequest(baseUrl: string) {
  return (id: number | string) => request.delete<any, any>(baseUrl + id)
}
