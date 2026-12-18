import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  isRateLimited,
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_WINDOW_MS,
  resetRateLimitState,
} from '@/lib/rate-limit'

const { getStoreMock } = vi.hoisted(() => ({ getStoreMock: vi.fn() }))

vi.mock('@netlify/blobs', () => ({ getStore: getStoreMock }))

function memoryStore() {
  const data = new Map<string, string>()
  return {
    data,
    get: vi.fn(async (key: string) => data.get(key) ?? null),
    set: vi.fn(async (key: string, value: string) => {
      data.set(key, value)
    }),
  }
}

beforeEach(() => {
  getStoreMock.mockReset()
  resetRateLimitState()
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('rate limit en mémoire (repli local)', () => {
  it('avertit une seule fois quand Blobs est indisponible', async () => {
    getStoreMock.mockImplementation(() => {
      throw new Error('siteID manquant')
    })

    await isRateLimited('contact:1.2.3.4')
    await isRateLimited('contact:1.2.3.4')

    expect(vi.mocked(console.warn)).toHaveBeenCalledTimes(1)
  })

  it(`autorise ${RATE_LIMIT_MAX_REQUESTS} demandes puis bloque`, async () => {
    getStoreMock.mockImplementation(() => {
      throw new Error('siteID manquant')
    })

    for (let index = 0; index < RATE_LIMIT_MAX_REQUESTS; index += 1) {
      await expect(isRateLimited('contact:2.2.2.2')).resolves.toBe(false)
    }

    await expect(isRateLimited('contact:2.2.2.2')).resolves.toBe(true)
    await expect(isRateLimited('contact:3.3.3.3')).resolves.toBe(false)
  })

  it('applique une fenêtre glissante', async () => {
    getStoreMock.mockImplementation(() => {
      throw new Error('siteID manquant')
    })
    const start = Date.now()

    for (let index = 0; index < RATE_LIMIT_MAX_REQUESTS; index += 1) {
      await isRateLimited('contact:4.4.4.4', start + index)
    }

    await expect(
      isRateLimited('contact:4.4.4.4', start + RATE_LIMIT_WINDOW_MS + 1),
    ).resolves.toBe(false)
  })
})

describe('rate limit sur Netlify Blobs', () => {
  it('utilise le store « rate-limit » et persiste le compteur', async () => {
    const store = memoryStore()
    getStoreMock.mockReturnValue(store)

    for (let index = 0; index < RATE_LIMIT_MAX_REQUESTS; index += 1) {
      await expect(isRateLimited('contact:5.5.5.5')).resolves.toBe(false)
    }

    expect(getStoreMock).toHaveBeenCalledWith({
      name: 'rate-limit',
      consistency: 'strong',
    })
    expect(store.get).toHaveBeenCalledWith('contact:5.5.5.5')

    const saved = JSON.parse(
      (await store.get('contact:5.5.5.5')) ?? '[]',
    ) as unknown[]
    expect(saved).toHaveLength(RATE_LIMIT_MAX_REQUESTS)
    expect(saved.every((time) => typeof time === 'number')).toBe(true)

    await expect(isRateLimited('contact:5.5.5.5')).resolves.toBe(true)
    expect(vi.mocked(console.warn)).not.toHaveBeenCalled()
  })

  it('ignore un contenu corrompu et repart de zéro', async () => {
    const store = memoryStore()
    store.data.set('contact:6.6.6.6', '{pas-du-json')
    getStoreMock.mockReturnValue(store)

    await expect(isRateLimited('contact:6.6.6.6')).resolves.toBe(false)
    expect(parseSaved(store.data.get('contact:6.6.6.6') ?? '')).toHaveLength(1)
  })

  it('retombe sur la mémoire si la lecture échoue', async () => {
    const store = {
      get: vi.fn(async () => {
        throw new Error('timeout')
      }),
      set: vi.fn(async () => {}),
    }
    getStoreMock.mockReturnValue(store)

    await expect(isRateLimited('contact:7.7.7.7')).resolves.toBe(false)

    expect(vi.mocked(console.error)).toHaveBeenCalled()
    expect(vi.mocked(console.warn)).toHaveBeenCalledTimes(1)
  })
})

function parseSaved(raw: string): number[] {
  return JSON.parse(raw) as number[]
}
