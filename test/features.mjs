/**
 * Feature tests for the settings-editable provider:
 * optional profile lifecycle, model discovery, OSS on/off image paths,
 * upload-cache invalidation, and the Host apply() adapter registration.
 *
 * Run: node llm-aliyun-model-router/test/features.mjs
 * No secret values are printed.
 */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import z from '../vendor/schemastery.mjs'
import {
  Config,
  Config as OriginalConfig,
  liveConfig,
  normalizeConfig,
  discoverModelCatalog,
  apply,
  ROUTE,
} from '../index.js'
import { AliyunModelRouterAdapter } from '../src/adapter.js'
import { modelDisplayName, displayNameOfModel } from '../src/model-name.js'

const results = []
const record = (name, detail) => {
  results.push({ name, detail })
  console.log(`PASS ${name}: ${detail}`)
}

// --- Config: optional profile, settings-page semantics --------------------
{
  const empty = Config({})
  assert.equal(typeof empty.profile.get, 'function', 'profile must be a volatile accessor')
  assert.equal(empty.profile.get(), undefined, 'no profile must mean dormant, not a materialized default')
  assert.equal(liveConfig(empty), undefined)

  // Round-trip through the client's schema serialization path (Config.toJSON
  // → new Schema(json)), the same path settings uses for a rehydrated schema.
  const json = JSON.parse(JSON.stringify(OriginalConfig.toJSON()))
  const Rehydrated = new z(json)
  const emptyAgain = Rehydrated({})
  assert.equal(liveConfig(emptyAgain), undefined, 'rehydrated schema still leaves profile absent')

  const withProfile = Rehydrated({ profile: { apiKeyEnv: 'X' } })
  const resolved = liveConfig(withProfile)
  assert.equal(resolved.provider, ROUTE)
  assert.equal(resolved.baseURL, 'https://model-router.edu-aliyun.com/v1')
  assert.equal(resolved.oss.enabled, false, 'new profile defaults to inline attachments')
  assert.equal(resolved.oss.accessKeyIdEnv, 'ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_ID')
  assert.equal(resolved.oss.accessKeySecretEnv, 'ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_SECRET')
  assert.deepEqual(resolved.models, [])

  // Old flat normalizeConfig input keeps the legacy OSS-enabled meaning for
  // the existing test/run.mjs config and preserves its generic refs.
  const legacy = normalizeConfig({
    provider: 'aliyun-model-router-oss',
    oss: { accessKeyIdEnv: 'A', accessKeySecretEnv: 'B' },
  })
  assert.equal(legacy.oss.enabled, true)
  assert.equal(legacy.oss.accessKeyIdEnv, 'A')
  assert.equal(legacy.oss.accessKeySecretEnv, 'B')
  record('CONFIG_OPTIONAL_PROFILE', 'empty Config → no profile (dormant); profile defaults fill; legacy normalizeConfig keeps OSS semantics')
}

// --- Helpers for the adapter image tests -------------------------------
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64')

function imageBlock() {
  return {
    type: 'image',
    attachment: { attachmentId: 'tiny', mediaType: 'image/png', bytes: png.length, width: 1, height: 1, name: 'tiny.png' },
  }
}

function makeAdapter(config) {
  const calls = []
  const oss = {
    objectKey(data, type) { calls.push('objectKey'); return `dsh/${type.replace('/', '-')}.bin` },
    async upload(key) { calls.push('upload'); return { key } },
    async delete() { calls.push('delete') },
    async presignGetUrl(key, ttl) { calls.push('presign'); return `https://oss.example/${key}?ttl=${ttl}` },
  }
  const attachments = {
    async readImageRequest() { return { data: png, mediaType: 'image/png' } },
    async readImage() { return { data: png, mediaType: 'image/png' } },
  }
  const adapter = new AliyunModelRouterAdapter({
    config,
    oss,
    resolveCredential: async () => { throw new Error('resolveCredential must not be called in this test') },
    getAttachments: () => attachments,
  })
  return { adapter, calls }
}

function baseConfig(ossEnabled) {
  return normalizeConfig({
    oss: { enabled: ossEnabled, bucket: 'b1', endpoint: 'oss-cn-beijing.aliyuncs.com', keyPrefix: 'p1/', urlTtlSeconds: 60 },
  })
}

// --- OSS disabled: inline base64, zero OSS calls -------------------------
{
  const { adapter, calls } = makeAdapter(baseConfig(false))
  const url = await adapter.imageUrl(imageBlock(), undefined)
  assert.equal(url, `data:image/png;base64,${png.toString('base64')}`)
  assert.deepEqual(calls, [], 'OSS facade must not be touched when storage is disabled')
  assert.equal(adapter.uploaded.size, 0, 'inline path must not populate the upload cache')
  const content = await adapter.convertContent([imageBlock()], undefined)
  assert.equal(content[0].type, 'input_image')
  assert.ok(content[0].image_url.startsWith('data:image/png;base64,'))
  record('IMAGE_INLINE_BASE64', 'OSS disabled → data URL; 0 OSS calls; upload cache untouched')
}

