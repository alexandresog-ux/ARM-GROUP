import React from 'react'
import { PortableText, type PortableTextBlock } from '@portabletext/react'

interface PortableTextBodyProps {
  value: PortableTextBlock[]
}

const components = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p>{children}</p>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="font-titres text-2xl font-bold text-nuit mt-10 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="font-titres text-xl font-bold text-nuit mt-8 mb-3">
        {children}
      </h3>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="list-disc pl-6 space-y-2">{children}</ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="list-decimal pl-6 space-y-2">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <li>{children}</li>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <li>{children}</li>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => (
      <em>{children}</em>
    ),
  },
}

export function PortableTextBody({ value }: PortableTextBodyProps) {
  return (
    <div className="space-y-5 text-grisTexte text-lg leading-relaxed">
      <PortableText value={value} components={components} />
    </div>
  )
}
