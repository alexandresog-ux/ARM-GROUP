import type { SanityImageSource } from '@sanity/image-url'
import type { PortableTextBlock } from '@portabletext/react'

export type ArticleCoverImage = SanityImageSource & {
  alt?: string
}

export interface ArticleSeo {
  metaTitle?: string
  metaDescription?: string
  ogImage?: ArticleCoverImage
}

export interface SanityArticle {
  _id: string
  title: string
  slug: string
  excerpt: string
  category: string
  publishedAt: string
  author?: string
  coverImage: ArticleCoverImage
  body: PortableTextBlock[]
  seo?: ArticleSeo
}

export interface ArticleListItem {
  _id: string
  title: string
  slug: string
  excerpt: string
  category: string
  publishedAt: string
  coverImage: ArticleCoverImage
}
