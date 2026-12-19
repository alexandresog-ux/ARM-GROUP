import { afterEach, describe, expect, it, vi } from 'vitest'
import { getPageBySlug, getPageSlugs, getSettings } from '@/lib/sanity/pages'
import { client } from '@/lib/sanity/client'
import {
  pageBySlugQuery,
  pageSlugsQuery,
  settingsQuery,
} from '@/lib/sanity/queries'
import { schemaTypes } from '../sanity/schemaTypes'

vi.mock('next/cache', () => ({
  unstable_cache: (fn: unknown) => fn,
  revalidateTag: vi.fn(),
}))

describe('schémas Sanity enregistrés', () => {
  it('expose les types article, page et settings', () => {
    expect(schemaTypes.map((type) => type.name)).toEqual([
      'article',
      'page',
      'settings',
    ])
  })
})

describe('requêtes page et settings', () => {
  it('lit les coordonnées, réseaux et liens ARM EXPRESS', () => {
    expect(settingsQuery).toContain('_type == "settings"')
    expect(settingsQuery).toContain('contact { email, partnershipEmail, phone')
    expect(settingsQuery).toContain('social { linkedin, x, instagram }')
    expect(settingsQuery).toContain('armExpress { androidUrl, apkUrl }')
    expect(settingsQuery).toContain('order(_updatedAt desc)[0]')
  })

  it('charge une page par slug avec ses sections et son SEO', () => {
    expect(pageBySlugQuery).toContain('_type == "page"')
    expect(pageBySlugQuery).toContain('slug.current == $slug')
    expect(pageBySlugQuery).toContain('sections[]')
    expect(pageBySlugQuery).toContain('seo { metaTitle, metaDescription')
    expect(pageSlugsQuery).toContain('[].slug.current')
  })
})

describe('lecteurs page et settings', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  function mockFetch(impl: () => unknown): ReturnType<typeof vi.spyOn> {
    return vi.spyOn(client, 'fetch').mockImplementation(impl as never)
  }

  it('retourne les réglages du site', async () => {
    const settings = {
      _id: 'settings',
      name: 'ARM GROUP',
      signature: 'ALLIANCE • RÉSEAU • MOBILITÉ',
      baseline: 'BUILDING TOMORROW.',
      contact: {
        email: 'contact@armgroup.com',
        partnershipEmail: 'partenariat@armgroup.com',
        addressCountry: 'BJ',
      },
    }
    mockFetch(() => Promise.resolve(settings))

    await expect(getSettings()).resolves.toEqual(settings)
  })

  it('retourne null quand aucun réglage existe', async () => {
    mockFetch(() => Promise.resolve(null))

    await expect(getSettings()).resolves.toBeNull()
  })

  it('passe le slug en paramètre lié', async () => {
    const spy = mockFetch(() => Promise.resolve(null))

    await expect(getPageBySlug('a-propos')).resolves.toBeNull()

    expect(spy).toHaveBeenCalledWith(pageBySlugQuery, { slug: 'a-propos' })
  })

  it('retourne la liste des slugs de pages', async () => {
    mockFetch(() => Promise.resolve(['a-propos', 'notre-vision']))

    await expect(getPageSlugs()).resolves.toEqual([
      'a-propos',
      'notre-vision',
    ])
  })

  it('échoue avec un message clair si Sanity est injoignable', async () => {
    vi.spyOn(client, 'fetch').mockRejectedValue(new Error('timeout'))

    await expect(getSettings()).rejects.toThrow(
      /Sanity injoignable \(réglages du site\)[\s\S]*timeout/,
    )
  })
})
