export interface ArticleCategory {
  title: string
  value: string
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  { title: 'ARM GROUP', value: 'ARM GROUP' },
  { title: 'ARM EXPRESS', value: 'ARM EXPRESS' },
  { title: 'ARM HARVEST', value: 'ARM HARVEST' },
  { title: 'ARM ESTATE', value: 'ARM ESTATE' },
  { title: 'Innovation', value: 'Innovation' },
]

export const CATEGORY_ORDER: string[] = ARTICLE_CATEGORIES.map(
  (category) => category.value,
)
