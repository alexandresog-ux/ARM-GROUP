import { Button } from '@/components/Button'

export default function NotFound() {
  return (
    <>
      <section className="bg-nuit section-padding">
        <div className="container-max text-center py-16">
          <span className="text-or font-extrabold text-7xl block mb-4">404</span>
          <h1 className="font-titres text-3xl md:text-5xl font-bold text-white mb-4">
            PAGE INTROUVABLE.
          </h1>
          <p className="text-white/70 text-lg mb-8 max-w-lg mx-auto">
            La page que vous recherchez n’existe pas ou a été déplacée.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/" arrow>
              Retour à l’accueil
            </Button>
            <Button variant="secondary" href="/contact" arrow>
              Nous contacter
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
