import type { Metadata } from 'next'
import Link from 'next/link'
import { PageRenderer } from '@/components/PageRenderer'
import { siteSettings } from '@/data/content'
import { getPageBySlug } from '@/lib/sanity/pages'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du site institutionnel ARM GROUP.',
  alternates: { canonical: '/mentions-legales' },
}

export const revalidate = 60

export default async function MentionsLegales() {
  const page = await getPageBySlug('mentions-legales').catch(() => null)

  if (page) {
    return <PageRenderer page={page} />
  }

  return (
    <>
      <section className="bg-nuit section-padding">
        <div className="container-max">
          <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
            INFORMATIONS LÉGALES
          </span>
          <h1 className="font-titres text-4xl md:text-5xl font-bold text-white">
            Mentions légales
          </h1>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="max-w-3xl mx-auto space-y-8 text-grisTexte leading-relaxed">
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">Éditeur du site</h2>
              <p>Le présent site est édité par {siteSettings.name}.</p>
              <ul className="mt-3 space-y-1 text-sm">
                <li>
                  Forme juridique : à compléter par la direction (information
                  non communiquée à ce stade)
                </li>
                <li>Siège social : {siteSettings.address}</li>
                <li>Email : {siteSettings.email}</li>
                {siteSettings.phone && <li>Téléphone : {siteSettings.phone}</li>}
              </ul>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">
                Directeur de la publication
              </h2>
              <p>
                Nom et fonction du responsable de publication : à compléter par
                la direction.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">Hébergement</h2>
              <p>
                Site déployé sur Netlify, Inc. — 44 Montgomery Street, Suite
                300, San Francisco, CA 94104, États-Unis (
                <a
                  href="https://www.netlify.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-or hover:underline"
                >
                  netlify.com
                </a>
                ).
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">
                Propriété intellectuelle
              </h2>
              <p>
                L’ensemble des contenus présents sur ce site (textes, visuels, logos,
                éléments graphiques) est protégé par le droit de la propriété
                intellectuelle. Toute reproduction ou utilisation sans autorisation
                préalable est interdite. Le logo ARM conserve strictement son dessin
                original.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">Responsabilité</h2>
              <p>
                ARM GROUP s’efforce d’assurer l’exactitude des informations diffusées.
                Les informations présentées ne constituent pas une offre commerciale ou
                financière et peuvent évoluer. Les fonctionnalités non opérationnelles
                sont présentées comme des perspectives.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">
                Données personnelles
              </h2>
              <p>
                Le traitement des données personnelles est décrit dans notre{' '}
                <Link href="/confidentialite" className="text-or hover:underline">
                  politique de confidentialité
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
