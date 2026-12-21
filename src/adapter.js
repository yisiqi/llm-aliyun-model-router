/**
 * Dedicated DSH LLM adapter for Alibaba Cloud ModelRouter (OpenAI Responses
 * wire protocol). Images from the session are uploaded to a private OSS bucket
 * and passed to the model as URL references instead of inline base64.
 */
import { createHash } from 'node:crypto'
import { displayNameOfModel, modelDisplayName } from './model-name.js'
import { classifyFailure, errorInfo, isRecord, responseFacts } from './errors.js'
import { DEFAULT_STREAM_IDLE_TIMEOUT_MS, idleWatchdog, timeoutOf } from './watchdog.js'
import { resolveRetryPolicy } from './retry-policy.js'

const USER_AGENT_BASE = 'deepseek-harness/0.3.0-rc.2 (+https://github.com/deepseek-ai/deepseek-harness)'

function userAgent() {
  const suffix = process.env.DSH_USER_AGENT_SUFFIX
  return suffix ? `${USER_AGENT_BASE} ${suffix}` : USER_AGENT_BASE
}

function llmError(message, code, extra = {}) {
  const error = new Error(message)
  error.code = code
  for (const [key, value] of Object.entries(extra)) {
    if (value !== undefined) error[key] = value
  }
  error.failure = { message, code, ...extra }
  return error
}

function textOf(content) {
  return (content ?? [])
    .filter(block => block.type === 'text' && typeof block.text === 'string' && block.text.length > 0)
    .map(block => block.text)
    .join('\n\n')
}

function reasoningTextOf(item) {
  const parts = []
  for (const block of item.content ?? []) {
    if (typeof block.text === 'string') parts.push(block.text)
  }
  for (const block of item.summary ?? []) {
    if (typeof block.text === 'string') parts.push(block.text)
  }
  return parts.join('')
}

function messageTextOf(item) {
  return (item.content ?? [])
    .filter(block => block.type === 'output_text' && typeof block.text === 'string')
    .map(block => block.text)
    .join('')
}

function usageFrom(raw = {}) {
  const input = Number(raw.input_tokens ?? 0)
  const cached = Number(raw.input_tokens_details?.cached_tokens ?? 0)
  const output = Number(raw.output_tokens ?? 0)
  const reasoning = Number(raw.output_tokens_details?.reasoning_tokens ?? 0)
  const usage = {
    inputTokens: Math.max(0, input - cached),
    outputTokens: output,
  }
  if (Number.isFinite(Number(raw.total_tokens))) usage.totalTokens = Number(raw.total_tokens)
  if (cached > 0) usage.cacheReadTokens = cached
  if (reasoning > 0) usage.reasoningTokens = reasoning
  return usage
}

async function* sseEvents(body) {
  const decoder = new TextDecoder()
  let buffer = ''
  let dataLines = []
  const reader = body.getReader()
  try {
    while (true) {
      let read
      try {
        read = await reader.read()
      } catch (error) {
        // A dropped connection mid-stream is a transport failure; classify it
        // so the retry policy can repeat the request.
        throw llmError(`ModelRouter stream read failed: ${error?.message ?? String(error)}`, 'TRANSPORT', { cause: error })
      }
      const { done, value } = read
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      let newline
      while ((newline = buffer.indexOf('\n')) >= 0) {
        let line = buffer.slice(0, newline)
        buffer = buffer.slice(newline + 1)
        if (line.endsWith('\r')) line = line.slice(0, -1)
        if (line === '') {
          if (dataLines.length > 0) {
            const payload = dataLines.join('\n')
            dataLines = []
            if (payload !== '[DONE]') {
              try {
                yield JSON.parse(payload)
              } catch {
                throw llmError('ModelRouter returned a malformed SSE data payload', 'MALFORMED_RESPONSE')
              }
            }
          }
          continue
        }
        if (line.startsWith(':') || line.startsWith('event:')) continue
        if (line.startsWith('data:')) dataLines.push(line.slice(5).trimStart())
      }
    }
    if (buffer.startsWith('data:')) dataLines.push(buffer.slice(5).trimStart())
    if (dataLines.length > 0) {
      const payload = dataLines.join('\n')
      if (payload !== '[DONE]') {
        try {
          yield JSON.parse(payload)
        } catch {
          throw llmError('ModelRouter returned a malformed SSE data payload', 'MALFORMED_RESPONSE')
        }
      }
    }
  } finally {
    try { reader.releaseLock() } catch {}
  }
}

