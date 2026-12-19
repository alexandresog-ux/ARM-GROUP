import type { Metadata } from 'next'
import { PageRenderer } from '@/components/PageRenderer'
import { siteSettings } from '@/data/content'
import { getPageBySlug } from '@/lib/sanity/pages'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité et de traitement des données personnelles d’ARM GROUP.',
  alternates: { canonical: '/confidentialite' },
}

export const revalidate = 60

export default async function Confidentialite() {
  const page = await getPageBySlug('confidentialite').catch(() => null)

  if (page) {
    return <PageRenderer page={page} />
  }

  return (
    <>
      <section className="bg-nuit section-padding">
        <div className="container-max">
          <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
            VOS DONNÉES
          </span>
          <h1 className="font-titres text-4xl md:text-5xl font-bold text-white">
            Politique de confidentialité
          </h1>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="container-max">
          <div className="max-w-3xl mx-auto space-y-8 text-grisTexte leading-relaxed">
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">
                Responsable du traitement
              </h2>
              <p>
                Les données collectées via ce site sont traitées par {siteSettings.name},
                joignable à l’adresse {siteSettings.email}.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">
                Données collectées
              </h2>
              <p>
                Les formulaires de contact et de partenariat peuvent collecter : nom et
                prénom, organisation, adresse email, numéro de téléphone (facultatif),
                objet de la demande, activité concernée et message.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">Finalités</h2>
              <p>
                Ces données sont utilisées uniquement pour répondre aux demandes reçues,
                assurer le suivi des échanges professionnels et améliorer la qualité de
                nos services.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">Base légale</h2>
              <p>
                Le traitement repose sur le consentement de la personne concernée et sur
                l’intérêt légitime d’ARM GROUP à répondre aux sollicitations
                professionnelles.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">
                Durée de conservation
              </h2>
              <p>
                Les données sont conservées pendant la durée nécessaire au traitement de
                la demande, puis archivées ou supprimées conformément aux obligations
                légales applicables.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">Destinataires</h2>
              <p>
                Les données sont destinées aux équipes habilitées d’ARM GROUP. Elles ne
                sont ni vendues ni cédées à des tiers.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">Vos droits</h2>
              <p>
                Vous disposez d’un droit d’accès, de rectification, d’effacement et
                d’opposition sur vos données. Pour exercer ces droits, contactez-nous à{' '}
                {siteSettings.email}.
              </p>
            </div>
            <div>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">Cookies</h2>
              <p>
                Le site ne dépose pas de cookies publicitaires. D’éventuels cookies
                techniques strictement nécessaires au fonctionnement du site peuvent être
                utilisés.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
