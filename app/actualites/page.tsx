import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/Reveal'
import { getArticles, getArticleCategories } from '@/lib/sanity/articles'
import { urlFor } from '@/lib/sanity/image'
import { formatArticleDate } from '@/lib/sanity/article-utils'
import { Newspaper, Search, ChevronRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Actualités',
  description: 'Toute l’actualité d’ARM GROUP, de ses activités et de ses partenaires.',
  alternates: { canonical: '/actualites' },
}

export const revalidate = 60

export default async function Actualites() {
  const [articles, categories] = await Promise.all([
    getArticles(),
    getArticleCategories(),
  ])
  return (
    <>
      <section className="section-padding bg-white">
        <Reveal className="container-max">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 text-or font-bold text-xs uppercase tracking-widest mb-4">
                <Newspaper className="w-4 h-4" />
                ACTUALITÉS
              </div>
              <h1 className="font-titres text-4xl font-bold text-nuit mb-4">
                SUIVEZ L’ÉVOLUTION D’ARM GROUP.
              </h1>
              <p className="text-grisTexte text-lg">
                Toute l’actualité du groupe, de ses activités et de ses partenaires.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-grisTexte absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Rechercher…"
                  className="w-full pl-9 pr-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
                />
              </div>
              <select className="px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm">
                <option>Toutes les catégories</option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <StaggerGroup className="grid md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <StaggerItem key={article.slug}>
                <article className="border border-or/10 rounded-card overflow-hidden hover:border-or/30 transition-colors h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={urlFor(article.coverImage, 800)}
                      alt={article.coverImage.alt || article.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-or text-xs font-bold uppercase tracking-widest block mb-2">
                      {article.category}
                    </span>
                    <span className="text-grisTexte text-xs mb-3 block">{formatArticleDate(article.publishedAt)}</span>
                    <h2 className="font-titres text-lg font-bold text-nuit mb-3 leading-tight">
                      {article.title}
                    </h2>
                    <p className="text-grisTexte text-sm leading-relaxed mb-6 flex-1">
                      {article.excerpt}
                    </p>
                    <Link
                      href={`/actualites/${article.slug}`}
                      className="text-or text-xs font-semibold flex items-center gap-1 hover:underline"
                    >
                      Lire la suite <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </section>
    </>
  )
}
