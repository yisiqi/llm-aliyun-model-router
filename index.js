/**
 * llm-aliyun-model-router
 *
 * A dedicated DSH LLM adapter for Alibaba Cloud ModelRouter. Attachments can
 * be uploaded to a private OSS bucket (and passed to the model as official
 * presigned GET URLs) or sent inline as base64 data URLs. No local HTTP server
 * or proxy is involved.
 *
 * The provider profile is optional and lives behind `profile` in this row's
 * settings namespace. No profile means the provider stays dormant (no adapter
 * route) but is still listed as an addable, configurable provider.
 */
import { OssClient } from './src/oss.js'
import { AliyunModelRouterAdapter } from './src/adapter.js'
import z from './vendor/schemastery.mjs'
import { RetryPolicySchema, resolveRetryPolicy } from './src/retry-policy.js'
import { DEFAULT_STREAM_IDLE_TIMEOUT_MS, MAX_TIMER_DELAY_MS } from './src/watchdog.js'

export const name = 'llm-aliyun-model-router'
export const inject = ['llm']

/** Provider route id. It is a registration-time fact and never changes. */
export const ROUTE = 'aliyun-model-router'
export const DEFAULT_BASE_URL = 'https://model-router.edu-aliyun.com/v1'
export const DEFAULT_API = 'openai-responses'
export const DEFAULT_DISPLAY_NAME = '阿里云 Model Router'
export const DEFAULT_API_KEY_ENV = 'ALIYUN_MODEL_ROUTER_API_KEY'
export const DEFAULT_OSS_ACCESS_KEY_ID_ENV = 'ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_ID'
export const DEFAULT_OSS_ACCESS_KEY_SECRET_ENV = 'ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_SECRET'

function invalidConfig(message) {
  const error = new Error(`llm-aliyun-model-router: ${message}`)
  error.code = 'INVALID_CONFIG'
  return error
}

function trimTrailingSlashes(value) {
  return String(value).trim().replace(/\/+$/, '')
}

function normalizeConfig(raw) {
  const input = raw && typeof raw === 'object' ? raw : {}
  const oss = input.oss && typeof input.oss === 'object' ? input.oss : {}
  // `provider` is kept on the normalized result for adapter/unit-test
  // compatibility; the hosted route is always ROUTE.
  const provider = typeof input.provider === 'string' && input.provider.length > 0 ? input.provider : ROUTE
  if (input.urlMode !== undefined && input.urlMode !== 'presigned') {
    throw invalidConfig(
      `urlMode "${String(input.urlMode)}" was removed: this adapter uses official OSS presigned GET URLs only (urlMode: presigned)`,
    )
  }
  const baseURLInput = typeof input.baseURL === 'string' && input.baseURL.trim().length > 0
    ? input.baseURL
    : DEFAULT_BASE_URL
  const api = input.api === undefined ? DEFAULT_API : input.api
  if (api !== DEFAULT_API) {
    throw invalidConfig(`API protocol "${String(api)}" is not supported: this adapter speaks ${DEFAULT_API} only`)
  }
  // Validate the whole policy here (not only on save) so a hand-edited
  // profile can never be registered with a policy DSH cannot resolve.
  const retryPolicy = resolveRetryPolicy(input.retryPolicy, 'llm-aliyun-model-router: profile retryPolicy')
  const streamIdleTimeoutMs = input.streamIdleTimeoutMs ?? DEFAULT_STREAM_IDLE_TIMEOUT_MS
  if (!Number.isFinite(streamIdleTimeoutMs) || streamIdleTimeoutMs <= 0 || streamIdleTimeoutMs > MAX_TIMER_DELAY_MS) {
    throw invalidConfig(
      `streamIdleTimeoutMs must be a positive finite number no greater than ${MAX_TIMER_DELAY_MS}`,
    )
  }
  return {
    provider,
    displayName: typeof input.displayName === 'string' && input.displayName.trim().length > 0
      ? input.displayName.trim()
      : DEFAULT_DISPLAY_NAME,
    baseURL: trimTrailingSlashes(baseURLInput) || DEFAULT_BASE_URL,
    api: DEFAULT_API,
    apiKeyEnv: input.apiKeyEnv ?? DEFAULT_API_KEY_ENV,
    defaultReasoningEffort: input.defaultReasoningEffort,
    defaultMaxTokens: input.defaultMaxTokens,
    streamIdleTimeoutMs,
    retryPolicy,
    models: Array.isArray(input.models) ? input.models : undefined,
    oss: {
      // Absent `enabled` is the legacy meaning: attachments go through OSS.
      // Profiles written by the settings schema always carry an explicit boolean.
      enabled: oss.enabled === undefined ? true : Boolean(oss.enabled),
      bucket: oss.bucket ?? 'model-router',
      endpoint: trimTrailingSlashes(oss.endpoint ?? 'oss-cn-beijing.aliyuncs.com'),
      keyPrefix: oss.keyPrefix ?? 'dsh/',
      urlTtlSeconds: Number(oss.urlTtlSeconds ?? 300),
      accessKeyIdEnv: oss.accessKeyIdEnv ?? DEFAULT_OSS_ACCESS_KEY_ID_ENV,
      accessKeySecretEnv: oss.accessKeySecretEnv ?? DEFAULT_OSS_ACCESS_KEY_SECRET_ENV,
    },
  }
}

