'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from './Button'
import { CheckCircle2, AlertCircle } from 'lucide-react'

type Variant = 'contact' | 'partenariat'

const SUBJECTS = [
  'Partenariat',
  'Investissement',
  'Demande commerciale',
  'Fournisseur',
  'Presse et communication',
  'Autre',
]

const CONTACT_ACTIVITIES = [
  'Toutes les activités',
  'ARM EXPRESS',
  'ARM HARVEST',
  'ARM ESTATE',
]

const PARTNERSHIP_ACTIVITIES = [
  'ARM EXPRESS',
  'ARM HARVEST',
  'ARM ESTATE',
  'Plusieurs activités',
  'Non précisé',
]

const COLLABORATIONS = [
  'Partenariat commercial',
  'Investissement',
  'Fourniture',
  'Distribution',
  'Autre',
]

const inputClass =
  'w-full px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm'
const labelClass =
  'block text-xs font-bold text-nuit mb-1 uppercase tracking-widest'

export function InquiryForm({ variant }: { variant: Variant }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const isPartnership = variant === 'partenariat'

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    const payload = {
      type: variant,
      name: String(formData.get('name') || ''),
      organisation: String(formData.get('organisation') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      subject: isPartnership ? undefined : String(formData.get('subject') || ''),
      activity: String(formData.get('activity') || ''),
      collaboration: isPartnership
        ? String(formData.get('collaboration') || '')
        : undefined,
      message: String(formData.get('message') || ''),
      consent: formData.get('consent') === 'on',
      website: String(formData.get('website') || ''),
    }

    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch(
        isPartnership ? '/api/partenaire' : '/api/contact',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
      )

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        setStatus('error')
        setErrorMessage(
          result.error || 'Une erreur est survenue. Veuillez réessayer.',
        )
        return
      }

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage(
        'Impossible d’envoyer le message. Vérifiez votre connexion puis réessayez.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div
        className="bg-grisClair border border-or/20 rounded-card p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 bg-or/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7 text-or" />
        </div>
        <h3 className="font-titres text-xl font-bold text-nuit mb-2">
          Demande envoyée
        </h3>
        <p className="text-grisTexte text-sm leading-relaxed mb-6">
          Votre demande a bien été reçue. Notre équipe vous répondra dans les plus
          brefs délais.
        </p>
        <Button variant="secondary" onClick={() => setStatus('idle')}>
          Envoyer une autre demande
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor={`${variant}-website`}>Site web</label>
        <input
          id={`${variant}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${variant}-name`} className={labelClass}>
            Nom et prénom
          </label>
          <input
            id={`${variant}-name`}
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={120}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${variant}-organisation`} className={labelClass}>
            Organisation {isPartnership ? '' : '(facultatif)'}
          </label>
          <input
            id={`${variant}-organisation`}
            name="organisation"
            type="text"
            required={isPartnership}
            maxLength={160}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${variant}-email`} className={labelClass}>
            Adresse email
          </label>
          <input
            id={`${variant}-email`}
            name="email"
            type="email"
            required
            maxLength={200}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${variant}-phone`} className={labelClass}>
            Téléphone (facultatif)
          </label>
          <input
            id={`${variant}-phone`}
            name="phone"
            type="tel"
            maxLength={40}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {!isPartnership && (
          <div>
            <label htmlFor={`${variant}-subject`} className={labelClass}>
              Objet
            </label>
            <select
              id={`${variant}-subject`}
              name="subject"
              className={inputClass}
              required
            >
              {SUBJECTS.map((subject) => (
                <option key={subject}>{subject}</option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label htmlFor={`${variant}-activity`} className={labelClass}>
            Activité concernée
          </label>
          <select
            id={`${variant}-activity`}
            name="activity"
            className={inputClass}
            required
          >
            {(isPartnership ? PARTNERSHIP_ACTIVITIES : CONTACT_ACTIVITIES).map(
              (activity) => (
                <option key={activity}>{activity}</option>
              ),
            )}
          </select>
        </div>
        {isPartnership && (
          <div>
            <label htmlFor={`${variant}-collaboration`} className={labelClass}>
              Nature de la collaboration
            </label>
            <select
              id={`${variant}-collaboration`}
              name="collaboration"
              className={inputClass}
              required
            >
              {COLLABORATIONS.map((collaboration) => (
                <option key={collaboration}>{collaboration}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label htmlFor={`${variant}-message`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`${variant}-message`}
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={5000}
          className={inputClass}
        ></textarea>
      </div>

      <div className="flex items-start gap-3">
        <input
          id={`${variant}-consent`}
          name="consent"
          type="checkbox"
          required
          className="mt-1 w-4 h-4 rounded border-or text-or focus:ring-or"
        />
        <div className="text-xs text-grisTexte leading-relaxed">
          <label htmlFor={`${variant}-consent`}>
            J’accepte que mes données soient utilisées pour répondre à ma
            demande.
          </label>{' '}
          <Link href="/confidentialite" className="text-bleuLumineux hover:underline">
            Politique de confidentialité
          </Link>
        </div>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-card p-3 text-sm"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <Button
        variant="primary"
        type="submit"
        disabled={status === 'loading'}
        className="w-full"
      >
        {status === 'loading' ? 'Envoi en cours…' : 'Envoyer la demande'}
      </Button>

      <p className="text-[11px] text-grisTexte leading-relaxed">
        Les champs marqués sont requis. Aucune demande n’est considérée comme
        envoyée avant confirmation du serveur.
      </p>
    </form>
  )
}
