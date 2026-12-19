import type { Metadata } from 'next'
import Image from 'next/image'
import { Button } from '@/components/Button'
import { Breadcrumb } from '@/components/Breadcrumb'
import { HeroImage } from '@/components/HeroImage'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/structured-data'
import { Building, House, HardHat, Map } from 'lucide-react'

export const metadata: Metadata = {
  title: 'ARM ESTATE — Concevoir demain',
  description: 'ARM ESTATE : projets immobiliers résidentiels, commerciaux et fonciers à fort potentiel.',
  alternates: { canonical: '/activites/arm-estate' },
}

export default function ArmEstate() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Nos activités', path: '/activites' },
          { name: 'ARM ESTATE', path: '/activites/arm-estate' },
        ])}
      />
      <section className="relative section-padding overflow-hidden">
        <HeroImage src="/images/arm-estate-card.webp" className="opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/80 to-transparent" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl">
            <Breadcrumb
              light
              items={[
                { label: 'Accueil', href: '/' },
                { label: 'Nos activités', href: '/activites' },
                { label: 'ARM ESTATE' },
              ]}
            />
            <span className="text-orLumineux font-bold text-xs uppercase tracking-widest block mb-4">
              ARM ESTATE
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              CONCEVOIR<br />
              DEMAIN.
            </h1>
            <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-lg">
              ARM ESTATE développe des projets résidentiels, commerciaux et
              fonciers à fort potentiel, avec une approche qualité et un
              accompagnement personnalisé.
            </p>
            <Button variant="primary" href="/contact" arrow>
              Nous contacter
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-12 text-center">
            CINQ ENGAGEMENTS QUALITÉ
          </h2>
          <div className="grid md:grid-cols-5 gap-6 mb-16">
            {[{
              icon: <Building className="w-6 h-6 text-or" />,
              title: 'Qualité',
            }, {
              icon: <HardHat className="w-6 h-6 text-or" />,
              title: 'Sécurité juridique',
            }, {
              icon: <Map className="w-6 h-6 text-or" />,
              title: 'Emplacements',
            }, {
              icon: <House className="w-6 h-6 text-or" />,
              title: 'Rendement',
            }, {
              icon: <HardHat className="w-6 h-6 text-or" />,
              title: 'Accompagnement',
            }].map((item, i) => (
              <div key={i} className="text-center p-4 border border-or/10 rounded-card">
                <div className="w-10 h-10 bg-or/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit text-sm">{item.title}</h4>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[{
              title: 'Résidentiel',
              desc: 'Logements conçus pour le confort et la valorisation du patrimoine.',
              img: 'https://images.unsplash.com/photo-1600607686527-6fb08778e261?q=80&w=800&auto=format&fit=crop',
            }, {
              title: 'Commercial',
              desc: 'Espaces commerciaux et bureaux adaptés aux besoins des entreprises.',
              img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
            }, {
              title: 'Foncier',
              desc: 'Terrains à bâtir dans des zones à fort potentiel de développement.',
              img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
            }].map((item, i) => (
              <div key={i} className="group relative h-64 overflow-hidden rounded-card border border-or/10">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nuit/90 via-nuit/40 to-transparent flex flex-col justify-end p-6">
                  <h4 className="font-bold text-white text-lg mb-1">{item.title}</h4>
                  <p className="text-white/75 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
