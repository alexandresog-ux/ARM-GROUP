import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/Button'
import { HeroSection } from '@/components/HeroSection'
import { ActivityCard } from '@/components/ActivityCard'
import {
  Handshake,
  Lightbulb,
  ShieldCheck,
  Leaf,
  Target,
  Building2,
  ArrowRight,
} from 'lucide-react'

const engagements = [
  {
    icon: <Handshake className="w-6 h-6" />,
    title: 'Partenariat',
    desc: 'Nous construisons des relations durables avec nos clients, investisseurs et partenaires.',
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: 'Innovation',
    desc: 'Nous intégrons les technologies les plus avancées pour créer de la valeur.',
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Excellence',
    desc: 'Une exigence de qualité dans chaque projet, chaque service, chaque livraison.',
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: 'Développement durable',
    desc: 'Des activités responsables qui respectent les hommes et l’environnement.',
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Création de valeur',
    desc: 'Nous transformons les opportunités en résultats concrets et mesurables.',
  },
]

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />

      {/* Section : Présentation du groupe */}
      <section className="bg-grisClair section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-titres text-3xl font-bold text-nuit mb-4">
                UNE VISION COMMUNE.<br />
                DES ACTIVITÉS COMPLÉMENTAIRES.
              </h2>
              <p className="text-grisTexte text-lg leading-relaxed mb-6">
                ARM GROUP est un groupe institutionnel multisectoriel qui opère
                dans des secteurs stratégiques à fort impact. Nous conjuguons
                logistique, agriculture et immobilier autour d’une même
                ambition : bâtir demain, ensemble.
              </p>
              <Link href="/a-propos">
                <Button variant="secondary" arrow>
                  En savoir plus
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-card overflow-hidden shadow-xl border border-or/10">
              <img
                src="/images/arm-group-about-hero.webp"
                alt="Équipe ARM GROUP"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-nuit/90 to-transparent">
                <span className="text-xs text-or/60 font-bold uppercase tracking-widest">ARM GROUP</span>
                <h3 className="text-white font-bold text-xl mt-1">Notre identité institutionnelle</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section : Nos activités */}
      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="font-titres text-3xl font-bold text-nuit mb-4">
              TROIS ACTIVITÉS.<br />
              UNE MÊME AMBITION.
            </h2>
            <p className="text-grisTexte text-lg max-w-2xl mx-auto">
              Chacune de nos activités opère avec son identité propre, tout en
              partageant la signature institutionnelle d’ARM GROUP.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <ActivityCard
              name="ARM EXPRESS"
              tagline="Livraison rapide et fiable"
              description="Logistique et livraison de colis avec un réseau de coursiers dédié et une application mobile."
              image="/images/arm-express-card.webp"
              href="/activites/arm-express"
              accent="Logistique"
            />
            <ActivityCard
              name="ARM HARVEST"
              tagline="Négoce et valorisation agricole"
              description="De la récolte à la valeur : négoce de céréales, approvisionnement et transformation agricole."
              image="/images/arm-harvest-card.webp"
              href="/activites/arm-harvest"
              accent="Agriculture"
            />
            <ActivityCard
              name="ARM ESTATE"
              tagline="Immobilier et développement"
              description="Concevoir demain : projets résidentiels, commerciaux et fonciers à fort potentiel."
              image="/images/arm-estate-card.webp"
              href="/activites/arm-estate"
              accent="Immobilier"
            />
          </div>
        </div>
      </section>

      {/* Section : Nos engagements */}
      <section className="bg-nuit section-padding text-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="font-titres text-3xl font-bold mb-4">
              CE QUI NOUS RASSEMBLE.
            </h2>
            <p className="text-or/40 text-lg">
              Cinq piliers qui guident chacune de nos décisions et actions.
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {engagements.map((e, i) => (
              <div key={i} className="text-center p-4 border border-or/10 rounded-card hover:border-or/30 transition-colors group">
                <div className="w-12 h-12 bg-or/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-or group-hover:text-nuit transition-colors">
                  {e.icon}
                </div>
                <h3 className="font-bold text-nuit group-hover:text-or transition-colors text-sm font-titres">
                  {e.title}
                </h3>
                <p className="text-or/30 text-xs leading-relaxed mt-3">
                  {e.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section : Notre vision */}
      <section className="bg-nuit section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/arm-group-vision-banner.webp')] bg-cover bg-center opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl text-center">
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              NOTRE VISION
            </span>
            <h2 className="font-titres text-3xl md:text-5xl font-bold text-white mb-6">
              PENSER AUJOURD’HUI.<br />
              CONSTRUIRE DEMAIN.
            </h2>
            <p className="text-or/30 text-lg leading-relaxed mb-8">
              ARM GROUP se projette au-delà du présent pour accompagner le
              développement des territoires et des entreprises, avec une
              ambition internationale et une identité africaine contemporaine.
            </p>
            <Link href="/notre-vision">
              <Button variant="secondary" arrow>
                Découvrir notre vision
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Section : Partenariats */}
      <section className="bg-grisClair section-padding">
        <div className="container-max text-center">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-4">
            CONSTRUISONS ENSEMBLE DE NOUVELLES OPPORTUNITÉS.
          </h2>
          <p className="text-grisTexte text-lg mb-8 max-w-2xl mx-auto">
            ARM GROUP est ouvert aux collaborations et aux partenariats
            permettant de développer ses activités dans tous ses secteurs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/devenir-partenaire" arrow>
              Devenir partenaire
            </Button>
            <Button variant="secondary" href="/contact" arrow>
              Nous contacter
            </Button>
          </div>
        </div>
      </section>

      {/* Section : Actualités */}
      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-titres text-3xl font-bold text-nuit mb-2">
                SUIVEZ L’ÉVOLUTION D’ARM GROUP.
              </h2>
              <p className="text-grisTexte">Actualités récentes du groupe.</p>
            </div>
            <Link href="/actualites" className="text-or font-semibold text-sm hover:underline">
              Voir toutes les actualités →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Nouveau partenariat stratégique',
                cat: 'ARM GROUP',
                date: '15 mars 2024',
                excerpt: 'ARM GROUP signe un accord de collaboration avec un acteur logistique régional.',
                img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop',
              },
              {
                title: 'Lancement ARM HARVEST',
                cat: 'ARM HARVEST',
                date: '10 février 2024',
                excerpt: 'Ouverture du premier centre de négoce de céréales dans la région.',
                img: 'https://images.unsplash.com/photo-1625246213410-1829807f83b2?q=80&w=800&auto=format&fit=crop',
              },
              {
                title: 'Projet immobilier 2024',
                cat: 'ARM ESTATE',
                date: '5 janvier 2024',
                excerpt: 'Nouveau programme résidentiel à fort rendement locatif.',
                img: 'https://images.unsplash.com/photo-1600596542815-4ad49c73205c?q=80&w=800&auto=format&fit=crop',
              },
            ].map((a) => (
              <article key={a.title} className="border border-or/10 rounded-card overflow-hidden hover:border-or/30 transition-colors">
                <div className="h-40 overflow-hidden">
                  <img src={a.img} alt={a.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-4">
                  <span className="text-or text-xs font-bold uppercase tracking-widest block mb-1">{a.cat}</span>
                  <span className="text-grisTexte text-xs mb-2 block">{a.date}</span>
                  <h3 className="font-titres text-base font-bold text-nuit mb-2">{a.title}</h3>
                  <p className="text-grisTexte text-sm mb-4">{a.excerpt}</p>
                  <Link href="/actualites" className="text-or text-xs font-semibold flex items-center gap-1">
                    Lire la suite <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
