import { z } from 'zod'

export const SUBJECTS = [
  'Partenariat',
  'Investissement',
  'Demande commerciale',
  'Fournisseur',
  'Presse et communication',
  'Autre',
] as const

export const CONTACT_ACTIVITIES = [
  'Toutes les activités',
  'ARM EXPRESS',
  'ARM HARVEST',
  'ARM ESTATE',
] as const

export const PARTNERSHIP_ACTIVITIES = [
  'ARM EXPRESS',
  'ARM HARVEST',
  'ARM ESTATE',
  'Plusieurs activités',
  'Non précisé',
] as const

export const COLLABORATIONS = [
  'Partenariat commercial',
  'Investissement',
  'Fourniture',
  'Distribution',
  'Autre',
] as const

const email = z
  .string()
  .trim()
  .min(1, 'L’adresse email est requise.')
  .max(200)
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Adresse email invalide.')

const name = z.string().trim().min(2, 'Le nom est requis.').max(120)
const organisation = z.string().trim().max(160)
const phone = z.string().trim().max(40)
const message = z
  .string()
  .trim()
  .min(10, 'Le message doit contenir au moins 10 caractères.')
  .max(5000)
const consent = z.boolean().refine((value) => value === true, {
  message: 'Le consentement est requis.',
})
const website = z.string().max(0)

export const contactSchema = z.object({
  type: z.literal('contact'),
  name,
  organisation,
  email,
  phone,
  subject: z.enum(SUBJECTS),
  activity: z.enum(CONTACT_ACTIVITIES),
  message,
  consent,
  website,
})

export const partnershipSchema = z.object({
  type: z.literal('partenariat'),
  name,
  organisation: organisation.min(2, 'L’organisation est requise.'),
  email,
  phone,
  activity: z.enum(PARTNERSHIP_ACTIVITIES),
  collaboration: z.enum(COLLABORATIONS),
  message,
  consent,
  website,
})

export type ContactPayload = z.infer<typeof contactSchema>
export type PartnershipPayload = z.infer<typeof partnershipSchema>
