import { revalidatePath } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { getRevalidationPaths } from '@/lib/sanity/revalidate'

type SanityWebhookBody = {
  _type: string
  _id: string
  slug?: string | { current?: string }
}

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET

  if (!secret) {
    return NextResponse.json(
      { message: 'SANITY_REVALIDATE_SECRET est requis.' },
      { status: 500 },
    )
  }

  try {
    const { isValidSignature, body } = await parseBody<SanityWebhookBody>(req, secret)

    if (!isValidSignature) {
      return NextResponse.json({ message: 'Signature invalide.' }, { status: 401 })
    }

    if (!body || body._type !== 'article') {
      return NextResponse.json(
        { message: 'Payload Sanity invalide ou type non pris en charge.' },
        { status: 400 },
      )
    }

    const slug = typeof body.slug === 'string' ? body.slug : body.slug?.current
    const paths = getRevalidationPaths(slug)

    for (const path of paths) {
      revalidatePath(path)
    }

    return NextResponse.json({ revalidated: true, paths })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Erreur inconnue'

    return NextResponse.json({ message }, { status: 500 })
  }
}
