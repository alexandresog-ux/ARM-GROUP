'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/Button'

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
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [actOpen, setActOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-nuit/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container-max relative">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-or rounded-sm flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-nuit font-extrabold text-lg">ARM</span>
            </div>
            <span className="text-nuit font-bold text-sm tracking-wider group-hover:text-or transition-colors hidden sm:block">
              GROUP
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-nuit hover:text-or transition-colors ${
                  item.label === 'Nos activités' ? 'group relative' : ''
                }`}
              >
                {item.label}
                {item.label === 'Nos activités' && (
                  <div
                    className={`absolute -top-10 left-0 bg-nuit border border-or/30 rounded-card p-4 shadow-lg min-w-[220px] opacity-0 invisible transition-opacity duration-300 group-hover:opacity-100 group-hover:visible pointer-events-auto z-50`}
                    onMouseEnter={() => setActOpen(true)}
                    onMouseLeave={() => setActOpen(false)}
                  >
                    <h3 className="text-or font-bold text-xs mb-3 uppercase tracking-widest">NOS ACTIVITÉS</h3>
                    {ACTIVITES.map((a) => (
                      <Link
                        key={a.label}
                        href={a.href}
                        className="flex flex-col gap-1 block px-2 py-2 hover:bg-nuit/50 rounded transition-colors"
                      >
                        <span className="font-semibold text-nuit">{a.label}</span>
                        <span className="text-xs text-grisTexte">{a.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </Link>
            ))}
            <Button variant="secondary" href="/devenir-partenaire" className="text-sm">
              DEVENIR PARTENAIRE
            </Button>
          </nav>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setOpen(!open)}
              className="text-nuit hover:text-or transition-colors"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-nuit z-40 flex flex-col p-6 md:p-8"
          onClick={() => setOpen(false)}
        >
          <div className="absolute top-6 right-6">
            <button onClick={() => setOpen(false)} className="text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="mt-12 space-y-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-white text-lg font-medium hover:text-or transition-colors block"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 border-t border-or/20 pt-4">
              <h3 className="text-or font-bold text-xs mb-3 uppercase tracking-widest">Nos activités</h3>
              {ACTIVITES.map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className="text-white/90 text-base hover:text-or transition-colors block py-2"
                  onClick={() => setOpen(false)}
                >
                  {a.label}
                </Link>
              ))}
            </div>
            <Button variant="primary" href="/devenir-partenaire" className="mt-8 w-full text-center">
              DEVENIR PARTENAIRE
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
