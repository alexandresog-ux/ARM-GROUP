export interface Article {
  slug: string
  title: string
  category: string
  date: string
  isoDate: string
  excerpt: string
  image: string
  content: string[]
}

export const articles: Article[] = [
  {
    slug: 'arm-group-presente-sa-vision-institutionnelle',
    title: 'ARM GROUP présente sa vision institutionnelle',
    category: 'ARM GROUP',
    date: '12 novembre 2026',
    isoDate: '2026-11-12',
    excerpt:
      'Le groupe dévoile son identité, ses trois activités et l’ambition qui guide son développement.',
    image: '/images/arm-group-vision-banner.webp',
    content: [
      'ARM GROUP est un groupe institutionnel multisectoriel qui réunit trois activités complémentaires : ARM EXPRESS pour la logistique, ARM HARVEST pour l’agriculture et ARM ESTATE pour l’immobilier.',
      'Cette organisation repose sur une conviction simple : les grands projets se construisent par l’alliance, le réseau et la mobilité. Chaque activité conserve son identité propre tout en partageant les mêmes exigences de qualité, d’innovation et de développement durable.',
      'Le groupe poursuit une ambition claire : créer de la valeur durable pour ses partenaires, ses clients et les territoires où il opère. Cette vision se traduit par une démarche progressive, fondée sur des projets documentés et des collaborations solides.',
      'Pour en savoir plus, découvrez nos activités ou contactez notre équipe.',
    ],
  },
  {
    slug: 'arm-express-une-logistique-de-proximite',
    title: 'ARM EXPRESS : une logistique pensée pour la proximité',
    category: 'ARM EXPRESS',
    date: '28 octobre 2026',
    isoDate: '2026-10-28',
    excerpt:
      'Livraison rapide, suivi en temps réel et réseau de coursiers : l’approche logistique du groupe.',
    image: '/images/arm-express-card.webp',
    content: [
      'ARM EXPRESS développe une solution de livraison pensée pour les particuliers comme pour les entreprises : prise en charge des colis, suivi des envois et coordination d’un réseau de coursiers.',
      'L’application mobile permet de suivre chaque livraison en temps réel et de simplifier la gestion des envois au quotidien.',
      'La qualité de service repose sur des processus clairs, une équipe réactive et une attention constante portée aux délais.',
      'Les informations relatives aux services disponibles et aux zones couvertes sont communiquées progressivement, au fur et à mesure de leur validation.',
    ],
  },
  {
    slug: 'arm-harvest-valoriser-les-recoltes',
    title: 'ARM HARVEST : valoriser les récoltes, durablement',
    category: 'ARM HARVEST',
    date: '15 octobre 2026',
    isoDate: '2026-10-15',
    excerpt:
      'Négoce de céréales, approvisionnement et transformation : une chaîne de valeur agricole responsable.',
    image: '/images/arm-harvest-card.webp',
    content: [
      'ARM HARVEST accompagne les acteurs agricoles autour d’une mission : transformer les récoltes en valeur, dans le respect des territoires et des ressources.',
      'L’activité couvre le négoce de céréales, l’approvisionnement et les perspectives de transformation agricole, avec une approche fondée sur la qualité et la traçabilité.',
      'La valorisation des déchets agricoles complète cette démarche, dans une logique d’économie circulaire.',
      'Les capacités opérationnelles sont présentées au fur et à mesure de leur confirmation, en toute transparence.',
    ],
  },
  {
    slug: 'arm-estate-concevoir-des-projets-durables',
    title: 'ARM ESTATE : concevoir des projets qui durent',
    category: 'ARM ESTATE',
    date: '30 septembre 2026',
    isoDate: '2026-09-30',
    excerpt:
      'Immobilier résidentiel, commercial et foncier : une approche fondée sur la qualité et l’accompagnement.',
    image: '/images/arm-estate-card.webp',
    content: [
      'ARM ESTATE structure une offre immobilière autour de trois domaines : le résidentiel, le commercial et le foncier.',
      'Chaque projet est étudié avec attention : qualité de l’emplacement, sécurité juridique, conception et accompagnement des acquéreurs.',
      'Le groupe privilégie des opérations documentées et validées, présentées publiquement uniquement lorsque les informations sont confirmées.',
      'Les perspectives de développement seront communiquées au fil de l’avancement des projets.',
    ],
  },
  {
    slug: 'innovation-et-numerique-au-service-des-activites',
    title: 'Le numérique au service de nos activités',
    category: 'Innovation',
    date: '18 septembre 2026',
    isoDate: '2026-09-18',
    excerpt:
      'Applications mobiles, suivi en temps réel et outils de gestion : l’innovation comme levier de qualité.',
    image: '/images/arm-group-about-hero.webp',
    content: [
      'L’innovation occupe une place centrale dans la stratégie d’ARM GROUP. Elle se traduit par des outils concrets, pensés pour améliorer le service rendu aux clients et aux partenaires.',
      'L’application ARM EXPRESS illustre cette démarche : suivi des livraisons, notifications et gestion simplifiée des envois.',
      'Dans les autres activités, le numérique soutient la qualité des opérations, la traçabilité et la relation avec les partenaires.',
      'Ces évolutions sont déployées progressivement, en cohérence avec les besoins réels des utilisateurs.',
    ],
  },
]

export const articleCategories = Array.from(new Set(articles.map((a) => a.category)))

export function getArticles(limit?: number): Article[] {
  return typeof limit === 'number' ? articles.slice(0, limit) : articles
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

export const siteSettings = {
  name: 'ARM GROUP',
  signature: 'ALLIANCE • RÉSEAU • MOBILITÉ',
  baseline: 'BUILDING TOMORROW.',
  email: 'contact@armgroup.com',
  partnershipEmail: 'partenariat@armgroup.com',
  // Renseigner le numéro officiel validé puis retirer le commentaire.
  phone: '',
  address: 'Bénin',
  addressCountry: 'BJ',
}
