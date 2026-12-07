import { createImageUrlBuilder } from '@sanity/image-url'
import type { ArticleCoverImage } from './types'
import { client } from './client'

const builder = createImageUrlBuilder(client)

export function imageUrl(source: ArticleCoverImage, width?: number): string {
  const image = builder.image(source).auto('format')

  return width ? image.width(width).url() : image.url()
}