/** Reject completed tool arguments that are not one JSON object. */
function checkToolArguments(name, args) {
  let problem = 'Tool arguments must be a JSON object'
  try {
    const parsed = JSON.parse(args)
    if (isRecord(parsed)) return
  } catch (error) {
    problem = error instanceof Error ? error.message : String(error)
  }
  throw llmError(`Tool call "${name}": ${problem}\n\nReceived arguments:\n${args}`, 'INVALID_TOOL_ARGUMENTS')
}

/** Classify an in-band error envelope with the same rules as an HTTP failure. */
function streamFailure(payload, fallbackMessage) {
  const info = errorInfo(payload, fallbackMessage)
  const code = classifyFailure({ status: info.status, type: info.type, code: info.code, message: info.message })
  return { code, message: info.message }
}

/** The levels a model offers when it declares none: the plugin's long-standing trio. */
function defaultReasoningEfforts() {
  return { low: 'low', high: 'high', max: 'max' }
}

/**
 * Read `reasoningEfforts` in any of its accepted shapes into [level, wire]
 * entries, in stored order.
 * - `{ level: wire }` (the pi-ai/native editor shape, wire may be null for off)
 * - `['low', 'high']` (legacy string array: wire == level)
 * - `false` (reasoning off for this model)
 * - absent (the default trio)
 * @param {unknown} value
 * @returns {[string, string | null][]}
 */
export function reasoningEffortsOf(value) {
  if (value === false) return []
  if (Array.isArray(value)) {
    return value
      .filter(effort => typeof effort === 'string' && effort.length > 0)
      .map(effort => [effort, effort])
  }
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).filter(([, wire]) => typeof wire === 'string' || wire === null)
  }
  return Object.entries(defaultReasoningEfforts())
}

export class AliyunModelRouterAdapter {
  constructor(options) {
    // Keep the options object (not a snapshot): a `config` getter keeps live
    // configuration updates from Settings → Models visible to later requests.
    this.options = options
    this.oss = options.oss
    this.getAttachments = options.getAttachments
    this.resolveCredential = options.resolveCredential
    this.logger = options.logger
    /** Content-addressed uploads already performed by this process. */
    this.uploaded = new Map()
  }

  get provider() {
    return this.options.config.provider
  }

  providerInfo(provider) {
    return { id: provider, name: this.options.config.displayName ?? provider }
  }

  providerRetryPolicy() {
    const config = this.options.config
    // The registry captures this value when a route is registered. A live
    // profile update re-registers the route, so the value must follow config.
    return config.retryPolicy ?? resolveRetryPolicy(undefined, `llm-aliyun-model-router: profile retryPolicy`)
  }

  imageRequestPricing() {
    return undefined
  }

  imageRequestTarget(_provider, _model, image) {
    return {
      width: image.width,
      height: image.height,
      maxImageBytes: image.bytes,
      imageTargetBytes: image.bytes,
    }
  }

  models() {
    return Array.isArray(this.options.config.models) && this.options.config.models.length > 0
      ? this.options.config.models
      : [{
          id: 'qwen/deepseek-v4.1-flash-1214',
          name: modelDisplayName('qwen/deepseek-v4.1-flash-1214'),
          contextWindow: 1000000,
          input: ['text', 'image'],
          reasoningEfforts: defaultReasoningEfforts(),
        }]
  }

  /** Display name for a model: explicit when declared, generated from the id otherwise. */
  displayNameOf(modelId, name) {
    return displayNameOfModel(modelId, name)
  }

  modelOf(model) {
    return this.models().find(candidate => candidate.id === model)
      ?? { id: model, name: displayNameOfModel(model), contextWindow: 1000000, input: ['text', 'image'], reasoningEfforts: defaultReasoningEfforts() }
  }

