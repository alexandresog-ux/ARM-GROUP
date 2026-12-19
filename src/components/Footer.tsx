import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { siteSettings } from '@/data/content'

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  )
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.23l-4.88-6.38L6.5 22H3.4l7.24-8.28L2.8 2h6.39l4.41 5.83L18.9 2zm-1.09 18.13h1.72L7.29 3.77H5.44l12.37 16.36z" />
    </svg>
  )
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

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

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
    Icon: LinkedinIcon,
  },
  {
    label: 'X',
    href: process.env.NEXT_PUBLIC_X_URL || '',
    Icon: TwitterIcon,
  },
  {
    label: 'Instagram',
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
    Icon: InstagramIcon,
  },
].filter((link) => link.href !== '')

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
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              ARM GROUP développe des activités entrepreneuriales dans des secteurs
              stratégiques, avec une vision tournée vers l&apos;innovation, la croissance
              et la création de valeur durable.
            </p>
            {SOCIAL_LINKS.length > 0 && (
              <div className="flex gap-4 mt-6">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-white/70 hover:text-or transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="text-or font-bold text-sm uppercase tracking-widest mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-white/80 text-sm">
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
            <ul className="space-y-2 text-white/80 text-sm">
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
            <ul className="space-y-3 text-white/80 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-or" />
                <span className="text-sm leading-tight">{siteSettings.address}</span>
              </li>
              {siteSettings.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-or" />
                  <a
                    href={`tel:${siteSettings.phone.replace(/[^+\d]/g, '')}`}
                    className="text-sm hover:text-or transition-colors"
                  >
                    {siteSettings.phone}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-or" />
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="text-sm hover:text-or transition-colors"
                >
                  {siteSettings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-or/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <div className="flex gap-6 text-white/60">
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
