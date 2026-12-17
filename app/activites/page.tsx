import type { Metadata } from 'next'
import { ActivityCard } from '@/components/ActivityCard'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/Reveal'
import { HeroImage } from '@/components/HeroImage'
import { PageRenderer } from '@/components/PageRenderer'
import { getPageBySlug } from '@/lib/sanity/pages'
import { Truck, Wheat, Building } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Nos activités',
  description: 'Trois secteurs, une vision commune : ARM EXPRESS, ARM HARVEST et ARM ESTATE.',
  alternates: { canonical: '/activites' },
}

export const revalidate = 60

export default async function Activites() {
  const page = await getPageBySlug('activites').catch(() => null)

  if (page) {
    return <PageRenderer page={page} />
  }

  return (
    <>
      <section className="bg-nuit section-padding relative overflow-hidden">
        <HeroImage src="/images/arm-group-vision-banner.webp" className="opacity-50" />
        <div className="container-max relative z-10">
          <Reveal className="max-w-3xl text-center">
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              NOS ACTIVITÉS
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              TROIS SECTEURS.<br />
              UNE VISION COMMUNE.
            </h1>
            <p className="text-white/85 text-lg leading-relaxed mb-10">
              Chaque activité possède sa propre identité, son positionnement et
              ses enjeux, au service d’une même ambition : bâtir demain.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white section-padding">
        <Reveal className="container-max">
          <StaggerGroup className="grid md:grid-cols-3 gap-6">
            <StaggerItem>
              <ActivityCard
                name="ARM EXPRESS"
                tagline="Livraison rapide et fiable"
                description="Logistique et livraison de colis avec un réseau de coursiers dédié et une application mobile pour le suivi en temps réel."
                image="/images/arm-express-card.webp"
                href="/activites/arm-express"
                accent="Logistique"
              />
            </StaggerItem>
            <StaggerItem>
              <ActivityCard
                name="ARM HARVEST"
                tagline="Négoce et valorisation agricole"
                description="De la récolte à la valeur : négoce de céréales, approvisionnement, transformation agricole et développement durable."
                image="/images/arm-harvest-card.webp"
                href="/activites/arm-harvest"
                accent="Agriculture"
              />
            </StaggerItem>
            <StaggerItem>
              <ActivityCard
                name="ARM ESTATE"
                tagline="Immobilier et développement"
                description="Concevoir demain : projets résidentiels, commerciaux et fonciers à fort potentiel de valorisation."
                image="/images/arm-estate-card.webp"
                href="/activites/arm-estate"
                accent="Immobilier"
              />
            </StaggerItem>
          </StaggerGroup>
        </Reveal>
      </section>

      <section className="bg-grisClair section-padding">
        <Reveal className="container-max">
          <StaggerGroup className="grid md:grid-cols-3 gap-8 items-start">
            {[{
              icon: <Truck className="w-6 h-6 text-or" />,
              title: 'Rapidité',
              desc: 'Des délais de livraison optimisés grâce à un réseau de coursiers interne.',
            }, {
              icon: <Wheat className="w-6 h-6 text-or" />,
              title: 'Valorisation',
              desc: 'Une approche durable qui transforme les récoltes en valeur économique.',
            }, {
              icon: <Building className="w-6 h-6 text-or" />,
              title: 'Qualité',
              desc: 'Des projets immobiliers conçus pour durer et créer du patrimoine.',
            }].map((item, i) => (
              <StaggerItem key={i} className="bg-white p-6 rounded-card border border-or/10 shadow-sm">
                <div className="w-10 h-10 bg-or/10 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit mb-2">{item.title}</h4>
                <p className="text-grisTexte text-sm leading-relaxed">{item.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </section>
    </>
  )
}
