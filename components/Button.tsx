'use client'

import { ArrowRight } from 'lucide-react'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'text'
  children: React.ReactNode
  href?: string
  className?: string
  onClick?: () => void
  arrow?: boolean
  type?: 'button' | 'submit' | 'reset'
}

export function Button({
  variant = 'primary',
  children,
  href,
  className = '',
  onClick,
  arrow = false,
  type = 'button',
}: ButtonProps) {
  const base = 'rounded-btn font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'
  const variants: Record<string, string> = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    text: 'btn-text',
  }

  return (
    <>
      {href ? (
        <a
          href={href}
          className={`${base} ${variants[variant]} ${className}`}
          onClick={onClick}
        >
          {children}
          {arrow && <ArrowRight className="w-4 h-4" />}
        </a>
      ) : (
        <button
          className={`${base} ${variants[variant]} ${className}`}
          onClick={onClick}
          type={type}
        >
          {children}
          {arrow && <ArrowRight className="w-4 h-4" />}
        </button>
      )}
    </>
  )
}
