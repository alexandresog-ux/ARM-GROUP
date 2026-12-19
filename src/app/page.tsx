import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { HeroSection } from '@/components/HeroSection'
import { ActivityCard } from '@/components/ActivityCard'
import { Button } from '@/components/Button'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/Reveal'
import { HeroImage } from '@/components/HeroImage'
import { getLatestArticles } from '@/lib/sanity/articles'
import { urlFor } from '@/lib/sanity/image'
import { formatArticleDate } from '@/lib/sanity/article-utils'
import {
  Handshake,
  Lightbulb,
  ShieldCheck,
  Leaf,
  Target,
  ArrowRight,
} from 'lucide-react'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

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

export const revalidate = 60

export default async function Home() {
  const articles = await getLatestArticles(3)
  return (
    <>
      <HeroSection />

      {/* Section : Présentation du groupe */}
      <section className="bg-grisClair section-padding">
        <Reveal className="container-max">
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
              <Image
                src="/images/arm-group-about-hero.webp"
                alt="Équipe ARM GROUP"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-nuit/90 to-transparent">
                <span className="text-xs text-or/60 font-bold uppercase tracking-widest">ARM GROUP</span>
                <h3 className="text-white font-bold text-xl mt-1">Notre identité institutionnelle</h3>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section : Nos activités */}
      <section className="bg-white section-padding">
        <Reveal className="container-max">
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
          <StaggerGroup className="grid md:grid-cols-3 gap-6">
            <StaggerItem>
              <ActivityCard
                name="ARM EXPRESS"
                tagline="Livraison rapide et fiable"
                description="Logistique et livraison de colis avec un réseau de coursiers dédié et une application mobile."
                image="/images/arm-express-card.webp"
                href="/activites/arm-express"
                accent="Logistique"
              />
            </StaggerItem>
            <StaggerItem>
              <ActivityCard
                name="ARM HARVEST"
                tagline="Négoce et valorisation agricole"
                description="De la récolte à la valeur : négoce de céréales, approvisionnement et transformation agricole."
                image="/images/arm-harvest-card.webp"
                href="/activites/arm-harvest"
                accent="Agriculture"
              />
            </StaggerItem>
            <StaggerItem>
              <ActivityCard
                name="ARM ESTATE"
                tagline="Immobilier et développement"
                description="Concevoir demain : projets résidentiels, commerciaux et fonciers à fort potentiel."
                image="/images/arm-estate-card.webp"
                href="/activites/arm-estate"
                accent="Immobilier"
              />
            </StaggerItem>
          </StaggerGroup>
        </Reveal>
      </section>

      {/* Section : Nos engagements */}
      <section className="bg-nuit section-padding text-white">
        <Reveal className="container-max">
          <div className="text-center mb-16">
            <h2 className="font-titres text-3xl font-bold mb-4">
              CE QUI NOUS RASSEMBLE.
            </h2>
            <p className="text-white/70 text-lg">
              Cinq piliers qui guident chacune de nos décisions et actions.
            </p>
          </div>
          <StaggerGroup className="grid md:grid-cols-5 gap-6">
            {engagements.map((e, i) => (
              <StaggerItem key={i} className="text-center p-4 border border-or/10 rounded-card hover:border-or/30 transition-colors group">
                <div className="w-12 h-12 bg-or/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-or group-hover:text-nuit transition-colors">
                  {e.icon}
                </div>
                <h3 className="font-bold text-white group-hover:text-or transition-colors text-sm font-titres">
                  {e.title}
                </h3>
                <p className="text-white/70 text-xs leading-relaxed mt-3">
                  {e.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </section>

      {/* Section : Notre vision */}
      <section className="bg-nuit section-padding relative overflow-hidden">
        <HeroImage
          src="/images/arm-group-vision-banner.webp"
          className="opacity-40"
          priority={false}
        />
        <Reveal className="container-max relative z-10">
          <div className="max-w-2xl text-center">
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              NOTRE VISION
            </span>
            <h2 className="font-titres text-3xl md:text-5xl font-bold text-white mb-6">
              PENSER AUJOURD’HUI.<br />
              CONSTRUIRE DEMAIN.
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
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
        </Reveal>
      </section>

      {/* Section : Partenariats */}
      <section className="bg-grisClair section-padding">
        <Reveal className="container-max text-center">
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
        </Reveal>
      </section>

      {/* Section : Actualités */}
      <section className="bg-white section-padding">
        <Reveal className="container-max">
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
          <StaggerGroup className="grid md:grid-cols-3 gap-6">
            {articles.map((a) => (
              <StaggerItem key={a.slug}>
                <article className="border border-or/10 rounded-card overflow-hidden hover:border-or/30 transition-colors h-full flex flex-col">
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={urlFor(a.coverImage, 800)}
                      alt={a.coverImage.alt || a.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-or text-xs font-bold uppercase tracking-widest block mb-1">{a.category}</span>
                    <span className="text-grisTexte text-xs mb-2 block">{formatArticleDate(a.publishedAt)}</span>
                    <h3 className="font-titres text-base font-bold text-nuit mb-2">{a.title}</h3>
                    <p className="text-grisTexte text-sm mb-4 flex-1">{a.excerpt}</p>
                    <Link href={`/actualites/${a.slug}`} className="text-or text-xs font-semibold flex items-center gap-1">
                      Lire la suite <ArrowRight className="w-3 h-3" />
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
