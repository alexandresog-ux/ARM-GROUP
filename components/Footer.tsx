import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Accueil', href: '/' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Nos activités', href: '/activites' },
  { label: 'Notre vision', href: '/notre-vision' },
  { label: 'Actualités', href: '/actualites' },
  { label: 'Contact', href: '/contact' },
]

const ACTIVITES = [
  { label: 'ARM EXPRESS', href: '/activites/arm-express' },
  { label: 'ARM HARVEST', href: '/activites/arm-harvest' },
  { label: 'ARM ESTATE', href: '/activites/arm-estate' },
]

export function Footer() {
  return (
    <footer className="bg-nuit text-white border-t border-or/20">
      <div className="container-max py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-or rounded-sm flex items-center justify-center">
                <span className="text-nuit font-extrabold text-lg">ARM</span>
              </div>
              <span className="font-bold text-sm tracking-wider">GROUP</span>
            </div>
            <p className="text-or/50 text-sm leading-relaxed max-w-xs">
              ARM GROUP développe des activités entrepreneuriales dans des secteurs
              stratégiques, avec une vision tournée vers l'innovation, la croissance
              et la création de valeur durable.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-or/60 hover:text-or transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-or/60 hover:text-or transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-or/60 hover:text-or transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-or font-bold text-sm uppercase tracking-widest mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-or/70 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-or transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-or font-bold text-sm uppercase tracking-widest mb-4">
              Activités
            </h4>
            <ul className="space-y-2 text-or/70 text-sm">
              {ACTIVITES.map((a) => (
                <li key={a.label}>
                  <Link
                    href={a.href}
                    className="hover:text-or transition-colors"
                  >
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-or font-bold text-sm uppercase tracking-widest mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-or/70 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-or" />
                <span className="text-sm leading-tight">Dakar, Sénégal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-or" />
                <a href="tel:+221" className="text-sm hover:text-or transition-colors">
                  +221 33 000 00 00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-or" />
                <a href="mailto:contact@armgroup.com" className="text-sm hover:text-or transition-colors">
                  contact@armgroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-or/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-or/40">
          <div className="flex gap-6 text-or/50">
            <Link href="/mentions-legales" className="hover:text-or transition-colors">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-or transition-colors">
              Confidentialité
            </Link>
          </div>
          <div className="text-center">
            ARM GROUP · ALLIANCE • RÉSEAU • MOBILITÉ · BUILDING TOMORROW.
          </div>
        </div>
      </div>
    </footer>
  )
}
