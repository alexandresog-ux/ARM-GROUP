import { timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'
import { fetchLeadsForExport, leadsToCsv } from '@/lib/leads'

function secretsMatch(provided: string, expected: string): boolean {
  const providedBuffer = Buffer.from(provided)
  const expectedBuffer = Buffer.from(expected)

  if (providedBuffer.length !== expectedBuffer.length) return false

  return timingSafeEqual(providedBuffer, expectedBuffer)
}

export async function GET(request: Request): Promise<NextResponse> {
  const expected = process.env.LEADS_EXPORT_SECRET

  if (!expected) {
    return NextResponse.json(
      { error: 'Export des leads non configuré.' },
      { status: 503 },
    )
  }

  const url = new URL(request.url)
  const provided =
    request.headers.get('x-leads-export-secret') ??
    url.searchParams.get('secret')

  if (!provided || !secretsMatch(provided, expected)) {
    return NextResponse.json({ error: 'Accès refusé.' }, { status: 401 })
  }

  let csv: string
  try {
    const rows = await fetchLeadsForExport()
    csv = leadsToCsv(rows)
  } catch (error) {
    console.error('[leads] Export impossible.', error)
    return NextResponse.json(
      { error: 'Export momentanément indisponible.' },
      { status: 502 },
    )
  }

  const date = new Date().toISOString().slice(0, 10)

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="leads-${date}.csv"`,
      'cache-control': 'no-store',
    },
  })
}
