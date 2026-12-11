import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  getArticleBySlug,
  getArticleSlugs,
} from '@/lib/sanity/articles'
import { urlFor, urlForCrop } from '@/lib/sanity/image'
import {
  formatArticleDate,
  getOgImageSource,
  toArticleDate,
} from '@/lib/sanity/article-utils'
import { PortableTextBody } from '@/components/PortableTextBody'
import { Breadcrumb } from '@/components/Breadcrumb'
import { JsonLd } from '@/components/JsonLd'
import { articleSchema, breadcrumbSchema } from '@/lib/structured-data'
import { CalendarDays, Share2 } from 'lucide-react'

interface PageProps {
  params: Promise<{ slug: string }>
}

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://armgroup.com'

export const revalidate = 60

export async function generateStaticParams(): Promise<
  { slug: string }[]
> {
  const slugs = await getArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    return { title: 'Article introuvable' }
  }

  const ogImageUrl = urlForCrop(getOgImageSource(article), 1200, 630)

  return {
    title: article.seo?.metaTitle || article.title,
    description: article.seo?.metaDescription || article.excerpt,
    alternates: { canonical: `/actualites/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.seo?.metaTitle || article.title,
      description: article.seo?.metaDescription || article.excerpt,
      url: `/actualites/${article.slug}`,
      publishedTime: toArticleDate(article.publishedAt),
      images: [
        { url: ogImageUrl, alt: article.coverImage.alt || article.title },
      ],
    },
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) notFound()

  const ogImageUrl = urlForCrop(getOgImageSource(article), 1200, 630)
  const shareUrl = `${baseUrl}/actualites/${article.slug}`
  const shareText = encodeURIComponent(article.title)

  const breadcrumbItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Actualités', path: '/actualites' },
    { name: article.title, path: `/actualites/${article.slug}` },
  ]

  const schemaInput = {
    slug: article.slug,
    title: article.title,
    category: article.category,
    date: formatArticleDate(article.publishedAt),
    isoDate: toArticleDate(article.publishedAt),
    excerpt: article.excerpt,
    image: ogImageUrl,
    content: [] as string[],
  }

  return (
    <>
      <JsonLd
        data={[articleSchema(schemaInput), breadcrumbSchema(breadcrumbItems)]}
      />

      <section className="relative section-padding overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url('${urlFor(article.coverImage, 1600)}')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/80 to-transparent" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl">
            <Breadcrumb
              light
              items={[
                { label: 'Accueil', href: '/' },
                { label: 'Actualités', href: '/actualites' },
                { label: article.title },
              ]}
            />
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              {article.category}
            </span>
            <h1 className="font-titres text-3xl md:text-5xl font-bold text-white mb-6">
              {article.title}
            </h1>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <time dateTime={toArticleDate(article.publishedAt)}>
                {formatArticleDate(article.publishedAt)}
              </time>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="max-w-3xl mx-auto">
            <div className="relative h-64 md:h-96 rounded-card overflow-hidden border border-or/10 mb-10">
              <Image
                src={urlFor(article.coverImage, 1200)}
                alt={article.coverImage.alt || article.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </div>
            <PortableTextBody value={article.body} />

            <div className="mt-10 pt-6 border-t border-or/10 flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-2 text-sm font-bold text-nuit">
                <Share2 className="w-4 h-4 text-or" aria-hidden="true" />{' '}
                Partager
              </span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-bleuLumineux hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={`https://x.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-bleuLumineux hover:underline"
              >
                X
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-bleuLumineux hover:underline"
              >
                Facebook
              </a>
            </div>

            <div className="mt-10">
              <Link
                href="/actualites"
                className="text-or font-semibold text-sm hover:underline"
              >
                ← Retour aux actualités
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
