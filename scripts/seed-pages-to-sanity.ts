import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const API_VERSION = '2025-01-01'

interface CliOptions {
  apply: boolean
  help: boolean
}

type PtSpan = {
  _type: 'span'
  _key: string
  marks: string[]
  text: string
}

type PtBlock = {
  _type: 'block'
  _key: string
  style: 'normal' | 'listItem'
  listItem?: 'bullet'
  markDefs: Array<{ _type: string; _key: string; [key: string]: unknown }>
  children: PtSpan[]
}

interface SeedImage {
  localPath: string
  alt: string
  caption?: string
  captionEyebrow?: string
}

interface SeedItem {
  title: string
  description?: string
  eyebrow?: string
  accent?: string
  icon?: string
  href?: string
  image?: SeedImage
}

interface SeedCta {
  label: string
  href: string
  variant?: 'primary' | 'secondary'
}

interface SeedSection {
  key: string
  heading?: string
  headingLevel?: 'h2' | 'h3'
  layout?: 'text' | 'iconCards' | 'activityCards' | 'checklist' | 'split' | 'note'
  tone?: 'light' | 'muted' | 'dark'
  centered?: boolean
  columns?: number
  cardVariant?: 'default' | 'prominent' | 'compact' | 'centered'
  body?: PtBlock[]
  items?: SeedItem[]
  image?: SeedImage
  cta?: SeedCta
  panel?: {
    title: string
    body?: string
    contactLabel?: string
    contactValue?: string
    cta?: { label: string; href: string }
  }
}

interface SeedPage {
  _id: string
  title: string
  slug: string
  sectionsMode: 'stacked' | 'flow'
  hero?: {
    eyebrow?: string
    heading: string
    intro?: string
    image?: SeedImage
    align?: 'left' | 'center'
    overlay?: 'plain' | 'gradient'
  }
  sections: SeedSection[]
  seo: { metaTitle: string; metaDescription: string }
}

let blockCounter = 0

function nextKey(prefix: string): string {
  blockCounter += 1
  return `${prefix}-${blockCounter}`
}

function p(text: string): PtBlock {
  return {
    _type: 'block',
    _key: nextKey('p'),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: nextKey('s'), marks: [], text }],
  }
}

function list(items: string[]): PtBlock[] {
  return items.map((text) => ({
    _type: 'block',
    _key: nextKey('li'),
    style: 'listItem',
    listItem: 'bullet',
    markDefs: [],
    children: [{ _type: 'span', _key: nextKey('s'), marks: [], text }],
  }))
}

function linkDef(href: string): { _type: 'link'; _key: string; href: string } {
  return { _type: 'link', _key: nextKey('ld'), href }
}

function rich(segments: Array<string | { text: string; href: string }>): PtBlock {
  const markDefs: PtBlock['markDefs'] = []
  const children: PtSpan[] = []

  for (const segment of segments) {
    if (typeof segment === 'string') {
      children.push({
        _type: 'span',
        _key: nextKey('s'),
        marks: [],
        text: segment,
      })
      continue
    }

    const def = linkDef(segment.href)
    markDefs.push(def)
    children.push({
      _type: 'span',
      _key: nextKey('s'),
      marks: [def._key],
      text: segment.text,
    })
  }

  return {
    _type: 'block',
    _key: nextKey('p'),
    style: 'normal',
    markDefs,
    children,
  }
}

function strongThen(text: string): PtBlock {
  return {
    _type: 'block',
    _key: nextKey('p'),
    style: 'normal',
    markDefs: [],
    children: [
      { _type: 'span', _key: nextKey('s'), marks: ['strong'], text: 'Note :' },
      { _type: 'span', _key: nextKey('s'), marks: [], text },
    ],
  }
}

