import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Card } from '@/components/Card'

interface NewsCardProps {
  href: string
  title: string
  excerpt: string
  category: string
  dateLabel: string
  imageSrc: string
  imageAlt: string
}

export function NewsCard({
  href,
  title,
  excerpt,
  category,
  dateLabel,
  imageSrc,
  imageAlt,
}: NewsCardProps) {
  return (
    <Card as="article" className="hover:border-or/30 transition-colors h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <span className="text-or text-xs font-bold uppercase tracking-widest block mb-2">
          {category}
        </span>
        <span className="text-grisTexte text-xs mb-3 block">{dateLabel}</span>
        <h2 className="font-titres text-lg font-bold text-nuit mb-3 leading-tight">{title}</h2>
        <p className="text-grisTexte text-sm leading-relaxed mb-6 flex-1">{excerpt}</p>
        <Link
          href={href}
          className="text-or text-xs font-semibold flex items-center gap-1 hover:underline"
        >
          Lire la suite <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </Card>
  )
}