// --- OSS enabled: presign + cache invalidated when OSS target changes ----
{
  const config = baseConfig(true)
  const { adapter, calls } = makeAdapter(config)
  const first = await adapter.imageUrl(imageBlock(), undefined)
  assert.ok(first.startsWith('https://oss.example/dsh/image-png.bin?ttl=60'))
  assert.deepEqual(calls, ['objectKey', 'upload', 'presign'])
  const second = await adapter.imageUrl(imageBlock(), undefined)
  assert.deepEqual(calls, ['objectKey', 'upload', 'presign', 'presign'], 'same target reuses the upload and re-presigns')
  assert.ok(second.startsWith('https://oss.example/'))

  // Change bucket + prefix: must NOT reuse the old upload cache entry.
  config.oss.bucket = 'b2'
  config.oss.keyPrefix = 'p2/'
  await adapter.imageUrl(imageBlock(), undefined)
  assert.deepEqual(calls, ['objectKey', 'upload', 'presign', 'presign', 'objectKey', 'upload', 'presign'],
    'new OSS target causes a fresh upload')

  // Toggle off then on: inline path wins even with a warm cache.
  config.oss.enabled = false
  const inline = await adapter.imageUrl(imageBlock(), undefined)
  assert.ok(inline.startsWith('data:image/png;base64,'))
  assert.equal(calls.length, 7, 'inline path makes no OSS calls even with warm cache')
  record('IMAGE_OSS_CACHE_TARGET', 'OSS enabled → upload + presign; target change uploads again; disabled path never calls OSS')
}

// --- Model discovery -----------------------------------------------------
{
  let calledUrl
  let calledAuth
  const fakeFetch = async (url, init) => {
    calledUrl = String(url)
    calledAuth = init.headers.authorization
    return {
      ok: true,
      status: 200,
      async json() {
        return { data: [{ id: 'a' }, { id: 'a' }, { id: ' b ' }, { id: '' }, { id: 'c', name: 'C Model', context_window: 123 }] }
      },
    }
  }
  const found = await discoverModelCatalog({ baseURL: 'https://example.test/v1///', apiKey: 'test-key-only', fetchImpl: fakeFetch })
  assert.equal(calledUrl, 'https://example.test/v1/models')
  assert.equal(calledAuth, 'Bearer test-key-only')
  assert.deepEqual(found, [{ id: 'a' }, { id: 'b' }, { id: 'c', name: 'C Model' }],
    'dedup/trim in order; unknown metadata is not invented')

  await assert.rejects(() => discoverModelCatalog({ baseURL: 'https://example.test/v1', apiKey: '' }),
    /未配置 API Key/)
  await assert.rejects(() => discoverModelCatalog({ baseURL: 'not a url', apiKey: 'x' }), /不是有效的 URL/)
  await assert.rejects(() => discoverModelCatalog({ baseURL: 'ftp://example.test', apiKey: 'x' }), /http/)

  let unauthorized = false
  try {
    await discoverModelCatalog({ baseURL: 'https://example.test/v1', apiKey: 'k', fetchImpl: async () => ({ ok: false, status: 401 }) })
  } catch (error) {
    unauthorized = true
    assert.match(error.message, /API Key 无效或无权限/)
    assert.doesNotMatch(error.message, /Bearer|k$|k\b/)
  }
  assert.ok(unauthorized)
  record('MODEL_DISCOVERY_UNIT', 'GET {baseURL}/models with Bearer; dedup/trim; missing key and HTTP errors are clear and secret-free')
}

// --- Discovery against the real endpoint (uses stored credentials) ------
if (process.env.ALIYUN_TEST_NO_NETWORK !== '1') {
  let creds = {}
  try {
    const text = fs.readFileSync(path.join(os.homedir(), '.dsh', '.credentials.yaml'), 'utf8')
    for (const line of text.split('\n')) {
      const match = line.match(/^\s*([A-Z][A-Z0-9_]*):\s*(\S+)\s*$/)
      if (match) creds[match[1]] = match[2]
    }
  } catch { creds = {} }
  if (creds.ALIYUN_MODEL_ROUTER_API_KEY) {
    const found = await discoverModelCatalog({ apiKey: creds.ALIYUN_MODEL_ROUTER_API_KEY })
    assert.ok(found.length >= 3, `expected a real catalog, got ${found.length}`)
    assert.ok(found.some((m) => m.id === 'qwen/deepseek-v4.1-flash-1214'))
    for (const model of found) {
      assert.deepEqual(Object.keys(model).sort(), model.name === undefined ? ['id'] : ['id', 'name'].filter(Boolean).sort())
    }
    record('MODEL_DISCOVERY_REAL', `real endpoint returned ${found.length} models (incl. qwen/deepseek-v4.1-flash-1214); metadata only {id[,name]}`)
  } else {
    console.log('SKIP MODEL_DISCOVERY_REAL: no stored ALIYUN_MODEL_ROUTER_API_KEY in this test environment')
  }
}

