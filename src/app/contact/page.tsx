import type { Metadata } from 'next'
import { InquiryForm } from '@/components/InquiryForm'
import { Mail, Phone, MapPin } from 'lucide-react'
import { siteSettings } from '@/data/content'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez ARM GROUP pour vos demandes de partenariat, d’investissement ou d’information.',
  alternates: { canonical: '/contact' },
}

export default function Contact() {
  return (
    <>
      <section className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h1 className="font-titres text-3xl font-bold text-nuit mb-4">
                NOUS CONTACTER
              </h1>
              <p className="text-grisTexte text-lg leading-relaxed mb-8">
                Facilitez les prises de contact professionnelles avec ARM GROUP.
                Remplissez le formulaire et nous vous répondrons dans les plus
                brefs délais.
              </p>
              <div className="space-y-6">
                {[
                  {
                    icon: <MapPin className="w-5 h-5 text-or" />,
                    label: 'Adresse',
                    value: siteSettings.address,
                  },
                  {
                    icon: <Phone className="w-5 h-5 text-or" />,
                    label: 'Téléphone',
                    value: siteSettings.phone,
                  },
                  {
                    icon: <Mail className="w-5 h-5 text-or" />,
                    label: 'Email',
                    value: siteSettings.email,
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                    <div>
                      <div className="text-xs text-or font-bold uppercase tracking-widest">
                        {item.label}
                      </div>
                      <div className="text-grisTexte text-sm">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <InquiryForm variant="contact" />
          </div>
        </div>
      </section>
    </>
  )
}
