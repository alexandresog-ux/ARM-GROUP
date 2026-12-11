import { describe, expect, it } from 'vitest'
import { getRevalidationPaths } from '@/lib/sanity/revalidate'

describe('getRevalidationPaths', () => {
  it('revalide la liste, la home et le sitemap sans slug', () => {
    expect(getRevalidationPaths()).toEqual(['/', '/actualites', '/sitemap.xml'])
  })

  it('ajoute le détail quand le slug est présent', () => {
    expect(getRevalidationPaths('mon-article')).toEqual([
      '/',
      '/actualites',
      '/sitemap.xml',
      '/actualites/mon-article',
    ])
  })
})
