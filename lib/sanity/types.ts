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

export interface SiteContact {
  email: string
  partnershipEmail: string
  phone?: string
  address?: string
  addressCountry: string
}

export interface SiteSocial {
  linkedin?: string
  x?: string
  instagram?: string
}

export interface ArmExpressLinks {
  androidUrl?: string
  apkUrl?: string
}

export interface SanitySettings {
  _id: string
  name: string
  signature: string
  baseline: string
  contact: SiteContact
  social?: SiteSocial
  armExpress?: ArmExpressLinks
}

export interface PageSection {
  key: string
  eyebrow?: string
  heading: string
  body: PortableTextBlock[]
}

export interface PageSeo {
  metaTitle?: string
  metaDescription?: string
  ogImage?: ArticleCoverImage
}

export interface SanityPage {
  _id: string
  title: string
  slug: string
  intro?: string
  sections?: PageSection[]
  seo?: PageSeo
}
