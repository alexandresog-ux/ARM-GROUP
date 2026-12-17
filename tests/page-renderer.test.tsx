import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { PageRenderer } from '@/components/PageRenderer'
import type { PageSectionFull, SanityPage } from '@/lib/sanity/types'

function section(overrides: Partial<PageSectionFull> = {}): PageSectionFull {
  return {
    _type: 'section',
    _key: 'section-test',
    key: 'test',
    layout: 'text',
    tone: 'light',
    ...overrides,
  } as PageSectionFull
}

function block(text: string, options: { listItem?: boolean; marks?: string[] } = {}) {
  return {
    _type: 'block' as const,
    _key: `b-${text}`,
    style: options.listItem ? ('listItem' as const) : ('normal' as const),
    ...(options.listItem ? { listItem: 'bullet' as const } : {}),
    markDefs: [],
    children: [
      {
        _type: 'span' as const,
        _key: `s-${text}`,
        marks: options.marks ?? [],
        text,
      },
    ],
  }
}

let linkCounter = 0

function linkBlock(text: string, href: string) {
  linkCounter += 1
  const key = `ld${linkCounter}`

  return {
    _type: 'block' as const,
    _key: `b-${key}`,
    style: 'normal' as const,
    markDefs: [{ _type: 'link', _key: key, href }],
    children: [
      {
        _type: 'span' as const,
        _key: `s-${key}`,
        marks: [key],
        text,
      },
    ],
  }
}

function page(overrides: Partial<SanityPage> = {}): SanityPage {
  return {
    _id: 'page-test',
    _type: 'page',
    title: 'Test',
    slug: 'test',
    sectionsMode: 'stacked',
    sections: [],
    seo: { metaTitle: 'Test', metaDescription: 'Test' },
    ...overrides,
  } as SanityPage
}

describe('PageRenderer', () => {
  it('résout les tokens de contact dans le corps des sections', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          sections: [
            section({ key: 'contact', body: [block('Écrivez à {{email}}.')] }),
          ],
        })}
      />,
    )

    expect(html).toContain('Écrivez à contact@armgroup.com.')
    expect(html).not.toContain('{{email}}')
  })

  it('filtre les éléments de liste vides après résolution des tokens', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          sections: [
            section({
              key: 'coord',
              body: [
                block('Coordonnées', { listItem: true }),
                block('Téléphone : {{phone}}', { listItem: true }),
                block('Email : {{email}}', { listItem: true }),
              ],
            }),
          ],
        })}
      />,
    )

    expect(html).not.toContain('Téléphone :')
    expect(html).toContain('Email : contact@armgroup.com')
  })

  it('rend le hero avec eyebrow, titre multi-lignes et intro', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          hero: {
            eyebrow: 'NOTRE VISION',
            heading: 'LIGNE 1\nLIGNE 2',
            intro: 'Une intro.',
            align: 'left',
            overlay: 'plain',
          },
          sections: [],
        })}
      />,
    )

    expect(html).toContain('NOTRE VISION')
    expect(html).toContain('LIGNE 1')
    expect(html).toContain('<br/>')
    expect(html).toContain('LIGNE 2')
    expect(html).toContain('Une intro.')
  })

  it('bascule en mode flow pour les pages légales', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          sectionsMode: 'flow',
          sections: [
            section({
              key: 'editeur',
              heading: 'Éditeur du site',
              body: [block('Le site est édité par ARM GROUP.')],
            }),
          ],
        })}
      />,
    )

    expect(html).toContain('Éditeur du site')
    expect(html).toContain('Le site est édité par ARM GROUP.')
    expect(html).toContain('space-y-8')
  })

  it('rend les cartes d’icônes avec leurs éléments', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          sections: [
            section({
              key: 'principes',
              heading: 'NOS PRINCIPES',
              layout: 'iconCards',
              centered: true,
              columns: 3,
              cardVariant: 'default',
              items: [
                { title: 'Vision entrepreneuriale', description: 'Anticiper.' },
                { title: 'Innovation', description: 'Intégrer.' },
              ],
            }),
          ],
        })}
      />,
    )

    expect(html).toContain('NOS PRINCIPES')
    expect(html).toContain('Vision entrepreneuriale')
    expect(html).toContain('Innovation')
    expect(html).toContain('md:grid-cols-3')
  })

  it('rend les cartes d’activités avec leurs liens', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          sections: [
            section({
              key: 'cartes',
              layout: 'activityCards',
              items: [
                {
                  title: 'ARM EXPRESS',
                  eyebrow: 'Livraison',
                  description: 'Logistique.',
                  accent: 'Logistique',
                  href: '/activites/arm-express',
                },
                {
                  title: 'ARM HARVEST',
                  eyebrow: 'Négoce',
                  description: 'Agriculture.',
                  accent: 'Agriculture',
                  href: '/activites/arm-harvest',
                },
                {
                  title: 'ARM ESTATE',
                  eyebrow: 'Immobilier',
                  description: 'Projets.',
                  accent: 'Immobilier',
                  href: '/activites/arm-estate',
                },
              ],
            }),
          ],
        })}
      />,
    )

    expect(html).toContain('ARM EXPRESS')
    expect(html).toContain('ARM HARVEST')
    expect(html).toContain('ARM ESTATE')
    expect(html).toContain('/activites/arm-express')
    expect(html).toContain('/activites/arm-harvest')
    expect(html).toContain('/activites/arm-estate')
  })

  it('omet le titre de section absent (cartes d’activités)', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          sections: [
            section({ key: 'cartes', layout: 'activityCards', items: [] }),
          ],
        })}
      />,
    )

    expect(html).not.toContain('<h2')
    expect(html).not.toContain('<h3')
  })

  it('rend le panneau sombre de contact du formulaire de partenariat', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          sections: [
            section({
              key: 'domaines',
              heading: 'DOMAINES CONCERNÉS',
              headingLevel: 'h3',
              layout: 'split',
              panel: {
                title: 'PROPOSER UN PARTENARIAT',
                body: 'Remplissez le formulaire.',
                contactLabel: 'CONTACT DIRECT',
                contactValue: 'partenariat@armgroup.com',
                cta: {
                  label: 'Accéder au formulaire',
                  href: '#formulaire-partenariat',
                },
              },
            }),
          ],
        })}
      />,
    )

    expect(html).toContain('DOMAINES CONCERNÉS')
    expect(html).toContain('PROPOSER UN PARTENARIAT')
    expect(html).toContain('partenariat@armgroup.com')
    expect(html).toContain('#formulaire-partenariat')
  })

  it('rend les liens internes en <Link> et externes en <a>', () => {
    const html = renderToStaticMarkup(
      <PageRenderer
        page={page({
          sections: [
            section({
              key: 'liens',
              body: [
                linkBlock('Nous contacter', '/contact'),
                linkBlock('Netlify', 'https://netlify.com'),
              ],
            }),
          ],
        })}
      />,
    )

    expect(html).toContain('href="/contact"')
    expect(html).toContain('href="https://netlify.com"')
    expect(html).toContain('target="_blank"')
  })
})
