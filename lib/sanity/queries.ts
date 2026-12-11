import { groq } from 'next-sanity'

const articleFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  category,
  publishedAt,
  author,
  coverImage { ..., alt },
  body,
  seo { metaTitle, metaDescription, ogImage { ..., alt } }
`

export const articlesQuery = groq`*[_type == "article" && defined(slug.current)] | order(publishedAt desc) { ${articleFields} }`

export const latestArticlesQuery = groq`*[_type == "article" && defined(slug.current)] | order(publishedAt desc)[0...$limit] { ${articleFields} }`

export const articleBySlugQuery = groq`*[_type == "article" && slug.current == $slug][0] { ${articleFields} }`

export const articleSlugsQuery = groq`*[_type == "article" && defined(slug.current)][].slug.current`

export const articleCategoriesQuery = groq`array::unique(*[_type == "article" && defined(category)].category)`

export const sitemapArticlesQuery = groq`*[_type == "article" && defined(slug.current)] | order(publishedAt desc) { "slug": slug.current, publishedAt, _updatedAt }`
