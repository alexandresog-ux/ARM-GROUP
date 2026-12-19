export const PER_PAGE = 9

const MAX_QUERY_LENGTH = 100
const MAX_CATEGORY_LENGTH = 100
const MATCH_SPECIALS = /[*?^~&|!(){}[\]"$\\]/g

export interface ListParams {
  q: string
  categorie: string
  page: number
}

export type SearchParamsInput = Record<string, string | string[] | undefined>

function readScalar(value: string | string[] | undefined): string {
  return typeof value === 'string' ? value : ''
}

export function sanitizeQuery(raw: string): string {
  return raw
    .replace(MATCH_SPECIALS, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_QUERY_LENGTH)
}

export function sanitizeCategory(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, MAX_CATEGORY_LENGTH)
}

export function parsePage(raw: string): number {
  const trimmed = raw.trim()

  if (!/^\d+$/.test(trimmed)) return 1

  const page = Number.parseInt(trimmed, 10)

  return Number.isSafeInteger(page) && page >= 1 ? page : 1
}

export function parseListParams(
  searchParams: SearchParamsInput | undefined,
): ListParams {
  const sp = searchParams ?? {}

  return {
    q: sanitizeQuery(readScalar(sp.q)),
    categorie: sanitizeCategory(readScalar(sp.categorie)),
    page: parsePage(readScalar(sp.page)),
  }
}

export function buildMatchPattern(q: string): string {
  const sanitized = sanitizeQuery(q)

  if (sanitized === '') return ''

  return sanitized
    .split(' ')
    .map((word) => `${word}*`)
    .join(' ')
}

export function clampPage(page: number, pageCount: number): number {
  if (pageCount <= 0) return 1

  return Math.min(Math.max(page, 1), pageCount)
}

export function resolveCategory(
  requested: string,
  known: string[],
): string {
  return requested !== '' && known.includes(requested) ? requested : ''
}

export function hasActiveFilters(
  params: Pick<ListParams, 'q' | 'categorie' | 'page'>,
): boolean {
  return params.q !== '' || params.categorie !== '' || params.page > 1
}
