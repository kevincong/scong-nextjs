import { describe, expect, it } from 'vitest'
import imageLoader from '@/lib/image-loader'

describe('imageLoader', () => {
  it('picks the smallest variant that covers the requested width', () => {
    expect(imageLoader({ src: 'hero', width: 400 })).toBe('/images/hero-640.webp')
    expect(imageLoader({ src: 'hero', width: 1280 })).toBe('/images/hero-1280.webp')
    expect(imageLoader({ src: 'hero', width: 1281 })).toBe('/images/hero-1920.webp')
  })

  it('falls back to the largest variant', () => {
    expect(imageLoader({ src: 'design', width: 5000 })).toBe('/images/design-2560.webp')
  })
})
