import type { Article } from '../data/content'
import { siteSettings } from '../data/content'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://armgroup.com'

export function organizationSchema(): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteSettings.name,
    url: baseUrl,
    email: siteSettings.email,
    slogan: siteSettings.baseline,
    address: {
      '@type': 'PostalAddress',
      addressCountry: siteSettings.addressCountry,
    },
  }

  if (siteSettings.phone) {
    schema.telephone = siteSettings.phone
  }

  return schema
}

export function websiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteSettings.name,
    url: baseUrl,
    inLanguage: 'fr',
  }
}

export function articleSchema(article: Article): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.isoDate,
    image: [article.image.startsWith('http') ? article.image : `${baseUrl}${article.image}`],
    mainEntityOfPage: `${baseUrl}/actualites/${article.slug}`,
    articleSection: article.category,
    inLanguage: 'fr',
    author: {
      '@type': 'Organization',
      name: siteSettings.name,
      url: baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: siteSettings.name,
      url: baseUrl,
    },
  }
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  }
}
