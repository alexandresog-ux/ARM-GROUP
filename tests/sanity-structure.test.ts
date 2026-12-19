import { describe, expect, it } from 'vitest'
import type { StructureBuilder } from 'sanity/structure'
import {
  armGroupStructure,
  ARTICLE_STATUS_FILTERS,
  ARTICLE_STATUS_LABELS,
  ARTICLE_STATUS_ORDER,
  categoryFilter,
} from '../sanity/structure'
import { ARTICLE_CATEGORIES } from '@/lib/sanity/categories'

interface FakeNode {
  type: string
  id?: string
  title?: string
  filter?: string
  ordering?: { field: string; direction: string }[]
  child?: FakeNode
  items?: FakeNode[]
  schemaType?: string
  documentId?: string
}

function toNode(value: unknown): FakeNode {
  if (
    value &&
    typeof value === 'object' &&
    'serialize' in value &&
    typeof (value as { serialize: () => unknown }).serialize === 'function'
  ) {
    return (value as { serialize: () => FakeNode }).serialize()
  }
  return value as FakeNode
}

function makeBuilder(type: string) {
  const node: FakeNode = { type }
  const builder = {
    id(value: string) {
      node.id = value
      return builder
    },
    title(value: string) {
      node.title = value
      return builder
    },
    filter(value: string) {
      node.filter = value
      return builder
    },
    defaultOrdering(value: FakeNode['ordering']) {
      node.ordering = value
      return builder
    },
    child(value: unknown) {
      node.child = toNode(value)
      return builder
    },
    items(values: unknown[]) {
      node.items = values.map(toNode)
      return builder
    },
    schemaType(value: string) {
      node.schemaType = value
      return builder
    },
    documentId(value: string) {
      node.documentId = value
      return builder
    },
    serialize: () => node,
  }
  return builder
}

function fakeStructureBuilder(): StructureBuilder {
  return {
    list: () => makeBuilder('list'),
    listItem: () => makeBuilder('listItem'),
    documentTypeList: () => makeBuilder('documentTypeList'),
    document: () => makeBuilder('document'),
    divider: () => makeBuilder('divider'),
  } as unknown as StructureBuilder
}

function buildRoot(): FakeNode {
  return toNode(armGroupStructure(fakeStructureBuilder()))
}

function findItem(node: FakeNode, id: string): FakeNode | undefined {
  return node.items?.find((item) => item.id === id)
}

function articleMenu(): FakeNode {
  const root = buildRoot()
  const articles = findItem(root, 'articles')
  expect(articles).toBeDefined()
  return articles?.child as FakeNode
}

describe('structure du Studio', () => {
  it('expose les rubriques Contenu, Pages et Paramètres', () => {
    const root = buildRoot()

    expect(root.type).toBe('list')
    expect(root.title).toBe('Contenu')
    expect(root.items?.map((item) => item.id)).toEqual([
      'articles',
      'pages',
      'settings',
    ])
    expect(findItem(root, 'pages')?.type).toBe('listItem')
    expect(findItem(root, 'pages')?.title).toBe('Pages institutionnelles')
    expect(findItem(root, 'pages')?.child?.type).toBe('documentTypeList')
  })

  it('propose les vues Brouillons, Programmés et Publiés avec leurs filtres', () => {
    const menu = articleMenu()

    for (const status of ARTICLE_STATUS_ORDER) {
      const item = findItem(menu, `articles-${status}`)
      const list = item?.child

      expect(item, `vue ${status} absente`).toBeDefined()
      expect(item?.type).toBe('listItem')
      expect(item?.title).toBe(ARTICLE_STATUS_LABELS[status])
      expect(list?.type).toBe('documentTypeList')
      expect(list?.filter).toBe(ARTICLE_STATUS_FILTERS[status])
      expect(list?.ordering).toEqual([
        { field: 'publishedAt', direction: 'desc' },
      ])
    }
  })

  it('propose une vue par catégorie issue de la source unique', () => {
    const menu = articleMenu()
    const all = findItem(menu, 'articles-all')

    expect(all?.title).toBe('Tous les articles')
    expect(all?.child?.type).toBe('documentTypeList')
    expect(all?.child?.id).toBe('articles-all-list')
    expect(all?.child?.filter).toBeUndefined()
    expect(all?.child?.ordering).toEqual([
      { field: 'publishedAt', direction: 'desc' },
    ])

    for (const category of ARTICLE_CATEGORIES) {
      const item = findItem(menu, `articles-category-${category.value}`)

      expect(item, `catégorie ${category.value} absente`).toBeDefined()
      expect(item?.title).toBe(category.title)
      expect(item?.child?.filter).toBe(categoryFilter(category.value))
    }
  })

  it('publie les Paramètres du site en document unique', () => {
    const root = buildRoot()
    const settings = findItem(root, 'settings')

    expect(settings?.title).toBe('Paramètres du site')
    expect(settings?.child?.type).toBe('document')
    expect(settings?.child?.schemaType).toBe('settings')
    expect(settings?.child?.documentId).toBe('settings')
  })
})

describe('filtres éditoriaux GROQ', () => {
  it('sépare les trois états autour de publishedAt et now()', () => {
    expect(ARTICLE_STATUS_FILTERS.brouillon).toBe('!defined(publishedAt)')
    expect(ARTICLE_STATUS_FILTERS.programme).toContain('publishedAt > now()')
    expect(ARTICLE_STATUS_FILTERS.publie).toContain('publishedAt <= now()')
  })

  it('échappe les catégories dans le filtre GROQ', () => {
    expect(categoryFilter('ARM GROUP')).toBe('category == "ARM GROUP"')
    expect(categoryFilter('a"b')).toBe('category == "a\\"b"')
  })
})