// --- Host apply(): dormant → configured → deleted → re-added, disposal ----
{
  const log = { adapters: [], directory: [], discoveries: new Map(), events: new Map(), disposers: [] }
  const handles = {}
  const fakeLlm = {
    registerAdapter(routes, adapter) {
      const state = { routes: [...routes], disposed: false }
      log.adapters.push(state)
      const handle = () => {
        state.disposed = true
        state.routes = []
      }
      handle.replace = (next) => {
        assert.equal(state.disposed, false, 'disposed handle must not be reused')
        state.routes = [...next]
      }
      handles.adapter = handle
      return handle
    },
    registerConfigurableProviders(entries) {
      const state = { entries: entries.map((e) => ({ ...e })), disposed: false }
      log.directory.push(state)
      const handle = () => { state.disposed = true }
      handle.replace = (next) => { state.entries = next.map((e) => ({ ...e })) }
      handles.directory = handle
      return handle
    },
    registerModelDiscovery(settingsNs, discover) {
      log.discoveries.set(settingsNs, discover)
      return () => { log.discoveries.delete(settingsNs) }
    },
  }
  const fakeCtx = {
    llm: fakeLlm,
    logger: { info() {}, warn() {}, error() {} },
    fiber: { entry: { options: { id: 'llm-aliyun-model-router' } } },
    get(name) { return name === 'credentials' ? undefined : undefined },
    on(event, callback) { log.events.set(event, callback); return () => log.events.delete(event) },
    effect(fn) {
      const dispose = fn()
      if (typeof dispose === 'function') log.disposers.push(dispose)
      return () => dispose?.()
    },
  }
  let currentProfile
  const rawConfig = { profile: { get: () => currentProfile } }
  apply(fakeCtx, rawConfig)

  assert.equal(log.adapters.length, 0, 'no adapter may register before a profile exists')
  assert.equal(log.directory[0].entries.length, 1)
  assert.deepEqual(log.directory[0].entries[0].settingsPath, ['profile'], 'settingsPath makes the row addable/removable')
  assert.equal(log.directory[0].entries[0].provider, ROUTE)
  assert.ok(log.discoveries.has('llm-aliyun-model-router'), 'discovery offered even while dormant')

  // Discover with no profile and no credential: clear missing-key error.
  await assert.rejects(() => log.discoveries.get('llm-aliyun-model-router')({ provider: ROUTE }), /未配置 API Key/)

  currentProfile = {
    baseURL: 'https://example.test/v1', apiKeyEnv: 'TEST_REF', displayName: 'My Router', models: [],
    oss: { enabled: false, bucket: 'b', endpoint: 'oss-cn-beijing.aliyuncs.com', keyPrefix: 'p/', urlTtlSeconds: 30 },
  }
  log.events.get('loader/volatile-update')()
  assert.equal(log.adapters.length, 1)
  assert.deepEqual(log.adapters[0].routes, [ROUTE])
  assert.equal(log.directory[0].entries[0].displayName, 'My Router')
  assert.equal(log.directory[0].entries[0].defaultBaseURL, 'https://example.test/v1')

  // Discovery request baseURL/apiKey override reaches the top-level helper:
  // use an invalid URL so we can observe it is honored without network.
  await assert.rejects(() => log.discoveries.get('llm-aliyun-model-router')({ provider: ROUTE, baseURL: 'not a url', apiKey: 'draft-key' }), /不是有效的 URL/)

  // Delete the profile: route withdrawn, handle kept for re-add.
  currentProfile = undefined
  log.events.get('loader/volatile-update')()
  assert.equal(log.adapters.length, 1, 'same registration handle is reused')
  assert.deepEqual(log.adapters[0].routes, [])
  assert.equal(log.directory[0].entries[0].displayName, 'aliyun-model-router（阿里云 Model Router）',
    'dormant directory entry makes the provider id easy to locate in the add-provider select')

  // Re-add: same handle gets the route back without a reload.
  currentProfile = { baseURL: 'https://example.test/v1', apiKeyEnv: 'TEST_REF', models: [] }
  log.events.get('loader/volatile-update')()
  assert.deepEqual(log.adapters[0].routes, [ROUTE])

  // Dispose the plugin: adapter routes and directory entry are released.
  for (const dispose of log.disposers) dispose()
  assert.equal(log.discoveries.size, 0)
  assert.equal(log.adapters[0].disposed, true)
  assert.equal(log.directory[0].disposed, true)
  record('HOST_PROFILE_LIFECYCLE', 'dormant → add registers adapter → delete replaces [] keeping handle → re-add replaces [route]; dispose releases all')
}

