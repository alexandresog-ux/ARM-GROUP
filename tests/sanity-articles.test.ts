import { afterEach, describe, expect, it, vi } from 'vitest'
import { getArticles } from '@/lib/sanity/articles'
import { client } from '@/lib/sanity/client'
import {
  formatArticleDate,
  formatSanityError,
  getOgImageSource,
  sortArticleCategories,
  toArticleDate,
} from '@/lib/sanity/article-utils'
import type { ArticleCoverImage, ArticleSeo } from '@/lib/sanity/types'

describe('article-utils', () => {
  it('formate une date ISO en français (UTC)', () => {
    expect(formatArticleDate('2026-11-12T00:00:00.000Z')).toBe(
      '12 novembre 2026',
    )
  })

  it('normalise une date ISO en YYYY-MM-DD (UTC)', () => {
    expect(toArticleDate('2026-11-12T00:00:00.000Z')).toBe('2026-11-12')
    expect(toArticleDate('2026-11-12')).toBe('2026-11-12')
  })

  it("privilège seo.ogImage sur coverImage", () => {
    const coverImage: ArticleCoverImage = { _type: 'image', asset: { _ref: 'a' } }
    const ogImage: ArticleCoverImage = { _type: 'image', asset: { _ref: 'b' } }
    const seo: ArticleSeo = { ogImage }

    expect(getOgImageSource({ coverImage, seo })).toBe(ogImage)
    expect(getOgImageSource({ coverImage })).toBe(coverImage)
    expect(getOgImageSource({ coverImage, seo: {} })).toBe(coverImage)
  })

  it('trie les catégories selon l’ordre canonique', () => {
    expect(
      sortArticleCategories(['Innovation', 'ARM EXPRESS', 'ARM GROUP', 'ARM ESTATE', 'ARM HARVEST']),
    ).toEqual(['ARM GROUP', 'ARM EXPRESS', 'ARM HARVEST', 'ARM ESTATE', 'Innovation'])

    expect(sortArticleCategories(['Autre', 'ARM GROUP'])).toEqual([
      'ARM GROUP',
      'Autre',
    ])
  })

  it('produit un message d’erreur clair', () => {
    const error = formatSanityError('liste', new Error('timeout'))
    expect(error.message).toContain('Sanity injoignable (liste)')
    expect(error.message).toContain('timeout')
  })
})

describe('client Sanity', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('configure un timeout explicite et un nombre de retries borné', () => {
    const config = client.config()

    expect(config.timeout).toBe(10_000)
    expect(config.maxRetries).toBe(1)
  })

  it('échoue rapidement avec un message clair quand la requête expire', async () => {
    vi.spyOn(client, 'fetch').mockRejectedValue(
      new Error('Request timed out after 10000ms'),
    )

    await expect(getArticles()).rejects.toThrow(
      /Sanity injoignable \(liste des articles\)[\s\S]*Request timed out/,
    )
  })
})
