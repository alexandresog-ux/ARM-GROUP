'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from './Button'

const NAV_ITEMS = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/activites', label: 'Nos activités' },
  { href: '/notre-vision', label: 'Notre vision' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/contact', label: 'Contact' },
]

const ACTIVITES = [
  { href: '/activites/arm-express', label: 'ARM EXPRESS', desc: 'Livraison rapide et fiable' },
  { href: '/activites/arm-harvest', label: 'ARM HARVEST', desc: 'Négoce et valorisation agricole' },
  { href: '/activites/arm-estate', label: 'ARM ESTATE', desc: 'Immobilier et développement' },
]

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [actOpen, setActOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-nuit/95 backdrop-blur-md shadow-sm">
      <div className="container-max relative">
        <div className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="ARM GROUP — Accueil"
          >
            <div className="w-8 h-8 bg-or rounded-sm flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-nuit font-extrabold text-lg">ARM</span>
            </div>
            <span className="text-white font-bold text-sm tracking-wider group-hover:text-or transition-colors hidden sm:block">
              GROUP
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-8 text-sm font-medium"
            aria-label="Navigation principale"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)

              if (item.label === 'Nos activités') {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActOpen(true)}
                    onMouseLeave={() => setActOpen(false)}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`transition-colors ${
                        active ? 'text-or' : 'text-white hover:text-or'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <div
                      className={`absolute top-full left-0 pt-3 transition-opacity duration-200 ${
                        actOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}
                    >
                      <div className="bg-nuit border border-or/30 rounded-card p-4 shadow-lg min-w-[240px]">
                        <h3 className="text-or font-bold text-xs mb-3 uppercase tracking-widest">
                          NOS ACTIVITÉS
                        </h3>
                        {ACTIVITES.map((activity) => (
                          <Link
                            key={activity.href}
                            href={activity.href}
                            className="block px-2 py-2 rounded transition-colors hover:bg-white/5"
                          >
                            <span className="block font-semibold text-white">
                              {activity.label}
                            </span>
                            <span className="block text-xs text-white/60">
                              {activity.desc}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`transition-colors ${
                    active ? 'text-or' : 'text-white hover:text-or'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <Button variant="primary" href="/devenir-partenaire" className="text-sm">
              DEVENIR PARTENAIRE
            </Button>
          </nav>

          <div className="md:hidden flex items-center gap-3">
            <Button
              variant="primary"
              href="/devenir-partenaire"
              className="text-xs px-4 py-2"
            >
              Partenaire
            </Button>
            <button
              onClick={() => setOpen(!open)}
              className="text-white hover:text-or transition-colors p-1"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
              aria-controls="menu-mobile"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="menu-mobile"
          className="fixed inset-0 bg-nuit z-40 flex flex-col p-6 md:p-8 overflow-y-auto"
        >
          <div className="absolute top-6 right-6">
            <button
              onClick={() => setOpen(false)}
              className="text-white p-1"
              aria-label="Fermer le menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="mt-16 space-y-6" aria-label="Navigation mobile">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-lg font-medium transition-colors block ${
                  isActive(item.href) ? 'text-or' : 'text-white hover:text-or'
                }`}
                aria-current={isActive(item.href) ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 border-t border-or/20 pt-4">
              <h3 className="text-or font-bold text-xs mb-3 uppercase tracking-widest">
                Nos activités
              </h3>
              {ACTIVITES.map((activity) => (
                <Link
                  key={activity.href}
                  href={activity.href}
                  className="text-white/90 text-base hover:text-or transition-colors block py-2"
                  onClick={() => setOpen(false)}
                >
                  {activity.label}
                </Link>
              ))}
            </div>
            <Button
              variant="primary"
              href="/devenir-partenaire"
              className="mt-8 w-full text-center"
            >
              DEVENIR PARTENAIRE
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
