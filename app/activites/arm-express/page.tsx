import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/Button'
import { Truck, Package, MapPin, Smartphone, QrCode } from 'lucide-react'

export default function ArmExpress() {
  return (
    <main>
      <Header />
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/arm-express-card.webp')] bg-cover bg-center opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/80 to-transparent" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl">
            <span className="text-orLumineux font-bold text-xs uppercase tracking-widest block mb-4">
              ARM EXPRESS
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              VOS COMMANDES.<br />
              NOTRE RÉSEAU.<br />
              VOTRE TRANQUILLITÉ.
            </h1>
            <p className="text-or/20 text-lg leading-relaxed mb-8 max-w-lg">
              ARM EXPRESS assure une livraison rapide et fiable grâce à un
              réseau de coursiers dédiés, une application mobile de suivi et
              une couverture géographique étendue.
            </p>
            <Button variant="primary" href="#" arrow>
              Télécharger l’application
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-12 text-center">
            POURQUOI CHOISIR ARM EXPRESS ?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[{
              icon: <Truck className="w-6 h-6 text-or" />,
              title: 'Livraison rapide',
              desc: 'Des délais optimisés pour vos colis urgents.',
            }, {
              icon: <Package className="w-6 h-6 text-or" />,
              title: 'Suivi en temps réel',
              desc: 'Localisez votre colis à chaque étape via l’application.',
            }, {
              icon: <MapPin className="w-6 h-6 text-or" />,
              title: 'Réseau étendu',
              desc: 'Une couverture nationale avec des coursiers internes.',
            }].map((item, i) => (
              <div key={i} className="p-6 rounded-card border border-or/10 bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-or/10 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit mb-2">{item.title}</h4>
                <p className="text-grisTexte text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-grisClair section-padding">
        <div className="container-max">
          <div className="bg-nuit p-8 md:p-12 rounded-card flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1585574641539-2c1f756f5f28?q=80&w=800&auto=format&fit=crop"
                alt="Application ARM EXPRESS"
                className="w-full h-64 md:h-80 object-cover rounded-lg"
                loading="lazy"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="font-titres text-3xl font-bold text-white mb-4">
                VOTRE LIVRAISON,<br />
                EN QUELQUES CLICS.
              </h2>
              <p className="text-or/30 text-lg mb-6">
                Téléchargez l’application ARM EXPRESS pour suivre vos livraisons
                en temps réel et gérer vos envois simplement.
              </p>
              <div className="flex flex-col gap-3">
                <Button variant="primary" href="#" className="w-full sm:w-auto">
                  Télécharger sur Android
                </Button>
                <div className="flex items-center gap-4 text-or/60">
                  <QrCode className="w-10 h-10" />
                  <span className="text-xs text-or/40">Scannez pour télécharger</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-8 text-center">
            QUESTIONS FRÉQUENTES
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[{
              q: 'Quels délais de livraison ?',
              a: '24 à 48 heures selon la zone géographique.',
            }, {
              q: 'Puis-je suivre mon colis ?',
              a: 'Oui, en temps réel via l’application mobile.',
            }, {
              q: 'Quelle est la zone de couverture ?',
              a: 'Couverture nationale avec réseau de coursiers internes.',
            }].map((item, i) => (
              <div key={i} className="p-4 rounded-card border border-or/10 bg-white">
                <h4 className="font-bold text-nuit mb-2">{item.q}</h4>
                <p className="text-grisTexte text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
