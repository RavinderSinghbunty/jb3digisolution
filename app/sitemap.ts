import type { MetadataRoute } from 'next'
import { navLinks, siteConfig } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((link) => ({
    url: `${siteConfig.url}${link.href === '/' ? '' : link.href}`,
    changeFrequency: 'monthly',
    priority: link.href === '/' ? 1 : 0.8,
  }))
}
