/**
 * Provider failure classification shared by HTTP responses and in-band
 * Responses API error events. Mirrors the provider-neutral codes and wording
 * rules used by DSH's built-in adapters so the retry policy can act on them.
 */

export function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Case-insensitive header lookup over fetch Headers, plain objects, or undefined. */
export function headerValue(headers, name) {
  if (headers === undefined || headers === null) return undefined
  if (typeof headers.get === 'function') {
    try {
      const value = headers.get(name)
      return typeof value === 'string' ? value : undefined
    } catch {
      return undefined
    }
  }
  if (typeof headers !== 'object') return undefined
  const wanted = name.toLowerCase()
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() !== wanted) continue
    if (typeof value === 'string') return value
    if (Array.isArray(value)) return value.join(', ')
    if (value === undefined || value === null) return undefined
    return String(value)
  }
  return undefined
}

/**
 * Provider-requested wait in milliseconds: `retry-after-ms`, then `retry-after`
 * as seconds or an HTTP date. Mirrors DSH's pi-ai stream reader.
 */
export function retryAfterMs(headers) {
  const milliseconds = Number.parseFloat(headerValue(headers, 'retry-after-ms') ?? '')
  if (Number.isFinite(milliseconds)) return milliseconds > 0 ? milliseconds : undefined
  const retryAfter = headerValue(headers, 'retry-after')
  if (retryAfter === undefined) return undefined
  const seconds = Number.parseFloat(retryAfter)
  const delay = Number.isNaN(seconds) ? Date.parse(retryAfter) - Date.now() : seconds * 1000
  return Number.isFinite(delay) && delay > 0 ? delay : undefined
}

/** Request identifier named by an HTTP response. */
export function requestIdOf(headers) {
  for (const name of ['request-id', 'x-request-id', 'x-amzn-requestid', 'x-dashscope-request-id']) {
    const value = headerValue(headers, name)
    if (typeof value === 'string' && value.length > 0) return value
  }
  return undefined
}

/** The response-derived failure facts the retry layer reads. */
export function responseFacts(headers) {
  const delay = retryAfterMs(headers)
  const requestId = requestIdOf(headers)
  return {
    ...(delay === undefined ? {} : { providerRetryAfterMs: delay }),
    ...(requestId === undefined ? {} : { requestId }),
  }
}

/** Extract type/code/message from a provider error envelope, whether flat or nested under `error`. */
export function errorInfo(payload, fallbackMessage = '') {
  if (typeof payload === 'string') return { message: payload || fallbackMessage }
  if (!isRecord(payload)) return { message: fallbackMessage }
  const nested = isRecord(payload.error) ? payload.error : undefined
  const source = nested ?? payload
  let message
  if (typeof source.message === 'string') message = source.message
  else if (typeof payload.error === 'string') message = payload.error
  else if (typeof payload.message === 'string') message = payload.message
  return {
    message: message ?? fallbackMessage,
    ...(typeof source.type === 'string' ? { type: source.type } : {}),
    ...(typeof source.code === 'string' ? { code: source.code } : {}),
    ...(typeof source.status === 'number' ? { status: source.status } : {}),
  }
}

const STRUCTURED_CONTEXT_OVERFLOW = /(?:^|[^a-z0-9])context[\s_-](?:length|window)[\s_-](?:exceed(?:ed|s)?|overflow(?:ed)?|limit[\s_-]exceeded)(?:$|[^a-z0-9])/i
const TOO_LARGE_FOR_CONTEXT = /\b(?:request|prompt|input|messages?)\s+(?:is\s+|are\s+)?too\s+(?:large|long)\s+for\s+(?:(?:this|the)\s+)?(?:model(?:'s)?\s+)?context(?:\s+window)?\b/i
const EXCEEDS_MODEL_CONTEXT = /\b(?:input|prompt|request|messages?)\b.{0,40}\b(?:exceed(?:s|ed)?|overflows?|is\s+larger\s+than)\b.{0,40}\b(?:the\s+)?(?:model(?:'s)?\s+)?context(?:\s+(?:length|window))?\b/i

/** Recognize the context-overflow wording built-ins classify as CONTEXT_WINDOW_EXCEEDED. */
export function isContextWindowExceededError(detail) {
  return STRUCTURED_CONTEXT_OVERFLOW.test(detail)
    || /\b(?:maximum|max)(?:\s+(?:allowed|supported))?\s+context\s+(?:length|window)\b/i.test(detail)
    || TOO_LARGE_FOR_CONTEXT.test(detail)
    || /\b(?:input|prompt|request)\s+(?:is\s+)?too\s+(?:long|large)\s+for\s+(?:this|the)\s+model\b/i.test(detail)
    || EXCEEDS_MODEL_CONTEXT.test(detail)
}

/** Recognize exhausted account quota/balance wording rather than a transient rate limit. */
export function isQuotaExceededError(detail) {
  return /\binsufficient[\s_-]+(?:quota|balance|credits?)\b/i.test(detail)
    || /\b(?:quota|usage[\s_-]+limit)[\s_-]+(?:exceeded|exhausted|reached)\b/i.test(detail)
    || /\bexceed(?:ed|s)?[\s_-]+(?:(?:your|the)[\s_-]+)?(?:current[\s_-]+)?quota\b/i.test(detail)
    || /\b(?:balance|credits?)[\s_-]+(?:exhausted|depleted)\b/i.test(detail)
    || /\bout[\s_-]+of[\s_-]+(?:credits?|budget)\b/i.test(detail)
}

/**
 * Classify one provider failure.
 * @param {{status?: number, type?: string, code?: string, message?: string}} facts
 * @returns a built-in provider-neutral failure code, or `HTTP_<status>`.
 */
export function classifyFailure(facts) {
  const { status, type = '', code = '', message = '' } = facts
  const detail = `${type} ${code} ${message}`
  const kind = `${type} ${code}`.toLowerCase()
  if (status === 401 || status === 403 || /authentication_error|permission_error|invalid_api_key|unauthori[sz]ed|forbidden|permission_denied/.test(kind)) return 'AUTH'
  if (isQuotaExceededError(detail) || status === 402 || /insufficient[_-]?(quota|balance|credits?)|quota[_-]?(exceeded|exhausted|reached)|balance[_-]?(exhausted|depleted)|credit[s]?[_-]?(exhausted|depleted)/.test(kind)) return 'QUOTA'
  if (status === 429 || /rate[_-]?limit|too[_-]?many[_-]?requests|throttl/.test(kind) || /rate.?limit|throttl/i.test(message)) return 'RATE_LIMIT'
  if (isContextWindowExceededError(detail)) return 'CONTEXT_WINDOW_EXCEEDED'
  if (status === 400 || status === 413 || /invalid[_-]?request|bad[_-]?request|invalid[_-]?(parameter|argument|value)|unprocessable/.test(kind)) return 'INVALID_REQUEST'
  if ((status !== undefined && status >= 500) || /api_error|overloaded_error|server_error|internal_error|service_unavailable|bad_gateway/.test(kind)) return 'SERVER'
  return status === undefined ? 'SERVER' : `HTTP_${status}`
}
