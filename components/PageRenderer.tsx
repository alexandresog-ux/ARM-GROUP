import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from '@portabletext/react'
import {
  Building,
  Building2,
  Globe2,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Truck,
  Users,
  Wheat,
} from 'lucide-react'
import { ActivityCard } from './ActivityCard'
import { Button } from './Button'
import { HeroImage } from './HeroImage'
import { siteSettings } from '@/lib/content'
import { urlFor } from '@/lib/sanity/image'
import type {
  PageHero,
  PageIcon,
  PageImage,
  PageSectionFull,
  SanityPage,
} from '@/lib/sanity/types'

const ICONS: Record<PageIcon, typeof Building> = {
  Building,
  Building2,
  Globe2,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Truck,
  Users,
  Wheat,
}

const TOKENS: Record<string, string | undefined> = {
  name: siteSettings.name,
  email: siteSettings.email,
  address: siteSettings.address,
  phone: siteSettings.phone,
  partnershipEmail: siteSettings.partnershipEmail,
}

function resolveTokens(text: string): string {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
    TOKENS[key] === undefined || TOKENS[key] === '' ? '' : TOKENS[key],
  )
}

function blockText(block: PortableTextBlock): string {
  return (block.children ?? [])
    .map((child) => ('text' in child && typeof child.text === 'string' ? child.text : ''))
    .join('')
}

function resolveBlockTokens(block: PortableTextBlock): PortableTextBlock {
  return {
    ...block,
    children: (block.children ?? []).map((child) =>
      'text' in child && typeof child.text === 'string'
        ? { ...child, text: resolveTokens(child.text) }
        : child,
    ),
  } as PortableTextBlock
}

function shouldDropBlock(block: PortableTextBlock): boolean {
  const isListItem = Boolean(block.listItem) || block.style === 'listItem'
  if (!isListItem) return false

  const resolved = blockText(block).trim()
  return resolved === '' || resolved.endsWith(':')
}

function prepareBlocks(blocks: PortableTextBlock[] | undefined): PortableTextBlock[] {
  if (!blocks) return []
  return blocks.map(resolveBlockTokens).filter((block) => !shouldDropBlock(block))
}

function imageUrl(image: PageImage | undefined): string | null {
  if (!image?.asset?._ref) return null
  try {
    return urlFor(image as never, 1600)
  } catch {
    return null
  }
}

function linkIsExternal(href: string): boolean {
  return /^https?:\/\//.test(href) || href.startsWith('mailto:')
}

