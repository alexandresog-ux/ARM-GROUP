import { CATEGORY_ORDER } from './categories'
import type { ArticleCoverImage, ArticleSeo } from '../../types/sanity'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatArticleDate(iso: string): string {
  return dateFormatter.format(new Date(iso))
}

export function toArticleDate(iso: string): string {
  return new Date(iso).toISOString().slice(0, 10)
}

export function getOgImageSource(article: {
  coverImage: ArticleCoverImage
  seo?: ArticleSeo
}): ArticleCoverImage {
  return article.seo?.ogImage ?? article.coverImage
}

export function sortArticleCategories(categories: string[]): string[] {
  const known = CATEGORY_ORDER.filter((c) => categories.includes(c))
  const unknown = categories
    .filter((c) => !CATEGORY_ORDER.includes(c))
    .sort()
  return [...known, ...unknown]
}

export function formatSanityError(context: string, error: unknown): Error {
  const detail = error instanceof Error ? error.message : String(error)
  return new Error(
    `Sanity injoignable (${context}). Vérifiez NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET et la connectivité réseau. Détail : ${detail}`,
  )
}

export type ArticleEditorialStatus = 'brouillon' | 'programme' | 'publie'

export function articleEditorialStatus(
  publishedAt: string | undefined | null,
  now: Date = new Date(),
): ArticleEditorialStatus {
  if (!publishedAt) return 'brouillon'

  const date = new Date(publishedAt)
  if (Number.isNaN(date.getTime())) return 'brouillon'

  return date.getTime() > now.getTime() ? 'programme' : 'publie'
}

const STATUS_LABELS: Record<ArticleEditorialStatus, string> = {
  brouillon: 'Brouillon',
  programme: 'Programmé',
  publie: 'Publié',
}

export function formatArticleEditorialStatus(
  status: ArticleEditorialStatus,
): string {
  return STATUS_LABELS[status]
}
