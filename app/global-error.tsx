'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="fr">
      <body
        style={{
          fontFamily: 'system-ui, sans-serif',
          background: '#101C35',
          color: '#ffffff',
          display: 'flex',
          minHeight: '100vh',
          alignItems: 'center',
          justifyContent: 'center',
          margin: 0,
        }}
      >
        <div style={{ textAlign: 'center', padding: '2rem', maxWidth: '32rem' }}>
          <p style={{ color: '#C5A15A', fontWeight: 700, letterSpacing: '0.15em' }}>
            ARM GROUP
          </p>
          <h1 style={{ fontSize: '1.75rem', margin: '1rem 0' }}>
            Une erreur est survenue.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)' }}>
            Le site rencontre un problème technique. Veuillez réessayer.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: '1.5rem',
              padding: '0.75rem 1.5rem',
              background: '#C5A15A',
              color: '#101C35',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Réessayer
          </button>
          {error?.digest && (
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '1rem' }}>
              Réf. : {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  )
}
