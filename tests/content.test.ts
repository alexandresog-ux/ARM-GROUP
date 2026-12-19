import { describe, expect, it } from 'vitest'
import {
  articleCategories,
  articles,
  getArticleBySlug,
  getArticles,
} from '@/data/content'

describe('contenu éditorial', () => {
  it('expose des articles aux slugs uniques et aux dates valides', () => {
    const slugs = articles.map((article) => article.slug)

    expect(new Set(slugs).size).toBe(articles.length)
    for (const article of articles) {
      expect(article.slug).toMatch(/^[a-z0-9-]+$/)
      expect(Number.isNaN(Date.parse(article.isoDate))).toBe(false)
      expect(article.content.length).toBeGreaterThan(0)
    }
  })

  it('liste les catégories sans doublon', () => {
    expect(articleCategories).toEqual(
      Array.from(new Set(articles.map((article) => article.category))),
    )
    expect(new Set(articleCategories).size).toBe(articleCategories.length)
  })

  it('limite le nombre d’articles retournés', () => {
    expect(getArticles()).toHaveLength(articles.length)
    expect(getArticles(2)).toEqual(articles.slice(0, 2))
    expect(getArticles(0)).toEqual([])
  })

  it('retrouve un article par son slug', () => {
    const [first] = articles

    expect(getArticleBySlug(first.slug)).toBe(first)
    expect(getArticleBySlug('slug-inconnu')).toBeUndefined()
  })
})
