import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/Button'
import { HeroImage } from '@/components/HeroImage'
import { PageRenderer } from '@/components/PageRenderer'
import { getPageBySlug } from '@/lib/sanity/pages'
import { Building2, Users, Target, Lightbulb, ShieldCheck, Handshake } from 'lucide-react'

export const metadata: Metadata = {
  title: 'À propos',
  description: 'Découvrez l’identité, l’organisation et les fondations d’ARM GROUP.',
  alternates: { canonical: '/a-propos' },
}

export const revalidate = 60

export default async function APropos() {
  const page = await getPageBySlug('a-propos').catch(() => null)

  if (page) {
    return <PageRenderer page={page} />
  }

  return (
    <>
      <section className="relative section-padding overflow-hidden">
        <HeroImage src="/images/arm-group-about-hero.webp" className="opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/80 to-transparent" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl">
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              À PROPOS
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              NOTRE IDENTITÉ.<br />
              NOTRE ORGANISATION.
            </h1>
            <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-lg">
              ARM GROUP est une plateforme institutionnelle multisectorielle
              destinée à présenter le groupe, ses activités, son organisation,
              ses ambitions et ses possibilités de collaboration.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-12 text-center">
            PRÉSENTATION GÉNÉRALE
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-grisTexte text-lg leading-relaxed mb-6">
                ARM GROUP développe des activités entrepreneuriales dans des
                secteurs stratégiques, avec une vision tournée vers l’innovation,
                la croissance et la création de valeur durable. Le groupe
                conjugue trois pôles complémentaires : logistique, agriculture
                et immobilier.
              </p>
              <p className="text-grisTexte text-lg leading-relaxed mb-6">
                Notre ambition est de constituer une véritable plateforme de
                présentation institutionnelle, de communication, de visibilité
                et de développement des relations professionnelles.
              </p>
              <Link href="/activites">
                <Button variant="secondary" arrow>
                  Découvrir nos activités
                </Button>
              </Link>
            </div>
            <div className="relative h-[500px] rounded-card overflow-hidden shadow-xl border border-or/10">
              <Image
                src="/images/arm-group-about-hero.webp"
                alt="Organisation ARM GROUP"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-nuit/90 to-transparent">
                <span className="text-xs text-or/60 font-bold uppercase tracking-widest">ARM GROUP</span>
                <h3 className="text-white font-bold text-xl mt-1">Notre organisation institutionnelle</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-grisClair section-padding">
        <div className="container-max">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-12 text-center">
            MISSION • VISION • VALEURS
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[{
              icon: <Target className="w-6 h-6 text-or" />,
              title: 'Mission',
              desc: 'Créer de la valeur durable pour nos parties prenantes à travers des activités entrepreneuriales stratégiques.',
            }, {
              icon: <Building2 className="w-6 h-6 text-or" />,
              title: 'Vision',
              desc: 'Être un groupe de référence en Afrique, reconnu pour son excellence et son ambition internationale.',
            }, {
              icon: <ShieldCheck className="w-6 h-6 text-or" />,
              title: 'Valeurs',
              desc: 'Partenariat, innovation, excellence, développement durable, création de valeur.',
            }].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-card border border-or/10 shadow-sm">
                <div className="w-14 h-14 bg-or/10 rounded-lg flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit text-lg mb-3">{item.title}</h4>
                <p className="text-grisTexte text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-12 text-center">
            ORGANISATION ET GOUVERNANCE
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              icon: <Users className="w-6 h-6 text-or" />,
              title: 'Gouvernance',
              desc: 'Structure de direction alignée sur les objectifs stratégiques du groupe.',
            }, {
              icon: <Handshake className="w-6 h-6 text-or" />,
              title: 'Partenariats',
              desc: 'Collaborations stratégiques avec des acteurs institutionnels et privés.',
            }, {
              icon: <Lightbulb className="w-6 h-6 text-or" />,
              title: 'Innovation',
              desc: "Intégration continue de solutions technologiques et organisationnelles.",
            }].map((item, i) => (
              <div key={i} className="p-6 rounded-card border border-or/10 bg-white">
                <div className="w-12 h-12 bg-or/10 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit mb-2">{item.title}</h4>
                <p className="text-grisTexte text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 bg-or/5 rounded-card border border-or/20">
            <p className="text-grisTexte text-sm mb-4">
              <strong className="text-nuit">Note :</strong> La présentation des cofondateurs ne sera publiée qu’après validation de leurs informations.
            </p>
            <Link href="/devenir-partenaire">
              <Button variant="secondary" arrow>
                Proposer un partenariat
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
