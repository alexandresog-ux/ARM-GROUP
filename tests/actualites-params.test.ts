import { describe, expect, it } from 'vitest'
import {
  PER_PAGE,
  buildMatchPattern,
  clampPage,
  hasActiveFilters,
  parseListParams,
  resolveCategory,
} from '@/features/actualites/params'

describe('parseListParams', () => {
  it('retourne des valeurs vides et la page 1 par défaut', () => {
    expect(parseListParams(undefined)).toEqual({
      q: '',
      categorie: '',
      page: 1,
    })
    expect(parseListParams({})).toEqual({ q: '', categorie: '', page: 1 })
  })

  it('refuse les pages invalides', () => {
    const invalid = ['abc', '0', '-3', '2.5', '', '  ', '+2', '1e3', 'NaN']

    for (const raw of invalid) {
      expect(parseListParams({ page: raw }).page, `page=${raw}`).toBe(1)
    }
  })

  it('accepte une page valide', () => {
    expect(parseListParams({ page: '2' }).page).toBe(2)
    expect(parseListParams({ page: '  3  ' }).page).toBe(3)
    expect(parseListParams({ page: '1' }).page).toBe(1)
  })

  it('ignore les tableaux (params multiples)', () => {
    expect(
      parseListParams({ q: ['a', 'b'], categorie: ['x'], page: ['1', '2'] }),
    ).toEqual({ q: '', categorie: '', page: 1 })
  })

  it('normalise les espaces de la requête', () => {
    expect(parseListParams({ q: '  livraison   rapide  ' }).q).toBe(
      'livraison rapide',
    )
    expect(parseListParams({ q: '\t\ncolline\n' }).q).toBe('colline')
  })

  it('neutralise les caractères spéciaux GROQ', () => {
    expect(parseListParams({ q: 'récolte & valorisation' }).q).toBe(
      'récolte valorisation',
    )
    expect(
      parseListParams({ q: 'a"b*c?d&e!f(g){h}[i]$j\\k' }).q,
    ).toBe('a b c d e f g h i j k')
  })

  it('préserve les accents et limite la longueur', () => {
    expect(parseListParams({ q: 'Bénin Récolte' }).q).toBe('Bénin Récolte')
    expect(parseListParams({ q: 'é'.repeat(150) }).q).toHaveLength(100)
  })

  it('nettoie la catégorie sans altérer les valeurs valides', () => {
    expect(parseListParams({ categorie: '  ARM EXPRESS ' }).categorie).toBe(
      'ARM EXPRESS',
    )
    expect(parseListParams({ categorie: 'INCONNU & CO' }).categorie).toBe(
      'INCONNU & CO',
    )
  })
})

describe('buildMatchPattern', () => {
  it('chaîne vide pour requête vide', () => {
    expect(buildMatchPattern('')).toBe('')
  })

  it('préfixe chaque mot pour la recherche partielle', () => {
    expect(buildMatchPattern('livraison')).toBe('livraison*')
    expect(buildMatchPattern('livraison rapide')).toBe(
      'livraison* rapide*',
    )
  })
})

describe('clampPage', () => {
  it('ramène dans les bornes', () => {
    expect(clampPage(1, 3)).toBe(1)
    expect(clampPage(3, 3)).toBe(3)
    expect(clampPage(0, 3)).toBe(1)
    expect(clampPage(999, 3)).toBe(3)
  })

  it('retourne 1 sans page', () => {
    expect(clampPage(5, 0)).toBe(1)
  })
})

describe('resolveCategory', () => {
  const known = ['ARM GROUP', 'ARM EXPRESS']

  it('garde une catégorie connue', () => {
    expect(resolveCategory('ARM EXPRESS', known)).toBe('ARM EXPRESS')
  })

  it('ignore une catégorie inconnue', () => {
    expect(resolveCategory('INCONNU', known)).toBe('')
  })

  it('ignore une catégorie vide', () => {
    expect(resolveCategory('', known)).toBe('')
  })
})

describe('hasActiveFilters', () => {
  it('détecte les variantes filtrées', () => {
    expect(hasActiveFilters({ q: '', categorie: '', page: 1 })).toBe(false)
    expect(hasActiveFilters({ q: 'x', categorie: '', page: 1 })).toBe(true)
    expect(hasActiveFilters({ q: '', categorie: 'ARM GROUP', page: 1 })).toBe(
      true,
    )
    expect(hasActiveFilters({ q: '', categorie: '', page: 2 })).toBe(true)
  })
})

describe('PER_PAGE', () => {
  it('publie 9 articles par page', () => {
    expect(PER_PAGE).toBe(9)
  })
})
