import type { Metadata } from 'next'
import Image from 'next/image'
import { Button } from '@/components/Button'
import { Breadcrumb } from '@/components/Breadcrumb'
import { HeroImage } from '@/components/HeroImage'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/structured-data'
import { Wheat, Warehouse, Factory, Recycle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'ARM HARVEST — De la récolte à la valeur',
  description: 'ARM HARVEST : négoce de céréales, approvisionnement, transformation et valorisation agricole durable.',
  alternates: { canonical: '/activites/arm-harvest' },
}

export default function ArmHarvest() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Nos activités', path: '/activites' },
          { name: 'ARM HARVEST', path: '/activites/arm-harvest' },
        ])}
      />
      <section className="relative section-padding overflow-hidden">
        <HeroImage src="/images/arm-harvest-card.webp" className="opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/80 to-transparent" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl">
            <Breadcrumb
              light
              items={[
                { label: 'Accueil', href: '/' },
                { label: 'Nos activités', href: '/activites' },
                { label: 'ARM HARVEST' },
              ]}
            />
            <span className="text-orLumineux font-bold text-xs uppercase tracking-widest block mb-4">
              ARM HARVEST
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              DE LA RÉCOLTE<br />
              À LA VALEUR.
            </h1>
            <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-lg">
              ARM HARVEST accompagne les acteurs agricoles dans le négoce de
              céréales, l’approvisionnement, la transformation et la
              valorisation des déchets agricoles.
            </p>
            <Button variant="primary" href="/contact" arrow>
              Nous contacter
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[{
              icon: <Wheat className="w-6 h-6 text-or" />,
              title: 'Négoce de céréales',
            }, {
              icon: <Warehouse className="w-6 h-6 text-or" />,
              title: 'Approvisionnement',
            }, {
              icon: <Factory className="w-6 h-6 text-or" />,
              title: 'Transformation',
            }, {
              icon: <Recycle className="w-6 h-6 text-or" />,
              title: 'Valorisation',
            }].map((item, i) => (
              <div key={i} className="text-center p-4">
                <div className="w-12 h-12 bg-or/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit text-sm">{item.title}</h4>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[{
              title: 'Négoce de céréales',
              desc: 'Achat et vente de céréales avec une approche durable et équitable.',
              img: 'https://images.unsplash.com/photo-1625246213410-1829807f83b2?q=80&w=800&auto=format&fit=crop',
            }, {
              title: 'Transformation agricole',
              desc: "Valorisation des matières premières par des procédés adaptés.",
              img: 'https://images.unsplash.com/photo-1603674830862-7d1072367716?q=80&w=800&auto=format&fit=crop',
            }, {
              title: 'Développement durable',
              desc: "Une agriculture responsable respectueuse des écosystèmes.",
              img: 'https://images.unsplash.com/photo-1574322324276-03e20e9831e5?q=80&w=800&auto=format&fit=crop',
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