  /** Wire spelling sent for one reasoning effort id, or undefined to omit the field. */
  reasoningWire(value, effort) {
    const entries = reasoningEffortsOf(value)
    const found = entries.find(([level]) => level === effort)
    if (found === undefined) return effort === 'off' ? undefined : String(effort)
    // Any declared level with a non-empty wire string is sent, including
    // `off: "none"`, which is how an always-thinking model is told to stop.
    return typeof found[1] === 'string' && found[1].length > 0 ? found[1] : undefined
  }

  async listModels(provider) {
    return this.models().map(model => ({
      provider,
      id: model.id,
      name: displayNameOfModel(model.id, model.name),
      inputModalities: [...(model.input ?? ['text', 'image'])],
    }))
  }

  async resolveModel(provider, model) {
    const meta = this.modelOf(model)
    const efforts = reasoningEffortsOf(meta.reasoningEfforts)
    const defaultMaxTokens = meta.maxTokens ?? this.options.config.defaultMaxTokens
    return {
      provider,
      id: model,
      name: displayNameOfModel(meta.id, meta.name),
      inputModalities: [...(meta.input ?? ['text', 'image'])],
      context: { contextWindow: Number(meta.contextWindow ?? 1000000) },
      ...(defaultMaxTokens === undefined ? {} : { defaultMaxTokens }),
      ...efforts.length === 0 ? {} : {
        reasoning: {
          efforts: efforts.map(([effort]) => ({ id: effort, name: effort[0].toUpperCase() + effort.slice(1) })),
          ...(this.options.config.defaultReasoningEffort === undefined
            || !efforts.some(([effort]) => effort === this.options.config.defaultReasoningEffort)
            ? {}
            : { defaultEffort: this.options.config.defaultReasoningEffort }),
        },
      },
    }
  }

  async prepareCall(provider, model, signal) {
    return {
      model: await this.resolveModel(provider, model, signal),
      stream: options => this.stream(options),
    }
  }

  async imageUrl(block, signal) {
    if (block.offloaded) return null
    const attachments = this.getAttachments()
    if (attachments === undefined) {
      throw llmError('attachment service is unavailable for image input', 'UNSUPPORTED_CONTENT')
    }
    const ref = block.attachment
    const target = {
      width: ref.width,
      height: ref.height,
      maxImageBytes: ref.bytes,
      imageTargetBytes: ref.bytes,
    }
    let version
    if (typeof attachments.readImageRequest === 'function') {
      version = await attachments.readImageRequest(ref, target, signal)
    } else {
      const stored = await attachments.readImage(ref, signal)
      version = { data: stored.data, mediaType: stored.ref?.mediaType ?? ref.mediaType }
    }
    const data = Buffer.from(version.data)
    const mediaType = version.mediaType ?? ref.mediaType ?? 'image/png'
    // Independent attachment storage is opt-in per provider profile. With it
    // disabled, send an inline base64 data URL: no OSS client call, no
    // credential lookup and no upload cache. This is the default for a newly
    // added provider.
    if (this.options.config.oss?.enabled === false) {
      return `data:${mediaType};base64,${data.toString('base64')}`
    }
    const digest = createHash('sha256').update(data).digest('hex')
    // Bucket, endpoint and prefix belong in the cache identity: changing any
    // of them must trigger a fresh upload into the new location. The TTL and
    // credentials are applied when presigning, so they need not be part of it.
    const oss = this.options.config.oss
    const cacheKey = `${oss.bucket}\u0000${oss.endpoint}\u0000${oss.keyPrefix}\u0000${digest}:${mediaType}`
    let uploaded = this.uploaded.get(cacheKey)
    if (uploaded === undefined) {
      const key = this.oss.objectKey(data, mediaType)
      try {
        await this.oss.upload(key, data, mediaType)
      } catch (error) {
        this.logger?.warn?.(`llm-aliyun-model-router: OSS upload failed: ${error.message}`)
        throw llmError(`OSS attachment upload failed: ${error.message}`, 'FILES_API', {
          ...(error.status === undefined ? {} : { status: error.status }),
        })
      }
      uploaded = { key, mediaType }
      this.uploaded.set(cacheKey, uploaded)
    }
    return this.oss.presignGetUrl(uploaded.key, this.options.config.oss.urlTtlSeconds)
  }

