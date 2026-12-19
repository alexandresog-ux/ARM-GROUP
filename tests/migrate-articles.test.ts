import { describe, expect, it } from 'vitest'
import {
  assertApplyAllowed,
  findBlockingArticleIds,
  parseArgs,
} from '../scripts/migrate-articles-to-sanity'

describe('migration des articles — garde-fou', () => {
  it('identifie uniquement les documents article-*', () => {
    expect(
      findBlockingArticleIds([
        'article-a',
        'article-b',
        'drafts.article-c',
        'image-123',
        'other',
      ]),
    ).toEqual(['article-a', 'article-b'])
  })

  it('refuse --apply sans --force si un document article-* existe', () => {
    expect(() => assertApplyAllowed(['article-a'], false)).toThrow(/--force/)
  })

  it('autorise --apply avec --force', () => {
    expect(() => assertApplyAllowed(['article-a'], true)).not.toThrow()
  })

  it('autorise --apply si aucun document article-* existe', () => {
    expect(() => assertApplyAllowed([], false)).not.toThrow()
  })

  it('accepte --apply --force', () => {
    expect(parseArgs(['--apply', '--force'])).toEqual({
      apply: true,
      force: true,
      help: false,
    })
  })

  it('refuse --force sans --apply', () => {
    expect(() => parseArgs(['--force'])).toThrow(/--apply/)
  })
})
