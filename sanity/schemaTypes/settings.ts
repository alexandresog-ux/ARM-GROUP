import { defineField, defineType } from 'sanity'

const urlField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'url',
    validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
  })

export const settingsType = defineType({
  name: 'settings',
  title: 'Réglages du site',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nom du groupe',
      type: 'string',
      initialValue: 'ARM GROUP',
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: 'signature',
      title: 'Signature principale',
      type: 'string',
      initialValue: 'ALLIANCE • RÉSEAU • MOBILITÉ',
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: 'baseline',
      title: 'Signature secondaire',
      type: 'string',
      initialValue: 'BUILDING TOMORROW.',
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: 'contact',
      title: 'Coordonnées',
      type: 'object',
      fields: [
        defineField({
          name: 'email',
          title: 'Email de contact',
          type: 'email',
          initialValue: 'contact@armgroup.com',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'partnershipEmail',
          title: 'Email partenariats',
          type: 'email',
          initialValue: 'partenariat@armgroup.com',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'phone',
          title: 'Téléphone',
          type: 'string',
          description:
            'Numéro officiel validé par la direction. Vide tant que non confirmé.',
          validation: (Rule) => Rule.max(30),
        }),
        defineField({
          name: 'address',
          title: 'Adresse',
          type: 'string',
          initialValue: 'Bénin',
          validation: (Rule) => Rule.max(200),
        }),
        defineField({
          name: 'addressCountry',
          title: 'Code pays (ISO 3166-1 alpha-2)',
          type: 'string',
          description: 'Utilisé dans les données structurées JSON-LD.',
          initialValue: 'BJ',
          validation: (Rule) => Rule.required().length(2),
        }),
      ],
    }),
    defineField({
      name: 'social',
      title: 'Réseaux sociaux',
      type: 'object',
      description:
        'Les liens non renseignés ne sont pas affichés sur le site.',
      fields: [
        urlField('linkedin', 'LinkedIn'),
        urlField('x', 'X (Twitter)'),
        urlField('instagram', 'Instagram'),
      ],
    }),
    defineField({
      name: 'armExpress',
      title: 'Liens ARM EXPRESS',
      type: 'object',
      description: 'Téléchargement de l’application Android.',
      fields: [
        defineField({
          name: 'androidUrl',
          title: 'URL Google Play',
          type: 'url',
          validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
        }),
        defineField({
          name: 'apkUrl',
          title: 'URL de l’APK',
          type: 'url',
          validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'contact.email' },
  },
})
