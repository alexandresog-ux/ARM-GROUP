import { cache } from 'react'
import { fetchSanity } from './fetch'
import { pageBySlugQuery, pageSlugsQuery, settingsQuery } from './queries'
import type { SanityPage, SanitySettings } from '../../types/sanity'

export const getSettings = cache(
  async (): Promise<SanitySettings | null> => {
    return fetchSanity<SanitySettings | null>(
      settingsQuery,
      {},
      'réglages du site',
    )
  },
)

export const getPageBySlug = cache(
  async (slug: string): Promise<SanityPage | null> => {
    return fetchSanity<SanityPage | null>(
      pageBySlugQuery,
      { slug },
      `page ${slug}`,
    )
  },
)

export async function getPageSlugs(): Promise<string[]> {
  return fetchSanity<string[]>(pageSlugsQuery, {}, 'slugs des pages')
}
