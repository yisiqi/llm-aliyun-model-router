/**
 * Per-demand idle watchdog for a streaming provider response.
 *
 * Mirrors the public behavior of DSH's `@deepseek-ai/dsh-timeout` helper: the
 * deadline covers one outstanding iterator demand (including the wait for the
 * first response chunk), and an abort stops the in-flight fetch. A slow
 * consumer between demands does not count as provider idle time.
 */

/** Largest delay Node schedules without clamping it to one millisecond. */
export const MAX_TIMER_DELAY_MS = 2_147_483_647

/** Provider-idle budget used when a profile declares none (same as the built-ins). */
export const DEFAULT_STREAM_IDLE_TIMEOUT_MS = 300_000

/** Internal abort reason carrying the watchdog's timeout code and elapsed deadline. */
export class TimeoutReason extends Error {
  constructor(code, timeoutMs) {
    super(`${code} after ${timeoutMs}ms`)
    this.name = 'TimeoutReason'
    this.code = code
    this.timeoutMs = timeoutMs
  }
}

function assertTimerDelay(timeoutMs) {
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0 || timeoutMs > MAX_TIMER_DELAY_MS) {
    throw new Error(`idleWatchdog timeoutMs must be a positive finite number no greater than ${MAX_TIMER_DELAY_MS}`)
  }
}

/**
 * One rearmable deadline around an outstanding iterator demand.
 * @param upstream caller cancellation, when present.
 * @param timeoutMs provider-idle budget.
 * @param code timeout reason code.
 * @returns the signal, the guarded `next`, `pulse`, and a disposer.
 */
export function idleWatchdog(upstream, timeoutMs, code) {
  assertTimerDelay(timeoutMs)
  const timeout = new AbortController()
  const signal = upstream === undefined ? timeout.signal : AbortSignal.any([upstream, timeout.signal])
  const reason = new TimeoutReason(code, timeoutMs)
  let timer
  let outstanding = false
  let disposed = false

  const arm = () => {
    if (timer !== undefined) clearTimeout(timer)
    timer = setTimeout(() => { timeout.abort(reason) }, timeoutMs)
  }

  return {
    signal,
    async next(iterator) {
      if (disposed) throw new Error('idleWatchdog is disposed')
      if (outstanding) throw new Error('idleWatchdog next is already outstanding')
      outstanding = true
      arm()
      const expired = Promise.withResolvers()
      const onAbort = () => { expired.reject(reason) }
      timeout.signal.addEventListener('abort', onAbort, { once: true })
      try {
        // The deadline owns the outstanding demand: a transport that ignores
        // the abort must not keep the caller waiting past its budget.
        return await Promise.race([
          iterator.next().finally(() => { timeout.signal.removeEventListener('abort', onAbort) }),
          expired.promise,
        ])
      } finally {
        clearTimeout(timer)
        timer = undefined
        outstanding = false
      }
    },
    pulse() {
      if (disposed || !outstanding) return
      arm()
    },
    dispose() {
      if (disposed) return
      disposed = true
      if (timer !== undefined) clearTimeout(timer)
      timer = undefined
    },
  }
}

/** Recover the watchdog's own timeout reason from its signal. */
export function timeoutOf(signal, code) {
  const reason = signal?.reason
  return reason instanceof TimeoutReason && (code === undefined || reason.code === code) ? reason : undefined
}
