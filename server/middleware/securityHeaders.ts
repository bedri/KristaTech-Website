import {
  SECURITY_HEADERS,
  HSTS_HEADER_VALUE,
  isAllowedFetchSite,
  isApiPath,
  isHttpsRequest
} from '../utils/statusSecurity'

export default defineEventHandler((event) => {
  for (const [headerName, headerValue] of Object.entries(SECURITY_HEADERS)) {
    setResponseHeader(event, headerName, headerValue)
  }

  removeResponseHeader(event, 'x-powered-by')

  const isEncryptedSocket = Boolean((event.node.req.socket as { encrypted?: boolean } | undefined)?.encrypted)
  if (isHttpsRequest(getRequestHeader(event, 'x-forwarded-proto'), isEncryptedSocket)) {
    setResponseHeader(event, 'Strict-Transport-Security', HSTS_HEADER_VALUE)
  }

  if (isApiPath(event.path)) {
    setResponseHeader(event, 'Vary', 'Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site')

    const secFetchSite = getRequestHeader(event, 'sec-fetch-site')
    const secFetchMode = getRequestHeader(event, 'sec-fetch-mode')
    const secFetchDest = getRequestHeader(event, 'sec-fetch-dest')
    const method = event.method || 'GET'

    if (!isAllowedFetchSite(secFetchSite, method, secFetchMode, secFetchDest, false)) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Forbidden: Cross-site request blocked by Fetch Metadata policy'
      })
    }
  }
})
