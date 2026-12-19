import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Card } from '@/components/Card'
import { NewsCard } from '@/components/NewsCard'

describe('Card', () => {
  it('applique les classes de base de la carte', () => {
    const html = renderToStaticMarkup(
      <Card>
        <span>Contenu</span>
      </Card>,
    )
    expect(html).toContain('rounded-card')
    expect(html).toContain('border-or/10')
    expect(html).toContain('bg-white')
    expect(html).toContain('Contenu')
  })

  it('accepte un élément sémantique via « as »', () => {
    const html = renderToStaticMarkup(
      <Card as="article">
        <p>Semantique</p>
      </Card>,
    )
    expect(html.startsWith('<article')).toBe(true)
    expect(html).toContain('Semantique')
  })

  it('fusionne les classes personnalisées', () => {
    const html = renderToStaticMarkup(<Card className="h-full flex flex-col">x</Card>)
    expect(html).toContain('h-full')
    expect(html).toContain('flex-col')
  })
})

describe('NewsCard', () => {
  const props = {
    href: '/actualites/arm-group-vision',
    title: 'ARM GROUP présente sa vision',
    excerpt: 'Un extrait d’article.',
    category: 'Institutionnel',
    dateLabel: '18 décembre 2026',
    imageSrc: '/images/arm-group-hero.webp',
    imageAlt: 'Visuel de l’article',
  }

  it('rend une carte d’article complète', () => {
    const html = renderToStaticMarkup(<NewsCard {...props} />)
    expect(html).toContain('rounded-card')
    expect(html).toContain('ARM GROUP présente sa vision')
    expect(html).toContain('Un extrait d’article.')
    expect(html).toContain('Institutionnel')
    expect(html).toContain('18 décembre 2026')
    expect(html).toContain('Lire la suite')
  })

  it('linke vers l’article et décrit l’image', () => {
    const html = renderToStaticMarkup(<NewsCard {...props} />)
    expect(html).toContain('href="/actualites/arm-group-vision"')
    expect(html).toContain('alt="Visuel de l’article"')
    expect(html).toContain('arm-group-hero.webp')
  })
})