/**
 * Settings → Models editable profile schema. This is optional in `Config`:
 * an absent profile means "not configured yet", so the Models page can offer
 * this provider under 添加模型提供商 and a custom delete removes the whole
 * `profile` user override back to the dormant state.
 */
/** Reasoning levels offered by the model editor, in pi-ai escalation order. */
export const THINKING_LEVELS = ['off', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']
/** What a model with no reasoning declaration offers (and the legacy array's entries). */
export const DEFAULT_REASONING_EFFORTS = Object.freeze({ low: 'low', high: 'high', max: 'max' })

/**
 * `reasoningEfforts` is a level -> wire spelling map, the same shape the stock
 * pi-ai editor writes (`{ low: 'low', high: 'high', max: 'max' }`); `false`
 * turns reasoning off. Legacy string arrays from older plugin versions are
 * still accepted by the schema and by the adapter.
 */
const reasoningEffortsSchema = z.union([
  z.const(false),
  z.dict(z.union([z.string(), z.const(null)]), z.union(THINKING_LEVELS)),
  z.array(z.string()),
]).default({ ...DEFAULT_REASONING_EFFORTS })

const profileSchema = z.object({
  displayName: z.string().default(DEFAULT_DISPLAY_NAME),
  baseURL: z.string().default(DEFAULT_BASE_URL),
  api: z.union([DEFAULT_API]).default(DEFAULT_API),
  apiKeyEnv: z.string().default(DEFAULT_API_KEY_ENV).role('credential-ref'),
  defaultReasoningEffort: z.string(),
  defaultMaxTokens: z.number().step(1).min(1),
  streamIdleTimeoutMs: z.number().min(Number.MIN_VALUE).max(MAX_TIMER_DELAY_MS).default(DEFAULT_STREAM_IDLE_TIMEOUT_MS),
  retryPolicy: RetryPolicySchema,
  models: z.array(z.object({
    id: z.string().required(),
    name: z.string(),
    contextWindow: z.number().step(1).min(1),
    maxTokens: z.number().step(1).min(1),
    input: z.array(z.union(['text', 'image'])).default(['text', 'image']),
    reasoningEfforts: reasoningEffortsSchema,
  })).default([]),
  oss: z.object({
    enabled: z.boolean().default(false),
    bucket: z.string().default('model-router'),
    endpoint: z.string().default('oss-cn-beijing.aliyuncs.com'),
    keyPrefix: z.string().default('dsh/'),
    urlTtlSeconds: z.number().step(1).min(1).default(300),
    accessKeyIdEnv: z.string().default(DEFAULT_OSS_ACCESS_KEY_ID_ENV).role('credential-ref'),
    accessKeySecretEnv: z.string().default(DEFAULT_OSS_ACCESS_KEY_SECRET_ENV).role('credential-ref'),
  }).default({}),
})

/**
 * `z.union([profile, undefined])` is deliberate: a plain `z.object().volatile()`
 * would materialize a default profile for an empty Config, making the row
 * permanently "configured" and impossible to delete. A union keeps the key
 * present (so settings-path projection works) while `.get()` stays undefined.
 */
export const Config = z.object({
  profile: z.union([profileSchema, z.const(undefined)]).volatile(),
})

/** Read the profile's value from a parsed Config, if one is configured. */
function readProfile(raw) {
  if (!raw || typeof raw !== 'object') return undefined
  const field = raw.profile
  if (field === undefined || field === null) return undefined
  let value
  try {
    value = typeof field.get === 'function' ? field.get() : field
  } catch {
    return undefined
  }
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : undefined
}

/**
 * Build the plain normalized adapter config from a parsed (volatile) Config.
 * Returns undefined while no profile is configured (dormant provider).
 */
function liveConfig(raw) {
  const profile = readProfile(raw)
  if (profile === undefined) return undefined
  return normalizeConfig({ ...profile, provider: ROUTE })
}

/**
 * Read `GET {baseURL}/models` from a ModelRouter endpoint and map its
 * OpenAI-style data rows to DSH discovered-model candidates. The endpoint
 * only advertises ids; missing capacities/modalities are left absent.
 */
export async function discoverModelCatalog(options = {}) {
  if (options.api !== undefined && options.api !== DEFAULT_API) {
    throw new Error(`获取模型列表失败：当前适配器仅支持 ${DEFAULT_API} 协议`)
  }
  const baseURL = trimTrailingSlashes(options.baseURL ?? DEFAULT_BASE_URL) || DEFAULT_BASE_URL
  let parsed
  try {
    parsed = new URL(`${baseURL}/models`)
  } catch {
    throw new Error('API 地址不是有效的 URL，请填写完整的 http(s) 地址')
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('API 地址必须以 http:// 或 https:// 开头')
  }
  const apiKey = typeof options.apiKey === 'string' ? options.apiKey.trim() : ''
  if (apiKey.length === 0) {
    const error = new Error('未配置 API Key，请先填写 API Key 再获取模型列表')
    error.code = 'MISSING_CREDENTIAL'
    throw error
  }
  const fetchImpl = typeof options.fetchImpl === 'function' ? options.fetchImpl : fetch
  const controller = new AbortController()
  const onAbort = () => controller.abort()
  const timeoutMs = Number.isFinite(options.timeoutMs) && options.timeoutMs > 0 ? options.timeoutMs : 30000
  const timer = setTimeout(onAbort, timeoutMs)
  if (options.signal !== undefined) {
    if (options.signal.aborted) controller.abort()
    else options.signal.addEventListener('abort', onAbort, { once: true })
  }
  try {
    const response = await fetchImpl(`${baseURL}/models`, {
      method: 'GET',
      headers: {
        accept: 'application/json',
        authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
    })
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error(`获取模型列表失败：API Key 无效或无权限（HTTP ${response.status}）`)
      }
      throw new Error(`获取模型列表失败：服务返回 HTTP ${response.status}`)
    }
    let body
    try {
      body = await response.json()
    } catch {
      throw new Error('获取模型列表失败：响应不是有效的 JSON')
    }
    const rows = Array.isArray(body) ? body : Array.isArray(body?.data) ? body.data : undefined
    if (rows === undefined) {
      throw new Error('获取模型列表失败：响应缺少 data 数组')
    }
    const seen = new Set()
    const models = []
    for (const row of rows) {
      const id = typeof row?.id === 'string' ? row.id.trim() : ''
      if (id.length === 0 || seen.has(id)) continue
      seen.add(id)
      const modelName = typeof row?.name === 'string' && row.name.trim().length > 0 ? row.name.trim() : undefined
      models.push(modelName === undefined ? { id } : { id, name: modelName })
    }
    return models
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(options.signal?.aborted ? '获取模型列表已取消' : `获取模型列表超时（${Math.round(timeoutMs / 1000)} 秒）`)
    }
    throw error
  } finally {
    clearTimeout(timer)
    options.signal?.removeEventListener('abort', onAbort)
  }
}