  async convertContent(blocks, signal) {
    const out = []
    for (const block of blocks ?? []) {
      if (block.type === 'text') {
        if (typeof block.text === 'string' && block.text.length > 0) {
          out.push({ type: 'input_text', text: block.text })
        }
      } else if (block.type === 'image') {
        if (block.offloaded) {
          out.push({ type: 'input_text', text: '[image omitted from this request]' })
          continue
        }
        const url = await this.imageUrl(block, signal)
        if (url !== null) out.push({ type: 'input_image', image_url: url, detail: 'auto' })
      } else if (block.type === 'file') {
        const name = block.attachment?.name ?? 'attachment'
        const bytes = block.attachment?.bytes ?? 0
        out.push({ type: 'input_text', text: `[file attachment: ${name} (${bytes} bytes)]` })
      }
    }
    return out
  }

  async buildInput(options) {
    const input = []
    const instructionParts = []
    if (typeof options.system === 'string' && options.system.length > 0) instructionParts.push(options.system)
    let seenNonSystem = false
    for (const message of options.messages ?? []) {
      if (message.role === 'system') {
        const text = textOf(message.content)
        if (text.length === 0) continue
        if (!seenNonSystem) {
          instructionParts.push(text)
        } else {
          input.push({
            role: 'user',
            content: [{ type: 'input_text', text: `<system-reminder>\n${text.replaceAll('</system-reminder>', '<\\/system-reminder>')}\n</system-reminder>` }],
          })
        }
        continue
      }
      seenNonSystem = true
      if (message.role === 'developer') {
        const text = textOf(message.content)
        if (text.length > 0) {
          input.push({
            role: 'user',
            content: [{ type: 'input_text', text: `<system-reminder>\n${text}\n</system-reminder>` }],
          })
        }
        continue
      }
      if (message.role === 'user') {
        const content = await this.convertContent(message.content, options.signal)
        if (content.length > 0) input.push({ role: 'user', content })
        continue
      }
      if (message.role === 'assistant') {
        for (const block of message.content ?? []) {
          if (block.type === 'text' && typeof block.text === 'string' && block.text.length > 0) {
            input.push({
              type: 'message',
              role: 'assistant',
              status: 'completed',
              content: [{ type: 'output_text', text: block.text, annotations: [] }],
            })
          } else if (block.type === 'tool-call') {
            input.push({
              type: 'function_call',
              call_id: String(block.id),
              name: block.name,
              arguments: block.arguments || '{}',
              status: 'completed',
            })
          }
        }
        continue
      }
      if (message.role === 'tool') {
        const content = await this.convertContent(message.content, options.signal)
        let output
        if (content.some(part => part.type === 'input_image')) {
          output = content
        } else {
          output = content.map(part => part.text ?? '').join('\n')
          if (output.length === 0) output = '(no output)'
          if (message.isError) output = `[tool error]\n${output}`
        }
        input.push({ type: 'function_call_output', call_id: String(message.toolCallId), output })
      }
    }
    return { input, instructions: instructionParts.filter(part => part.length > 0).join('\n\n') }
  }

