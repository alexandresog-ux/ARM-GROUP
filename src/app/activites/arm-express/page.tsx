import type { Metadata } from 'next'
import Image from 'next/image'
import { Button } from '@/components/Button'
import { Breadcrumb } from '@/components/Breadcrumb'
import { HeroImage } from '@/components/HeroImage'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/structured-data'
import { Truck, Package, MapPin, QrCode } from 'lucide-react'

export const metadata: Metadata = {
  title: 'ARM EXPRESS — Livraison rapide et fiable',
  description: 'ARM EXPRESS : livraison de colis, suivi en temps réel et réseau de coursiers dédié.',
  alternates: { canonical: '/activites/arm-express' },
}

const breadcrumbItems = [
  { name: 'Accueil', path: '/' },
  { name: 'Nos activités', path: '/activites' },
  { name: 'ARM EXPRESS', path: '/activites/arm-express' },
]

const androidUrl = process.env.NEXT_PUBLIC_ARM_EXPRESS_ANDROID_URL || ''
const apkUrl = process.env.NEXT_PUBLIC_ARM_EXPRESS_APK_URL || ''
const downloadUrl = androidUrl || apkUrl

export default function ArmExpress() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbItems)} />
      <section className="relative section-padding overflow-hidden">
        <HeroImage src="/images/arm-express-card.webp" className="opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/80 to-transparent" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl">
            <Breadcrumb
              light
              items={[
                { label: 'Accueil', href: '/' },
                { label: 'Nos activités', href: '/activites' },
                { label: 'ARM EXPRESS' },
              ]}
            />
            <span className="text-orLumineux font-bold text-xs uppercase tracking-widest block mb-4">
              ARM EXPRESS
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              VOS COMMANDES.<br />
              NOTRE RÉSEAU.<br />
              VOTRE TRANQUILLITÉ.
            </h1>
            <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-lg">
              ARM EXPRESS assure une livraison rapide et fiable grâce à un
              réseau de coursiers dédiés, une application mobile de suivi et
              une couverture géographique étendue.
            </p>
            {downloadUrl ? (
              <Button variant="primary" href={downloadUrl} arrow>
                Télécharger l’application
              </Button>
            ) : (
              <p className="text-white/75 text-sm border-l-2 border-or pl-4">
                Application Android disponible prochainement.
              </p>
            )}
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
              <Image
                src="https://images.unsplash.com/photo-1585574641539-2c1f756f5f28?q=80&w=800&auto=format&fit=crop"
                alt="Application ARM EXPRESS"
                width={800}
                height={600}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="w-full h-64 md:h-80 object-cover rounded-lg"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="font-titres text-3xl font-bold text-white mb-4">
                VOTRE LIVRAISON,<br />
                EN QUELQUES CLICS.
              </h2>
              <p className="text-white/70 text-lg mb-6">
                Téléchargez l’application ARM EXPRESS pour suivre vos livraisons
                en temps réel et gérer vos envois simplement.
              </p>
              <div className="flex flex-col gap-3">
                {androidUrl ? (
                  <Button variant="primary" href={androidUrl} className="w-full sm:w-auto">
                    Télécharger sur Android
                  </Button>
                ) : (
                  <p className="text-white/75 text-sm border-l-2 border-or pl-4">
                    Lien Google Play à venir.
                  </p>
                )}
                {apkUrl && (
                  <a
                    href={apkUrl}
                    download
                    className="text-or text-sm font-semibold hover:underline"
                  >
                    Télécharger l’APK directement
                  </a>
                )}
                <div className="flex items-center gap-4 text-white/70">
                  <QrCode className="w-10 h-10" />
                  <span className="text-xs text-white/60">
                    {downloadUrl
                      ? 'Scannez pour télécharger'
                      : 'QR code disponible au lancement'}
                  </span>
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
    </>
  )
}
