import { getStore } from '@netlify/blobs'

export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
export const RATE_LIMIT_MAX_REQUESTS = 5

const STORE_NAME = 'rate-limit'

const memory = new Map<string, number[]>()
let fallbackWarned = false

interface StringStore {
  get(key: string): Promise<string | null>
  set(key: string, data: string): Promise<unknown>
}

function createStore(): StringStore | null {
  try {
    return getStore({
      name: STORE_NAME,
      consistency: 'strong',
    }) as unknown as StringStore
  } catch {
    warnFallback()
    return null
  }
}

function warnFallback() {
  if (fallbackWarned) return
  fallbackWarned = true
  console.warn(
    '[rate-limit] Netlify Blobs indisponible : compteur en mémoire (inefficace sur serverless).',
  )
}

function parseTimestamps(raw: string | null): number[] {
  if (!raw) return []

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((value): value is number => typeof value === 'number')
  } catch {
    return []
  }
}

async function loadTimestamps(
  store: StringStore | null,
  key: string,
): Promise<number[]> {
  if (!store) return memory.get(key) ?? []

  try {
    return parseTimestamps(await store.get(key))
  } catch (error) {
    console.error('[rate-limit] Lecture Blobs impossible.', error)
    warnFallback()
    return memory.get(key) ?? []
  }
}

async function saveTimestamps(
  store: StringStore | null,
  key: string,
  timestamps: number[],
): Promise<void> {
  if (!store) {
    memory.set(key, timestamps)
    return
  }

  try {
    await store.set(key, JSON.stringify(timestamps))
  } catch (error) {
    console.error('[rate-limit] Écriture Blobs impossible.', error)
    warnFallback()
    memory.set(key, timestamps)
  }
}

export async function isRateLimited(
  key: string,
  now: number = Date.now(),
): Promise<boolean> {
  const store = createStore()
  const timestamps = await loadTimestamps(store, key)
  const recent = timestamps.filter((time) => now - time < RATE_LIMIT_WINDOW_MS)

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    await saveTimestamps(store, key, recent)
    return true
  }

  recent.push(now)
  await saveTimestamps(store, key, recent)
  return false
}

export function resetRateLimitState(): void {
  memory.clear()
  fallbackWarned = false
}
