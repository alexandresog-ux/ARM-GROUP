import { cache } from 'react'
import { client } from './client'
import {
  articleBySlugQuery,
  articleCategoriesQuery,
  articleSlugsQuery,
  articlesQuery,
  latestArticlesQuery,
  sitemapArticlesQuery,
} from './queries'
import type { SanityArticle } from './types'
import { formatSanityError, sortArticleCategories } from './article-utils'

async function fetchSanity<T>(
  query: string,
  params: Record<string, unknown>,
  context: string,
): Promise<T> {
  try {
    return await client.fetch<T>(query, params)
  } catch (error) {
    throw formatSanityError(context, error)
  }
}

export async function getArticles(): Promise<SanityArticle[]> {
  return fetchSanity<SanityArticle[]>(articlesQuery, {}, 'liste des articles')
}

export async function getLatestArticles(
  limit: number = 3,
): Promise<SanityArticle[]> {
  return fetchSanity<SanityArticle[]>(
    latestArticlesQuery,
    { limit },
    'derniers articles',
  )
}

export const getArticleBySlug = cache(
  async (slug: string): Promise<SanityArticle | null> => {
    return fetchSanity<SanityArticle | null>(
      articleBySlugQuery,
      { slug },
      `article ${slug}`,
    )
  },
)

export async function getArticleSlugs(): Promise<string[]> {
  return fetchSanity<string[]>(articleSlugsQuery, {}, 'slugs des articles')
}

export async function getArticleCategories(): Promise<string[]> {
  const categories = await fetchSanity<string[]>(
    articleCategoriesQuery,
    {},
    'catégories des articles',
  )
  return sortArticleCategories(categories)
}

export interface SitemapArticle {
  slug: string
  publishedAt: string
  updatedAt?: string
}

export async function getSitemapArticles(): Promise<SitemapArticle[]> {
  return fetchSanity<SitemapArticle[]>(
    sitemapArticlesQuery,
    {},
    'articles du sitemap',
  )
}
