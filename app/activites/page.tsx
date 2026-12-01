import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ActivityCard } from '@/components/ActivityCard'
import { Truck, Wheat, Building } from 'lucide-react'

export default function Activites() {
  return (
    <main>
      <Header />
      <section className="bg-nuit section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/arm-group-vision-banner.webp')] bg-cover bg-center opacity-50" />
        <div className="container-max relative z-10">
          <div className="max-w-3xl text-center">
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              NOS ACTIVITÉS
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              TROIS SECTEURS.<br />
              UNE VISION COMMUNE.
            </h1>
            <p className="text-or/30 text-lg leading-relaxed mb-10">
              Chaque activité possède sa propre identité, son positionnement et
              ses enjeux, au service d’une même ambition : bâtir demain.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-6">
            <ActivityCard
              name="ARM EXPRESS"
              tagline="Livraison rapide et fiable"
              description="Logistique et livraison de colis avec un réseau de coursiers dédié et une application mobile pour le suivi en temps réel."
              image="https://images.unsplash.com/photo-1585574641539-2c1f756f5f28?q=80&w=2070&auto=format&fit=crop"
              href="/activites/arm-express"
              accent="Logistique"
            />
            <ActivityCard
              name="ARM HARVEST"
              tagline="Négoce et valorisation agricole"
              description="De la récolte à la valeur : négoce de céréales, approvisionnement, transformation agricole et développement durable."
              image="https://images.unsplash.com/photo-1625246213410-1829807f83b2?q=80&w=2070&auto=format&fit=crop"
              href="/activites/arm-harvest"
              accent="Agriculture"
            />
            <ActivityCard
              name="ARM ESTATE"
              tagline="Immobilier et développement"
              description="Concevoir demain : projets résidentiels, commerciaux et fonciers à fort potentiel de valorisation."
              image="https://images.unsplash.com/photo-1600596542815-4ad49c73205c?q=80&w=2070&auto=format&fit=crop"
              href="/activites/arm-estate"
              accent="Immobilier"
            />
          </div>
        </div>
      </section>

      <section className="bg-grisClair section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-8 items-start">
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
              <div key={i} className="bg-white p-6 rounded-card border border-or/10 shadow-sm">
                <div className="w-10 h-10 bg-or/10 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit mb-2">{item.title}</h4>
                <p className="text-grisTexte text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
