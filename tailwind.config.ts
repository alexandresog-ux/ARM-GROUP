import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        nuit: '#101C35',
        profond: '#172B4D',
        or: '#C5A15A',
        orLumineux: '#E5BD70',
        bleuLumineux: '#3977C8',
        grisTexte: '#667085',
        grisFonce: '#263247',
        grisClair: '#F4F6FA',
        blanc: '#FFFFFF',
        harvest: {
          DEFAULT: '#173D32',
          ivoire: '#F5F3EB',
        },
        estate: {
          DEFAULT: '#101C35',
          ivoire: '#F7F5EF',
        },
      },
      fontFamily: {
        titres: ['var(--font-manrope)', 'sans-serif'],
        corps: ['var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
