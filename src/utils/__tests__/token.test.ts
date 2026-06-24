import { describe, it, expect, beforeEach } from 'vitest'
import {
  SET_TOKEN,
  GET_TOKEN,
  REMOVE_TOKEN,
  SET_REFRESH_TOKEN,
  GET_REFRESH_TOKEN,
  REMOVE_REFRESH_TOKEN,
  CLEAR_ALL_TOKENS,
} from '../token'

describe('token utils', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('SET_TOKEN / GET_TOKEN', () => {
    it('stores and retrieves the access token', () => {
      SET_TOKEN('abc123')
      expect(GET_TOKEN()).toBe('abc123')
    })

    it('overwrites a previously stored token', () => {
      SET_TOKEN('first')
      SET_TOKEN('second')
      expect(GET_TOKEN()).toBe('second')
    })
  })

  describe('GET_TOKEN when empty', () => {
    it('returns null when no token is set', () => {
      expect(GET_TOKEN()).toBeNull()
    })
  })

  describe('REMOVE_TOKEN', () => {
    it('removes the access token', () => {
      SET_TOKEN('abc123')
      REMOVE_TOKEN()
      expect(GET_TOKEN()).toBeNull()
    })
  })

  describe('SET_REFRESH_TOKEN / GET_REFRESH_TOKEN', () => {
    it('stores and retrieves the refresh token', () => {
      SET_REFRESH_TOKEN('refresh-xyz')
      expect(GET_REFRESH_TOKEN()).toBe('refresh-xyz')
    })
  })

  describe('GET_REFRESH_TOKEN when empty', () => {
    it('returns null when no refresh token is set', () => {
      expect(GET_REFRESH_TOKEN()).toBeNull()
    })
  })

  describe('REMOVE_REFRESH_TOKEN', () => {
    it('removes the refresh token', () => {
      SET_REFRESH_TOKEN('refresh-xyz')
      REMOVE_REFRESH_TOKEN()
      expect(GET_REFRESH_TOKEN()).toBeNull()
    })
  })

  describe('CLEAR_ALL_TOKENS', () => {
    it('removes both access and refresh tokens', () => {
      SET_TOKEN('access')
      SET_REFRESH_TOKEN('refresh')
      CLEAR_ALL_TOKENS()
      expect(GET_TOKEN()).toBeNull()
      expect(GET_REFRESH_TOKEN()).toBeNull()
    })

    it('does not affect other localStorage keys', () => {
      localStorage.setItem('OTHER_KEY', 'value')
      SET_TOKEN('access')
      CLEAR_ALL_TOKENS()
      expect(localStorage.getItem('OTHER_KEY')).toBe('value')
    })
  })
})
