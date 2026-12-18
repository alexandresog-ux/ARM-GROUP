import { describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import importedConfig from '../next.config'
import { config, middleware } from '../middleware'

type HeadersConfig = {
  headers: () => Promise<{
    source: string
    headers: { key: string; value: string }[]
  }[]>
}

const nextConfig = (
  'headers' in (importedConfig as object)
    ? importedConfig
    : (importedConfig as unknown as { default: HeadersConfig }).default
) as HeadersConfig

describe('en-têtes de sécurité (next.config.js)', () => {
  it('s’applique à toutes les routes', async () => {
    const rules = await nextConfig.headers()

    expect(rules).toHaveLength(1)
    expect(rules[0].source).toBe('/(.*)')
  })

  it('expose les cinq en-têtes attendus', async () => {
    const rules = await nextConfig.headers()
    const entries = Object.fromEntries(
      rules[0].headers.map((header) => [header.key, header.value]),
    )

    expect(entries).toMatchObject({
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Strict-Transport-Security':
        'max-age=63072000; includeSubDomains; preload',
    })
  })
})

describe('Content-Security-Policy (middleware.ts)', () => {
  it('renvoie une CSP avec nonce et frame-ancestors', () => {
    const response = middleware(new NextRequest('https://armgroup.test/'))
    const csp = response.headers.get('content-security-policy')

    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("base-uri 'self'")
    expect(csp).toContain("form-action 'self'")
    expect(csp).toMatch(
      /script-src 'self' 'nonce-[A-Za-z0-9+/=]+' 'strict-dynamic'/,
    )
  })

  it('génère un nonce différent à chaque requête', () => {
    const first = middleware(new NextRequest('https://armgroup.test/'))
    const second = middleware(new NextRequest('https://armgroup.test/'))

    expect(first.headers.get('content-security-policy')).not.toBe(
      second.headers.get('content-security-policy'),
    )
  })

  it('passe en Report-Only si CSP_REPORT_ONLY=true', () => {
    vi.stubEnv('CSP_REPORT_ONLY', 'true')

    try {
      const response = middleware(new NextRequest('https://armgroup.test/'))

      expect(
        response.headers.get('content-security-policy-report-only'),
      ).toContain("default-src 'self'")
      expect(response.headers.get('content-security-policy')).toBeNull()
    } finally {
      vi.unstubAllEnvs()
    }
  })

  it('exclut static, images, studio et api du matcher', () => {
    expect(config.matcher).toEqual([
      '/((?!_next/static|_next/image|favicon.ico|images|studio|api).*)',
    ])
  })
})
