import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { GET } from '@/app/api/leads/export/route'
import type { LeadExportRow } from '@/lib/leads'

const { fetchLeadsForExportMock } = vi.hoisted(() => ({
  fetchLeadsForExportMock: vi.fn(),
}))

vi.mock('@/lib/leads', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/leads')>()
  return { ...actual, fetchLeadsForExport: fetchLeadsForExportMock }
})

const rows: LeadExportRow[] = [
  {
    _createdAt: '2026-12-18T10:00:00.000Z',
    kind: 'contact',
    name: 'Awa Diallo',
    organisation: 'ARM GROUP',
    email: 'awa.diallo@example.com',
    message: 'Demande de renseignement sur vos activités.',
    consent: true,
  },
]

function exportRequest(query = '', headers: Record<string, string> = {}) {
  return new Request(`https://armgroup.test/api/leads/export${query}`, {
    method: 'GET',
    headers,
  })
}

beforeEach(() => {
  fetchLeadsForExportMock.mockReset()
  fetchLeadsForExportMock.mockResolvedValue(rows)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

describe('GET /api/leads/export', () => {
  it('retourne 503 sans secret configuré', async () => {
    vi.stubEnv('LEADS_EXPORT_SECRET', '')

    const response = await GET(exportRequest('?secret=anything'))

    expect(response.status).toBe(503)
    expect(fetchLeadsForExportMock).not.toHaveBeenCalled()
  })

  it('retourne 401 sans secret fourni', async () => {
    vi.stubEnv('LEADS_EXPORT_SECRET', 'top-secret')

    const response = await GET(exportRequest())

    expect(response.status).toBe(401)
  })

  it('retourne 401 avec un secret invalide ou de longueur différente', async () => {
    vi.stubEnv('LEADS_EXPORT_SECRET', 'top-secret')

    await expect(GET(exportRequest('?secret=faux-secret'))).resolves.toMatchObject(
      { status: 401 },
    )
    await expect(GET(exportRequest('?secret=top'))).resolves.toMatchObject({
      status: 401,
    })
    expect(fetchLeadsForExportMock).not.toHaveBeenCalled()
  })

  it('retourne 401 si le secret est vide', async () => {
    vi.stubEnv('LEADS_EXPORT_SECRET', 'top-secret')

    const response = await GET(exportRequest('?secret='))

    expect(response.status).toBe(401)
  })

  it('renvoie le CSV des leads avec le bon en-tête HTTP', async () => {
    vi.stubEnv('LEADS_EXPORT_SECRET', 'top-secret')

    const response = await GET(
      exportRequest('', { 'x-leads-export-secret': 'top-secret' }),
    )

    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('text/csv; charset=utf-8')
    expect(response.headers.get('content-disposition')).toMatch(
      /^attachment; filename="leads-\d{4}-\d{2}-\d{2}\.csv"$/,
    )
    expect(response.headers.get('cache-control')).toBe('no-store')

    const body = await response.text()
    expect(body).toContain('"awa.diallo@example.com"')
    expect(fetchLeadsForExportMock).toHaveBeenCalledTimes(1)
  })

  it('accepte le secret en paramètre d’URL', async () => {
    vi.stubEnv('LEADS_EXPORT_SECRET', 'top-secret')

    const response = await GET(exportRequest('?secret=top-secret'))

    expect(response.status).toBe(200)
  })

  it('retourne 502 quand la lecture des leads échoue', async () => {
    vi.stubEnv('LEADS_EXPORT_SECRET', 'top-secret')
    fetchLeadsForExportMock.mockRejectedValue(new Error('timeout'))

    const response = await GET(exportRequest('?secret=top-secret'))

    expect(response.status).toBe(502)
    expect(vi.mocked(console.error)).toHaveBeenCalled()
  })
})
