import type { Metadata } from 'next'
import { Button } from '@/components/Button'
import { InquiryForm } from '@/components/InquiryForm'
import { HeroImage } from '@/components/HeroImage'
import { PageRenderer } from '@/components/PageRenderer'
import { getPageBySlug } from '@/lib/sanity/pages'
import { Handshake, Building2, Users, Target } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Devenir partenaire',
  description: 'Construisons ensemble de nouvelles opportunités : partenariats, investissements et collaborations avec ARM GROUP.',
  alternates: { canonical: '/devenir-partenaire' },
}

export const revalidate = 60

function FormulairePartenariat() {
  return (
    <>
      <div
        id="formulaire-partenariat"
        className="scroll-mt-24 mt-16 pt-16 border-t border-or/10 grid lg:grid-cols-2 gap-12"
      >
        <div>
          <h3 className="font-titres text-2xl font-bold text-nuit mb-4">
            FORMULAIRE DE PARTENARIAT
          </h3>
          <p className="text-grisTexte text-sm leading-relaxed mb-4">
            Présentez votre organisation, le domaine de collaboration
            envisagé et votre projet. Notre équipe étudie chaque demande avec
            attention.
          </p>
          <p className="text-grisTexte text-sm leading-relaxed">
            Les informations transmises sont utilisées uniquement pour
            répondre à votre demande, conformément à notre politique de
            confidentialité.
          </p>
        </div>
        <InquiryForm variant="partenariat" />
      </div>

      <div className="mt-16 p-8 bg-or/5 rounded-card border border-or/20 text-center">
        <p className="text-grisTexte text-sm mb-4">
          <strong className="text-nuit">Note importante :</strong> ARM GROUP
          ne fait aucune promesse de rendement financier non vérifiée.
          Toute collaboration est soumise à une étude sérieuse et
          documentée.
        </p>
      </div>
    </>
  )
}

export default async function DevenirPartenaire() {
  const page = await getPageBySlug('devenir-partenaire').catch(() => null)

  if (page) {
    return (
      <>
        <PageRenderer page={page} />
        <section className="bg-white section-padding">
          <div className="container-max">
            <FormulairePartenariat />
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <section className="relative section-padding overflow-hidden">
        <HeroImage src="/images/arm-group-vision-banner.webp" className="opacity-50" />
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
            <p className="text-white/85 text-lg leading-relaxed mb-10 max-w-lg">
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
              <p className="text-white/70 text-sm mb-6">
                Remplissez le formulaire de partenariat. Nous vous contacterons
                dans les plus brefs délais.
              </p>
              <Button variant="primary" href="#formulaire-partenariat" arrow className="w-full">
                Accéder au formulaire
              </Button>
              <div className="mt-6 pt-6 border-t border-or/20">
                <p className="text-or text-xs font-bold mb-2">
                  CONTACT DIRECT
                </p>
                <p className="text-sm">partenariat@armgroup.com</p>
              </div>
            </div>
          </div>

          <FormulairePartenariat />
        </div>
      </section>
    </>
  )
}
