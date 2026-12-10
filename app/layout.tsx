import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import './globals.css'
import { JsonLd } from '@/components/JsonLd'
import { SiteChrome } from '@/components/SiteChrome'
import { organizationSchema, websiteSchema } from '@/lib/structured-data'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['600', '700', '800'],
})

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://armgroup.com'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'ARM GROUP | Alliance • Réseau • Mobilité',
    template: '%s | ARM GROUP',
  },
  description:
    'ARM GROUP développe des activités entrepreneuriales dans des secteurs stratégiques. Construire demain.',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: baseUrl,
    siteName: 'ARM GROUP',
    title: 'ARM GROUP | Alliance • Réseau • Mobilité',
    description:
      'ARM GROUP développe des activités entrepreneuriales dans des secteurs stratégiques. Construire demain.',
    images: [
      { url: '/images/arm-group-hero.webp', width: 1672, height: 941, alt: 'ARM GROUP' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARM GROUP | Alliance • Réseau • Mobilité',
    description:
      'ARM GROUP développe des activités entrepreneuriales dans des secteurs stratégiques. Construire demain.',
    images: ['/images/arm-group-hero.webp'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  )
}
