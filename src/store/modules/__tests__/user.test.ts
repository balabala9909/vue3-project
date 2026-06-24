import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@/api/user', () => ({
  reqLogin: vi.fn(),
  reqUserInfo: vi.fn(),
  reqLogout: vi.fn(),
}))

vi.mock('@/router', () => ({
  default: { addRoute: vi.fn() },
}))

import useUserStore from '../user'
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user'

describe('UserStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.clearAllMocks()
  })

  describe('initial state', () => {
    it('has empty default values', () => {
      const store = useUserStore()
      expect(store.token).toBe('')
      expect(store.username).toBe('')
      expect(store.avatar).toBe('')
      expect(store.buttons).toEqual([])
    })

    it('reads token from localStorage if present', () => {
      localStorage.setItem('TOKEN', 'saved-token')
      setActivePinia(createPinia())
      const store = useUserStore()
      expect(store.token).toBe('saved-token')
    })
  })

  describe('userLogin', () => {
    it('sets token on success', async () => {
      vi.mocked(reqLogin).mockResolvedValue({ code: 200, data: 'new-token', message: 'ok', ok: true })
      const store = useUserStore()
      const result = await store.userLogin({ username: 'admin', password: '123' })
      expect(result).toBe('ok')
      expect(store.token).toBe('new-token')
      expect(localStorage.getItem('TOKEN')).toBe('new-token')
    })

    it('rejects on failure', async () => {
      vi.mocked(reqLogin).mockResolvedValue({ code: 201, data: '', message: 'bad credentials', ok: false })
      const store = useUserStore()
      await expect(store.userLogin({ username: 'admin', password: 'wrong' })).rejects.toThrow('bad credentials')
    })
  })

  describe('userInfo', () => {
    it('sets user info on success', async () => {
      vi.mocked(reqUserInfo).mockResolvedValue({
        code: 200,
        message: 'ok',
        ok: true,
        data: {
          name: 'Admin',
          avatar: 'avatar.png',
          buttons: ['btn.add', 'btn.edit'],
          routes: [],
          roles: ['admin'],
        },
      })
      const store = useUserStore()
      const result = await store.userInfo()
      expect(result).toBe('ok')
      expect(store.username).toBe('Admin')
      expect(store.avatar).toBe('avatar.png')
      expect(store.buttons).toEqual(['btn.add', 'btn.edit'])
    })

    it('rejects when code is not 200', async () => {
      vi.mocked(reqUserInfo).mockResolvedValue({ code: 401, message: 'unauthorized', ok: false, data: {} })
      const store = useUserStore()
      await expect(store.userInfo()).rejects.toThrow('unauthorized')
    })
  })

  describe('userLogout', () => {
    it('clears store state and token on success', async () => {
      vi.mocked(reqLogout).mockResolvedValue({ code: 200, message: 'ok', ok: true })
      const store = useUserStore()
      store.token = 'some-token'
      store.username = 'Admin'
      store.avatar = 'pic.png'
      store.buttons = ['btn.add']
      localStorage.setItem('TOKEN', 'some-token')

      const result = await store.userLogout()
      expect(result).toBe('ok')
      expect(store.token).toBe('')
      expect(store.username).toBe('')
      expect(store.avatar).toBe('')
      expect(store.buttons).toEqual([])
      expect(localStorage.getItem('TOKEN')).toBeNull()
    })

    it('rejects on failure', async () => {
      vi.mocked(reqLogout).mockResolvedValue({ code: 500, message: 'server error', ok: false })
      const store = useUserStore()
      await expect(store.userLogout()).rejects.toThrow('server error')
    })
  })
})
