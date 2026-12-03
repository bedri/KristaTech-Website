import {
  createCoalescedStatusCache,
  sanitizeUpstreamStatus,
  FALLBACK_BLOCKCHAIN_STATUS
} from '../utils/statusSecurity'

const UPSTREAM_STATUS_URL =
  process.env.NUXT_EXPLORER_STATUS_URL || 'http://127.0.0.1:27799/api/status'
const UPSTREAM_TIMEOUT_MS = 2500
const STATUS_CACHE_TTL_MS = 3000

const getCachedStatus = createCoalescedStatusCache(
  async () =>
    await $fetch(UPSTREAM_STATUS_URL, {
      timeout: UPSTREAM_TIMEOUT_MS,
      retry: 0
    }),
  STATUS_CACHE_TTL_MS
)

export default defineEventHandler(async (event) => {
  if (event.method && event.method !== 'GET') {
    throw createError({
      statusCode: 405,
      statusMessage: 'Method Not Allowed'
    })
  }

  setResponseHeader(event, 'Cache-Control', 'public, max-age=3, s-maxage=3')

  try {
    return await getCachedStatus()
  } catch {
    return sanitizeUpstreamStatus(FALLBACK_BLOCKCHAIN_STATUS)
  }
})