const PAGES: SeedPage[] = [
  {
    _id: 'page-confidentialite',
    title: 'Politique de confidentialité',
    slug: 'confidentialite',
    sectionsMode: 'flow',
    hero: {
      eyebrow: 'VOS DONNÉES',
      heading: 'Politique de confidentialité',
    },
    sections: [
      {
        key: 'responsable',
        heading: 'Responsable du traitement',
        body: [
          p(
            'Les données collectées via ce site sont traitées par {{name}}, joignable à l’adresse {{email}}.',
          ),
        ],
      },
      {
        key: 'donnees-collectees',
        heading: 'Données collectées',
        body: [
          p(
            'Les formulaires de contact et de partenariat peuvent collecter : nom et prénom, organisation, adresse email, numéro de téléphone (facultatif), objet de la demande, activité concernée et message.',
          ),
        ],
      },
      {
        key: 'finalites',
        heading: 'Finalités',
        body: [
          p(
            'Ces données sont utilisées uniquement pour répondre aux demandes reçues, assurer le suivi des échanges professionnels et améliorer la qualité de nos services.',
          ),
        ],
      },
      {
        key: 'base-legale',
        heading: 'Base légale',
        body: [
          p(
            'Le traitement repose sur le consentement de la personne concernée et sur l’intérêt légitime d’ARM GROUP à répondre aux sollicitations professionnelles.',
          ),
        ],
      },
      {
        key: 'conservation',
        heading: 'Durée de conservation',
        body: [
          p(
            'Les données sont conservées pendant la durée nécessaire au traitement de la demande, puis archivées ou supprimées conformément aux obligations légales applicables.',
          ),
        ],
      },
      {
        key: 'destinataires',
        heading: 'Destinataires',
        body: [
          p(
            'Les données sont destinées aux équipes habilitées d’ARM GROUP. Elles ne sont ni vendues ni cédées à des tiers.',
          ),
        ],
      },
      {
        key: 'droits',
        heading: 'Vos droits',
        body: [
          p(
            'Vous disposez d’un droit d’accès, de rectification, d’effacement et d’opposition sur vos données. Pour exercer ces droits, contactez-nous à {{email}}.',
          ),
        ],
      },
      {
        key: 'cookies',
        heading: 'Cookies',
        body: [
          p(
            'Le site ne dépose pas de cookies publicitaires. D’éventuels cookies techniques strictement nécessaires au fonctionnement du site peuvent être utilisés.',
          ),
        ],
      },
    ],
    seo: {
      metaTitle: 'Politique de confidentialité',
      metaDescription:
        'Politique de confidentialité et de traitement des données personnelles d’ARM GROUP.',
    },
  },
  {
    _id: 'page-mentions-legales',
    title: 'Mentions légales',
    slug: 'mentions-legales',
    sectionsMode: 'flow',
    hero: {
      eyebrow: 'INFORMATIONS LÉGALES',
      heading: 'Mentions légales',
    },
    sections: [
      {
        key: 'editeur',
        heading: 'Éditeur du site',
        body: [
          p('Le présent site est édité par {{name}}.'),
          ...list([
            'Forme juridique : à compléter par la direction (information non communiquée à ce stade)',
            'Siège social : {{address}}',
            'Email : {{email}}',
            'Téléphone : {{phone}}',
          ]),
        ],
      },
      {
        key: 'directeur-publication',
        heading: 'Directeur de la publication',
        body: [
          p(
            'Nom et fonction du responsable de publication : à compléter par la direction.',
          ),
        ],
      },
      {
        key: 'hebergement',
        heading: 'Hébergement',
        body: [
          rich([
            'Site déployé sur Netlify, Inc. — 44 Montgomery Street, Suite 300, San Francisco, CA 94104, États-Unis (',
            { text: 'netlify.com', href: 'https://www.netlify.com' },
            ').',
          ]),
        ],
      },
      {
        key: 'propriete-intellectuelle',
        heading: 'Propriété intellectuelle',
        body: [
          p(
            'L’ensemble des contenus présents sur ce site (textes, visuels, logos, éléments graphiques) est protégé par le droit de la propriété intellectuelle. Toute reproduction ou utilisation sans autorisation préalable est interdite. Le logo ARM conserve strictement son dessin original.',
          ),
        ],
      },
      {
        key: 'responsabilite',
        heading: 'Responsabilité',
        body: [
          p(
            'ARM GROUP s’efforce d’assurer l’exactitude des informations diffusées. Les informations présentées ne constituent pas une offre commerciale ou financière et peuvent évoluer. Les fonctionnalités non opérationnelles sont présentées comme des perspectives.',
          ),
        ],
      },
      {
        key: 'donnees-personnelles',
        heading: 'Données personnelles',
        body: [
          rich([
            'Le traitement des données personnelles est décrit dans notre ',
            { text: 'politique de confidentialité', href: '/confidentialite' },
            '.',
          ]),
        ],
      },
    ],
    seo: {
      metaTitle: 'Mentions légales',
      metaDescription: 'Mentions légales du site institutionnel ARM GROUP.',
    },
  },
  {
    _id: 'page-notre-vision',
    title: 'Notre vision',
    slug: 'notre-vision',
    sectionsMode: 'stacked',
    hero: {
      eyebrow: 'NOTRE VISION',
      heading: 'PENSER AUJOURD’HUI.\nCONSTRUIRE DEMAIN.',
      intro:
        'Approfondir la philosophie et les ambitions d’ARM GROUP à travers une vision entrepreneuriale tournée vers l’avenir.',
      image: {
        localPath: 'public/images/arm-group-vision-banner.webp',
        alt: 'Vision d’ARM GROUP',
      },
      align: 'center',
      overlay: 'plain',
    },
    sections: [
      {
        key: 'principes',
        heading: 'NOS PRINCIPES DE DÉVELOPPEMENT',
        layout: 'iconCards',
        tone: 'light',
        centered: true,
        columns: 3,
        cardVariant: 'default',
        items: [
          {
            icon: 'Target',
            title: 'Vision entrepreneuriale',
            description:
              'Anticiper les besoins des marchés et agir avec agilité pour saisir les opportunités.',
          },
          {
            icon: 'Globe2',
            title: 'Ambition internationale',
            description:
              'Développer des relations au-delà des frontières avec une identité africaine contemporaine.',
          },
          {
            icon: 'Lightbulb',
            title: 'Innovation',
            description:
              'Intégrer les technologies et les méthodes les plus avancées dans chaque secteur.',
          },
          {
            icon: 'ShieldCheck',
            title: 'Création de valeur',
            description:
              'Transformer les opportunités en résultats concrets et mesurables pour tous.',
          },
          {
            icon: 'Handshake',
            title: 'Complémentarité',
            description:
              'Faire converger logistique, agriculture et immobilier autour d’une même ambition.',
          },
          {
            icon: 'Users',
            title: 'Perspectives',
            description:
              'Bâtir des projets durables qui impactent positivement les territoires.',
          },
        ],
      },
      {
        key: 'building-tomorrow',
        heading: 'BUILDING TOMORROW.',
        layout: 'text',
        tone: 'muted',
        centered: true,
        body: [
          p(
            'ARM GROUP se projette au-delà du présent pour accompagner le développement des territoires et des entreprises, avec une ambition internationale et une identité africaine contemporaine.',
          ),
        ],
        cta: {
          label: 'Échanger sur notre vision',
          href: '/contact',
          variant: 'primary',
        },
      },
    ],
    seo: {
      metaTitle: 'Notre vision',
      metaDescription:
        'Penser aujourd’hui, construire demain : la vision entrepreneuriale et les ambitions d’ARM GROUP.',
    },
  },
  {
    _id: 'page-a-propos',
    title: 'À propos',
    slug: 'a-propos',
    sectionsMode: 'stacked',
    hero: {
      eyebrow: 'À PROPOS',
      heading: 'NOTRE IDENTITÉ.\nNOTRE ORGANISATION.',
      intro:
        'ARM GROUP est une plateforme institutionnelle multisectorielle destinée à présenter le groupe, ses activités, son organisation, ses ambitions et ses possibilités de collaboration.',
      image: {
        localPath: 'public/images/arm-group-about-hero.webp',
        alt: 'À propos d’ARM GROUP',
      },
      align: 'left',
      overlay: 'gradient',
    },
    sections: [
      {
        key: 'presentation-generale',
        heading: 'PRÉSENTATION GÉNÉRALE',
        layout: 'split',
        tone: 'light',
        centered: true,
        body: [
          p(
            'ARM GROUP développe des activités entrepreneuriales dans des secteurs stratégiques, avec une vision tournée vers l’innovation, la croissance et la création de valeur durable. Le groupe conjugue trois pôles complémentaires : logistique, agriculture et immobilier.',
          ),
          p(
            'Notre ambition est de constituer une véritable plateforme de présentation institutionnelle, de communication, de visibilité et de développement des relations professionnelles.',
          ),
        ],
        cta: {
          label: 'Découvrir nos activités',
          href: '/activites',
          variant: 'secondary',
        },
        image: {
          localPath: 'public/images/arm-group-about-hero.webp',
          alt: 'Organisation ARM GROUP',
          caption: 'Notre organisation institutionnelle',
          captionEyebrow: 'ARM GROUP',
        },
      },
      {
        key: 'mission-vision-valeurs',
        heading: 'MISSION • VISION • VALEURS',
        layout: 'iconCards',
        tone: 'muted',
        centered: true,
        columns: 3,
        cardVariant: 'prominent',
        items: [
          {
            icon: 'Target',
            title: 'Mission',
            description:
              'Créer de la valeur durable pour nos parties prenantes à travers des activités entrepreneuriales stratégiques.',
          },
          {
            icon: 'Building2',
            title: 'Vision',
            description:
              'Être un groupe de référence en Afrique, reconnu pour son excellence et son ambition internationale.',
          },
          {
            icon: 'ShieldCheck',
            title: 'Valeurs',
            description:
              'Partenariat, innovation, excellence, développement durable, création de valeur.',
          },
        ],
      },
      {
        key: 'organisation-gouvernance',
        heading: 'ORGANISATION ET GOUVERNANCE',
        layout: 'iconCards',
        tone: 'light',
        centered: true,
        columns: 3,
        cardVariant: 'default',
        items: [
          {
            icon: 'Users',
            title: 'Gouvernance',
            description:
              'Structure de direction alignée sur les objectifs stratégiques du groupe.',
          },
          {
            icon: 'Handshake',
            title: 'Partenariats',
            description:
              'Collaborations stratégiques avec des acteurs institutionnels et privés.',
          },
          {
            icon: 'Lightbulb',
            title: 'Innovation',
            description:
              'Intégration continue de solutions technologiques et organisationnelles.',
          },
        ],
      },
      {
        key: 'note-cofondateurs',
        layout: 'note',
        tone: 'light',
        body: [
          strongThen(
            ' La présentation des cofondateurs ne sera publiée qu’après validation de leurs informations.',
          ),
        ],
        cta: {
          label: 'Proposer un partenariat',
          href: '/devenir-partenaire',
          variant: 'secondary',
        },
      },
    ],
    seo: {
      metaTitle: 'À propos',
      metaDescription: 'Découvrez l’identité, l’organisation et les fondations d’ARM GROUP.',
    },
  },
  {
    _id: 'page-activites',
    title: 'Nos activités',
    slug: 'activites',
    sectionsMode: 'stacked',
    hero: {
      eyebrow: 'NOS ACTIVITÉS',
      heading: 'TROIS SECTEURS.\nUNE VISION COMMUNE.',
      intro:
        'Chaque activité possède sa propre identité, son positionnement et ses enjeux, au service d’une même ambition : bâtir demain.',
      image: {
        localPath: 'public/images/arm-group-vision-banner.webp',
        alt: 'Les activités d’ARM GROUP',
      },
      align: 'center',
      overlay: 'plain',
    },
    sections: [
      {
        key: 'cartes-activites',
        layout: 'activityCards',
        tone: 'light',
        items: [
          {
            title: 'ARM EXPRESS',
            eyebrow: 'Livraison rapide et fiable',
            description:
              'Logistique et livraison de colis avec un réseau de coursiers dédié et une application mobile pour le suivi en temps réel.',
            accent: 'Logistique',
            href: '/activites/arm-express',
            image: {
              localPath: 'public/images/arm-express-card.webp',
              alt: 'ARM EXPRESS',
            },
          },
          {
            title: 'ARM HARVEST',
            eyebrow: 'Négoce et valorisation agricole',
            description:
              'De la récolte à la valeur : négoce de céréales, approvisionnement, transformation agricole et développement durable.',
            accent: 'Agriculture',
            href: '/activites/arm-harvest',
            image: {
              localPath: 'public/images/arm-harvest-card.webp',
              alt: 'ARM HARVEST',
            },
          },
          {
            title: 'ARM ESTATE',
            eyebrow: 'Immobilier et développement',
            description:
              'Concevoir demain : projets résidentiels, commerciaux et fonciers à fort potentiel de valorisation.',
            accent: 'Immobilier',
            href: '/activites/arm-estate',
            image: {
              localPath: 'public/images/arm-estate-card.webp',
              alt: 'ARM ESTATE',
            },
          },
        ],
      },
      {
        key: 'benefices',
        layout: 'iconCards',
        tone: 'muted',
        columns: 3,
        cardVariant: 'compact',
        items: [
          {
            icon: 'Truck',
            title: 'Rapidité',
            description:
              'Des délais de livraison optimisés grâce à un réseau de coursiers interne.',
          },
          {
            icon: 'Wheat',
            title: 'Valorisation',
            description:
              'Une approche durable qui transforme les récoltes en valeur économique.',
          },
          {
            icon: 'Building',
            title: 'Qualité',
            description:
              'Des projets immobiliers conçus pour durer et créer du patrimoine.',
          },
        ],
      },
    ],
    seo: {
      metaTitle: 'Nos activités',
      metaDescription:
        'Trois secteurs, une vision commune : ARM EXPRESS, ARM HARVEST et ARM ESTATE.',
    },
  },
  {
    _id: 'page-devenir-partenaire',
    title: 'Devenir partenaire',
    slug: 'devenir-partenaire',
    sectionsMode: 'stacked',
    hero: {
      eyebrow: 'DEVENIR PARTENAIRE',
      heading: 'CONSTRUISONS ENSEMBLE\nDE NOUVELLES OPPORTUNITÉS.',
      intro:
        'ARM GROUP est ouvert aux collaborations et aux partenariats permettant de développer ses activités dans tous ses secteurs.',
      image: {
        localPath: 'public/images/arm-group-vision-banner.webp',
        alt: 'Devenir partenaire d’ARM GROUP',
      },
      align: 'left',
      overlay: 'gradient',
    },
    sections: [
      {
        key: 'approche-partenariale',
        heading: 'NOTRE APPROCHE PARTENARIALE',
        layout: 'iconCards',
        tone: 'light',
        centered: true,
        columns: 4,
        cardVariant: 'centered',
        items: [
          {
            icon: 'Handshake',
            title: 'Partenariat',
            description: 'Collaborations stratégiques et durables.',
          },
          {
            icon: 'Building2',
            title: 'Investissement',
            description: 'Projets à fort impact et rendement mesurable.',
          },
          {
            icon: 'Users',
            title: 'Fournisseurs',
            description: 'Intégration dans notre chaîne de valeur.',
          },
          {
            icon: 'Target',
            title: 'Presse',
            description: 'Relations médias et communication institutionnelle.',
          },
        ],
      },
      {
        key: 'domaines-concernes',
        heading: 'DOMAINES CONCERNÉS',
        headingLevel: 'h3',
        layout: 'split',
        tone: 'light',
        items: [
          { title: 'Logistique et livraison (ARM EXPRESS)' },
          { title: 'Négoce et transformation agricole (ARM HARVEST)' },
          { title: 'Projets résidentiels et commerciaux (ARM ESTATE)' },
          { title: 'Innovation et développement durable' },
        ],
        panel: {
          title: 'PROPOSER UN PARTENARIAT',
          body: 'Remplissez le formulaire de partenariat. Nous vous contacterons dans les plus brefs délais.',
          cta: {
            label: 'Accéder au formulaire',
            href: '#formulaire-partenariat',
          },
          contactLabel: 'CONTACT DIRECT',
          contactValue: 'partenariat@armgroup.com',
        },
      },
    ],
    seo: {
      metaTitle: 'Devenir partenaire',
      metaDescription:
        'Construisons ensemble de nouvelles opportunités : partenariats, investissements et collaborations avec ARM GROUP.',
    },
  },
]

