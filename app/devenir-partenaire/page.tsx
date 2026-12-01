import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/Button'
import { Handshake, Building2, Users, Target } from 'lucide-react'

export default function DevenirPartenaire() {
  return (
    <main>
      <Header />
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/arm-group-vision-banner.webp')] bg-cover bg-center opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/80 to-transparent" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl">
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              DEVENIR PARTENAIRE
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              CONSTRUISONS ENSEMBLE<br />
              DE NOUVELLES OPPORTUNITÉS.
            </h1>
            <p className="text-or/20 text-lg leading-relaxed mb-10 max-w-lg">
              ARM GROUP est ouvert aux collaborations et aux partenariats
              permettant de développer ses activités dans tous ses secteurs.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-12 text-center">
            NOTRE APPROCHE PARTENARIALE
          </h2>
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {[{
              icon: <Handshake className="w-6 h-6 text-or" />,
              title: 'Partenariat',
              desc: 'Collaborations stratégiques et durables.',
            }, {
              icon: <Building2 className="w-6 h-6 text-or" />,
              title: 'Investissement',
              desc: 'Projets à fort impact et rendement mesurable.',
            }, {
              icon: <Users className="w-6 h-6 text-or" />,
              title: 'Fournisseurs',
              desc: 'Intégration dans notre chaîne de valeur.',
            }, {
              icon: <Target className="w-6 h-6 text-or" />,
              title: 'Presse',
              desc: 'Relations médias et communication institutionnelle.',
            }].map((item, i) => (
              <div key={i} className="text-center p-6 border border-or/10 rounded-card">
                <div className="w-12 h-12 bg-or/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit mb-2">{item.title}</h4>
                <p className="text-grisTexte text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-titres text-2xl font-bold text-nuit mb-6">
                DOMAINES CONCERNÉS
              </h3>
              <ul className="space-y-3 text-grisTexte text-sm leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="text-or mt-1">✓</span>
                  Logistique et livraison (ARM EXPRESS)
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-or mt-1">✓</span>
                  Négoce et transformation agricole (ARM HARVEST)
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-or mt-1">✓</span>
                  Projets résidentiels et commerciaux (ARM ESTATE)
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-or mt-1">✓</span>
                  Innovation et développement durable
                </li>
              </ul>
            </div>

            <div className="bg-nuit p-8 rounded-card text-white">
              <h3 className="font-titres text-2xl font-bold mb-6">
                PROPOSER UN PARTENARIAT
              </h3>
              <p className="text-or/30 text-sm mb-6">
                Remplissez le formulaire de partenariat. Nous vous contacterons
                dans les plus brefs délais.
              </p>
              <Button variant="primary" href="/contact" arrow className="w-full">
                Accéder au formulaire
              </Button>
              <div className="mt-6 pt-6 border-t border-or/20">
                <p className="text-or/50 text-xs font-bold mb-2">
                  CONTACT DIRECT
                </p>
                <p className="text-sm">partenariat@armgroup.com</p>
              </div>
            </div>
          </div>

          <div className="mt-16 p-8 bg-or/5 rounded-card border border-or/20 text-center">
            <p className="text-grisTexte text-sm mb-4">
              <strong className="text-nuit">Note importante :</strong> ARM GROUP
              ne fait aucune promesse de rendement financier non vérifiée.
              Toute collaboration est soumise à une étude sérieuse et
              documentée.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
