import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/company', '/resume'].map((path) => ({ url: `${site.url}${path}` }))
}
