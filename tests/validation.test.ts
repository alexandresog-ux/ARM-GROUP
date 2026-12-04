import { describe, expect, it } from 'vitest'
import { contactSchema, partnershipSchema } from '@/lib/validation'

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
} as const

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
} as const

describe('contactSchema', () => {
  it('accepte une demande de contact valide', () => {
    expect(contactSchema.safeParse(validContact).success).toBe(true)
  })

  it('rejette un nom manquant', () => {
    const payload: Record<string, unknown> = { ...validContact }
    delete payload.name
    expect(contactSchema.safeParse(payload).success).toBe(false)
  })

  it('rejette une adresse email invalide', () => {
    expect(
      contactSchema.safeParse({ ...validContact, email: 'invalide' }).success,
    ).toBe(false)
  })

  it('rejette un message trop court', () => {
    expect(
      contactSchema.safeParse({ ...validContact, message: 'court' }).success,
    ).toBe(false)
  })

  it('rejette un nom trop long', () => {
    expect(
      contactSchema.safeParse({ ...validContact, name: 'a'.repeat(121) })
        .success,
    ).toBe(false)
  })

  it('rejette un message trop long', () => {
    expect(
      contactSchema.safeParse({ ...validContact, message: 'a'.repeat(5001) })
        .success,
    ).toBe(false)
  })

  it('rejette un consentement absent', () => {
    expect(
      contactSchema.safeParse({ ...validContact, consent: false }).success,
    ).toBe(false)
  })

  it('rejette un champ website non vide', () => {
    expect(
      contactSchema.safeParse({ ...validContact, website: 'spam' }).success,
    ).toBe(false)
  })
})

describe('partnershipSchema', () => {
  it('accepte une demande de partenariat valide', () => {
    expect(partnershipSchema.safeParse(validPartnership).success).toBe(true)
  })

  it("rejette une organisation trop courte", () => {
    expect(
      partnershipSchema.safeParse({ ...validPartnership, organisation: 'A' })
        .success,
    ).toBe(false)
  })

  it('rejette une organisation trop longue', () => {
    expect(
      partnershipSchema.safeParse({
        ...validPartnership,
        organisation: 'a'.repeat(161),
      }).success,
    ).toBe(false)
  })

  it('rejette une collaboration inconnue', () => {
    expect(
      partnershipSchema.safeParse({
        ...validPartnership,
        collaboration: 'Inconnue',
      }).success,
    ).toBe(false)
  })
})
