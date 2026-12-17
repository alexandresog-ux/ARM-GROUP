import { defineField, defineType } from 'sanity'

const bodyBlock = {
  type: 'block',
  styles: [
    { title: 'Normal', value: 'normal' },
    { title: 'Titre 2', value: 'h2' },
    { title: 'Titre 3', value: 'h3' },
  ],
  lists: [
    { title: 'Puces', value: 'bullet' },
    { title: 'NumÃ©rotÃ©e', value: 'number' },
  ],
  marks: {
    decorators: [
      { title: 'Gras', value: 'strong' },
      { title: 'Italique', value: 'em' },
    ],
    annotations: [
      defineField({
        name: 'link',
        title: 'Lien',
        type: 'object',
        fields: [
          defineField({
            name: 'href',
            title: 'URL',
            type: 'string',
            description:
              'Chemin interne (/confidentialite) ou URL complÃ¨te (https://â€¦).',
            validation: (Rule) =>
              Rule.required().regex(
                /^(https?:\/\/[^\s]+|\/[^\s]*|#[\w\-.]+|mailto:[^\s@]+@[^\s@]+)$/,
                'URL invalide',
              ),
          }),
        ],
      }),
    ],
  },
}

const ICON_VALUES = [
  'Building',
  'Building2',
  'Globe2',
  'Handshake',
  'Lightbulb',
  'ShieldCheck',
  'Target',
  'Truck',
  'Users',
  'Wheat',
]

const imageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Texte alternatif',
        type: 'string',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'caption',
        title: 'LÃ©gende',
        type: 'string',
      }),
      defineField({
        name: 'captionEyebrow',
        title: 'Sur-titre de la lÃ©gende',
        type: 'string',
      }),
    ],
  })

