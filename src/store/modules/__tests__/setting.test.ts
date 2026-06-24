import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import useLayOutSettingStore from '../setting'

describe('SettingStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('has correct default state', () => {
    const store = useLayOutSettingStore()
    expect(store.fold).toBe(false)
    expect(store.refresh).toBe(false)
  })

  it('toggles fold state', () => {
    const store = useLayOutSettingStore()
    store.fold = true
    expect(store.fold).toBe(true)
    store.fold = false
    expect(store.fold).toBe(false)
  })

  it('toggles refresh state', () => {
    const store = useLayOutSettingStore()
    store.refresh = true
    expect(store.refresh).toBe(true)
  })

  it('maintains independent state between properties', () => {
    const store = useLayOutSettingStore()
    store.fold = true
    expect(store.refresh).toBe(false)
  })
})
