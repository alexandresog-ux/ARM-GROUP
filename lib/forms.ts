import { NextResponse } from 'next/server'
import type { z } from 'zod'
import { submitLead } from '@/lib/leads'

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const submissions = new Map<string, number[]>()

function isRateLimited(key: string): boolean {
  const now = Date.now()
  const recent = (submissions.get(key) || []).filter((t) => now - t < WINDOW_MS)

  if (recent.length >= MAX_REQUESTS) {
    submissions.set(key, recent)
    return true
  }

  recent.push(now)
  submissions.set(key, recent)
  return false
}

export async function handleInquiry<T extends z.ZodType>(
  request: Request,
  schema: T,
  kind: 'contact' | 'partenariat',
): Promise<NextResponse> {
  const forwarded = request.headers.get('x-forwarded-for')
  const ip =
    forwarded?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'

  if (isRateLimited(`${kind}:${ip}`)) {
    return NextResponse.json(
      { error: 'Trop de demandes envoyées. Veuillez réessayer dans quelques minutes.' },
      { status: 429 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Données invalides.' },
      { status: 400 },
    )
  }

  const data = parsed.data as Record<string, unknown>

  if (typeof data.website === 'string' && data.website.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const fields = Object.entries(data)
    .filter(([key]) => key !== 'website')
    .map(([key, value]) => `${key}: ${String(value)}`)
    .join('\n')

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL

  if (apiKey && to) {
    const subject =
      kind === 'contact'
        ? `Contact — ${String(data.subject || 'Nouvelle demande')}`
        : `Partenariat — ${String(data.organisation || data.name)}`

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.FORM_FROM_EMAIL || 'ARM GROUP <onboarding@resend.dev>',
        to: [to],
        subject,
        text: fields,
      }),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Le service d’envoi est momentanément indisponible. Veuillez réessayer.' },
        { status: 502 },
      )
    }
  } else if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      {
        error:
          'Le service d’envoi n’est pas configuré. Veuillez contacter l’équipe par email.',
      },
      { status: 503 },
    )
  } else {
    console.log(
      `[${kind}] demande reçue — ${String(data.name)} <${String(data.email)}>`,
    )
  }

  const optional = (value: unknown): string | undefined => {
    const text = typeof value === 'string' ? value.trim() : ''
    return text.length > 0 ? text : undefined
  }

  await submitLead({
    kind,
    name: String(data.name ?? ''),
    organisation: String(data.organisation ?? ''),
    email: String(data.email ?? ''),
    phone: optional(data.phone),
    subject: optional(data.subject),
    activity: optional(data.activity),
    collaboration: optional(data.collaboration),
    message: String(data.message ?? ''),
    consent: data.consent === true,
    origin: optional(request.headers.get('referer'))?.slice(0, 500),
  })

  return NextResponse.json({ ok: true })
}
