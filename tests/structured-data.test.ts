import { describe, expect, it } from 'vitest'
import { articles } from '@/data/content'
import {
  articleSchema,
  breadcrumbSchema,
  organizationSchema,
  websiteSchema,
} from '@/lib/structured-data'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://armgroup.com'

describe('données structurées', () => {
  it('décrit l’organisation', () => {
    const schema = organizationSchema()

    expect(schema['@context']).toBe('https://schema.org')
    expect(schema['@type']).toBe('Organization')
    expect(schema.name).toBe('ARM GROUP')
    expect(schema.url).toBe(baseUrl)
  })

  it('décrit le site', () => {
    const schema = websiteSchema()

    expect(schema['@type']).toBe('WebSite')
    expect(schema.name).toBe('ARM GROUP')
    expect(schema.inLanguage).toBe('fr')
  })

  it('décrit un article', () => {
    const [article] = articles
    const schema = articleSchema(article)

    expect(schema['@type']).toBe('NewsArticle')
    expect(schema.headline).toBe(article.title)
    expect(schema.description).toBe(article.excerpt)
    expect(schema.datePublished).toBe(article.isoDate)
    expect(schema.image).toEqual([`${baseUrl}${article.image}`])
  })

  it('décrit un article avec une image absolue Sanity', () => {
    const schema = articleSchema({
      slug: 'mon-article',
      title: 'Mon article',
      category: 'Innovation',
      date: '12 novembre 2026',
      isoDate: '2026-11-12',
      excerpt: 'Extrait.',
      image: 'https://cdn.sanity.io/images/1gqya0xd/production/abc-1200x630.jpg',
      content: [],
    })

    expect(schema.image).toEqual([
      'https://cdn.sanity.io/images/1gqya0xd/production/abc-1200x630.jpg',
    ])
  })

  it('décrit un fil d’Ariane ordonné', () => {
    const schema = breadcrumbSchema([
      { name: 'Accueil', path: '/' },
      { name: 'Actualités', path: '/actualites' },
    ])

    expect(schema['@type']).toBe('BreadcrumbList')
    expect(schema.itemListElement).toEqual([
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: `${baseUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Actualités',
        item: `${baseUrl}/actualites`,
      },
    ])
  })
})