function parseArgs(argv: string[]): CliOptions {
  const allowed = new Set(['--dry-run', '--apply', '--help', '-h'])
  const unknown = argv.filter((arg) => !allowed.has(arg))

  if (unknown.length > 0) {
    throw new Error(`Arguments inconnus : ${unknown.join(', ')}`)
  }

  if (argv.includes('--apply') && argv.includes('--dry-run')) {
    throw new Error('--apply et --dry-run sont exclusifs.')
  }

  return {
    apply: argv.includes('--apply'),
    help: argv.includes('--help') || argv.includes('-h'),
  }
}

function loadEnvFile(filePath: string): void {
  if (!existsSync(filePath)) return

  const lines = readFileSync(filePath, 'utf8').split(/\r?\n/)

  for (const line of lines) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/)
    if (!match) continue

    const key = match[1]
    let value = match[2].trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    if (process.env[key] === undefined) {
      process.env[key] = value
    }
  }
}

function printHelp(): void {
  console.log('Usage : node scripts/seed-pages-to-sanity.ts [--dry-run | --apply]')
  console.log('  --dry-run  Affiche le plan de seed (défaut).')
  console.log('  --apply    Téléverse les images et écrit les documents dans Sanity.')
}

function toSanityBody(blocks: PtBlock[] | undefined): PtBlock[] {
  return blocks ?? []
}

