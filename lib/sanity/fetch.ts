import { client } from './client'
import { formatSanityError } from './article-utils'

export async function fetchSanity<T>(
  query: string,
  params: Record<string, unknown>,
  context: string,
): Promise<T> {
  try {
    return await client.fetch<T>(query, params)
  } catch (error) {
    throw formatSanityError(context, error)
  }
}
