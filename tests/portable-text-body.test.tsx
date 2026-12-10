import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { PortableTextBody } from '@/components/PortableTextBody'
import type { PortableTextBlock } from '@portabletext/react'

const blocks: PortableTextBlock[] = [
  {
    _type: 'block',
    _key: '1',
    style: 'normal',
    markDefs: [],
    children: [
      { _type: 'span', _key: '1a', marks: [], text: 'Paragraphe normal.' },
    ],
  },
  {
    _type: 'block',
    _key: '2',
    style: 'h2',
    markDefs: [],
    children: [{ _type: 'span', _key: '2a', marks: [], text: 'Titre 2' }],
  },
  {
    _type: 'block',
    _key: '3',
    style: 'h3',
    markDefs: [],
    children: [{ _type: 'span', _key: '3a', marks: [], text: 'Titre 3' }],
  },
  {
    _type: 'block',
    _key: '4',
    style: 'normal',
    listItem: 'bullet',
    markDefs: [],
    children: [{ _type: 'span', _key: '4a', marks: [], text: 'Élément de liste' }],
  },
  {
    _type: 'block',
    _key: '5',
    style: 'normal',
    markDefs: [],
    children: [
      { _type: 'span', _key: '5a', marks: ['strong'], text: 'gras' },
      { _type: 'span', _key: '5b', marks: [], text: ' et ' },
      { _type: 'span', _key: '5c', marks: ['em'], text: 'italique' },
    ],
  },
]

describe('PortableTextBody', () => {
  it('rend les styles avec les classes attendues', () => {
    const html = renderToStaticMarkup(<PortableTextBody value={blocks} />)

    expect(html).toContain('space-y-5 text-grisTexte text-lg leading-relaxed')
    expect(html).toContain('<p>Paragraphe normal.</p>')
    expect(html).toContain(
      '<h2 class="font-titres text-2xl font-bold text-nuit mt-10 mb-4">Titre 2</h2>',
    )
    expect(html).toContain(
      '<h3 class="font-titres text-xl font-bold text-nuit mt-8 mb-3">Titre 3</h3>',
    )
    expect(html).toContain('<ul class="list-disc pl-6 space-y-2">')
    expect(html).toContain('<strong class="font-semibold">gras</strong>')
    expect(html).toContain('<em>italique</em>')
  })
})
