import type { StructureBuilder } from 'sanity/structure'
import { ARTICLE_CATEGORIES } from '../src/lib/sanity/categories'

export const ARTICLE_STATUS_FILTERS = {
  brouillon: '!defined(publishedAt)',
  programme: 'defined(publishedAt) && publishedAt > now()',
  publie: 'defined(publishedAt) && publishedAt <= now()',
} as const

export type ArticleStatusKey = keyof typeof ARTICLE_STATUS_FILTERS

export const ARTICLE_STATUS_LABELS: Record<ArticleStatusKey, string> = {
  brouillon: 'Brouillons',
  programme: 'Programmés',
  publie: 'Publiés',
}

export const ARTICLE_STATUS_ORDER: ArticleStatusKey[] = [
  'brouillon',
  'programme',
  'publie',
]

export function categoryFilter(category: string): string {
  return `category == ${JSON.stringify(category)}`
}

const ARTICLE_ORDERING = [{ field: 'publishedAt', direction: 'desc' as const }]

export function armGroupStructure(S: StructureBuilder) {
  const articleView = (id: string, title: string, filter?: string) => {
    const list = S.documentTypeList('article')
      .id(`${id}-list`)
      .title(title)
      .defaultOrdering(ARTICLE_ORDERING)

    return S.listItem()
      .id(id)
      .title(title)
      .child(filter ? list.filter(filter) : list)
  }

  return S.list()
    .id('root')
    .title('Contenu')
    .items([
      S.listItem()
        .id('articles')
        .title('Articles')
        .child(
          S.list()
            .id('articles-menu')
            .title('Articles')
            .items([
              articleView('articles-all', 'Tous les articles'),
              ...ARTICLE_STATUS_ORDER.map((status) =>
                articleView(
                  `articles-${status}`,
                  ARTICLE_STATUS_LABELS[status],
                  ARTICLE_STATUS_FILTERS[status],
                ),
              ),
              S.divider(),
              ...ARTICLE_CATEGORIES.map((category) =>
                articleView(
                  `articles-category-${category.value}`,
                  category.title,
                  categoryFilter(category.value),
                ),
              ),
            ]),
        ),
      S.listItem()
        .id('pages')
        .title('Pages institutionnelles')
        .child(
          S.documentTypeList('page')
            .id('pages-list')
            .title('Pages institutionnelles'),
        ),
      S.listItem()
        .id('settings')
        .title('Paramètres du site')
        .child(
          S.document()
            .schemaType('settings')
            .documentId('settings'),
        ),
    ])
}
