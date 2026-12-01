import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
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
      { url: '/images/arm-group-hero.webp', width: 1200, height: 630, alt: 'ARM GROUP' },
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
      <body className="pt-20">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-or focus:text-nuit focus:font-semibold focus:rounded-btn"
        >
          Aller au contenu
        </a>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