function toSanityImage(
  image: SeedImage | undefined,
  assetId: string | null | undefined,
): Record<string, unknown> | undefined {
  if (!image || !assetId) return undefined

  return {
    _type: 'image',
    asset: { _type: 'reference', _ref: assetId },
    alt: image.alt,
    ...(image.caption ? { caption: image.caption } : {}),
    ...(image.captionEyebrow ? { captionEyebrow: image.captionEyebrow } : {}),
  }
}

function imageFor(
  image: SeedImage | undefined,
  imageIds: Map<string, string>,
): Record<string, unknown> | undefined {
  if (!image) return undefined
  return toSanityImage(image, imageIds.get(image.localPath))
}

function collectImages(page: SeedPage): SeedImage[] {
  const images: SeedImage[] = []

  if (page.hero?.image) images.push(page.hero.image)

  for (const section of page.sections) {
    if (section.image) images.push(section.image)
    for (const item of section.items ?? []) {
      if (item.image) images.push(item.image)
    }
  }

  return images
}

async function applySeed(pages: SeedPage[]): Promise<void> {
  loadEnvFile(resolve(ROOT, '.env.local'))
  loadEnvFile(resolve(ROOT, '.env'))

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
  const token = process.env.SANITY_API_WRITE_TOKEN

  if (!projectId || !dataset || !token) {
    throw new Error(
      'Variables requises pour --apply : NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_WRITE_TOKEN.',
    )
  }

  const { createClient } = await import('@sanity/client')
  const client = createClient({
    projectId,
    dataset,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || API_VERSION,
    token,
    useCdn: false,
  })

  console.log('')
  console.log(`Application sur ${projectId}/${dataset}`)

  for (const page of pages) {
    const imageIds = new Map<string, string>()

    for (const image of collectImages(page)) {
      if (imageIds.has(image.localPath)) continue

      const buffer = readFileSync(resolve(ROOT, image.localPath))
      const asset = await client.assets.upload('image', buffer, {
        filename: image.localPath.split('/').pop(),
        label: image.alt,
      })

      imageIds.set(image.localPath, asset._id)
      console.log(`  image   : ${image.localPath} → ${asset._id}`)
    }

    const heroImage = page.hero ? imageFor(page.hero.image, imageIds) : undefined

    const document = {
      _id: page._id,
      _type: 'page',
      title: page.title,
      slug: { _type: 'slug', current: page.slug },
      sectionsMode: page.sectionsMode,
      ...(page.hero
        ? {
            hero: {
              ...(page.hero.eyebrow ? { eyebrow: page.hero.eyebrow } : {}),
              heading: page.hero.heading,
              ...(page.hero.intro ? { intro: page.hero.intro } : {}),
              ...(heroImage ? { image: heroImage } : {}),
              align: page.hero.align ?? 'left',
              overlay: page.hero.overlay ?? 'plain',
            },
          }
        : {}),
      sections: page.sections.map((section) => {
        const sectionImage = imageFor(section.image, imageIds)

        return {
          _type: 'section',
          _key: `section-${section.key}`,
          key: section.key,
          ...(section.heading ? { heading: section.heading } : {}),
          ...(section.headingLevel ? { headingLevel: section.headingLevel } : {}),
          layout: section.layout ?? 'text',
          tone: section.tone ?? 'light',
          ...(section.centered !== undefined ? { centered: section.centered } : {}),
          ...(section.columns ? { columns: section.columns } : {}),
          ...(section.cardVariant ? { cardVariant: section.cardVariant } : {}),
          ...(toSanityBody(section.body).length > 0
            ? { body: toSanityBody(section.body) }
            : {}),
          ...(section.items
            ? {
                items: section.items.map((item) => {
                  const itemImage = imageFor(item.image, imageIds)

                  return {
                    _type: 'item',
                    _key: `item-${section.key}-${item.title}`,
                    title: item.title,
                    ...(item.description ? { description: item.description } : {}),
                    ...(item.eyebrow ? { eyebrow: item.eyebrow } : {}),
                    ...(item.accent ? { accent: item.accent } : {}),
                    ...(item.icon ? { icon: item.icon } : {}),
                    ...(item.href ? { href: item.href } : {}),
                    ...(itemImage ? { image: itemImage } : {}),
                  }
                }),
              }
            : {}),
          ...(sectionImage ? { image: sectionImage } : {}),
          ...(section.cta ? { cta: section.cta } : {}),
          ...(section.panel ? { panel: section.panel } : {}),
        }
      }),
      seo: page.seo,
    }

    await client.createOrReplace(document)
    console.log(`  document: createOrReplace(${page._id})`)
  }

  console.log('')
  console.log(`Résumé apply : ${pages.length} documents page.`)
}

