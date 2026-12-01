'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/Button'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

const categories = [
  'Partenariat',
  'Investissement',
  'Demande commerciale',
  'Fournisseur',
  'Presse et communication',
  'Autre',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <main>
      <Header />
      <section className="section-padding">
        <div className="container-max">
          {!submitted ? (
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="font-titres text-3xl font-bold text-nuit mb-4">
                  NOUS CONTACTER
                </h2>
                <p className="text-grisTexte text-lg leading-relaxed mb-8">
                  Facilitez les prises de contact professionnelles avec ARM
                  GROUP. Remplissez le formulaire ci-dessous et nous vous
                  répondrons dans les plus brefs délais.
                </p>
                <div className="space-y-6">
                  {[
                    { icon: <MapPin className="w-5 h-5 text-or" />, label: 'Adresse', value: 'Dakar, Sénégal' },
                    { icon: <Phone className="w-5 h-5 text-or" />, label: 'Téléphone', value: '+221 33 000 00 00' },
                    { icon: <Mail className="w-5 h-5 text-or" />, label: 'Email', value: 'contact@armgroup.com' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                      <div>
                        <div className="text-xs text-or font-bold uppercase tracking-widest">{item.label}</div>
                        <div className="text-grisTexte text-sm">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="space-y-4 max-w-lg"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-nuit mb-1 uppercase tracking-widest">
                      Nom et prénom
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-nuit mb-1 uppercase tracking-widest">
                      Organisation
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-nuit mb-1 uppercase tracking-widest">
                    Adresse email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-nuit mb-1 uppercase tracking-widest">
                    Téléphone (facultatif)
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-nuit mb-1 uppercase tracking-widest">
                      Objet
                    </label>
                    <select className="w-full px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm">
                      {categories.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-nuit mb-1 uppercase tracking-widest">
                      Activité concernée
                    </label>
                    <select className="w-full px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm">
                      <option>Toutes les activités</option>
                      <option>ARM EXPRESS</option>
                      <option>ARM HARVEST</option>
                      <option>ARM ESTATE</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-nuit mb-1 uppercase tracking-widest">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-card border border-or/20 bg-white focus:outline-none focus:ring-2 focus:ring-or text-sm"
                  ></textarea>
                </div>
                <div className="flex items-start gap-3">
                  <input
                    id="consent"
                    type="checkbox"
                    className="mt-1 w-4 h-4 rounded border-or text-or focus:ring-or"
                  />
                  <label htmlFor="consent" className="text-xs text-grisTexte leading-relaxed">
                    J’accepte que mes données soient utilisées pour répondre à ma demande.
                  </label>
                </div>
                <Button variant="primary" type="submit" className="w-full">
                  <Send className="w-4 h-4 mr-2" /> Envoyer le message
                </Button>
              </form>
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-or/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Send className="w-8 h-8 text-or" />
              </div>
              <h2 className="font-titres text-3xl font-bold text-nuit mb-4">
                Message envoyé avec succès
              </h2>
              <p className="text-grisTexte text-lg mb-8">
                Votre demande a été prise en compte. Notre équipe vous
                répondra dans les plus brefs délais.
              </p>
              <Link href="/" className="text-or font-semibold hover:underline">
                Retour à l’accueil
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
