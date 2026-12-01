import type { MetadataRoute } from 'next'
import { articles } from '@/lib/content'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://armgroup.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '',
    '/a-propos',
    '/activites',
    '/activites/arm-express',
    '/activites/arm-harvest',
    '/activites/arm-estate',
    '/notre-vision',
    '/actualites',
    '/contact',
    '/devenir-partenaire',
    '/mentions-legales',
    '/confidentialite',
  ]

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
  }))

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/actualites/${article.slug}`,
    lastModified: new Date(article.isoDate),
    changeFrequency: 'yearly',
    priority: 0.5,
  }))

  return [...staticRoutes, ...articleRoutes]
}