function printDryRun(pages: SeedPage[]): void {
  console.log('ARM GROUP — seed des pages vers Sanity')
  console.log('Mode : DRY-RUN (aucune écriture dans Sanity)')
  console.log(`Documents : ${pages.length}`)
  console.log('')

  for (const page of pages) {
    const images = collectImages(page)
    const sections = page.sections.length
    const items = page.sections.reduce(
      (total, section) => total + (section.items?.length ?? 0),
      0,
    )

    console.log(`${page._id} — ${page.title}`)
    console.log(`  slug          : ${page.slug}`)
    console.log(`  sectionsMode  : ${page.sectionsMode}`)
    console.log(`  sections      : ${sections} (${items} éléments)`)
    console.log(`  hero          : ${page.hero ? page.hero.heading.replace('\n', ' / ') : 'aucun'}`)
    console.log(
      `  images        : ${images.length} (${images.map((image) => image.localPath).join(', ') || 'aucune'})`,
    )

    for (const image of images) {
      const exists = existsSync(resolve(ROOT, image.localPath))
      console.log(`    - ${image.localPath} ${exists ? 'trouvé' : 'INTROUVABLE'}`)
      if (!exists) process.exitCode = 1
    }

    console.log('')
  }

  console.log('Aucune écriture effectuée (dry-run par défaut).')
  console.log('Pour appliquer : node scripts/seed-pages-to-sanity.ts --apply')
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2))

  if (options.help) {
    printHelp()
    return
  }

  const ids = PAGES.map((page) => page._id)
  if (new Set(ids).size !== ids.length) {
    throw new Error('_id dupliqué dans le seed des pages.')
  }

  const slugs = PAGES.map((page) => page.slug)
  if (new Set(slugs).size !== slugs.length) {
    throw new Error('Slug dupliqué dans le seed des pages.')
  }

  if (options.apply) {
    await applySeed(PAGES)
    return
  }

  printDryRun(PAGES)
}

const isDirectRun =
  process.argv[1] !== undefined &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url

if (isDirectRun) {
  main().catch((error: unknown) => {
    console.error('')
    console.error(
      `Erreur : ${error instanceof Error ? error.message : String(error)}`,
    )
    process.exitCode = 1
  })
}
