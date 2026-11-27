export const SECURITY_HEADERS: Readonly<Record<string, string>> = Object.freeze({
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'accelerometer=(), camera=(), focus-without-user-activation=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'"
})

export const HSTS_HEADER_VALUE = 'max-age=31536000; includeSubDomains'

export function isHttpsRequest(forwardedProto?: unknown, isEncryptedSocket = false): boolean {
  if (isEncryptedSocket === true) {
    return true
  }
  if (typeof forwardedProto === 'string') {
    const firstProto = forwardedProto.split(',')[0]?.trim().toLowerCase()
    return firstProto === 'https'
  }
  return false
}

export function normalizeRequestPath(rawPath: unknown): string {
  if (typeof rawPath !== 'string' || rawPath.trim() === '') {
    return '/'
  }

  let pathname = rawPath.split(/[?#]/, 1)[0] ?? ''
  for (let pass = 0; pass < 2; pass++) {
    try {
      const decoded = decodeURIComponent(pathname)
      if (decoded === pathname) {
        break
      }
      pathname = decoded
    } catch {
      break
    }
  }

  const collapsed = pathname.replace(/\/{2,}/g, '/').toLowerCase()
  if (collapsed === '') {
    return '/'
  }
  return collapsed.startsWith('/') ? collapsed : `/${collapsed}`
}

export function isApiPath(rawPath: unknown): boolean {
  const normalized = normalizeRequestPath(rawPath)
  return normalized === '/api' || normalized.startsWith('/api/')
}

export interface SanitizedBlockchainStatus {
  success: boolean
  height: number
  connections: number
  masternodes: {
    enabled: number
  }
  totalSupply: number
}

export const FALLBACK_BLOCKCHAIN_STATUS: Readonly<SanitizedBlockchainStatus> = Object.freeze({
  success: false,
  height: 997,
  connections: 0,
  masternodes: {
    enabled: 0
  },
  totalSupply: 16932
})

/**
 * Enforces Fetch Metadata resource isolation (Sec-Fetch-Site) per modern web security guidelines.
 * Rejects cross-site requests to non-navigational API endpoints while permitting same-origin,
 * same-site, direct user navigation, and legacy user agents that omit Sec-Fetch-Site.
 */
export function isAllowedFetchSite(
  secFetchSite: unknown,
  method = 'GET',
  secFetchMode?: unknown,
  secFetchDest?: unknown,
  allowCrossSiteNavigate = true
): boolean {
  if (typeof secFetchSite !== 'string' || secFetchSite.trim() === '') {
    return true
  }

  const site = secFetchSite.trim().toLowerCase()
  if (site === 'same-origin' || site === 'same-site' || site === 'none') {
    return true
  }

  const normalizedMethod = typeof method === 'string' ? method.toUpperCase() : 'GET'
  const mode = typeof secFetchMode === 'string' ? secFetchMode.trim().toLowerCase() : ''
  const dest = typeof secFetchDest === 'string' ? secFetchDest.trim().toLowerCase() : ''

  if (
    allowCrossSiteNavigate &&
    site === 'cross-site' &&
    mode === 'navigate' &&
    normalizedMethod === 'GET' &&
    dest !== 'object' &&
    dest !== 'embed'
  ) {
    return true
  }

  return false
}

function toSafeNonNegativeInt(value: unknown, fallback: number, max = 210_000_000): number {
  const num = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(num) || num < 0) {
    return fallback
  }
  return Math.min(max, Math.floor(num))
}

/**
 * Validates and normalizes untrusted upstream daemon status payloads into a strictly typed DTO.
 */
export function sanitizeUpstreamStatus(raw: unknown): SanitizedBlockchainStatus {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      success: FALLBACK_BLOCKCHAIN_STATUS.success,
      height: FALLBACK_BLOCKCHAIN_STATUS.height,
      connections: FALLBACK_BLOCKCHAIN_STATUS.connections,
      masternodes: { enabled: FALLBACK_BLOCKCHAIN_STATUS.masternodes.enabled },
      totalSupply: FALLBACK_BLOCKCHAIN_STATUS.totalSupply
    }
  }

  const record = raw as Record<string, unknown>
  const hasValidHeight = typeof record.height === 'number' && Number.isFinite(record.height) && record.height >= 0

  if (!hasValidHeight) {
    return {
      success: false,
      height: FALLBACK_BLOCKCHAIN_STATUS.height,
      connections: FALLBACK_BLOCKCHAIN_STATUS.connections,
      masternodes: { enabled: FALLBACK_BLOCKCHAIN_STATUS.masternodes.enabled },
      totalSupply: FALLBACK_BLOCKCHAIN_STATUS.totalSupply
    }
  }

  const mnRaw =
    record.masternodes && typeof record.masternodes === 'object' && !Array.isArray(record.masternodes)
      ? (record.masternodes as Record<string, unknown>)
      : {}

  return {
    success: record.success !== false,
    height: toSafeNonNegativeInt(record.height, FALLBACK_BLOCKCHAIN_STATUS.height, 10_000_000),
    connections: toSafeNonNegativeInt(record.connections, 0, 100_000),
    masternodes: {
      enabled: toSafeNonNegativeInt(mnRaw.enabled, 0, 1_000_000)
    },
    totalSupply: toSafeNonNegativeInt(record.totalSupply, FALLBACK_BLOCKCHAIN_STATUS.totalSupply, 210_000_000)
  }
}

export function createCoalescedStatusCache(
  fetcher: () => Promise<unknown>,
  ttlMs = 3000,
  nowFn: () => number = () => Date.now()
): () => Promise<SanitizedBlockchainStatus> {
  let cached: { value: SanitizedBlockchainStatus; expiresAt: number } | null = null
  let inFlight: Promise<SanitizedBlockchainStatus> | null = null

  return async () => {
    const now = nowFn()
    if (cached && now < cached.expiresAt) {
      return cached.value
    }

    if (inFlight) {
      return inFlight
    }

    inFlight = (async (): Promise<SanitizedBlockchainStatus> => {
      try {
        let sanitized: SanitizedBlockchainStatus
        try {
          const raw = await fetcher()
          sanitized = sanitizeUpstreamStatus(raw)
        } catch {
          sanitized = sanitizeUpstreamStatus(FALLBACK_BLOCKCHAIN_STATUS)
        }
        cached = {
          value: sanitized,
          expiresAt: nowFn() + ttlMs
        }
        return sanitized
      } finally {
        inFlight = null
      }
    })()

    return inFlight
  }
}
