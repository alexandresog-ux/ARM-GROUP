import localFont from 'next/font/local'

export const inter = localFont({
  src: [
    {
      path: './fonts/inter-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
  adjustFontFallback: 'Arial',
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
})

export const manrope = localFont({
  src: [
    {
      path: './fonts/manrope-latin-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/manrope-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/manrope-latin-800-normal.woff2',
      weight: '800',
      style: 'normal',
    },
  ],
  variable: '--font-manrope',
  display: 'swap',
  adjustFontFallback: 'Arial',
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
})
