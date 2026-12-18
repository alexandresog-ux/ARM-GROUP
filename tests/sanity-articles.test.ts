import { afterEach, describe, expect, it, vi } from 'vitest'
import { getArticles, getArticlesFiltered } from '@/lib/sanity/articles'
import { client } from '@/lib/sanity/client'
import * as queries from '@/lib/sanity/queries'
import { ARTICLE_CATEGORIES, CATEGORY_ORDER } from '@/lib/sanity/categories'
import { articles as fallbackArticles } from '@/lib/content'
import {
  articleBySlugQuery,
  articleCategoriesQuery,
  articleSlugsQuery,
  articlesCountQuery,
  articlesFilteredQuery,
  articlesQuery,
  latestArticlesQuery,
  sitemapArticlesQuery,
} from '@/lib/sanity/queries'
import {
  articleEditorialStatus,
  formatArticleDate,
  formatArticleEditorialStatus,
  formatSanityError,
  getOgImageSource,
  sortArticleCategories,
  toArticleDate,
} from '@/lib/sanity/article-utils'
import type { ArticleCoverImage, ArticleSeo } from '@/lib/sanity/types'

vi.mock('next/cache', () => ({
  unstable_cache: (fn: unknown) => fn,
  revalidateTag: vi.fn(),
}))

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

  const now = new Date('2026-12-17T12:00:00.000Z')

  it('classe les articles en brouillon, programmé ou publié', () => {
    expect(articleEditorialStatus(undefined, now)).toBe('brouillon')
    expect(articleEditorialStatus(null, now)).toBe('brouillon')
    expect(articleEditorialStatus('invalide', now)).toBe('brouillon')
    expect(articleEditorialStatus('2026-12-18T09:00:00.000Z', now)).toBe(
      'programme',
    )
    expect(articleEditorialStatus('2026-12-17T11:59:59.000Z', now)).toBe(
      'publie',
    )
    expect(articleEditorialStatus('2026-12-17T12:00:00.000Z', now)).toBe(
      'publie',
    )
  })

  it('libelle les statuts en français pour le Studio', () => {
    expect(formatArticleEditorialStatus('brouillon')).toBe('Brouillon')
    expect(formatArticleEditorialStatus('programme')).toBe('Programmé')
    expect(formatArticleEditorialStatus('publie')).toBe('Publié')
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

describe('catégories d’articles (source unique)', () => {
  it('la liste du schéma et l’ordre canonique partagent les mêmes valeurs', () => {
    expect(ARTICLE_CATEGORIES.map((category) => category.value)).toEqual(
      CATEGORY_ORDER,
    )
  })

  it('ne contient pas de doublon', () => {
    expect(new Set(CATEGORY_ORDER).size).toBe(CATEGORY_ORDER.length)
  })

  it('couvre les 5 catégories utilisées par le contenu', () => {
    expect(CATEGORY_ORDER).toEqual([
      'ARM GROUP',
      'ARM EXPRESS',
      'ARM HARVEST',
      'ARM ESTATE',
      'Innovation',
    ])
  })

  it('les articles du contenu en dur utilisent exclusivement ces catégories', () => {
    for (const article of fallbackArticles) {
      expect(CATEGORY_ORDER).toContain(article.category)
    }
  })
})

describe('filtrage des articles non publiés', () => {
  const clause = 'dateTime(publishedAt) <= dateTime(now())'

  const articleQueries: Array<[string, string]> = [
    ['articlesQuery', articlesQuery],
    ['latestArticlesQuery', latestArticlesQuery],
    ['articleBySlugQuery', articleBySlugQuery],
    ['articleSlugsQuery', articleSlugsQuery],
    ['articleCategoriesQuery', articleCategoriesQuery],
    ['articlesFilteredQuery', articlesFilteredQuery],
    ['articlesCountQuery', articlesCountQuery],
    ['sitemapArticlesQuery', sitemapArticlesQuery],
  ]

  it.each(articleQueries)(
    '%s exclut les articles programmés (publishedAt futur)',
    (_name, query) => {
      expect(query).toContain(clause)
    },
  )

  it('couvre toutes les requêtes articles exportées (nouvelle requête = test à mettre à jour)', () => {
    const exportedNames = Object.keys(queries).filter((name) =>
      name.toLowerCase().includes('article'),
    )

    expect(exportedNames.sort()).toEqual(
      articleQueries.map(([name]) => name).sort(),
    )
  })
})

describe('getArticlesFiltered', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  function mockFetch(
    impl: (query: string) => unknown,
  ): ReturnType<typeof vi.spyOn> {
    return vi
      .spyOn(client, 'fetch')
      .mockImplementation(impl as never)
  }

  it('passe les filtres en paramètres liés et pagine côté Sanity', async () => {
    const spy = mockFetch((query) => {
      if (query.startsWith('count(')) return Promise.resolve(20)
      return Promise.resolve([])
    })

    const result = await getArticlesFiltered(
      { q: 'ré"colte & vivant', categorie: 'INCONNU', page: 2 },
      ['ARM GROUP', 'ARM EXPRESS'],
    )

    expect(result.categorie).toBe('')
    expect(result.total).toBe(20)
    expect(result.pageCount).toBe(3)
    expect(result.page).toBe(2)

    const countCall = spy.mock.calls.find((call: unknown[]) =>
      String(call[0]).startsWith('count('),
    )
    expect(countCall?.[1]).toEqual({
      pattern: 'ré* colte* vivant*',
      categorie: '',
    })

    const listCall = spy.mock.calls.find((call: unknown[]) =>
      String(call[0]).includes('order(publishedAt desc)['),
    )
    expect(String(listCall?.[0])).toContain('$pattern')
    expect(String(listCall?.[0])).toContain('$start...$end')
    expect(String(listCall?.[0])).not.toContain('ré"colte')
    expect(listCall?.[1]).toEqual({
      pattern: 'ré* colte* vivant*',
      categorie: '',
      start: 9,
      end: 18,
    })
  })

  it('clamppe une page hors bornes sur la dernière page', async () => {
    const spy = mockFetch((query) => {
      if (query.startsWith('count(')) return Promise.resolve(10)
      return Promise.resolve([])
    })

    const result = await getArticlesFiltered(
      { q: '', categorie: '', page: 999 },
      [],
    )

    expect(result.pageCount).toBe(2)
    expect(result.page).toBe(2)

    const listCall = spy.mock.calls.find((call: unknown[]) =>
      String(call[0]).includes('order(publishedAt desc)['),
    )
    expect(listCall?.[1]).toMatchObject({ start: 9, end: 18 })
  })

  it('gère une recherche vide (aucun filtre appliqué)', async () => {
    const spy = mockFetch((query) => {
      if (query.startsWith('count(')) return Promise.resolve(0)
      return Promise.resolve([])
    })

    const result = await getArticlesFiltered(
      { q: '   ', categorie: '', page: 1 },
      [],
    )

    expect(result.total).toBe(0)
    expect(result.pageCount).toBe(0)
    expect(result.page).toBe(1)
    expect(result.articles).toEqual([])

    const countCall = spy.mock.calls.find((call: unknown[]) =>
      String(call[0]).startsWith('count('),
    )
    expect(countCall?.[1]).toMatchObject({ pattern: '', categorie: '' })
  })

  it('conserve une catégorie connue', async () => {
    const spy = mockFetch((query) => {
      if (query.startsWith('count(')) return Promise.resolve(5)
      return Promise.resolve([])
    })

    const result = await getArticlesFiltered(
      { q: '', categorie: 'ARM EXPRESS', page: 1 },
      ['ARM GROUP', 'ARM EXPRESS'],
    )

    expect(result.categorie).toBe('ARM EXPRESS')

    const countCall = spy.mock.calls.find((call: unknown[]) =>
      String(call[0]).startsWith('count('),
    )
    expect(countCall?.[1]).toMatchObject({ categorie: 'ARM EXPRESS' })
  })
})