export function apply(ctx, rawConfig) {
  const settingsNs = ctx.fiber?.entry?.options?.id ?? name
  const logger = ctx.logger

  const resolveCredential = async (ref) => {
    if (typeof ref !== 'string' || ref.length === 0) return undefined
    const credentials = ctx.get('credentials')
    let value
    if (credentials !== undefined && typeof credentials.resolve === 'function') {
      const hit = await credentials.resolve(ref)
      value = hit?.value
    }
    if (value === undefined || value === null || value === '') {
      value = process.env[ref]
    }
    return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined
  }

  /** Current normalized profile config; undefined before the user saves one. */
  let config
  try {
    config = liveConfig(rawConfig)
  } catch (error) {
    logger?.error?.('llm-aliyun-model-router: rejected the stored profile')
    logger?.error?.(error)
    config = undefined
  }

  let cachedOss
  let cachedOssKey
  const getOssClient = async () => {
    const current = config
    if (current === undefined) {
      const error = new Error('llm-aliyun-model-router: no profile configured')
      error.code = 'INVALID_CONFIG'
      throw error
    }
    const oss = current.oss
    const accessKeyId = await resolveCredential(oss.accessKeyIdEnv)
    const accessKeySecret = await resolveCredential(oss.accessKeySecretEnv)
    if (!accessKeyId || !accessKeySecret) {
      const error = new Error(
        `llm-aliyun-model-router: OSS credentials not found (${oss.accessKeyIdEnv}, ${oss.accessKeySecretEnv})`,
      )
      error.code = 'MISSING_CREDENTIAL'
      throw error
    }
    const cacheKey = `${accessKeyId}:${accessKeySecret}:${oss.bucket}:${oss.endpoint}:${oss.keyPrefix}`
    if (cachedOss === undefined || cachedOssKey !== cacheKey) {
      cachedOss = new OssClient({
        bucket: oss.bucket,
        endpoint: oss.endpoint,
        keyPrefix: oss.keyPrefix,
        accessKeyId,
        accessKeySecret,
      })
      cachedOssKey = cacheKey
    }
    return cachedOss
  }

  // The adapter expects a plain OSS facade whose methods may return promises.
  // It is only called on the OSS path; the inline-attachment path never
  // resolves OSS credentials.
  const ossFacade = {
    objectKey(data, mediaType) {
      const current = config
      return new OssClient({
        bucket: current.oss.bucket,
        endpoint: current.oss.endpoint,
        keyPrefix: current.oss.keyPrefix,
        accessKeyId: '',
        accessKeySecret: '',
      }).objectKey(data, mediaType)
    },
    async upload(key, data, contentType) {
      return (await getOssClient()).upload(key, data, contentType)
    },
    async delete(key) {
      return (await getOssClient()).delete(key)
    },
    async presignGetUrl(key, ttlSeconds) {
      return (await getOssClient()).presignGetUrl(key, ttlSeconds)
    },
  }

  const adapter = new AliyunModelRouterAdapter({
    get config() { return config },
    oss: ossFacade,
    resolveCredential,
    getAttachments: () => ctx.get('attachments'),
    logger: ctx.logger,
  })

  /**
   * Directory entry for the Models page. It exists while the row runs, even
   * with no profile: `settingsPath: ['profile']` makes it addable while the
   * user layer has no profile and removable once the user layer has one.
   */
  const directoryEntry = () => {
    const current = config
    return {
      provider: ROUTE,
      // While dormant, name the catalog entry by its provider id first so the
      // 添加模型提供商 select can be type-located with "aliyun-model-router".
      displayName: current?.displayName ?? `${ROUTE}（${DEFAULT_DISPLAY_NAME}）`,
      settingsNs,
      settingsPath: ['profile'],
      declared: true,
      defaultBaseURL: current?.baseURL ?? DEFAULT_BASE_URL,
      nativeAuth: { env: [current?.apiKeyEnv ?? DEFAULT_API_KEY_ENV], oauth: false },
    }
  }

  let directory
  ctx.effect(() => {
    directory = ctx.llm.registerConfigurableProviders([directoryEntry()])
    return () => {
      const handle = directory
      directory = undefined
      try { handle?.() } catch { /* already disposed with the service */ }
    }
  }, 'llm-aliyun-model-router: configurable provider directory')

  /**
   * Register the adapter route only while a profile exists. `replace([])`
   * withdraws the route on delete while keeping the handle reusable, so a
   * later re-add does not need a reload. The route id is fixed at ROUTE.
   */
  let adapterHandle
  let registered = false
  const ensureAdapter = () => {
    const routes = config === undefined ? [] : [ROUTE]
    if (adapterHandle === undefined) {
      if (routes.length === 0) return
      adapterHandle = ctx.llm.registerAdapter(routes, adapter)
      registered = true
    } else {
      adapterHandle.replace(routes)
      registered = routes.length > 0
    }
  }
  ctx.effect(() => {
    try { ensureAdapter() } catch (error) {
      logger?.error?.(`llm-aliyun-model-router: could not register provider "${ROUTE}"`)
      logger?.error?.(error)
    }
    return () => {
      const handle = adapterHandle
      adapterHandle = undefined
      registered = false
      try { handle?.() } catch { /* already disposed with the service */ }
    }
  }, 'llm-aliyun-model-router: adapter route')

  // Model discovery is offered for this namespace whether or not a profile is
  // saved yet: the Models page calls it from the add-provider draft.
  ctx.effect(() => ctx.llm.registerModelDiscovery(settingsNs, async (request, signal) => {
    const profile = readProfile(rawConfig)
    const requestBaseURL = typeof request?.baseURL === 'string' && request.baseURL.trim().length > 0
      ? request.baseURL
      : undefined
    const baseURL = requestBaseURL ?? profile?.baseURL ?? DEFAULT_BASE_URL
    const api = typeof request?.api === 'string' && request.api.length > 0
      ? request.api
      : profile?.api ?? DEFAULT_API
    let apiKey = typeof request?.apiKey === 'string' && request.apiKey.trim().length > 0
      ? request.apiKey.trim()
      : undefined
    if (apiKey === undefined) {
      const ref = profile?.apiKeyEnv ?? DEFAULT_API_KEY_ENV
      apiKey = await resolveCredential(ref)
      if (apiKey === undefined) {
        const error = new Error(`未配置 API Key：请在“API Key”中填写，或先在凭据库中保存 ${ref}`)
        error.code = 'MISSING_CREDENTIAL'
        throw error
      }
    }
    return discoverModelCatalog({ baseURL, api, apiKey, signal })
  }), 'llm-aliyun-model-router: model discovery')

  const reconcile = () => {
    let next
    try {
      next = liveConfig(rawConfig)
    } catch (error) {
      logger?.error?.('llm-aliyun-model-router: rejected live configuration update')
      logger?.error?.(error)
      return
    }
    config = next
    try {
      directory?.replace([directoryEntry()])
    } catch (error) {
      logger?.warn?.(`llm-aliyun-model-router: could not refresh provider directory entry: ${error.message}`)
    }
    try {
      ensureAdapter()
    } catch (error) {
      logger?.error?.('llm-aliyun-model-router: configuration conflicts with another provider route')
      logger?.error?.(error)
    }
  }

  ctx.on('loader/volatile-update', reconcile)

  if (config === undefined) {
    logger?.info?.('llm-aliyun-model-router: provider is not configured yet (open Settings → Models to add it)')
  } else {
    const imageMode = config.oss.enabled === false ? 'inline base64' : `oss://${config.oss.bucket}/${config.oss.keyPrefix}`
    logger?.info?.(
      `llm-aliyun-model-router: provider "${ROUTE}" ready (${config.models?.length ?? 0} configured model(s), `
      + `attachments -> ${imageMode}${config.oss.enabled === false ? '' : `, presigned GET URL TTL=${config.oss.urlTtlSeconds}s`})`,
    )
  }
}

export { AliyunModelRouterAdapter, OssClient, normalizeConfig, liveConfig }