// --- API protocol and per-model output capacity --------------------------
{
  const withApi = Config({ profile: { api: 'openai-responses' } })
  assert.equal(liveConfig(withApi).api, 'openai-responses')
  const json = JSON.parse(JSON.stringify(OriginalConfig.toJSON()))
  const Rehydrated = new z(json)
  const legacy = Rehydrated({ profile: { baseURL: 'https://example.test/v1' } })
  assert.equal(liveConfig(legacy).api, 'openai-responses', 'profiles without api default to OpenAI Responses')
  assert.throws(() => Rehydrated({ profile: { api: 'openai-completions' } }), /openai-responses/)
  assert.throws(() => normalizeConfig({ api: 'anthropic-messages' }), /not supported/)
  await assert.rejects(
    () => discoverModelCatalog({ baseURL: 'https://example.test/v1', apiKey: 'k', api: 'openai-completions' }),
    /仅支持 openai-responses/,
  )

  // Per-model maxTokens wins over the profile default, which no longer leaks
  // into rows that declare their own output limit.
  const config = normalizeConfig({
    api: 'openai-responses',
    defaultMaxTokens: 4096,
    models: [{ id: 'm1', name: 'M1', contextWindow: 1000, maxTokens: 2048, input: ['text'], reasoningEfforts: ['low'] }],
    oss: { enabled: false },
  })
  const { adapter } = makeAdapter(config)
  const resolved = await adapter.resolveModel(ROUTE, 'm1')
  assert.equal(resolved.defaultMaxTokens, 2048)
  assert.deepEqual(resolved.reasoning.efforts.map(e => e.id), ['low'], 'legacy string[] efforts stay supported')
  assert.equal(resolved.context.contextWindow, 1000)
  const fallback = await adapter.resolveModel(ROUTE, 'not-listed')
  assert.equal(fallback.defaultMaxTokens, 4096, 'unlisted model keeps the profile default')

  // The schema keeps cap fields optional and accepts a per-model cap.
  const parsed = Rehydrated({ profile: { models: [{ id: 'x', maxTokens: 123 }] } })
  assert.equal(liveConfig(parsed).models[0].maxTokens, 123)
  assert.throws(() => Rehydrated({ profile: { models: [{ id: 'x', maxTokens: 0 }] } }), /maxTokens/)

  // --- Reasoning levels: object default, false, custom wire spelling -----
  // No declaration takes the plugin's default trio in the native editor's
  // level -> wire-spelling shape.
  const undeclared = liveConfig(Rehydrated({ profile: { models: [{ id: 'r0' }] } })).models[0].reasoningEfforts
  assert.deepEqual(undeclared, { low: 'low', high: 'high', max: 'max' })
  const mapped = liveConfig(Rehydrated({ profile: { models: [{ id: 'r1', reasoningEfforts: { low: 'low', high: 'high', max: 'max_effort' } }] } })).models[0].reasoningEfforts
  assert.deepEqual(mapped, { low: 'low', high: 'high', max: 'max_effort' })
  assert.equal(liveConfig(Rehydrated({ profile: { models: [{ id: 'r2', reasoningEfforts: false }] } })).models[0].reasoningEfforts, false)
  assert.throws(() => Rehydrated({ profile: { models: [{ id: 'r3', reasoningEfforts: { ultra: 'ultra' } }] } }), /reasoningEfforts|profile/)
  assert.throws(() => Rehydrated({ profile: { models: [{ id: 'r4', reasoningEfforts: { low: 3 } }] } }), /reasoningEfforts|profile/)
  const fallbackReasoning = await adapter.resolveModel(ROUTE, 'not-listed')
  assert.deepEqual(fallbackReasoning.reasoning.efforts.map(e => e.id), ['low', 'high', 'max'], 'unlisted models get the default trio')
  const declared = normalizeConfig({ models: [{ id: 'r5', reasoningEfforts: { low: 'low', high: 'high', max: 'max_effort' } }] })
  const { adapter: declaredAdapter } = makeAdapter(declared)
  const r5 = await declaredAdapter.resolveModel(ROUTE, 'r5')
  assert.deepEqual(r5.reasoning.efforts.map(e => e.id), ['low', 'high', 'max'])
  assert.equal(r5.reasoning.defaultEffort, undefined)
  const off = normalizeConfig({ models: [{ id: 'r6', reasoningEfforts: false }] })
  const { adapter: offAdapter } = makeAdapter(off)
  assert.equal((await offAdapter.resolveModel(ROUTE, 'r6')).reasoning, undefined, 'false turns reasoning off')

  // The selected level is an id; the API body carries the mapped wire spelling.
  const streamCalls = []
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    streamCalls.push({ url, body: JSON.parse(init.body) })
    const text = [
      'data: {"type":"response.output_text.delta","output_index":0,"delta":"ok"}',
      '',
      'data: {"type":"response.output_item.done","output_index":0,"item":{"type":"message","content":[{"type":"output_text","text":"ok"}]}}',
      '',
      'data: {"type":"response.completed","response":{"status":"completed","usage":{"input_tokens":1,"output_tokens":1}}}',
      '',
      '',
    ].join('\n')
    return {
      ok: true,
      body: new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(text))
          controller.close()
        },
      }),
    }
  }
  try {
    const wireAdapter = new AliyunModelRouterAdapter({
      config: normalizeConfig({
        apiKeyEnv: 'TEST_ONLY_REASONING_REF',
        models: [{ id: 'r7', reasoningEfforts: { low: 'low', high: 'high', max: 'max_effort' } }],
        oss: { enabled: false },
      }),
      resolveCredential: async () => 'test-only-key-not-a-secret',
      getAttachments: () => undefined,
    })
    const drain = async (options) => {
      for await (const chunk of wireAdapter.stream({
        provider: ROUTE, model: 'r7', ...options,
        messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }],
      })) { void chunk }
    }
    await drain({ reasoningEffort: 'max' })
    assert.deepEqual(streamCalls.at(-1).body.reasoning, { effort: 'max_effort' }, 'max maps to its wire spelling')
    await drain({ reasoningEffort: 'low' })
    assert.deepEqual(streamCalls.at(-1).body.reasoning, { effort: 'low' })
    await drain({ reasoningEffort: 'off' })
    assert.equal(streamCalls.at(-1).body.reasoning, undefined, 'off omits the reasoning field')
    await drain({ reasoningEffort: 'high' })
    assert.deepEqual(streamCalls.at(-1).body.reasoning, { effort: 'high' })
  } finally {
    globalThis.fetch = originalFetch
  }

  record('API_PROTOCOL_AND_MODEL_MAX_TOKENS', 'api defaults to openai-responses and rejects others; per-model maxTokens wins; reasoning efforts default low/high/max, accept maps/false/legacy arrays, and map selected levels to the wire value (off omits the field)')
}