const itemFields = [
  defineField({
    name: 'title',
    title: 'Titre',
    type: 'string',
    validation: (Rule) => Rule.required().max(120),
  }),
  defineField({
    name: 'description',
    title: 'Description',
    type: 'text',
    rows: 3,
    validation: (Rule) => Rule.max(400),
  }),
  defineField({
    name: 'eyebrow',
    title: 'Accroche',
    type: 'string',
    description: 'Sous-titre courte (cartes dâ€™activitÃ©s).',
    validation: (Rule) => Rule.max(120),
  }),
  defineField({
    name: 'accent',
    title: 'Ã‰tiquette',
    type: 'string',
    description: 'Ã‰tiquette affichÃ©e sur la carte (ex. Â« Logistique Â»).',
    validation: (Rule) => Rule.max(40),
  }),
  defineField({
    name: 'icon',
    title: 'IcÃ´ne',
    type: 'string',
    options: { list: ICON_VALUES.map((value) => ({ title: value, value })) },
  }),
  defineField({
    name: 'href',
    title: 'Lien',
    type: 'string',
    validation: (Rule) =>
      Rule.regex(/^(https?:\/\/[^\s]+|\/[^\s]*|#[\w\-.]+)$/, 'URL invalide'),
  }),
  imageField('image', 'Image'),
]

export const pageType = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      description: 'UtilisÃ© pour lâ€™aperÃ§u et le rÃ©fÃ©rencement.',
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'Chemin de la page, sans le slash initial.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'hero',
      title: 'Bandeau supÃ©rieur',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Sur-titre',
          type: 'string',
          validation: (Rule) => Rule.max(80),
        }),
        defineField({
          name: 'heading',
          title: 'Titre principal',
          type: 'string',
          description: 'Un retour Ã  la ligne crÃ©e un saut de ligne.',
          validation: (Rule) => Rule.required().max(200),
        }),
        defineField({
          name: 'intro',
          title: 'Chapeau',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.max(400),
        }),
        imageField('image', 'Image de fond'),
        defineField({
          name: 'align',
          title: 'Alignement',
          type: 'string',
          options: {
            list: [
              { title: 'Gauche', value: 'left' },
              { title: 'CentrÃ©', value: 'center' },
            ],
          },
          initialValue: 'left',
        }),
        defineField({
          name: 'overlay',
          title: 'Voile',
          type: 'string',
          description: 'DÃ©gradÃ© sombre superposÃ© Ã  lâ€™image.',
          options: {
            list: [
              { title: 'Aucun', value: 'plain' },
              { title: 'DÃ©gradÃ©', value: 'gradient' },
            ],
          },
          initialValue: 'plain',
        }),
      ],
    }),
    defineField({
      name: 'sectionsMode',
      title: 'Disposition des sections',
      type: 'string',
      description:
        'Â« EmpilÃ©es Â» : chaque section a son propre fond. Â« EnchaÃ®nÃ©es Â» : toutes les sections partagent un seul bloc blanc.',
      options: {
        list: [
          { title: 'EmpilÃ©es', value: 'stacked' },
          { title: 'EnchaÃ®nÃ©es', value: 'flow' },
        ],
      },
      initialValue: 'stacked',
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      description: 'Sections de la page, dans lâ€™ordre dâ€™affichage.',
      of: [
        defineField({
          name: 'section',
          title: 'Section',
          type: 'object',
          fields: [
            defineField({
              name: 'key',
              title: 'ClÃ©',
              type: 'string',
              description: 'Identifiant stable de la section (ancres, Ã©dition).',
              validation: (Rule) => Rule.required().max(60),
            }),
            defineField({
              name: 'eyebrow',
              title: 'Sur-titre',
              type: 'string',
              validation: (Rule) => Rule.max(80),
            }),
            defineField({
              name: 'heading',
              title: 'Titre de section',
              type: 'string',
              validation: (Rule) => Rule.max(160),
            }),
            defineField({
              name: 'headingLevel',
              title: 'Niveau du titre',
              type: 'string',
              options: {
                list: [
                  { title: 'Titre 2', value: 'h2' },
                  { title: 'Titre 3', value: 'h3' },
                ],
              },
              initialValue: 'h2',
            }),
            defineField({
              name: 'layout',
              title: 'Mise en page',
              type: 'string',
              options: {
                list: [
                  { title: 'Texte', value: 'text' },
                  { title: 'Cartes Ã  icÃ´ne', value: 'iconCards' },
                  { title: 'Cartes dâ€™activitÃ©s', value: 'activityCards' },
                  { title: 'Liste Ã  puces', value: 'checklist' },
                  { title: 'Texte et image', value: 'split' },
                  { title: 'EncadrÃ©', value: 'note' },
                ],
              },
              initialValue: 'text',
            }),
            defineField({
              name: 'tone',
              title: 'Fond',
              type: 'string',
              options: {
                list: [
                  { title: 'Blanc', value: 'light' },
                  { title: 'Gris clair', value: 'muted' },
                  { title: 'Bleu nuit', value: 'dark' },
                ],
              },
              initialValue: 'light',
            }),
            defineField({
              name: 'centered',
              title: 'Titre centrÃ©',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'columns',
              title: 'Colonnes (grilles)',
              type: 'number',
              validation: (Rule) => Rule.min(2).max(4),
            }),
            defineField({
              name: 'cardVariant',
              title: 'Style des cartes',
              type: 'string',
              options: {
                list: [
                  { title: 'Standard', value: 'default' },
                  { title: 'AccentuÃ©', value: 'prominent' },
                  { title: 'Compact', value: 'compact' },
                  { title: 'CentrÃ©', value: 'centered' },
                ],
              },
              initialValue: 'default',
            }),
            defineField({
              name: 'body',
              title: 'Contenu',
              type: 'array',
              of: [bodyBlock],
            }),
            defineField({
              name: 'items',
              title: 'Ã‰lÃ©ments',
              type: 'array',
              of: [
                defineField({
                  name: 'item',
                  title: 'Ã‰lÃ©ment',
                  type: 'object',
                  fields: itemFields,
                }),
              ],
            }),
            imageField('image', 'Image'),
            defineField({
              name: 'cta',
              title: 'Bouton',
              type: 'object',
              fields: [
                defineField({
                  name: 'label',
                  title: 'LibellÃ©',
                  type: 'string',
                  validation: (Rule) => Rule.required().max(60),
                }),
                defineField({
                  name: 'href',
                  title: 'Lien',
                  type: 'string',
                  validation: (Rule) =>
                    Rule.required().regex(
                      /^(https?:\/\/[^\s]+|\/[^\s]*|#[\w\-.]+)$/,
                      'URL invalide',
                    ),
                }),
                defineField({
                  name: 'variant',
                  title: 'Style',
                  type: 'string',
                  options: {
                    list: [
                      { title: 'Principal', value: 'primary' },
                      { title: 'Secondaire', value: 'secondary' },
                    ],
                  },
                  initialValue: 'primary',
                }),
              ],
            }),
            defineField({
              name: 'panel',
              title: 'Encart',
              type: 'object',
              description: 'Bloc de mise en avant (layout Â« Texte et image Â»).',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Titre',
                  type: 'string',
                  validation: (Rule) => Rule.required().max(120),
                }),
                defineField({
                  name: 'body',
                  title: 'Contenu',
                  type: 'text',
                  rows: 3,
                  validation: (Rule) => Rule.max(400),
                }),
                defineField({
                  name: 'contactLabel',
                  title: 'LibellÃ© du contact',
                  type: 'string',
                }),
                defineField({
                  name: 'contactValue',
                  title: 'Valeur du contact',
                  type: 'string',
                }),
                defineField({
                  name: 'cta',
                  title: 'Bouton',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'label',
                      title: 'LibellÃ©',
                      type: 'string',
                      validation: (Rule) => Rule.required().max(60),
                    }),
                    defineField({
                      name: 'href',
                      title: 'Lien',
                      type: 'string',
                      validation: (Rule) =>
                        Rule.required().regex(
                          /^(https?:\/\/[^\s]+|\/[^\s]*|#[\w\-.]+)$/,
                          'URL invalide',
                        ),
                    }),
                  ],
                }),
              ],
            }),
          ],
          preview: {
            select: { title: 'heading', subtitle: 'layout' },
          },
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      fields: [
        defineField({
          name: 'metaTitle',
          title: 'Meta title',
          type: 'string',
          validation: (Rule) => Rule.max(60),
        }),
        defineField({
          name: 'metaDescription',
          title: 'Meta description',
          type: 'text',
          rows: 2,
          validation: (Rule) => Rule.max(160),
        }),
        defineField({
          name: 'ogImage',
          title: 'Image Open Graph',
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            defineField({
              name: 'alt',
              title: 'Texte alternatif',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current',
    },
  },
})
