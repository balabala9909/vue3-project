import { describe, it, expect } from 'vitest'
import { constantRoute, asnycRoute, anyRoute } from '../routes'

describe('route configuration', () => {
  describe('constantRoute', () => {
    it('contains the login route', () => {
      const login = constantRoute.find((r) => r.name === 'login')
      expect(login).toBeDefined()
      expect(login!.path).toBe('/login')
      expect(login!.meta!.hidden).toBe(true)
    })

    it('contains the layout route with home child', () => {
      const layout = constantRoute.find((r) => r.name === 'layout')
      expect(layout).toBeDefined()
      expect(layout!.path).toBe('/')
      expect(layout!.redirect).toBe('/home')
      expect(layout!.children).toHaveLength(1)
      expect(layout!.children![0].name).toBe('home')
      expect(layout!.children![0].path).toBe('/home')
    })

    it('contains the screen route', () => {
      const screen = constantRoute.find((r) => r.name === 'Screen')
      expect(screen).toBeDefined()
      expect(screen!.path).toBe('/screen')
      expect(screen!.meta!.hidden).toBe(false)
    })

    it('contains the 404 route', () => {
      const notFound = constantRoute.find((r) => r.name === '404')
      expect(notFound).toBeDefined()
      expect(notFound!.path).toBe('/404')
      expect(notFound!.meta!.hidden).toBe(true)
    })

    it('contains the catch-all redirect', () => {
      const catchAll = constantRoute.find((r) => r.name === 'Any')
      expect(catchAll).toBeDefined()
      expect(catchAll!.redirect).toBe('/404')
    })

    it('all routes have meta with title', () => {
      constantRoute.forEach((route) => {
        expect(route.meta).toBeDefined()
        expect(route.meta).toHaveProperty('title')
      })
    })
  })

  describe('asnycRoute', () => {
    it('contains the Acl route with children', () => {
      const acl = asnycRoute.find((r) => r.name === 'Acl')
      expect(acl).toBeDefined()
      expect(acl!.path).toBe('/acl')
      expect(acl!.children).toHaveLength(3)

      const childNames = acl!.children!.map((c) => c.name)
      expect(childNames).toContain('Permission')
      expect(childNames).toContain('User')
      expect(childNames).toContain('Role')
    })

    it('contains the Product route with children', () => {
      const product = asnycRoute.find((r) => r.name === 'Product')
      expect(product).toBeDefined()
      expect(product!.path).toBe('/product')
      expect(product!.children).toHaveLength(4)

      const childNames = product!.children!.map((c) => c.name)
      expect(childNames).toContain('Trademark')
      expect(childNames).toContain('Attr')
      expect(childNames).toContain('Spu')
      expect(childNames).toContain('Sku')
    })
  })

  describe('anyRoute', () => {
    it('redirects to /404', () => {
      expect(anyRoute.redirect).toBe('/404')
      expect(anyRoute.name).toBe('Any')
      expect(anyRoute.meta.hidden).toBe(true)
    })
  })
})