// --- Retry policy, idle timeout and reasoning fixes ----------------------
{
  // Config schema accepts and resolves retryPolicy, and defaults the idle budget.
  const json = JSON.parse(JSON.stringify(OriginalConfig.toJSON()))
  const Rehydrated = new z(json)
  const resolvedPolicy = liveConfig(Rehydrated({ profile: { retryPolicy: { mode: 'normal', maxRetries: 2, retryableCodes: ['RATE_LIMIT'], backoff: { initialDelayMs: 10, maxDelayMs: 100, jitterRatio: 0.2 } } } }))
  assert.equal(resolvedPolicy.retryPolicy.mode, 'normal')
  assert.equal(resolvedPolicy.retryPolicy.maxRetries, 2)
  assert.deepEqual(resolvedPolicy.retryPolicy.retryableCodes, ['RATE_LIMIT'])
  assert.equal(resolvedPolicy.retryPolicy.initialDelayMs, 10)
  assert.equal(resolvedPolicy.retryPolicy.maxDelayMs, 100)
  assert.equal(resolvedPolicy.retryPolicy.jitterRatio, 0.2)
  assert.equal(resolvedPolicy.streamIdleTimeoutMs, 300000, 'idle budget defaults like the built-ins')

  const defaulted = liveConfig(Rehydrated({ profile: { retryPolicy: { mode: 'normal' } } }))
  assert.equal(defaulted.retryPolicy.maxRetries, 5)
  assert.deepEqual(defaulted.retryPolicy.retryableCodes, ['EMPTY_RESPONSE', 'INVALID_TOOL_ARGUMENTS', 'RATE_LIMIT', 'SERVER', 'TIMEOUT', 'TRANSPORT'])
  const alwaysPolicy = liveConfig(Rehydrated({ profile: { retryPolicy: { mode: 'always', backoff: { initialDelayMs: 1, maxDelayMs: 2 } } } })).retryPolicy
  assert.equal(alwaysPolicy.mode, 'always')
  assert.equal(alwaysPolicy.maxRetries, undefined, 'always mode has no maxRetries')
  assert.throws(() => Rehydrated({ profile: { retryPolicy: { mode: 'bogus' } } }), /retryPolicy|profile/)
  assert.throws(() => Rehydrated({ profile: { retryPolicy: { mode: 'normal', retryableCodes: [] } } }), /retryableCodes|profile/)
  // The schema handles field bounds; the cross-field delay order is refused by
  // the resolver (normalizeConfig), which runs before the profile is live.
  assert.throws(() => normalizeConfig({
    oss: { enabled: false }, retryPolicy: { mode: 'normal', backoff: { initialDelayMs: 5, maxDelayMs: 1 } },
  }), /initialDelayMs/)

  const normalized = normalizeConfig({
    retryPolicy: { mode: 'normal', maxRetries: 1 },
    streamIdleTimeoutMs: 1234,
    oss: { enabled: false },
  })
  assert.equal(normalized.retryPolicy.maxRetries, 1)
  assert.equal(normalized.streamIdleTimeoutMs, 1234)
  const ignoredAlwaysFields = normalizeConfig({ retryPolicy: { mode: 'always', maxRetries: 1, retryableCodes: ['SERVER'] }, oss: { enabled: false } })
  assert.equal(ignoredAlwaysFields.retryPolicy.mode, 'always')
  assert.equal(ignoredAlwaysFields.retryPolicy.maxRetries, undefined, 'always ignores normal-only fields, as upstream does')
  assert.throws(() => normalizeConfig({ retryPolicy: { mode: 'always', unknownField: 1 }, oss: { enabled: false } }), /unknown key/)
  assert.throws(() => normalizeConfig({ streamIdleTimeoutMs: 0, oss: { enabled: false } }), /streamIdleTimeoutMs/)
  assert.throws(() => normalizeConfig({ streamIdleTimeoutMs: Number.POSITIVE_INFINITY, oss: { enabled: false } }), /streamIdleTimeoutMs/)

  const defaultRoute = makeAdapter(normalizeConfig({ oss: { enabled: false } })).adapter
  assert.equal(defaultRoute.providerRetryPolicy().mode, 'normal')
  assert.equal(defaultRoute.providerRetryPolicy().maxRetries, 5)
  const configuredRoute = makeAdapter(normalized).adapter
  assert.equal(configuredRoute.providerRetryPolicy().maxRetries, 1)
  assert.equal(configuredRoute.providerRetryPolicy(), normalized.retryPolicy, 'the resolved policy is returned as-is')

  // HTTP failures carry the retry signal, request id, and finer code.
  const calls = []
  const originalFetch = globalThis.fetch
  const sseResponse = (text, headers) => ({
    ok: true, status: 200, headers: new Headers(headers), body: new ReadableStream({
      start(controller) { controller.enqueue(new TextEncoder().encode(text)); controller.close() },
    }),
  })
  const httpError = (status, body, headers = {}) => ({ ok: false, status, headers: new Headers(headers), text: async () => body })
  const drain = async (adapter, options = {}) => {
    const chunks = []
    try {
      for await (const chunk of adapter.stream({
        provider: ROUTE, model: 'm', messages: [{ role: 'user', content: [{ type: 'text', text: 'hi' }] }], ...options,
      })) chunks.push(chunk)
      return { chunks }
    } catch (error) {
      return { chunks, error }
    }
  }
  // makeAdapter's resolver deliberately throws (image tests never fetch), so
  // these stream tests build an adapter whose credential resolves.
  const streamAdapter = config => new AliyunModelRouterAdapter({
    config,
    oss: {},
    resolveCredential: async () => 'test-key',
    getAttachments: () => undefined,
  })
  const wire = streamAdapter(normalizeConfig({ oss: { enabled: false }, streamIdleTimeoutMs: 60 }))
  try {
    globalThis.fetch = async (url, init) => {
      calls.push({ url, body: JSON.parse(init.body), signal: init.signal })
      return httpError(429, JSON.stringify({ error: { message: 'too many requests', type: 'rate_limit_error' } }), { 'retry-after': '7', 'x-request-id': 'req-429' })
    }
    let failure = (await drain(wire)).error
    assert.equal(failure.code, 'RATE_LIMIT')
    assert.equal(failure.status, 429)
    assert.equal(failure.providerRetryAfterMs, 7000, 'retry-after seconds become milliseconds')
    assert.equal(failure.requestId, 'req-429')

    globalThis.fetch = async () => httpError(429, '{}', { 'retry-after-ms': '150', 'retry-after': '30', 'request-id': 'req-ms' })
    failure = (await drain(wire)).error
    assert.equal(failure.providerRetryAfterMs, 150, 'retry-after-ms wins over retry-after')
    assert.equal(failure.requestId, 'req-ms')

    const httpDate = new Date(Date.now() + 5000).toUTCString()
    globalThis.fetch = async () => httpError(503, 'busy', { 'retry-after': httpDate })
    failure = (await drain(wire)).error
    assert.equal(failure.code, 'SERVER')
    assert.ok(failure.providerRetryAfterMs > 1000 && failure.providerRetryAfterMs <= 6000, 'HTTP-date form becomes a positive delay')
    assert.equal(failure.requestId, undefined, 'no request id header → no field')

    globalThis.fetch = async () => httpError(401, JSON.stringify({ error: { message: 'bad key', type: 'authentication_error' } }))
    assert.equal((await drain(wire)).error.code, 'AUTH')
    globalThis.fetch = async () => httpError(402, JSON.stringify({ error: { message: 'balance exhausted' } }))
    assert.equal((await drain(wire)).error.code, 'QUOTA')
    globalThis.fetch = async () => httpError(400, JSON.stringify({ error: { message: 'maximum context length exceeded', type: 'invalid_request_error' } }))
    assert.equal((await drain(wire)).error.code, 'CONTEXT_WINDOW_EXCEEDED')
    globalThis.fetch = async () => httpError(422, JSON.stringify({ error: { message: 'nope' } }))
    assert.equal((await drain(wire)).error.code, 'HTTP_422')

    // In-band failures use the same classifier.
    const failedStream = (event) => sseResponse(`data: ${JSON.stringify(event)}\n\n`)
    globalThis.fetch = async () => failedStream({ type: 'response.failed', response: { status: 'failed', error: { message: 'quota exhausted', code: 'insufficient_quota' } } })
    assert.equal((await drain(wire)).error.code, 'QUOTA')
    globalThis.fetch = async () => failedStream({ type: 'error', error: { message: 'Rate limit reached', type: 'rate_limit_error' } })
    assert.equal((await drain(wire)).error.code, 'RATE_LIMIT')
    globalThis.fetch = async () => failedStream({ type: 'response.failed', response: { status: 'failed', error: { message: 'internal error' } } })
    assert.equal((await drain(wire)).error.code, 'SERVER')

    // A reader failure mid-stream becomes a retryable TRANSPORT error.
    globalThis.fetch = async () => ({
      ok: true, status: 200, headers: new Headers(), body: new ReadableStream({
        start(controller) { controller.enqueue(new TextEncoder().encode('data: {"type":"response.created"}\n\n')) },
        pull() { throw new TypeError('terminated') },
      }),
    })
    failure = (await drain(wire)).error
    assert.equal(failure.code, 'TRANSPORT')
    assert.match(failure.message, /stream read failed/)
    assert.equal(failure.cause?.message, 'terminated')

    // A stalled read becomes TIMEOUT after the idle budget.
    globalThis.fetch = async (_url, init) => new Promise((_resolve, reject) => {
      init.signal.addEventListener('abort', () => reject(init.signal.reason), { once: true })
    })
    const startedAt = Date.now()
    failure = (await drain(wire)).error
    assert.equal(failure.code, 'TIMEOUT')
    assert.ok(Date.now() - startedAt >= 40, 'the watchdog waited for its budget')

    globalThis.fetch = async () => sseResponse('data: {"type":"response.created"}\n\n').body === undefined ? null : {
      ok: true, status: 200, headers: new Headers(), body: new ReadableStream({
        start(controller) { controller.enqueue(new TextEncoder().encode('data: {"type":"response.created"}\n\n')) },
        pull() { return new Promise(() => {}) },
      }),
    }
    failure = (await drain(wire)).error
    assert.equal(failure.code, 'TIMEOUT')
    assert.match(failure.message, /idle timeout after 60ms/)

    // A slow consumer between yielded chunks is not provider idle time.
    const slowWire = streamAdapter(normalizeConfig({ oss: { enabled: false }, streamIdleTimeoutMs: 60 }))
    globalThis.fetch = async () => sseResponse([
      'data: {"type":"response.output_text.delta","output_index":0,"delta":"ok"}', '',
      'data: {"type":"response.completed","response":{"status":"completed"}}', '', '',
    ].join('\n'))
    const slowChunks = []
    for await (const chunk of slowWire.stream({ provider: ROUTE, model: 'm', messages: [] })) {
      slowChunks.push(chunk)
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    assert.ok(slowChunks.some(chunk => chunk.type === 'finish'), 'consumer pause does not trip the watchdog')

    // Empty completion and invalid tool arguments are retryable failures.
    globalThis.fetch = async () => sseResponse('data: {"type":"response.completed","response":{"status":"completed","usage":{"input_tokens":1,"output_tokens":0}}}\n\n')
    failure = (await drain(wire)).error
    assert.equal(failure.code, 'EMPTY_RESPONSE')

    const toolEvents = [
      { type: 'response.output_item.added', output_index: 0, item: { type: 'function_call', call_id: 'c1', name: 'lookup' } },
      { type: 'response.function_call_arguments.delta', output_index: 0, delta: '{not json' },
      { type: 'response.completed', response: { status: 'completed', usage: { input_tokens: 1, output_tokens: 1 } } },
    ]
    globalThis.fetch = async () => sseResponse(toolEvents.map(event => `data: ${JSON.stringify(event)}\n\n`).join(''))
    const invalidCall = await drain(wire)
    assert.equal(invalidCall.error.code, 'INVALID_TOOL_ARGUMENTS')
    assert.ok(!invalidCall.chunks.some(chunk => chunk.type === 'block-end'), 'an invalid tool call never closes as a completed block')

    toolEvents[1].delta = '{"q":1}'
    globalThis.fetch = async () => sseResponse(toolEvents.map(event => `data: ${JSON.stringify(event)}\n\n`).join(''))
    const validCall = await drain(wire)
    assert.equal(validCall.error, undefined)
    const callEnd = validCall.chunks.find(chunk => chunk.type === 'block-end')
    assert.equal(callEnd.block.arguments, '{"q":1}')
    assert.deepEqual(validCall.chunks.at(-1), { type: 'finish', reason: { kind: 'tool-calls' } })

    // Length-limited tool output keeps partial arguments and still finishes.
    globalThis.fetch = async () => sseResponse(toolEvents.map((event, index) => `data: ${JSON.stringify(index === 2 ? { type: 'response.incomplete', response: { status: 'incomplete', incomplete_details: { reason: 'max_output_tokens' } } } : event)}\n\n`).join(''))
    const truncated = await drain(wire)
    assert.equal(truncated.error, undefined, 'a truncated tool call is not an invalid-arguments failure')
    assert.deepEqual(truncated.chunks.at(-1), { type: 'finish', reason: { kind: 'max-tokens' } })

    // Reasoning: false suppresses the profile default; off with a wire value is sent.
    globalThis.fetch = async (url, init) => {
      calls.push({ url, body: JSON.parse(init.body) })
      return sseResponse('data: {"type":"response.output_text.delta","output_index":0,"delta":"ok"}\n\ndata: {"type":"response.completed","response":{"status":"completed"}}\n\n')
    }
    const noReasoning = streamAdapter(normalizeConfig({
      oss: { enabled: false }, defaultReasoningEffort: 'high', models: [{ id: 'm', reasoningEfforts: false }],
    }))
    let result = await drain(noReasoning)
    assert.equal(result.error, undefined)
    assert.equal(calls.at(-1).body.reasoning, undefined, 'reasoningEfforts:false ignores the profile default')
    assert.equal((await noReasoning.resolveModel(ROUTE, 'm')).reasoning, undefined)

    const offWire = streamAdapter(normalizeConfig({
      oss: { enabled: false },
      models: [{ id: 'm', reasoningEfforts: { off: 'none', low: 'L' } }],
      defaultReasoningEffort: 'low',
    }))
    result = await drain(offWire, { reasoningEffort: 'off' })
    assert.equal(result.error, undefined)
    assert.deepEqual(calls.at(-1).body.reasoning, { effort: 'none' }, 'off sends its declared wire value')
    result = await drain(offWire)
    assert.deepEqual(calls.at(-1).body.reasoning, { effort: 'L' }, 'the profile default low maps to its declared wire value')
  } finally {
    globalThis.fetch = originalFetch
  }
  record(
    'RETRY_POLICY_IDLE_TIMEOUT_REASONING_FIXES',
    'retryPolicy schema/resolver + providerRetryPolicy; Retry-After/request-id and finer HTTP/in-band codes; mid-stream reader error → TRANSPORT; idle watchdog → TIMEOUT (slow consumer unaffected); EMPTY_RESPONSE; INVALID_TOOL_ARGUMENTS; false ignores default effort; off wire value sent',
  )
}

// --- Display names: derived from ids, with brand capitalization --------
{
  const cases = [
    ['qwen/deepseek-v4.1-flash-1214', 'DeepSeek V4.1 Flash 1214'],
    ['qwen/deepseek-v4.1-flash-1017/v4', 'DeepSeek V4.1 Flash 1017'],
    ['qwen/MiniMax/MiniMax-M2.7/v1', 'MiniMax M2.7'],
    ['qwen/MiniMax/MiniMax-M3/v1', 'MiniMax M3'],
    ['qwen/glm-5.3/v1', 'GLM 5.3'],
    ['qwen/glm-5.2/v2', 'GLM 5.2'],
    ['qwen/gpt-4o-mini/v1', 'GPT 4o Mini'],
    ['openai/gpt-5.2-codex', 'GPT 5.2 Codex'],
    ['qwen/qwen3.8-max-0902/v1', 'Qwen3.8 Max 0902'],
    ['qwen/kimi-k3.1-pro', 'Kimi K3.1 Pro'],
    ['deepseek-v4-flash-0731', 'DeepSeek V4 Flash 0731'],
    ['qwen/claude-sonnet-4-5/v1', 'Claude Sonnet 4 5'],
    ['qwen/gemini-2.5-pro/v1', 'Gemini 2.5 Pro'],
    ['qwen/mistral-large-2411/v1', 'Mistral Large 2411'],
    ['  qwen/glm-5.3/v1  ', 'GLM 5.3'],
    ['', ''],
    [42, ''],
  ]
  for (const [id, expected] of cases) assert.equal(modelDisplayName(id), expected, `display name for ${JSON.stringify(id)}`)

  assert.equal(displayNameOfModel('qwen/gpt-4o', 'My Custom Name'), 'My Custom Name', 'an explicit name wins')
  assert.equal(displayNameOfModel('qwen/gpt-4o', 'qwen/gpt-4o'), 'GPT 4o', 'a placeholder equal to the raw id is replaced')
  assert.equal(displayNameOfModel('qwen/gpt-4o'), 'GPT 4o', 'no name falls back to the generated name')

  // The adapter advertises the generated name when a row declares none, and
  // keeps a name the profile declared explicitly.
  const generatedConfig = normalizeConfig({
    models: [{ id: 'qwen/deepseek-v4.1-flash-1214' }, { id: 'qwen/gpt-4o-mini/v1', name: 'My GPT' }],
    oss: { enabled: false },
  })
  const { adapter } = makeAdapter(generatedConfig)
  const listed = await adapter.listModels(ROUTE)
  assert.equal(listed[0].name, 'DeepSeek V4.1 Flash 1214')
  assert.equal(listed[1].name, 'My GPT')
  assert.equal((await adapter.resolveModel(ROUTE, 'qwen/deepseek-v4.1-flash-1214')).name, 'DeepSeek V4.1 Flash 1214')
  assert.equal((await adapter.resolveModel(ROUTE, 'qwen/MiniMax/MiniMax-M2.7/v1')).name, 'MiniMax M2.7', 'unlisted ids fall back to the generated name')

  // The built-in default model has no hand-written name either.
  const { adapter: defaultAdapter } = makeAdapter(baseConfig(false))
  assert.equal((await defaultAdapter.listModels(ROUTE))[0].name, 'DeepSeek V4.1 Flash 1214')
  record('MODEL_DISPLAY_NAME', 'strip path and trailing /vN; hyphen words capitalized and joined with spaces; DeepSeek/MiniMax/GPT/GLM/Qwen/Kimi/Claude/Gemini/Llama brand casing corrected; explicit names preserved; adapter listModels/resolveModel fallback uses it')
}

fs.writeFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'features-last-run.json'),
  JSON.stringify({ timestamp: new Date().toISOString(), ok: results.length, results }, null, 2))
console.log(`\nFEATURES ALL PASS (${results.length})`)