import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios'

vi.mock('element-plus', () => ({
  ElMessage: Object.assign(vi.fn(), { error: vi.fn() }),
}))

vi.mock('@/router', () => ({ default: { push: vi.fn() } }))
vi.mock('@/store', () => ({ default: {} }))
vi.mock('@/store/modules/user', () => ({
  default: vi.fn(() => ({ token: 'mock-token' })),
}))

describe('request interceptors', () => {
  let requestInterceptor: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig
  let responseSuccessInterceptor: (response: AxiosResponse) => unknown
  let responseErrorInterceptor: (error: unknown) => unknown
  let mockInstance: AxiosInstance

  beforeEach(async () => {
    vi.resetModules()

    const interceptors = {
      request: { handlers: [] as Array<{ fulfilled: (...args: unknown[]) => unknown }> },
      response: { handlers: [] as Array<{ fulfilled: (...args: unknown[]) => unknown; rejected: (...args: unknown[]) => unknown }> },
    }

    mockInstance = {
      interceptors: {
        request: {
          use: vi.fn((fn: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig) => {
            interceptors.request.handlers.push({ fulfilled: fn })
          }),
        },
        response: {
          use: vi.fn((onFulfilled: (response: AxiosResponse) => unknown, onRejected: (error: unknown) => unknown) => {
            interceptors.response.handlers.push({ fulfilled: onFulfilled, rejected: onRejected })
          }),
        },
      },
    } as unknown as AxiosInstance

    vi.spyOn(axios, 'create').mockReturnValue(mockInstance)

    await import('../request')

    requestInterceptor = interceptors.request.handlers[0].fulfilled as (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig
    responseSuccessInterceptor = interceptors.response.handlers[0].fulfilled as (response: AxiosResponse) => unknown
    responseErrorInterceptor = interceptors.response.handlers[0].rejected as (error: unknown) => unknown
  })

  describe('request interceptor', () => {
    it('attaches token header when user has token', () => {
      const config = { headers: {} } as InternalAxiosRequestConfig
      const result = requestInterceptor(config)
      expect(result.headers.token).toBe('mock-token')
    })
  })

  describe('response success interceptor', () => {
    it('returns response.data when code is 200', () => {
      const response = { data: { code: 200, data: { id: 1 } } } as AxiosResponse
      const result = responseSuccessInterceptor(response)
      expect(result).toEqual({ code: 200, data: { id: 1 } })
    })

    it('rejects when code is not 200', async () => {
      const response = { data: { code: 201, message: 'fail' } } as AxiosResponse
      await expect(responseSuccessInterceptor(response)).rejects.toThrow('fail')
    })
  })

  describe('response error interceptor', () => {
    it('rejects with error for 401', async () => {
      const error = { response: { status: 401 } }
      await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    })

    it('rejects with error for 403', async () => {
      const error = { response: { status: 403 } }
      await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    })

    it('rejects with error for 404', async () => {
      const error = { response: { status: 404 } }
      await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    })

    it('rejects with error for 500', async () => {
      const error = { response: { status: 500 } }
      await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    })

    it('rejects with error for unknown status', async () => {
      const error = { response: { status: 502 } }
      await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    })

    it('rejects with error when response is undefined', async () => {
      const error = { response: undefined }
      await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    })
  })
})
