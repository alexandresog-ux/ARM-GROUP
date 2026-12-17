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

export type PageIcon =
  | 'Building'
  | 'Building2'
  | 'Globe2'
  | 'Handshake'
  | 'Lightbulb'
  | 'ShieldCheck'
  | 'Target'
  | 'Truck'
  | 'Users'
  | 'Wheat'

export interface PageImage {
  asset?: { _ref?: string; _type?: string }
  alt?: string
  caption?: string
  captionEyebrow?: string
}

export interface PageHero {
  eyebrow?: string
  heading: string
  intro?: string
  image?: PageImage
  align?: 'left' | 'center'
  overlay?: 'plain' | 'gradient'
}

export interface PageItem {
  title: string
  description?: string
  eyebrow?: string
  accent?: string
  icon?: PageIcon
  href?: string
  image?: PageImage
}

export interface PageCta {
  label: string
  href: string
  variant?: 'primary' | 'secondary'
}

export interface PagePanel {
  title: string
  body?: string
  contactLabel?: string
  contactValue?: string
  cta?: { label: string; href: string }
}

export type PageSectionLayout =
  | 'text'
  | 'iconCards'
  | 'activityCards'
  | 'checklist'
  | 'split'
  | 'note'

export interface PageSectionFull {
  key: string
  eyebrow?: string
  heading?: string
  headingLevel?: 'h2' | 'h3'
  layout?: PageSectionLayout
  tone?: 'light' | 'muted' | 'dark'
  centered?: boolean
  columns?: number
  cardVariant?: 'default' | 'prominent' | 'compact' | 'centered'
  body?: PortableTextBlock[]
  items?: PageItem[]
  image?: PageImage
  cta?: PageCta
  panel?: PagePanel
}

export interface SanityPage {
  _id: string
  title: string
  slug: string
  intro?: string
  hero?: PageHero
  sectionsMode?: 'stacked' | 'flow'
  sections?: PageSectionFull[]
  seo?: PageSeo
}
