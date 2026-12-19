import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/Reveal'
import { getArticlesFiltered, getArticleCategories } from '@/lib/sanity/articles'
import { urlFor } from '@/lib/sanity/image'
import { formatArticleDate } from '@/lib/sanity/article-utils'
import {
  hasActiveFilters,
  parseListParams,
  type ListParams,
  type SearchParamsInput,
} from '@/features/actualites/params'
import { Newspaper, Search, ChevronRight, ChevronLeft, X } from 'lucide-react'

interface ActualitesProps {
  searchParams?: Promise<SearchParamsInput>
}

function buildHref(params: ListParams, page: number): string {
  const sp = new URLSearchParams()
  if (params.q !== '') sp.set('q', params.q)
  if (params.categorie !== '') sp.set('categorie', params.categorie)
  if (page > 1) sp.set('page', String(page))
  const query = sp.toString()
  return query === '' ? '/actualites' : `/actualites?${query}`
}

function pageRange(page: number, pageCount: number): number[] {
  const start = Math.max(1, Math.min(page - 2, pageCount - 4))
  const end = Math.min(pageCount, start + 4)
  const pages: number[] = []
  for (let p = start; p <= end; p += 1) pages.push(p)
  return pages
}

export async function generateMetadata({
  searchParams,
}: ActualitesProps): Promise<Metadata> {
  const params = parseListParams(await searchParams)
  const filtered = hasActiveFilters(params)

  return {
    title: 'Actualités',
    description: 'Toute l’actualité d’ARM GROUP, de ses activités et de ses partenaires.',
    alternates: { canonical: '/actualites' },
    robots: filtered ? { index: false, follow: true } : { index: true, follow: true },
  }
}

export default async function Actualites({ searchParams }: ActualitesProps) {
  const params = parseListParams(await searchParams)
  const categories = await getArticleCategories()
  const { articles, total, page, pageCount, categorie } = await getArticlesFiltered(
    params,
    categories,
  )
  const filtered = hasActiveFilters(params)

  return (
    <>
      <section className="section-padding bg-white">
        <Reveal className="container-max">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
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
            <form
              method="get"
              action="/actualites"
              className="flex flex-col sm:flex-row gap-2 w-full md:w-auto"
              role="search"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-grisTexte absolute left-3 top-1/2 -translate-y-1/2" />
                <label htmlFor="actualites-q" className="sr-only">
                  Rechercher une actualité
                </label>
                <input
                  id="actualites-q"
                  type="search"
                  name="q"
                  defaultValue={params.q}
                  placeholder="Rechercher…"
                  maxLength={100}
                  className="w-full pl-9 pr-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
                />
              </div>
              <label htmlFor="actualites-categorie" className="sr-only">
                Filtrer par catégorie
              </label>
              <select
                id="actualites-categorie"
                name="categorie"
                defaultValue={categorie}
                className="px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
              >
                <option value="">Toutes les catégories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="px-5 py-3 rounded-card bg-nuit text-white text-sm font-semibold hover:bg-profond transition-colors focus:outline-none focus:ring-2 focus:ring-or"
              >
                Filtrer
              </button>
            </form>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <p className="text-grisTexte text-sm" role="status" aria-live="polite">
              {total === 0
                ? 'Aucun article ne correspond à votre recherche.'
                : `${total} article${total > 1 ? 's' : ''}${pageCount > 1 ? ` · page ${page} sur ${pageCount}` : ''}`}
            </p>
            {filtered && (
              <Link
                href="/actualites"
                className="inline-flex items-center gap-1 text-xs font-semibold text-or hover:underline"
              >
                <X className="w-3 h-3" />
                Réinitialiser les filtres
              </Link>
            )}
          </div>

          {articles.length > 0 && (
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
                      <span className="text-grisTexte text-xs mb-3 block">
                        {formatArticleDate(article.publishedAt)}
                      </span>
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
          )}

          {pageCount > 1 && (
            <nav
              aria-label="Pagination des actualités"
              className="flex items-center justify-center gap-2 mt-12"
            >
              {page > 1 ? (
                <Link
                  href={buildHref(params, page - 1)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-card border border-or/20 text-sm text-nuit hover:border-or transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Précédent
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-2 rounded-card border border-or/10 text-sm text-grisTexte/50 cursor-not-allowed">
                  <ChevronLeft className="w-4 h-4" />
                  Précédent
                </span>
              )}
              {pageRange(page, pageCount).map((p) => (
                <Link
                  key={p}
                  href={buildHref(params, p)}
                  aria-current={p === page ? 'page' : undefined}
                  className={`min-w-[2.5rem] px-3 py-2 rounded-card border text-sm font-semibold transition-colors ${
                    p === page
                      ? 'bg-nuit text-white border-nuit'
                      : 'border-or/20 text-nuit hover:border-or'
                  }`}
                >
                  {p}
                </Link>
              ))}
              {page < pageCount ? (
                <Link
                  href={buildHref(params, page + 1)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-card border border-or/20 text-sm text-nuit hover:border-or transition-colors"
                >
                  Suivant
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-2 rounded-card border border-or/10 text-sm text-grisTexte/50 cursor-not-allowed">
                  Suivant
                  <ChevronRight className="w-4 h-4" />
                </span>
              )}
            </nav>
          )}
        </Reveal>
      </section>
    </>
  )
}
