import Link from 'next/link'
import { Button } from './Button'
import { Globe2, Users, Target } from 'lucide-react'

interface HeroItem {
  title: string
  subtitle: string
  description: string
  icon: React.ReactNode
}

const items: HeroItem[] = [
  {
    title: 'Construire des opportunités.',
    subtitle: 'Développer des solutions.',
    description:
      'ARM GROUP développe des activités entrepreneuriales dans des secteurs stratégiques, avec une vision tournée vers l’innovation, la croissance et la création de valeur durable.',
    icon: <Target className="w-6 h-6" />,
  },
  {
    title: 'Une vision.',
    subtitle: 'Trois activités.',
    description:
      'Un même engagement pour l’excellence, le développement durable et la création de valeur à long terme.',
    icon: <Globe2 className="w-6 h-6" />,
  },
  {
    title: 'Alliance.',
    subtitle: 'Réseau.',
    description:
      'Nous connectons les acteurs, les territoires et les opportunités pour bâtir l’avenir ensemble.',
    icon: <Users className="w-6 h-6" />,
  },
]

export function HeroSection() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/arm-group-hero.webp')] bg-cover bg-center opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/80 to-transparent" />
      <div className="container-max relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-or font-bold text-sm tracking-widest uppercase mb-6 animate-fade-in">
            <span className="flex items-center gap-1">BUILDING TOMORROW.</span>
          </div>
          <h1 className="font-titres text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            CONSTRUIRE DES OPPORTUNITÉS.<br />
            DÉVELOPPER DES SOLUTIONS.<br />
            CRÉER DE LA VALEUR.
          </h1>
          <p className="text-or/20 text-lg md:text-xl leading-relaxed mb-8 max-w-xl animate-fade-up" style={{ animationDelay: '0.2s' }}>
            {items[0].description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Button variant="primary" href="/a-propos" arrow>
              Découvrir le groupe
            </Button>
            <Button variant="secondary" href="/activites" arrow>
              Explorer nos activités
            </Button>
          </div>
          <div className="mt-12 pt-8 border-t border-or/10 flex items-center gap-6 text-xs text-or/50 uppercase tracking-widest">
            {items.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-or/10 flex items-center justify-center text-or">
                  {item.icon}
                </div>
                <div>
                  <div className="text-white font-bold text-sm">{item.title}</div>
                  <div className="text-or/50 text-[10px] uppercase tracking-wider">{item.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
