import { groq } from 'next-sanity'

const publishedClause = `dateTime(publishedAt) <= dateTime(now())`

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

export const articlesQuery = groq`*[_type == "article" && defined(slug.current) && ${publishedClause}] | order(publishedAt desc) { ${articleFields} }`

export const latestArticlesQuery = groq`*[_type == "article" && defined(slug.current) && ${publishedClause}] | order(publishedAt desc)[0...$limit] { ${articleFields} }`

export const articleBySlugQuery = groq`*[_type == "article" && slug.current == $slug && ${publishedClause}][0] { ${articleFields} }`

export const articleSlugsQuery = groq`*[_type == "article" && defined(slug.current) && ${publishedClause}][].slug.current`

export const articleCategoriesQuery = groq`array::unique(*[_type == "article" && defined(category) && ${publishedClause}].category)`

const articleListFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  category,
  publishedAt,
  coverImage { ..., alt }
`

const articleFilterClause = `defined(slug.current) &&
  ${publishedClause} &&
  ($pattern == "" || title match $pattern || excerpt match $pattern) &&
  ($categorie == "" || category == $categorie)`

export const articlesFilteredQuery = groq`*[_type == "article" && ${articleFilterClause}] | order(publishedAt desc)[$start...$end] { ${articleListFields} }`

export const articlesCountQuery = groq`count(*[_type == "article" && ${articleFilterClause}])`

export const sitemapArticlesQuery = groq`*[_type == "article" && defined(slug.current) && ${publishedClause}] | order(publishedAt desc) { "slug": slug.current, publishedAt, _updatedAt }`

const pageFields = `
  _id,
  title,
  "slug": slug.current,
  intro,
  hero {
    eyebrow,
    heading,
    intro,
    image { ..., alt, caption, captionEyebrow },
    align,
    overlay
  },
  sectionsMode,
  sections[] {
    key,
    eyebrow,
    heading,
    headingLevel,
    layout,
    tone,
    centered,
    columns,
    cardVariant,
    body,
    items[] {
      title,
      description,
      eyebrow,
      accent,
      icon,
      href,
      image { ..., alt, caption, captionEyebrow }
    },
    image { ..., alt, caption, captionEyebrow },
    cta { label, href, variant },
    panel {
      title,
      body,
      contactLabel,
      contactValue,
      cta { label, href }
    }
  },
  seo { metaTitle, metaDescription, ogImage { ..., alt } }
`

export const settingsQuery = groq`*[_type == "settings"] | order(_updatedAt desc)[0] {
  _id,
  name,
  signature,
  baseline,
  contact { email, partnershipEmail, phone, address, addressCountry },
  social { linkedin, x, instagram },
  armExpress { androidUrl, apkUrl }
}`

export const pageBySlugQuery = groq`*[_type == "page" && slug.current == $slug][0] { ${pageFields} }`

export const pageSlugsQuery = groq`*[_type == "page" && defined(slug.current)][].slug.current`
