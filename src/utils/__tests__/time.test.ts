import { describe, it, expect, vi, afterEach } from 'vitest'
import { getTime } from '../time'

describe('getTime', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it.each([
    [0, '早上'],
    [5, '早上'],
    [9, '早上'],
    [10, '上午'],
    [12, '上午'],
    [13, '下午'],
    [18, '下午'],
    [19, '晚上'],
    [23, '晚上'],
  ])('returns correct period for hour %i → "%s"', (hour, expected) => {
    vi.spyOn(Date.prototype, 'getHours').mockReturnValue(hour)
    expect(getTime()).toBe(expected)
  })
})
