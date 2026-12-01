import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'ARM GROUP | Alliance • Réseau • Mobilité',
  description: 'ARM GROUP développe des activités entrepreneuriales dans des secteurs stratégiques. Construire demain.',
  metadataBase: new URL('https://armgroup.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.variable}>{children}</body>
    </html>
  )
}