  async *stream(options) {
    const provider = options.provider
    if (provider !== this.options.config.provider) {
      throw llmError(`llm-aliyun-model-router does not own provider "${provider}"`, 'NO_ADAPTER')
    }
    let apiKey
    try {
      apiKey = await this.resolveCredential(this.options.config.apiKeyEnv)
    } catch (error) {
      throw llmError(`failed to resolve ${this.options.config.apiKeyEnv}: ${error.message}`, 'MISSING_CREDENTIAL')
    }
    if (!apiKey) {
      throw llmError(`llm-aliyun-model-router: no credential found for ${this.options.config.apiKeyEnv}`, 'MISSING_CREDENTIAL')
    }
    const { input, instructions } = await this.buildInput(options)
    const model = this.modelOf(options.model)
    const reasoningEffort = options.reasoningEffort ?? this.options.config.defaultReasoningEffort
    // The selected level is an id; the profile's reasoningEfforts maps it to
    // the wire spelling (a plain string array keeps id == spelling). A model
    // that declares `reasoningEfforts: false` never receives reasoning, even
    // when the profile has a default level.
    const reasoningWire = model.reasoningEfforts === false || reasoningEffort === undefined
      ? undefined
      : this.reasoningWire(model.reasoningEfforts, reasoningEffort)
    const tools = (options.tools ?? []).map(tool => ({
      type: 'function',
      name: tool.name,
      description: tool.description ?? '',
      parameters: tool.parameters ?? { type: 'object', properties: {} },
    }))
    const payload = {
      model: options.model,
      input,
      stream: true,
      store: false,
      ...(instructions.length > 0 ? { instructions } : {}),
      ...(tools.length > 0 ? { tools, tool_choice: 'auto', parallel_tool_calls: true } : {}),
      ...(reasoningWire === undefined ? {} : { reasoning: { effort: reasoningWire } }),
      ...(options.maxTokens === undefined ? {} : { max_output_tokens: options.maxTokens }),
      ...(options.temperature === undefined ? {} : { temperature: options.temperature }),
    }
    const url = `${String(this.options.config.baseURL).replace(/\/+$/, '')}/responses`
    const streamIdleTimeoutMs = this.options.config.streamIdleTimeoutMs ?? DEFAULT_STREAM_IDLE_TIMEOUT_MS
    const consumer = new AbortController()
    const upstream = options.signal === undefined
      ? consumer.signal
      : AbortSignal.any([options.signal, consumer.signal])
    // The deadline covers one outstanding provider demand (the fetch or one
    // SSE read), so a stalled stream becomes a retryable TIMEOUT.
    const watchdog = idleWatchdog(upstream, streamIdleTimeoutMs, 'LLM_STREAM_IDLE_TIMEOUT')

    try {
      let response
      try {
        response = await watchdog.next({
          next: async () => ({
            done: false,
            value: await fetch(url, {
              method: 'POST',
              headers: {
                authorization: `Bearer ${apiKey}`,
                'content-type': 'application/json',
                accept: 'text/event-stream',
                'user-agent': userAgent(),
              },
              body: JSON.stringify(payload),
              signal: watchdog.signal,
            }),
          }),
        }).then(step => step.value)
      } catch (error) {
        if (timeoutOf(watchdog.signal, 'LLM_STREAM_IDLE_TIMEOUT') !== undefined) throw error
        if (options.signal?.aborted) throw llmError('ModelRouter request aborted', 'ABORTED', { cause: error })
        throw llmError(`ModelRouter transport error: ${error.message}`, 'TRANSPORT', { cause: error })
      }
      if (!response.ok) {
        let text = ''
        try {
          text = await watchdog.next({
            next: async () => ({ done: false, value: await response.text() }),
          }).then(step => step.value)
        } catch (error) {
          if (timeoutOf(watchdog.signal, 'LLM_STREAM_IDLE_TIMEOUT') !== undefined || options.signal?.aborted) throw error
        }
        let parsed
        try { parsed = JSON.parse(text) } catch {}
        const info = errorInfo(parsed ?? text, text || `HTTP ${response.status}`)
        const code = classifyFailure({
          status: response.status,
          type: info.type,
          code: info.code,
          message: info.message,
        })
        throw llmError(`ModelRouter HTTP ${response.status}: ${String(info.message).slice(0, 800)}`, code, {
          status: response.status,
          ...responseFacts(response.headers),
        })
      }
      if (response.body === null) throw llmError('ModelRouter returned an empty response body', 'MALFORMED_RESPONSE')

      const consume = async function* () {
        const states = new Map()
        let nextIndex = 0
        let toolCallEmitted = false
        let finished = false
        let contentBlocks = 0

        const start = function* (state) {
          if (state.started) return
          state.started = true
          state.index = nextIndex++
          yield { type: 'block-start', index: state.index, blockType: state.kind }
        }

        for await (const event of sseEvents(response.body)) {
          if (finished) break
          const type = event.type
          if (type === 'response.output_item.added') {
            const item = event.item ?? {}
            const state = { kind: item.type === 'function_call' ? 'tool-call' : item.type === 'reasoning' ? 'reasoning' : 'text', started: false, text: '', args: '', callId: item.call_id ?? item.id, name: item.name ?? '' }
            states.set(event.output_index, state)
            if (item.type === 'function_call') {
              yield* start(state)
              yield { type: 'tool-call-delta', index: state.index, id: state.callId, name: state.name, argumentsDelta: '' }
            }
          } else if (type === 'response.reasoning_text.delta' || type === 'response.reasoning_summary_text.delta') {
            const delta = typeof event.delta === 'string' ? event.delta : ''
            let state = states.get(event.output_index)
            if (state === undefined) {
              state = { kind: 'reasoning', started: false, text: '', args: '', callId: '', name: '' }
              states.set(event.output_index, state)
            }
            if (delta.length === 0) continue
            if (!state.started) yield* start(state)
            state.text += delta
            yield { type: 'reasoning-delta', index: state.index, text: delta }
          } else if (type === 'response.output_text.delta') {
            const delta = typeof event.delta === 'string' ? event.delta : ''
            let state = states.get(event.output_index)
            if (state === undefined) {
              state = { kind: 'text', started: false, text: '', args: '', callId: '', name: '' }
              states.set(event.output_index, state)
            }
            if (delta.length === 0) continue
            if (!state.started) yield* start(state)
            state.text += delta
            yield { type: 'text-delta', index: state.index, text: delta }
          } else if (type === 'response.function_call_arguments.delta') {
            const delta = typeof event.delta === 'string' ? event.delta : ''
            let state = states.get(event.output_index)
            if (state === undefined) {
              state = { kind: 'tool-call', started: false, text: '', args: '', callId: event.item_id ?? '', name: '' }
              states.set(event.output_index, state)
            }
            if (!state.started) yield* start(state)
            if (delta.length === 0) continue
            state.args += delta
            yield { type: 'tool-call-delta', index: state.index, id: state.callId, ...(state.name ? { name: state.name } : {}), argumentsDelta: delta }
          } else if (type === 'response.output_item.done') {
            const item = event.item ?? {}
            let state = states.get(event.output_index)
            if (item.type === 'reasoning') {
              const text = reasoningTextOf(item)
              if (state === undefined && text.length === 0) continue
              if (state === undefined) {
                state = { kind: 'reasoning', started: false, text, args: '', callId: '', name: '' }
                states.set(event.output_index, state)
              }
              if (state.text.length === 0 && text.length > 0) {
                state.text = text
                if (!state.started) yield* start(state)
                yield { type: 'reasoning-delta', index: state.index, text }
              } else if (!state.started) {
                yield* start(state)
              }
              if (!state.ended && state.text.length > 0) {
                state.ended = true
                contentBlocks++
                yield { type: 'block-end', index: state.index, block: { type: 'reasoning', text: state.text } }
              }
            } else if (item.type === 'message') {
              const text = state?.text || messageTextOf(item)
              if (state === undefined && text.length === 0) continue
              if (state === undefined) {
                state = { kind: 'text', started: false, text, args: '', callId: '', name: '' }
                states.set(event.output_index, state)
              }
              if (!state.started) {
                if (text.length === 0) continue
                yield* start(state)
              }
              const finalText = state.text || text
              if (state.text.length === 0 && text.length > 0) {
                state.text = text
                yield { type: 'text-delta', index: state.index, text }
              }
              if (!state.ended) {
                state.ended = true
                contentBlocks++
                yield { type: 'block-end', index: state.index, block: { type: 'text', text: finalText } }
              }
            } else if (item.type === 'function_call') {
              if (state === undefined) {
                state = { kind: 'tool-call', started: false, text: '', args: '', callId: item.call_id ?? item.id, name: item.name ?? '' }
                states.set(event.output_index, state)
              }
              if (!state.started) yield* start(state)
              state.callId = state.callId || item.call_id || item.id
              state.name = state.name || item.name || ''
              const finalArgs = typeof item.arguments === 'string' && item.arguments.length > 0 ? item.arguments : (state.args || '{}')
              if (state.args.length === 0 && finalArgs !== '{}') {
                state.args = finalArgs
                yield { type: 'tool-call-delta', index: state.index, id: state.callId, ...(state.name ? { name: state.name } : {}), argumentsDelta: finalArgs }
              }
              // The block closes at the terminal event: tool arguments are
              // validated first, so invalid JSON never looks complete.
            }
          } else if (type === 'response.completed' || type === 'response.incomplete') {
            const resp = event.response ?? {}
            if (resp.status === 'failed' || resp.error) {
              const failure = streamFailure(resp.error ?? { message: 'unknown error' }, 'ModelRouter response failed')
              throw llmError(`ModelRouter response failed: ${failure.message}`, failure.code)
            }
            const incomplete = type === 'response.incomplete' || resp.status === 'incomplete'
            const reason = incomplete
              ? resp.incomplete_details?.reason === 'max_output_tokens' ? { kind: 'max-tokens' } : { kind: 'stop' }
              : undefined
            // A length-limited answer keeps its partial tool JSON; every other
            // terminal answer must carry one JSON object per tool call.
            let invalidArguments
            for (const state of states.values()) {
              if (!state.started || state.ended) continue
              if (state.kind === 'reasoning' && state.text.length > 0) {
                state.ended = true
                contentBlocks++
                yield { type: 'block-end', index: state.index, block: { type: 'reasoning', text: state.text } }
              } else if (state.kind === 'text' && state.text.length > 0) {
                state.ended = true
                contentBlocks++
                yield { type: 'block-end', index: state.index, block: { type: 'text', text: state.text } }
              } else if (state.kind === 'tool-call') {
                const finalArgs = state.args || '{}'
                if (reason?.kind !== 'max-tokens') {
                  try {
                    checkToolArguments(state.name, finalArgs)
                  } catch (error) {
                    invalidArguments ??= error
                    state.ended = true
                    continue
                  }
                }
                state.ended = true
                toolCallEmitted = true
                contentBlocks++
                yield { type: 'block-end', index: state.index, block: { type: 'tool-call', id: state.callId, name: state.name, arguments: finalArgs } }
              }
            }
            if (invalidArguments !== undefined) throw invalidArguments
            if (resp.usage) yield { type: 'usage', usage: usageFrom(resp.usage) }
            if (!incomplete && contentBlocks === 0) {
              throw llmError('ModelRouter completed response with no content', 'EMPTY_RESPONSE')
            }
            yield { type: 'finish', reason: reason ?? (toolCallEmitted ? { kind: 'tool-calls' } : { kind: 'stop' }) }
            finished = true
          } else if (type === 'response.failed') {
            const resp = event.response ?? {}
            const failure = streamFailure(resp.error ?? { message: 'unknown error' }, 'ModelRouter response failed')
            throw llmError(`ModelRouter response failed: ${failure.message}`, failure.code)
          } else if (type === 'error') {
            const failure = streamFailure(event.error ?? event, 'ModelRouter stream error')
            throw llmError(`ModelRouter stream error: ${failure.message}`, failure.code)
          }
        }
        if (!finished) {
          throw llmError('ModelRouter stream ended before a terminal response event', 'STREAM_CLOSED')
        }
      }

      const iterator = consume()[Symbol.asyncIterator]()
      let exhausted = false
      try {
        while (true) {
          const step = await watchdog.next(iterator)
          if (step.done) {
            exhausted = true
            break
          }
          yield step.value
        }
      } finally {
        if (!exhausted) {
          consumer.abort('ModelRouter stream consumer stopped')
          // A demand the deadline abandoned can stay pending forever; the
          // abort owns termination and this return must not be awaited.
          void iterator.return(undefined).catch(() => {})
        }
      }
    } catch (error) {
      if (timeoutOf(watchdog.signal, 'LLM_STREAM_IDLE_TIMEOUT') !== undefined) {
        throw llmError(`ModelRouter stream idle timeout after ${streamIdleTimeoutMs}ms`, 'TIMEOUT', { cause: error })
      }
      if (options.signal?.aborted) {
        throw llmError('ModelRouter request aborted', 'ABORTED', { cause: error })
      }
      if (error !== null && typeof error === 'object' && error.failure !== undefined) throw error
      throw llmError(`ModelRouter transport error: ${error?.message ?? String(error)}`, 'TRANSPORT', { cause: error })
    } finally {
      watchdog.dispose()
      consumer.abort('ModelRouter stream consumer stopped')
    }
  }
}
