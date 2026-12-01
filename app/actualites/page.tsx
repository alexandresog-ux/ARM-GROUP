import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Newspaper, Search, Filter, ChevronRight } from 'lucide-react'

const categories = ['ARM GROUP', 'ARM EXPRESS', 'ARM HARVEST', 'ARM ESTATE', 'Partenariats', 'Innovation']

const articles = [
  {
    slug: 'nouveau-partenariat-strategique',
    title: 'Nouveau partenariat stratégique',
    category: 'ARM GROUP',
    date: '15 mars 2024',
    excerpt: 'ARM GROUP signe un accord de collaboration avec un acteur logistique régional pour renforcer son réseau de distribution.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop',
  },
  {
    slug: 'lancement-arm-harvest',
    title: 'Lancement ARM HARVEST',
    category: 'ARM HARVEST',
    date: '10 février 2024',
    excerpt: 'Ouverture du premier centre de négoce de céréales dans la région, marquant une étape clé pour le pôle agricole.',
    image: 'https://images.unsplash.com/photo-1625246213410-1829807f83b2?q=80&w=800&auto=format&fit=crop',
  },
  {
    slug: 'projet-immobilier-2024',
    title: 'Projet immobilier 2024',
    category: 'ARM ESTATE',
    date: '5 janvier 2024',
    excerpt: 'Nouveau programme résidentiel à fort rendement locatif, avec une approche qualité et durabilité.',
    image: 'https://images.unsplash.com/photo-1600596542815-4ad49c73205c?q=80&w=800&auto=format&fit=crop',
  },
  {
    slug: 'application-arm-express',
    title: 'Nouvelle version ARM EXPRESS',
    category: 'ARM EXPRESS',
    date: '20 décembre 2023',
    excerpt: 'Mise à jour de l’application mobile avec suivi en temps réel et gestion simplifiée des envois.',
    image: 'https://images.unsplash.com/photo-1585574641539-2c1f756f5f28?q=80&w=800&auto=format&fit=crop',
  },
]

export default function Actualites() {
  return (
    <main>
      <Header />
      <section className="section-padding bg-white">
        <div className="container-max">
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
              <input
                type="text"
                placeholder="Rechercher…"
                className="flex-1 px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
              />
              <select className="px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm">
                <option>Toutes les catégories</option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article key={article.slug} className="border border-or/10 rounded-card overflow-hidden hover:border-or/30 transition-colors">
                <div className="h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="text-or text-xs font-bold uppercase tracking-widest block mb-2">
                    {article.category}
                  </span>
                  <span className="text-grisTexte text-xs mb-3 block">{article.date}</span>
                  <h3 className="font-titres text-lg font-bold text-nuit mb-3 leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-grisTexte text-sm leading-relaxed mb-6">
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
            ))}
          </div>

          <div className="mt-12 flex justify-center gap-2">
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border transition-colors ${
                  p === 1 ? 'bg-or text-nuit border-or' : 'bg-white text-grisTexte border-or/20 hover:bg-or/10'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
