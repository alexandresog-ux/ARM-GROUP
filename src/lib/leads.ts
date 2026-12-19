import { createClient } from 'next-sanity'
import { apiVersion, projectId } from '../../sanity/env'

export type LeadKind = 'contact' | 'partenariat'

export interface LeadRecord {
  kind: LeadKind
  name: string
  organisation: string
  email: string
  phone?: string
  subject?: string
  activity?: string
  collaboration?: string
  message: string
  consent: boolean
  origin?: string
}

export interface LeadExportRow {
  _createdAt: string
  kind: string
  name: string
  organisation: string
  email: string
  phone?: string
  subject?: string
  activity?: string
  collaboration?: string
  message: string
  consent?: boolean
  origin?: string
}

export const LEAD_EXPORT_QUERY = `*[_type == "lead"] | order(_createdAt desc) {
  _createdAt,
  kind,
  name,
  organisation,
  email,
  phone,
  subject,
  activity,
  collaboration,
  message,
  consent,
  origin
}`

function createLeadsClient() {
  const token = process.env.SANITY_API_WRITE_TOKEN
  const dataset = process.env.SANITY_LEADS_DATASET

  if (!token || !dataset) return null

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token,
    timeout: 10_000,
    maxRetries: 1,
  })
}

export async function submitLead(lead: LeadRecord): Promise<boolean> {
  const client = createLeadsClient()

  if (!client) {
    console.warn(
      '[leads] Stockage désactivé : SANITY_API_WRITE_TOKEN ou SANITY_LEADS_DATASET manquant.',
    )
    return false
  }

  try {
    await client.create({ _type: 'lead', ...lead })
    return true
  } catch (error) {
    console.error('[leads] Échec de stockage du lead.', error)
    return false
  }
}

export async function fetchLeadsForExport(): Promise<LeadExportRow[]> {
  const client = createLeadsClient()

  if (!client) {
    throw new Error('Export des leads non configuré.')
  }

  return client.fetch<LeadExportRow[]>(LEAD_EXPORT_QUERY)
}

export const LEAD_CSV_HEADERS = [
  'date',
  'type',
  'nom',
  'organisation',
  'email',
  'telephone',
  'sujet',
  'activite',
  'collaboration',
  'message',
  'consentement',
  'origine',
] as const

function escapeCsvCell(value: unknown): string {
  if (value === undefined || value === null) return '""'
  return `"${String(value).replace(/"/g, '""')}"`
}

export function leadsToCsv(rows: LeadExportRow[]): string {
  const lines = [LEAD_CSV_HEADERS.map(escapeCsvCell).join(',')]

  for (const row of rows) {
    lines.push(
      [
        row._createdAt,
        row.kind,
        row.name,
        row.organisation,
        row.email,
        row.phone,
        row.subject,
        row.activity,
        row.collaboration,
        row.message,
        row.consent ? 'oui' : 'non',
        row.origin,
      ]
        .map(escapeCsvCell)
        .join(','),
    )
  }

  return `\uFEFF${lines.join('\r\n')}\r\n`
}
