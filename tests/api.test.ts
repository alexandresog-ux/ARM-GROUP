import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST as contactPOST } from '@/app/api/contact/route'
import { POST as partnershipPOST } from '@/app/api/partenaire/route'

const validContact = {
  type: 'contact',
  name: 'Awa Diallo',
  organisation: 'ARM GROUP',
  email: 'awa.diallo@example.com',
  phone: '+229 01 02 03 04',
  subject: 'Partenariat',
  activity: 'ARM EXPRESS',
  message: 'Bonjour, je souhaite échanger sur un partenariat logistique.',
  consent: true,
  website: '',
}

const validPartnership = {
  type: 'partenariat',
  name: 'Koffi Mensah',
  organisation: 'Sahel Distribution',
  email: 'koffi@example.com',
  phone: '',
  activity: 'ARM HARVEST',
  collaboration: 'Distribution',
  message: 'Nous souhaitons distribuer vos produits agricoles au Bénin.',
  consent: true,
  website: '',
}

function jsonRequest(payload: unknown, ip: string): Request {
  return new Request('https://armgroup.test/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(payload),
  })
}

beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('POST /api/contact', () => {
  it('retourne 200 avec une demande valide', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    vi.stubEnv('CONTACT_TO_EMAIL', '')

    const response = await contactPOST(jsonRequest(validContact, '203.0.113.1'))

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({ ok: true })
  })

  it('retourne 400 avec une demande invalide', async () => {
    const response = await contactPOST(
      jsonRequest({ ...validContact, email: 'invalide' }, '203.0.113.2'),
    )

    expect(response.status).toBe(400)
    const body = (await response.json()) as { error: string }
    expect(body.error).toContain('email')
  })

  it('retourne 502 quand Resend échoue', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-key')
    vi.stubEnv('CONTACT_TO_EMAIL', 'contact@example.com')
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: false }) as Response),
    )

    const response = await contactPOST(jsonRequest(validContact, '203.0.113.3'))

    expect(response.status).toBe(502)
  })

  it('envoie la demande à Resend quand il est configuré', async () => {
    vi.stubEnv('RESEND_API_KEY', 'test-key')
    vi.stubEnv('CONTACT_TO_EMAIL', 'contact@example.com')
    const fetchMock = vi.fn(async () => ({ ok: true }) as Response)
    vi.stubGlobal('fetch', fetchMock)

    const response = await contactPOST(jsonRequest(validContact, '203.0.113.4'))

    expect(response.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('documente le succès silencieux sans clé Resend', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    vi.stubEnv('CONTACT_TO_EMAIL', '')

    const response = await contactPOST(jsonRequest(validContact, '203.0.113.5'))

    expect(response.status).toBe(200)
    expect(vi.mocked(console.log)).toHaveBeenCalled()
  })

  it('rejette un champ website non vide', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    vi.stubEnv('CONTACT_TO_EMAIL', '')

    const response = await contactPOST(
      jsonRequest({ ...validContact, website: 'spam' }, '203.0.113.6'),
    )

    expect(response.status).toBe(400)
  })

  it('limite les demandes répétées depuis une même IP', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    vi.stubEnv('CONTACT_TO_EMAIL', '')
    const ip = '198.51.100.42'

    for (let index = 0; index < 5; index += 1) {
      const response = await contactPOST(jsonRequest(validContact, ip))
      expect(response.status).toBe(200)
    }

    const limited = await contactPOST(jsonRequest(validContact, ip))
    expect(limited.status).toBe(429)
  })
})

describe('POST /api/partenaire', () => {
  it('retourne 200 avec une demande valide', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    vi.stubEnv('CONTACT_TO_EMAIL', '')

    const response = await partnershipPOST(
      jsonRequest(validPartnership, '203.0.113.7'),
    )

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({ ok: true })
  })

  it('retourne 400 avec une organisation trop courte', async () => {
    const response = await partnershipPOST(
      jsonRequest(
        { ...validPartnership, organisation: 'A' },
        '203.0.113.8',
      ),
    )

    expect(response.status).toBe(400)
  })
})
