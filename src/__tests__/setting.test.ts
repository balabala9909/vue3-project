import { describe, it, expect } from 'vitest'
import setting from '../setting'

describe('app setting', () => {
  it('exports a title', () => {
    expect(setting.title).toBe('硅谷甄选运营平台')
  })

  it('exports a logo path', () => {
    expect(setting.logo).toBe('/public/logo.png')
  })

  it('exports logoHidden as true', () => {
    expect(setting.logoHidden).toBe(true)
  })
})