function createComponents(variant: 'legal' | 'default'): PortableTextComponents {
  const headingClasses =
    variant === 'legal'
      ? 'font-titres text-xl font-bold text-nuit mb-3'
      : 'font-titres text-2xl font-bold text-nuit mt-10 mb-4'

  return {
    block: {
      normal: ({ children }) => <p>{children}</p>,
      h2: ({ children }) => <h2 className={headingClasses}>{children}</h2>,
      h3: ({ children }) => (
        <h3 className="font-titres text-xl font-bold text-nuit mt-8 mb-3">{children}</h3>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="list-disc pl-6 space-y-2">{children}</ul>
      ),
      number: ({ children }) => (
        <ol className="list-decimal pl-6 space-y-2">{children}</ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => <li>{children}</li>,
      number: ({ children }) => <li>{children}</li>,
    },
    marks: {
      strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
      em: ({ children }) => <em>{children}</em>,
      link: ({ children, value }) => {
        const href = value?.href
        if (typeof href !== 'string' || href === '') return <>{children}</>

        if (linkIsExternal(href)) {
          return (
            <a
              href={href}
              className="text-or hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          )
        }

        return (
          <Link href={href} className="text-or hover:underline">
            {children}
          </Link>
        )
      },
    },
  }
}

function SectionHeading({
  section,
  centered,
}: {
  section: PageSectionFull
  centered: boolean
}) {
  if (!section.heading) return null

  const level = section.headingLevel ?? 'h2'
  const base =
    level === 'h3'
      ? 'font-titres text-2xl font-bold text-nuit mb-6'
      : `font-titres text-3xl font-bold text-nuit ${centered ? 'mb-12 text-center' : 'mb-8'}`

  if (level === 'h3') {
    return <h3 className={base}>{section.heading}</h3>
  }
  return <h2 className={base}>{section.heading}</h2>
}

function SectionCta({ cta }: { cta?: { label: string; href: string; variant?: 'primary' | 'secondary' } }) {
  if (!cta) return null

  return (
    <Link href={cta.href}>
      <Button variant={cta.variant ?? 'primary'} arrow>
        {cta.label}
      </Button>
    </Link>
  )
}

const COLUMN_CLASSES: Record<number, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
}

function cardClasses(variant: PageSectionFull['cardVariant']): string {
  switch (variant) {
    case 'prominent':
      return 'bg-white p-8 rounded-card border border-or/10 shadow-sm'
    case 'compact':
      return 'bg-white p-6 rounded-card border border-or/10 shadow-sm'
    case 'centered':
      return 'text-center p-6 border border-or/10 rounded-card'
    default:
      return 'p-6 rounded-card border border-or/10 bg-white shadow-sm hover:shadow-md transition-shadow'
  }
}

function iconBoxClasses(variant: PageSectionFull['cardVariant']): string {
  const size =
    variant === 'prominent'
      ? 'w-14 h-14 mb-6'
      : variant === 'compact'
        ? 'w-10 h-10 mb-4'
        : 'w-12 h-12 mb-4'
  const center = variant === 'centered' ? ' mx-auto' : ''
  return `${size}${center} bg-or/10 rounded-lg flex items-center justify-center`
}

function itemTitleClasses(variant: PageSectionFull['cardVariant']): string {
  const size = variant === 'prominent' ? 'text-lg mb-3' : 'mb-2'
  const center = variant === 'centered' ? '' : ''
  return `font-bold text-nuit ${size}${center}`
}

function IconCards({ section }: { section: PageSectionFull }) {
  const columns = COLUMN_CLASSES[section.columns ?? 3] ?? COLUMN_CLASSES[3]
  const gap = (section.columns ?? 3) === 4 ? 'gap-6' : 'gap-8'
  const variant = section.cardVariant ?? 'default'

  return (
    <div className={`grid ${columns} ${gap}`}>
      {(section.items ?? []).map((item, index) => {
        const Icon = item.icon ? ICONS[item.icon] : null

        return (
          <div key={`${section.key}-${index}`} className={cardClasses(variant)}>
            {Icon && (
              <div className={iconBoxClasses(variant)}>
                <Icon className="w-6 h-6 text-or" />
              </div>
            )}
            <h4 className={itemTitleClasses(variant)}>{item.title}</h4>
            {item.description && (
              <p className="text-grisTexte text-sm leading-relaxed">{item.description}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}

function Checklist({ section }: { section: PageSectionFull }) {
  return (
    <ul className="space-y-3 text-grisTexte text-sm leading-relaxed">
      {(section.items ?? []).map((item, index) => (
        <li key={`${section.key}-${index}`} className="flex items-start gap-3">
          <span className="text-or mt-1">✓</span>
          {item.title}
        </li>
      ))}
    </ul>
  )
}

function DarkPanel({ panel }: { panel: NonNullable<PageSectionFull['panel']> }) {
  return (
    <div className="bg-nuit p-8 rounded-card text-white">
      <h3 className="font-titres text-2xl font-bold mb-6">{panel.title}</h3>
      {panel.body && <p className="text-white/70 text-sm mb-6">{panel.body}</p>}
      {panel.cta && (
        <Button variant="primary" href={panel.cta.href} arrow className="w-full">
          {panel.cta.label}
        </Button>
      )}
      {panel.contactLabel && panel.contactValue && (
        <div className="mt-6 pt-6 border-t border-or/20">
          <p className="text-or text-xs font-bold mb-2">{panel.contactLabel}</p>
          <p className="text-sm">{panel.contactValue}</p>
        </div>
      )}
    </div>
  )
}

function SplitSection({ section }: { section: PageSectionFull }) {
  const rightImage = imageUrl(section.image)

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <div>
        {prepareBlocks(section.body).length > 0 && (
          <div className="text-grisTexte text-lg leading-relaxed mb-6 space-y-5">
            <PortableText
              value={prepareBlocks(section.body)}
              components={createComponents('default')}
            />
          </div>
        )}
        {section.items && <Checklist section={section} />}
        <SectionCta cta={section.cta} />
      </div>
      <div>
        {section.panel ? (
          <DarkPanel panel={section.panel} />
        ) : (
          rightImage && (
            <div className="relative h-[500px] rounded-card overflow-hidden shadow-xl border border-or/10">
              <Image
                src={rightImage}
                alt={section.image?.alt ?? section.heading ?? ''}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              {(section.image?.caption || section.image?.captionEyebrow) && (
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-nuit/90 to-transparent">
                  {section.image.captionEyebrow && (
                    <span className="text-xs text-or/60 font-bold uppercase tracking-widest">
                      {section.image.captionEyebrow}
                    </span>
                  )}
                  {section.image.caption && (
                    <h3 className="text-white font-bold text-xl mt-1">
                      {section.image.caption}
                    </h3>
                  )}
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  )
}

function ActivityCards({ section }: { section: PageSectionFull }) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {(section.items ?? []).map((item, index) => {
        const src = imageUrl(item.image) ?? '/images/arm-group-hero.webp'

        return (
          <ActivityCard
            key={`${section.key}-${index}`}
            name={item.title}
            tagline={item.eyebrow ?? ''}
            description={item.description ?? ''}
            image={src}
            href={item.href ?? '#'}
            accent={item.accent ?? ''}
          />
        )
      })}
    </div>
  )
}

function NoteSection({ section }: { section: PageSectionFull }) {
  const centered = section.centered

  return (
    <div
      className={`p-8 bg-or/5 rounded-card border border-or/20${centered ? ' text-center' : ''}`}
    >
      <div className="text-grisTexte text-sm mb-4 space-y-5">
        <PortableText
          value={prepareBlocks(section.body)}
          components={createComponents('default')}
        />
      </div>
      <SectionCta cta={section.cta} />
    </div>
  )
}

function TextSection({ section }: { section: PageSectionFull }) {
  return (
    <div className={section.centered ? 'max-w-3xl mx-auto text-center' : 'max-w-3xl'}>
      <SectionHeading section={section} centered={Boolean(section.centered)} />
      {prepareBlocks(section.body).length > 0 && (
        <div className="text-grisTexte text-lg leading-relaxed space-y-5">
          <PortableText
            value={prepareBlocks(section.body)}
            components={createComponents('default')}
          />
        </div>
      )}
      {section.cta && (
        <div className={section.centered ? 'mt-8' : 'mt-8'}>
          <SectionCta cta={section.cta} />
        </div>
      )}
    </div>
  )
}

const TONE_CLASSES = {
  light: 'bg-white',
  muted: 'bg-grisClair',
  dark: 'bg-nuit',
}

function StackedSection({ section }: { section: PageSectionFull }) {
  const tone = TONE_CLASSES[section.tone ?? 'light']
  const layout = section.layout ?? 'text'
  const centered = Boolean(section.centered)

  if (layout === 'note') {
    return (
      <section className={`${tone} section-padding`}>
        <div className="container-max">
          <NoteSection section={section} />
        </div>
      </section>
    )
  }

  if (layout === 'checklist' || layout === 'split') {
    return (
      <section className={`${tone} section-padding`}>
        <div className="container-max">
          <SectionHeading section={section} centered={false} />
          {layout === 'split' ? (
            <SplitSection section={section} />
          ) : (
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <Checklist section={section} />
              </div>
              <div>{section.panel && <DarkPanel panel={section.panel} />}</div>
            </div>
          )}
        </div>
      </section>
    )
  }

  return (
    <section className={`${tone} section-padding`}>
      <div className="container-max">
        <SectionHeading section={section} centered={centered} />
        {layout === 'iconCards' && <IconCards section={section} />}
        {layout === 'activityCards' && <ActivityCards section={section} />}
        {layout === 'text' && <TextSection section={section} />}
      </div>
    </section>
  )
}

function FlowSections({ sections }: { sections: PageSectionFull[] }) {
  return (
    <section className="bg-white section-padding">
      <div className="container-max">
        <div className="max-w-3xl mx-auto space-y-8 text-grisTexte leading-relaxed">
          {sections.map((section) => (
            <div key={section.key}>
              <h2 className="font-titres text-xl font-bold text-nuit mb-3">
                {section.heading}
              </h2>
              <div className="space-y-5">
                <PortableText
                  value={prepareBlocks(section.body)}
                  components={createComponents('legal')}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PageHero({ hero }: { hero: PageHero }) {
  const src = imageUrl(hero.image)
  const centered = hero.align === 'center'
  const headingLines = hero.heading.split('\n')
  const headingSize = src ? 'md:text-6xl' : 'md:text-5xl'
  const introClasses = centered
    ? 'text-white/85 text-lg leading-relaxed mb-10 max-w-lg mx-auto'
    : 'text-white/85 text-lg leading-relaxed mb-10 max-w-lg'

  return (
    <section
      className={`section-padding relative overflow-hidden${src ? '' : ' bg-nuit'}`}
    >
      {src && <HeroImage src={src} className="opacity-40" />}
      {src && hero.overlay === 'gradient' && (
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/80 to-transparent" />
      )}
      <div className="container-max relative z-10">
        <div className={centered ? 'max-w-3xl text-center' : 'max-w-2xl'}>
          {hero.eyebrow && (
            <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
              {hero.eyebrow}
            </span>
          )}
          <h1
            className={`font-titres text-4xl ${headingSize} font-bold text-white${hero.intro ? ' mb-6' : ''}`}
          >
            {headingLines.map((line, index) => (
              <span key={index}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>
          {hero.intro && <p className={introClasses}>{hero.intro}</p>}
        </div>
      </div>
    </section>
  )
}

export function PageRenderer({ page }: { page: SanityPage }) {
  const sections = page.sections ?? []
  const flow = page.sectionsMode === 'flow'

  return (
    <>
      {page.hero && <PageHero hero={page.hero} />}
      {flow ? (
        <FlowSections sections={sections} />
      ) : (
        sections.map((section) => <StackedSection key={section.key} section={section} />)
      )}
    </>
  )
}
