import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@/api/product/attr', () => ({
  reqC1: vi.fn(),
  reqC2: vi.fn(),
  reqC3: vi.fn(),
}))

import UserCategoryStore from '../category'
import { reqC1, reqC2, reqC3 } from '@/api/product/attr'

describe('CategoryStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('initial state', () => {
    it('has empty default values', () => {
      const store = UserCategoryStore()
      expect(store.C1Arr).toEqual([])
      expect(store.c1id).toBe('')
      expect(store.C2Arr).toEqual([])
      expect(store.c2id).toBe('')
      expect(store.C3Arr).toEqual([])
      expect(store.c3id).toBe('')
    })
  })

  describe('getc1data', () => {
    it('populates C1Arr on success', async () => {
      const mockData = [
        { id: 1, name: 'Category 1' },
        { id: 2, name: 'Category 2' },
      ]
      vi.mocked(reqC1).mockResolvedValue({ code: 200, message: 'ok', ok: true, data: mockData })

      const store = UserCategoryStore()
      await store.getc1data()
      expect(store.C1Arr).toEqual(mockData)
    })

    it('does not update C1Arr when code is not 200', async () => {
      vi.mocked(reqC1).mockResolvedValue({ code: 500, message: 'error', ok: false, data: [] })

      const store = UserCategoryStore()
      await store.getc1data()
      expect(store.C1Arr).toEqual([])
    })
  })

  describe('getC2', () => {
    it('populates C2Arr based on c1id', async () => {
      const mockData = [{ id: 10, name: 'Sub 1' }]
      vi.mocked(reqC2).mockResolvedValue({ code: 200, message: 'ok', ok: true, data: mockData })

      const store = UserCategoryStore()
      store.c1id = 1
      await store.getC2()
      expect(reqC2).toHaveBeenCalledWith(1)
      expect(store.C2Arr).toEqual(mockData)
    })

    it('does not update C2Arr when code is not 200', async () => {
      vi.mocked(reqC2).mockResolvedValue({ code: 500, message: 'error', ok: false, data: [] })

      const store = UserCategoryStore()
      store.c1id = 1
      await store.getC2()
      expect(store.C2Arr).toEqual([])
    })
  })

  describe('getc3', () => {
    it('populates C3Arr based on c2id', async () => {
      const mockData = [{ id: 100, name: 'Sub Sub 1' }]
      vi.mocked(reqC3).mockResolvedValue({ code: 200, message: 'ok', ok: true, data: mockData })

      const store = UserCategoryStore()
      store.c2id = 10
      await store.getc3()
      expect(reqC3).toHaveBeenCalledWith(10)
      expect(store.C3Arr).toEqual(mockData)
    })

    it('does not update C3Arr when code is not 200', async () => {
      vi.mocked(reqC3).mockResolvedValue({ code: 500, message: 'error', ok: false, data: [] })

      const store = UserCategoryStore()
      store.c2id = 10
      await store.getc3()
      expect(store.C3Arr).toEqual([])
    })
  })
})
