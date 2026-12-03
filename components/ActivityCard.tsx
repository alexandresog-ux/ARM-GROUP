import Link from 'next/link'
import Image from 'next/image'

interface ActivityCardProps {
  name: string
  tagline: string
  description: string
  image: string
  href: string
  accent: string
}

export function ActivityCard({
  name,
  tagline,
  description,
  image,
  href,
  accent,
}: ActivityCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col h-full rounded-card overflow-hidden border border-or/10 bg-white transition-all duration-300 hover:border-or/30 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nuit/80 via-nuit/40 to-transparent" />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-or font-bold text-xs uppercase tracking-widest`}>{accent}</span>
        </div>
        <h3 className="font-titres text-xl md:text-2xl font-bold text-nuit mb-2 group-hover:text-or transition-colors">
          {name}
        </h3>
        <p className="text-grisTexte text-sm leading-relaxed mb-6 flex-1">{description}</p>
        <div className="flex items-center gap-2">
          <span className="text-or font-semibold text-sm">{tagline}</span>
          <span className="text-or text-xs ml-auto">→</span>
        </div>
      </div>
    </Link>
  )
}
