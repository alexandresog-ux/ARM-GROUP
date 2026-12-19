import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href?: string
}

export function Breadcrumb({
  items,
  light = false,
}: {
  items: BreadcrumbItem[]
  light?: boolean
}) {
  return (
    <nav aria-label="Fil d’Ariane" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={`w-3 h-3 ${light ? 'text-white/40' : 'text-grisTexte/50'}`}
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={
                    light
                      ? 'text-white/70 hover:text-or transition-colors'
                      : 'text-grisTexte hover:text-or transition-colors'
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={light ? 'text-white' : 'text-nuit font-medium'}
                >
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
