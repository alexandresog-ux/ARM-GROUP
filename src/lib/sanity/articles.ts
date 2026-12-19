import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { client } from './client'
import {
  articleBySlugQuery,
  articleCategoriesQuery,
  articleSlugsQuery,
  articlesCountQuery,
  articlesFilteredQuery,
  articlesQuery,
  latestArticlesQuery,
  sitemapArticlesQuery,
} from './queries'
import type { ArticleListItem, SanityArticle } from '../../types/sanity'
import { formatSanityError, sortArticleCategories } from './article-utils'
import {
  PER_PAGE,
  buildMatchPattern,
  clampPage,
  resolveCategory,
  type ListParams,
} from '../../features/actualites/params'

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

const fetchArticleCategories = unstable_cache(
  async () =>
    sortArticleCategories(
      await fetchSanity<string[]>(
        articleCategoriesQuery,
        {},
        'catégories des articles',
      ),
    ),
  ['actualites-categories'],
  { revalidate: 60, tags: ['articles'] },
)

export async function getArticleCategories(): Promise<string[]> {
  return fetchArticleCategories()
}

export interface FilteredArticlesResult {
  articles: ArticleListItem[]
  total: number
  page: number
  pageCount: number
  categorie: string
}

const fetchFilteredArticles = unstable_cache(
  async (pattern: string, categorie: string, start: number, end: number) =>
    fetchSanity<ArticleListItem[]>(
      articlesFilteredQuery,
      { pattern, categorie, start, end },
      'liste filtrée des articles',
    ),
  ['actualites-articles-filtered'],
  { revalidate: 60, tags: ['articles'] },
)

const fetchArticlesCount = unstable_cache(
  async (pattern: string, categorie: string) =>
    fetchSanity<number>(
      articlesCountQuery,
      { pattern, categorie },
      'comptage des articles',
    ),
  ['actualites-articles-count'],
  { revalidate: 60, tags: ['articles'] },
)

export async function getArticlesFiltered(
  params: ListParams,
  knownCategories: string[],
): Promise<FilteredArticlesResult> {
  const pattern = buildMatchPattern(params.q)
  const categorie = resolveCategory(params.categorie, knownCategories)

  const total = await fetchArticlesCount(pattern, categorie)
  const pageCount = Math.ceil(total / PER_PAGE)
  const page = clampPage(params.page, pageCount)
  const start = (page - 1) * PER_PAGE
  const articles = await fetchFilteredArticles(
    pattern,
    categorie,
    start,
    start + PER_PAGE,
  )

  return { articles, total, page, pageCount, categorie }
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
