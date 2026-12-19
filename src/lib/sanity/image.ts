import { createImageUrlBuilder } from '@sanity/image-url'
import type { ArticleCoverImage } from '../../types/sanity'
import { client } from './client'

const builder = createImageUrlBuilder(client)

export function urlFor(source: ArticleCoverImage, width?: number): string {
  const image = builder.image(source).auto('format')

  return width ? image.width(width).url() : image.url()
}

export function urlForCrop(
  source: ArticleCoverImage,
  width: number,
  height: number,
): string {
  return builder
    .image(source)
    .width(width)
    .height(height)
    .fit('crop')
    .auto('format')
    .url()
}
