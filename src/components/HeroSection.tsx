'use client'

import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Button } from './Button'
import { HeroImage } from './HeroImage'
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

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export function HeroSection() {
  const reduced = useReducedMotion()

  return (
    <section className="relative section-padding overflow-hidden">
      <HeroImage src="/images/arm-group-hero.webp" className="opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/80 to-transparent" />
      <div className="container-max relative z-10">
        <motion.div
          className="max-w-3xl"
          initial={reduced ? false : 'hidden'}
          animate="show"
          variants={container}
        >
          <motion.div
            variants={item}
            className="flex items-center gap-2 text-or font-bold text-sm tracking-widest uppercase mb-6"
          >
            <span className="flex items-center gap-1">BUILDING TOMORROW.</span>
          </motion.div>
          <motion.h1
            variants={item}
            className="font-titres text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6"
          >
            CONSTRUIRE DES OPPORTUNITÉS.<br />
            DÉVELOPPER DES SOLUTIONS.<br />
            CRÉER DE LA VALEUR.
          </motion.h1>
          <motion.p
            variants={item}
            className="text-white/85 text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
          >
            {items[0].description}
          </motion.p>
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="primary" href="/a-propos" arrow>
              Découvrir le groupe
            </Button>
            <Button variant="secondary" href="/activites" arrow>
              Explorer nos activités
            </Button>
          </motion.div>
          <motion.div
            variants={item}
            className="mt-12 pt-8 border-t border-or/10 flex items-center gap-6 text-xs text-white/70 uppercase tracking-widest"
          >
            {items.map((it, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-or/10 flex items-center justify-center text-or">
                  {it.icon}
                </div>
                <div>
                  <div className="text-white font-bold text-sm">{it.title}</div>
                  <div className="text-white/60 text-[10px] uppercase tracking-wider">{it.subtitle}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
