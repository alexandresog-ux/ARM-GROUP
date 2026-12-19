'use client'

import { useEffect } from 'react'
import { Button } from '@/components/Button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="bg-grisClair section-padding">
      <div className="container-max max-w-2xl mx-auto text-center">
        <span className="text-or font-bold text-xs uppercase tracking-widest block mb-4">
          ERREUR
        </span>
        <h1 className="font-titres text-3xl md:text-4xl font-bold text-nuit mb-4">
          Une erreur est survenue.
        </h1>
        <p className="text-grisTexte mb-8">
          La page n’a pas pu être chargée. Vous pouvez réessayer ou revenir à
          l’accueil.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="dark" onClick={reset}>
            Réessayer
          </Button>
          <Button variant="secondary" href="/">
            Retour à l’accueil
          </Button>
        </div>
      </div>
    </section>
  )
}
