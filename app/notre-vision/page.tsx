import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/Button'
import { HeroImage } from '@/components/HeroImage'
import { PageRenderer } from '@/components/PageRenderer'
import { getPageBySlug } from '@/lib/sanity/pages'
import { Globe2, Users, Target, Lightbulb, ShieldCheck, Handshake } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Notre vision',
  description: 'Penser aujourd’hui, construire demain : la vision entrepreneuriale et les ambitions d’ARM GROUP.',
  alternates: { canonical: '/notre-vision' },
}

export const revalidate = 60

export default async function NotreVision() {
  const page = await getPageBySlug('notre-vision').catch(() => null)

  if (page) {
    return <PageRenderer page={page} />
  }

  return (
    <>
      <section className="bg-nuit section-padding relative overflow-hidden">
        <HeroImage src="/images/arm-group-vision-banner.webp" className="opacity-40" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl text-center">
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              NOTRE VISION
            </span>
            <h1 className="font-titres text-4xl md:text-6xl font-bold text-white mb-6">
              PENSER AUJOURD’HUI.<br />
              CONSTRUIRE DEMAIN.
            </h1>
            <p className="text-white/85 text-lg leading-relaxed mb-10 max-w-lg mx-auto">
              Approfondir la philosophie et les ambitions d’ARM GROUP à travers
              une vision entrepreneuriale tournée vers l’avenir.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <h2 className="font-titres text-3xl font-bold text-nuit mb-16 text-center">
            NOS PRINCIPES DE DÉVELOPPEMENT
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{
              icon: <Target className="w-6 h-6 text-or" />,
              title: 'Vision entrepreneuriale',
              desc: 'Anticiper les besoins des marchés et agir avec agilité pour saisir les opportunités.',
            }, {
              icon: <Globe2 className="w-6 h-6 text-or" />,
              title: 'Ambition internationale',
              desc: 'Développer des relations au-delà des frontières avec une identité africaine contemporaine.',
            }, {
              icon: <Lightbulb className="w-6 h-6 text-or" />,
              title: 'Innovation',
              desc: 'Intégrer les technologies et les méthodes les plus avancées dans chaque secteur.',
            }, {
              icon: <ShieldCheck className="w-6 h-6 text-or" />,
              title: 'Création de valeur',
              desc: 'Transformer les opportunités en résultats concrets et mesurables pour tous.',
            }, {
              icon: <Handshake className="w-6 h-6 text-or" />,
              title: 'Complémentarité',
              desc: 'Faire converger logistique, agriculture et immobilier autour d’une même ambition.',
            }, {
              icon: <Users className="w-6 h-6 text-or" />,
              title: 'Perspectives',
              desc: 'Bâtir des projets durables qui impactent positivement les territoires.',
            }].map((item, i) => (
              <div key={i} className="p-6 rounded-card border border-or/10 bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-or/10 rounded-lg flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h4 className="font-bold text-nuit mb-2">{item.title}</h4>
                <p className="text-grisTexte text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-grisClair section-padding">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-titres text-3xl font-bold text-nuit mb-6">
              BUILDING TOMORROW.
            </h2>
            <p className="text-grisTexte text-lg mb-8">
              ARM GROUP se projette au-delà du présent pour accompagner le
              développement des territoires et des entreprises, avec une
              ambition internationale et une identité africaine contemporaine.
            </p>
            <Link href="/contact">
              <Button variant="primary" arrow>
                Échanger sur notre vision
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
