import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  fetchLeadsForExport,
  LEAD_CSV_HEADERS,
  LEAD_EXPORT_QUERY,
  leadsToCsv,
  submitLead,
  type LeadExportRow,
} from '@/lib/leads'

const { createClientMock } = vi.hoisted(() => ({
  createClientMock: vi.fn(),
}))

vi.mock('next-sanity', () => ({ createClient: createClientMock }))

const lead = {
  kind: 'contact' as const,
  name: 'Awa Diallo',
  organisation: 'ARM GROUP',
  email: 'awa.diallo@example.com',
  phone: '+229 01 02 03 04',
  subject: 'Partenariat',
  activity: 'ARM EXPRESS',
  message: 'Bonjour, je souhaite échanger sur un partenariat logistique.',
  consent: true,
  origin: 'https://armgroup.test/contact',
}

beforeEach(() => {
  createClientMock.mockReset()
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

describe('submitLead', () => {
  it('reste silencieux et signale le stockage désactivé sans configuration', async () => {
    const stored = await submitLead(lead)

    expect(stored).toBe(false)
    expect(createClientMock).not.toHaveBeenCalled()
    expect(vi.mocked(console.warn)).toHaveBeenCalled()
  })

  it('enregistre le lead dans le dataset dédié', async () => {
    const create = vi.fn(async () => ({ _id: 'lead-1' }))
    createClientMock.mockReturnValue({ create })
    vi.stubEnv('SANITY_API_WRITE_TOKEN', 'write-token')
    vi.stubEnv('SANITY_LEADS_DATASET', 'leads')

    const stored = await submitLead(lead)

    expect(stored).toBe(true)
    expect(createClientMock).toHaveBeenCalledWith(
      expect.objectContaining({ dataset: 'leads', token: 'write-token' }),
    )
    expect(create).toHaveBeenCalledWith({ _type: 'lead', ...lead })
  })

  it('journalise l’échec sans faire échouer la demande', async () => {
    createClientMock.mockReturnValue({
      create: vi.fn(async () => {
        throw new Error('timeout')
      }),
    })
    vi.stubEnv('SANITY_API_WRITE_TOKEN', 'write-token')
    vi.stubEnv('SANITY_LEADS_DATASET', 'leads')

    const stored = await submitLead(lead)

    expect(stored).toBe(false)
    expect(vi.mocked(console.error)).toHaveBeenCalled()
  })
})

describe('fetchLeadsForExport', () => {
  it('refuse de lire sans configuration', async () => {
    await expect(fetchLeadsForExport()).rejects.toThrow(
      'Export des leads non configuré.',
    )
  })

  it('requiert les leads avec le tri par date décroissante', async () => {
    const rows: LeadExportRow[] = []
    const fetch = vi.fn(async () => rows)
    createClientMock.mockReturnValue({ fetch })
    vi.stubEnv('SANITY_API_WRITE_TOKEN', 'write-token')
    vi.stubEnv('SANITY_LEADS_DATASET', 'leads')

    await expect(fetchLeadsForExport()).resolves.toEqual(rows)
    expect(fetch).toHaveBeenCalledWith(LEAD_EXPORT_QUERY)
    expect(LEAD_EXPORT_QUERY).toContain('| order(_createdAt desc)')
    expect(LEAD_EXPORT_QUERY).toContain('_type == "lead"')
  })
})

describe('leadsToCsv', () => {
  const row: LeadExportRow = {
    _createdAt: '2026-12-18T10:00:00.000Z',
    kind: 'partenariat',
    name: 'Koffi "Mensah", SA',
    organisation: 'Sahel Distribution',
    email: 'koffi@example.com',
    phone: '',
    activity: 'ARM HARVEST',
    collaboration: 'Distribution',
    message: 'Bonjour,\nnous souhaitons distribuer vos produits.',
    consent: false,
    origin: 'https://armgroup.test/devenir-partenaire',
  }

  it('produit un CSV avec BOM, en-têtes et lignes entre guillemets', () => {
    const csv = leadsToCsv([row])

    expect(csv.startsWith('\uFEFF')).toBe(true)
    expect(csv).toContain(LEAD_CSV_HEADERS.map((h) => `"${h}"`).join(','))
    expect(csv).toContain('"Koffi ""Mensah"", SA"')
    expect(csv).toContain('"Bonjour,\nnous souhaitons distribuer vos produits."')
    expect(csv).toContain('"non"')
    expect(csv).toContain('"koffi@example.com"')
    expect(csv.endsWith('\r\n')).toBe(true)
  })

  it('gère un export vide et le consentement accepté', () => {
    const csv = leadsToCsv([])

    expect(csv).toBe(
      `\uFEFF${LEAD_CSV_HEADERS.map((h) => `"${h}"`).join(',')}\r\n`,
    )
    expect(leadsToCsv([{ ...row, consent: true }])).toContain('"oui"')
  })

  it('remplace les cellules absentes par une chaîne vide', () => {
    const csv = leadsToCsv([
      {
        _createdAt: '2026-12-18T10:00:00.000Z',
        kind: 'contact',
        name: 'Awa Diallo',
        organisation: 'ARM GROUP',
        email: 'awa@example.com',
        message: 'Message sans champ optionnel.',
        consent: true,
      },
    ])

    expect(csv).toContain('"",""')
    expect(csv).not.toContain('undefined')
  })
})
