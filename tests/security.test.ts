import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  SECURITY_HEADERS,
  HSTS_HEADER_VALUE,
  FALLBACK_BLOCKCHAIN_STATUS,
  isAllowedFetchSite,
  isApiPath,
  isHttpsRequest,
  normalizeRequestPath,
  sanitizeUpstreamStatus,
  createCoalescedStatusCache
} from '../server/utils/statusSecurity.ts'

describe('Server Security Headers, Fetch Metadata & Upstream Sanitization (server/utils/statusSecurity.ts)', () => {
  describe('SECURITY_HEADERS', () => {
    it('defines immutable defense-in-depth HTTP security headers', () => {
      assert.ok(Object.isFrozen(SECURITY_HEADERS))
      assert.equal(SECURITY_HEADERS['X-Frame-Options'], 'DENY')
      assert.equal(SECURITY_HEADERS['X-Content-Type-Options'], 'nosniff')
      assert.equal(SECURITY_HEADERS['Referrer-Policy'], 'strict-origin-when-cross-origin')
      assert.equal(SECURITY_HEADERS['Cross-Origin-Opener-Policy'], 'same-origin-allow-popups')
      assert.equal(SECURITY_HEADERS['Cross-Origin-Resource-Policy'], 'same-origin')
      assert.match(SECURITY_HEADERS['Permissions-Policy'], /camera=\(\)/)
      assert.match(SECURITY_HEADERS['Permissions-Policy'], /focus-without-user-activation=\(\)/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /default-src 'self'/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /script-src 'self' 'unsafe-inline'/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /style-src 'self' 'unsafe-inline'/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /img-src 'self' data:/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /font-src 'self'/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /connect-src 'self'/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /frame-ancestors 'none'/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /base-uri 'none'/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /object-src 'none'/)
      assert.match(SECURITY_HEADERS['Content-Security-Policy'], /form-action 'self'/)
      assert.equal(HSTS_HEADER_VALUE, 'max-age=31536000; includeSubDomains')
    })
  })

  describe('normalizeRequestPath, isApiPath & isHttpsRequest', () => {
    it('normalizes case, duplicate slashes, and percent-encoded paths safely', () => {
      assert.equal(normalizeRequestPath('/api/status'), '/api/status')
      assert.equal(normalizeRequestPath('/API/status'), '/api/status')
      assert.equal(normalizeRequestPath('//api//status?foo=1'), '/api/status')
      assert.equal(normalizeRequestPath('/api%2fstatus'), '/api/status')
      assert.equal(normalizeRequestPath('/api%252fstatus'), '/api/status')
      assert.equal(normalizeRequestPath('/'), '/')
      assert.equal(normalizeRequestPath('/about'), '/about')

      assert.equal(isApiPath('/api/status'), true)
      assert.equal(isApiPath('/API/status'), true)
      assert.equal(isApiPath('//api//status'), true)
      assert.equal(isApiPath('/api%2fstatus'), true)
      assert.equal(isApiPath('/api%252fstatus'), true)
      assert.equal(isApiPath('/'), false)
      assert.equal(isApiPath('/about'), false)
    })

    it('detects HTTPS connections via x-forwarded-proto or encrypted socket', () => {
      assert.equal(isHttpsRequest('https', false), true)
      assert.equal(isHttpsRequest('https, http', false), true)
      assert.equal(isHttpsRequest('http', false), false)
      assert.equal(isHttpsRequest(undefined, true), true)
      assert.equal(isHttpsRequest(undefined, false), false)
    })
  })

  describe('isAllowedFetchSite (Fetch Metadata Resource Isolation)', () => {
    it('allows same-origin, same-site, none, and legacy requests without Sec-Fetch-Site', () => {
      assert.equal(isAllowedFetchSite('same-origin', 'GET', 'cors', 'empty'), true)
      assert.equal(isAllowedFetchSite('same-site', 'GET', 'cors', 'empty'), true)
      assert.equal(isAllowedFetchSite('none', 'GET', 'navigate', 'document'), true)
      assert.equal(isAllowedFetchSite(undefined, 'GET'), true)
      assert.equal(isAllowedFetchSite('', 'GET'), true)
    })

    it('allows top-level cross-site GET navigation on pages but blocks cross-site API fetches, POSTs & API navigates', () => {
      assert.equal(isAllowedFetchSite('cross-site', 'GET', 'navigate', 'document', true), true)
      assert.equal(isAllowedFetchSite('cross-site', 'GET', 'navigate', 'document', false), false)
      assert.equal(isAllowedFetchSite('same-origin', 'GET', 'cors', 'empty', false), true)
      assert.equal(isAllowedFetchSite('same-site', 'GET', 'cors', 'empty', false), true)
      assert.equal(isAllowedFetchSite('none', 'GET', 'navigate', 'document', false), true)
      assert.equal(isAllowedFetchSite(undefined, 'GET', undefined, undefined, false), true)
      assert.equal(isAllowedFetchSite('cross-site', 'GET', 'cors', 'empty'), false)
      assert.equal(isAllowedFetchSite('cross-site', 'GET', 'no-cors', 'script'), false)
      assert.equal(isAllowedFetchSite('cross-site', 'POST', 'navigate', 'document'), false)
      assert.equal(isAllowedFetchSite('cross-site', 'GET', 'navigate', 'object'), false)
      assert.equal(isAllowedFetchSite('cross-site', 'GET', 'navigate', 'embed'), false)
    })
  })

  describe('sanitizeUpstreamStatus', () => {
    it('normalizes valid upstream daemon telemetry and strips unknown properties', () => {
      const raw = {
        success: true,
        height: 1542.8,
        connections: 12,
        masternodes: { enabled: 8, internalIp: '10.0.0.1' },
        totalSupply: 154200,
        debugStack: 'sensitive internal stack trace'
      }
      const sanitized = sanitizeUpstreamStatus(raw)
      assert.deepEqual(sanitized, {
        success: true,
        height: 1542,
        connections: 12,
        masternodes: { enabled: 8 },
        totalSupply: 154200
      })
      assert.equal('debugStack' in sanitized, false)
    })

    it('returns safe fallback status when upstream payload is null, malformed, or negative', () => {
      assert.deepEqual(sanitizeUpstreamStatus(null), FALLBACK_BLOCKCHAIN_STATUS)
      assert.deepEqual(sanitizeUpstreamStatus('<html>Error</html>'), FALLBACK_BLOCKCHAIN_STATUS)
      assert.deepEqual(sanitizeUpstreamStatus([]), FALLBACK_BLOCKCHAIN_STATUS)
      assert.deepEqual(sanitizeUpstreamStatus({ height: -50 }), FALLBACK_BLOCKCHAIN_STATUS)
      assert.deepEqual(sanitizeUpstreamStatus({ height: 'not-a-number' }), FALLBACK_BLOCKCHAIN_STATUS)
    })

    it('clamps excessive numeric fields to protocol maximums', () => {
      const sanitized = sanitizeUpstreamStatus({
        success: true,
        height: 999_999_999,
        connections: -5,
        masternodes: { enabled: -1 },
        totalSupply: 999_999_999_999
      })
      assert.equal(sanitized.height, 10_000_000)
      assert.equal(sanitized.connections, 0)
      assert.equal(sanitized.masternodes.enabled, 0)
      assert.equal(sanitized.totalSupply, 210_000_000)
    })
  })

  describe('createCoalescedStatusCache', () => {
    it('deduplicates concurrent upstream requests, serves within TTL, refreshes after expiry, and caches fallback on error', async () => {
      let now = 1000
      let fetchCalls = 0
      const getCached = createCoalescedStatusCache(
        async () => {
          fetchCalls++
          await new Promise((resolve) => setTimeout(resolve, 15))
          return {
            success: true,
            height: 5000 + fetchCalls,
            connections: 8,
            masternodes: { enabled: 4 },
            totalSupply: 85000,
            leakedField: 'strip-me'
          }
        },
        3000,
        () => now
      )

      const concurrent = await Promise.all([getCached(), getCached(), getCached(), getCached(), getCached()])
      assert.equal(fetchCalls, 1)
      for (const item of concurrent) {
        assert.equal(item.height, 5001)
        assert.equal('leakedField' in item, false)
      }

      now += 2999
      const withinTtl = await getCached()
      assert.equal(fetchCalls, 1)
      assert.equal(withinTtl.height, 5001)

      now += 1
      const afterExpiry = await getCached()
      assert.equal(fetchCalls, 2)
      assert.equal(afterExpiry.height, 5002)

      let failingCalls = 0
      let failNow = 5000
      const getFailingCached = createCoalescedStatusCache(
        async () => {
          failingCalls++
          throw new Error('upstream down')
        },
        3000,
        () => failNow
      )

      const errFirst = await getFailingCached()
      const errSecond = await getFailingCached()
      assert.equal(failingCalls, 1)
      assert.deepEqual(errFirst, FALLBACK_BLOCKCHAIN_STATUS)
      assert.deepEqual(errSecond, FALLBACK_BLOCKCHAIN_STATUS)
    })
  })
})
