/**
 * Browser half of the Aliyun Model Router provider settings.
 *
 * The stock Models page only knows editors for its own two adapter families, so
 * this card edits the `profile` itself. Its building blocks are the stock Models
 * editors copied into ./native without behaviour changes: ModelListEditor
 * (fetch + picker), ApiKeyInput, FoldSection, EditorFooter and the same CSS
 * module. Only the profile-specific fields (API protocol, URL, OSS) are ours.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Switch } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { ApiKeyInput } from './native/ApiKeyInput.tsx'
import { EditorFooter } from './native/EditorFooter.tsx'
import { FoldSection } from './native/FoldSection.tsx'
import { displayNameOfModel } from '../model-name.js'
import { ModelListEditor } from './native/ModelListEditor.tsx'
import type { ModelDraft } from './native/ModelListEditor.tsx'
import { apiKeyFailure } from './native/apiKey.ts'
import { useInvalidFocus } from './native/useInvalidFocus.ts'
import { validateDeepSeekModels } from './native/DeepSeekModelsEditor.tsx'
import { validateReasoningEfforts } from './native/ModelReasoningEfforts.tsx'
import { RetryPolicyEditor, retryPolicyDefaults, retryPolicyFailure } from './native/RetryPolicyEditor.tsx'
import { createSettingsSchemaOperations } from './native/schema-operations.ts'
import type { SettingsSchemaOperations } from './native/schema-operations.ts'
import { en, zh, ja, es, fr, de, ru, pt } from './native/locales.ts'
import type { ModelsKey } from './native/locales.ts'
import modelsStyles from './native/ModelsSection.module.css'
import styles from './aliyun-models.module.css'
import type { ModelsOperations } from './native/operations.ts'
import { createModelsOperations } from './operations.ts'
import { EXTRA } from './router-copy.ts'

/** Plugin entry id == settings namespace == provider-card slot key. */
const NS = 'llm-aliyun-model-router'
/** Locale namespace owned by this plugin; distinct from the stock settings.models one. */
const LOCALE_NS = 'llm-aliyun-model-router'
const ROUTE = 'aliyun-model-router'
const DEFAULT_BASE_URL = 'https://model-router.edu-aliyun.com/v1'
const DEFAULT_DISPLAY_NAME = '阿里云 Model Router'
const DEFAULT_API_KEY_REF = 'ALIYUN_MODEL_ROUTER_API_KEY'
const DEFAULT_OSS_ID_REF = 'ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_ID'
const DEFAULT_OSS_SECRET_REF = 'ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_SECRET'
const OPENAI_RESPONSES = 'openai-responses'
const DEFAULT_OSS_BUCKET = 'model-router'
const DEFAULT_OSS_ENDPOINT = 'oss-cn-beijing.aliyuncs.com'
const DEFAULT_OSS_PREFIX = 'dsh/'
const DEFAULT_OSS_TTL = 300
/** Levels the reasoning editor offers, in escalation order (the same set DSH's pi-ai routes use). */
const REASONING_LEVELS = ['off', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'] as const
const DEFAULT_REASONING_EFFORTS: Readonly<Record<string, string>> = { low: 'low', high: 'high', max: 'max' }

type JsonRecord = Record<string, unknown>

interface FormSnapshot {
  status?: 'loading' | 'ready' | 'unavailable'
  value?: { profile?: unknown } | undefined
  writable?: boolean
}

interface ConfigFormLike {
  getSnapshot(): FormSnapshot
  subscribe(listener: () => void): () => void
  mutate(ops: readonly JsonRecord[]): Promise<boolean>
}

interface CredentialInfo {
  configured?: boolean
  source?: string
  writable?: boolean
  masked?: string
}

type CredentialMap = Record<string, CredentialInfo>

interface CredentialsLike {
  describe(refs: string[]): Promise<{ ok?: boolean; value?: CredentialMap }>
}

interface LocaleLike {
  register(ns: string, dicts: Record<string, Record<string, string>>): () => void
  bind(ns: string): (key: string, params?: Record<string, unknown>) => string
  subscribe(listener: () => void): () => void
  getLocale(): { active: string; revision: number }
}

export interface RouterServices {
  form: ConfigFormLike
  operations: ModelsOperations
  credentials: CredentialsLike
  locale: LocaleLike
  t: (key: string, params?: Record<string, unknown>) => string
  tModel: (key: ModelsKey) => string
  schema: SettingsSchemaOperations
  /** Shared Host `settings.describe` mirror, which carries the namespace schema envelope. */
  describe: () => DescribeFace
}

interface DescribeSnapshot {
  status?: string
  view?: { namespaces?: readonly JsonRecord[] }
}

interface DescribeFace {
  getSnapshot(): DescribeSnapshot
  subscribe(listener: () => void): () => void
  ensure?(): Promise<void>
}

const isRecord = (value: unknown): value is JsonRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T

const textOf = (value: unknown, fallback: string): string =>
  typeof value === 'string' && value.trim().length > 0 ? value : fallback

/**
 * Read a model's `reasoningEfforts` for the stock reasoning editor, which
 * works with a level -> wire-spelling map. Older plugin versions stored a
 * string array (`['low','high','max']`); that is an id == spelling map.
 * A missing declaration takes the plugin default trio, and `false`/an empty
 * list means reasoning is disabled for the model.
 */
function normalizeReasoningEfforts(value: unknown): unknown {
  if (value === false) return false
  if (Array.isArray(value)) {
    const levels = value.filter((entry): entry is string => typeof entry === 'string' && entry.length > 0)
    if (levels.length === 0) return false
    return Object.fromEntries(levels.map((level) => [level, level]))
  }
  if (isRecord(value)) return clone(value)
  if (value === undefined || value === null) return { ...DEFAULT_REASONING_EFFORTS }
  return value
}

function normalizeModel(model: unknown): JsonRecord {
  if (!isRecord(model)) return {}
  const id = typeof model.id === 'string' ? model.id.trim() : ''
  const currentName = typeof model.name === 'string' ? model.name.trim() : ''
  // A missing name, or a legacy name that merely repeats the raw id, is
  // replaced by the generated display name. Any name the user typed stays.
  const name = id.length === 0 || (currentName.length > 0 && currentName !== id)
    ? model.name
    : displayNameOfModel(id, undefined)
  const normalized = { ...clone(model), reasoningEfforts: normalizeReasoningEfforts(model.reasoningEfforts) }
  if (name !== undefined && name !== normalized.name) normalized.name = name
  return normalized
}

/** The editable draft. Fields this card does not edit stay untouched; known legacy shapes are normalized. */
function draftFrom(profile: unknown): JsonRecord {
  if (!isRecord(profile)) {
    return {
      displayName: DEFAULT_DISPLAY_NAME,
      baseURL: DEFAULT_BASE_URL,
      api: OPENAI_RESPONSES,
      apiKeyEnv: DEFAULT_API_KEY_REF,
      models: [],
      oss: {
        enabled: false,
        bucket: DEFAULT_OSS_BUCKET,
        endpoint: DEFAULT_OSS_ENDPOINT,
        keyPrefix: DEFAULT_OSS_PREFIX,
        urlTtlSeconds: DEFAULT_OSS_TTL,
        accessKeyIdEnv: DEFAULT_OSS_ID_REF,
        accessKeySecretEnv: DEFAULT_OSS_SECRET_REF,
      },
    }
  }
  const oss = isRecord(profile.oss) ? profile.oss : {}
  const ttl = Number(oss.urlTtlSeconds)
  return {
    ...clone(profile),
    displayName: textOf(profile.displayName, DEFAULT_DISPLAY_NAME),
    baseURL: textOf(profile.baseURL, DEFAULT_BASE_URL),
    api: typeof profile.api === 'string' ? profile.api : OPENAI_RESPONSES,
    apiKeyEnv: textOf(profile.apiKeyEnv, DEFAULT_API_KEY_REF),
    models: Array.isArray(profile.models) ? (profile.models as unknown[]).map(normalizeModel) : [],
    oss: {
      ...clone(oss),
      enabled: oss.enabled === true,
      bucket: textOf(oss.bucket, DEFAULT_OSS_BUCKET),
      endpoint: textOf(oss.endpoint, DEFAULT_OSS_ENDPOINT),
      keyPrefix: typeof oss.keyPrefix === 'string' ? oss.keyPrefix : DEFAULT_OSS_PREFIX,
      urlTtlSeconds: Number.isFinite(ttl) && ttl > 0 ? ttl : DEFAULT_OSS_TTL,
      accessKeyIdEnv: textOf(oss.accessKeyIdEnv, DEFAULT_OSS_ID_REF),
      accessKeySecretEnv: textOf(oss.accessKeySecretEnv, DEFAULT_OSS_SECRET_REF),
    },
  }
}

function normalizeBaseURL(input: unknown): string {
  return String(input ?? '').trim().replace(/\/+$/, '')
}

function validBaseURL(input: string): boolean {
  try {
    const url = new URL(input)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function normalizeEndpoint(input: unknown): string {
  return String(input ?? '').trim().replace(/^https?:\/\//, '').replace(/\/+$/, '')
}

/** Re-render when the active language (or the dictionary revision) changes. */
function useLocaleRevision(locale: LocaleLike): void {
  const [, force] = useState(0)
  useEffect(() => locale.subscribe(() => { force((n) => n + 1) }), [locale])
}

interface ProviderProps {
  provider?: { provider?: string; settingsNs?: string }
  keyConfigured?: boolean
}

/**
 * One provider card, rendered inside the stock Models page's keyed
 * `settings.models.provider-card` slot and keyed by the settings namespace.
 */
function RouterCard(props: ProviderProps, services: RouterServices) {
  const { form, operations, credentials, locale, t, tModel } = services
  useLocaleRevision(locale)
  const provider = props.provider
  const [snap, setSnap] = useState<FormSnapshot>(() => form.getSnapshot())
  useEffect(() => {
    const read = (): void => { setSnap(form.getSnapshot()) }
    read()
    return form.subscribe(read)
  }, [form])

  // The namespace schema (rehydrated from settings.describe) drives the retry
  // policy editor exactly as it does on the stock Models page. The mirror is
  // shared with the form, so a write's accepted view replaces this snapshot.
  const [describeSnap, setDescribeSnap] = useState(() => services.describe().getSnapshot())
  useEffect(() => {
    const face = services.describe()
    const read = (): void => { setDescribeSnap(face.getSnapshot()) }
    read()
    void face.ensure?.()
    return face.subscribe(read)
  }, [services])

  const profile = snap.value?.profile
  const profileSig = profile === undefined ? '\u2205' : JSON.stringify(profile)
  const [draft, setDraft] = useState<JsonRecord>(() => draftFrom(snap.value?.profile))
  const lastSig = useRef(profileSig)
  useEffect(() => {
    if (lastSig.current === profileSig) return
    lastSig.current = profileSig
    setDraft(draftFrom(profile))
  }, [profileSig])

  const [keyText, setKeyText] = useState('')
  const [keyRemoval, setKeyRemoval] = useState<string | undefined>(undefined)
  const [keySession, setKeySession] = useState(0)
  const [ossIdText, setOssIdText] = useState('')
  const [ossSecretText, setOssSecretText] = useState('')
  const [cred, setCred] = useState<CredentialMap>({})
  const [described, setDescribed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [listBusy, setListBusy] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [failure, setFailure] = useState<string | undefined>(undefined)
  const [saved, setSaved] = useState(false)
  const [apiError, setApiError] = useState<string | undefined>(undefined)
  const [urlError, setUrlError] = useState<string | undefined>(undefined)
  const [modelsError, setModelsError] = useState<string | undefined>(undefined)
  const [ossFieldsError, setOssFieldsError] = useState<string | undefined>(undefined)
  const [ossCredsError, setOssCredsError] = useState<string | undefined>(undefined)
  const card = useInvalidFocus(attempt)

  // The stock Models slot receives no "this row is open" flag. The row is the
  // closest <li>; the stock section marks it with a `...rowCardOpen` class
  // (and paints the grey editing surface) while its own Edit button is open.
  // Setup cards and the add-provider draft have no such row class and stay
  // visible. Observe the class so Edit / Save / Cancel unfold and fold the
  // card in step with the stock row, without a duplicate open control.
  const [editingRow, setEditingRow] = useState(true)
  useLayoutEffect(() => {
    const node = card.current
    const row = node?.closest('li') ?? null
    if (node === null || row === null) return
    const read = (): void => {
      const names = Array.from(row.classList)
      setEditingRow(names.some(name => name.includes('rowCardOpen') || name.includes('setupCard')))
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(row, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [snap.status])

  // The card stays mounted (hidden) while its row is folded; do not show the
  // previous save's confirmation again when the user reopens the editor.
  useEffect(() => {
    if (!editingRow) setSaved(false)
  }, [editingRow])

  const namespaceView = describeSnap?.view?.namespaces?.find(ns => ns.ns === NS)
  const schemaRoot = useMemo(() => {
    if (namespaceView?.schema === undefined) return undefined
    try { return services.schema.rehydrate(namespaceView.schema) } catch { return undefined }
  }, [namespaceView?.schema, services])
  const retryNode = useMemo(() => {
    if (schemaRoot === undefined) return undefined
    // The namespace schema is this plugin's Config root; `profile` is a union
    // of the profile object and `undefined`, and nodeAtPath does not descend
    // through union branches, so pick the profile object branch first.
    const rootNode = schemaRoot as { dict?: Record<string, unknown> }
    const profileNode = rootNode.dict?.['profile'] as { type?: string; list?: readonly unknown[] } | undefined
    const profileObject = profileNode?.type === 'object'
      ? profileNode
      : profileNode?.type === 'union' ? profileNode.list?.find(branch => (branch as { type?: string })?.type === 'object') : undefined
    return profileObject === undefined
      ? undefined
      : services.schema.nodeAtPath(profileObject, ['retryPolicy'])
  }, [schemaRoot, services])
  const retryDefaults = useMemo(
    () => retryNode === undefined
      ? undefined
      : retryPolicyDefaults(
          services.schema,
          retryNode,
          services.schema.getPath(namespaceView?.base, ['profile', 'retryPolicy']),
        ),
    [retryNode, services, namespaceView?.base],
  )
  const retryFailure = retryNode === undefined || retryDefaults === undefined
    ? undefined
    : retryPolicyFailure(services.schema, retryNode, services.schema.getPath(draft, ['retryPolicy']), retryDefaults, tModel)
  const setRetryPolicy = useCallback((next: Record<string, unknown> | undefined): void => {
    setDraft((prev) => {
      const copy = { ...prev }
      if (next === undefined) delete copy.retryPolicy
      else copy.retryPolicy = next
      return copy
    })
    setSaved(false)
    setFailure(undefined)
  }, [])

  const oss = isRecord(draft.oss) ? draft.oss : {}
  const ossIdRef = textOf(oss.accessKeyIdEnv, DEFAULT_OSS_ID_REF)
  const ossSecretRef = textOf(oss.accessKeySecretEnv, DEFAULT_OSS_SECRET_REF)
  const apiKeyRef = textOf(draft.apiKeyEnv, DEFAULT_API_KEY_REF)
  const describeList = useMemo(() => {
    const names = [
      apiKeyRef, ossIdRef, ossSecretRef,
      DEFAULT_API_KEY_REF, DEFAULT_OSS_ID_REF, DEFAULT_OSS_SECRET_REF,
    ].filter((ref): ref is string => typeof ref === 'string' && ref.length > 0)
    return [...new Set(names)]
  }, [apiKeyRef, ossIdRef, ossSecretRef])

  const describe = useCallback(async (): Promise<void> => {
    try {
      const response = await credentials.describe(describeList)
      if (response?.ok === true && isRecord(response.value)) {
        setCred(response.value)
        setDescribed(true)
        return
      }
      setDescribed(true)
    } catch { /* credential state is an enrichment; keep the last facts */ }
  }, [credentials, describeList])

  useEffect(() => { void describe() }, [describe])

  if (provider?.provider !== ROUTE || provider.settingsNs !== NS) return null
  if (snap.status === 'loading') {
    return <p className={modelsStyles['advancedHint']}>{t('loadingConfiguration')}</p>
  }
  if (snap.status === 'unavailable') {
    return <p className={modelsStyles['advancedHint']}>{t('unavailableConfiguration')}</p>
  }

  const readOnly = snap.writable === false
  const disabled = readOnly || busy
  const models = Array.isArray(draft.models) ? draft.models as ModelDraft[] : []
  const ossEnabled = oss.enabled === true
  const keyValue = keyText.trim()
  const trimmedFailure = keyText.length > 0 ? apiKeyFailure(keyText) : undefined
  const shownKeyError = trimmedFailure === undefined ? undefined : tModel(trimmedFailure)
  const apiKeyInfo = cred[apiKeyRef]
  const savedKey = apiKeyInfo?.configured === true && apiKeyInfo.source === 'file'
  const envKeyDetected = apiKeyInfo?.configured === true && apiKeyInfo.source !== 'file'
  const missingKey = !savedKey && !envKeyDetected
  const protocol = typeof draft.api === 'string' && draft.api.length > 0 ? draft.api : OPENAI_RESPONSES
  const probeBaseURL = normalizeBaseURL(draft.baseURL)
  // The native picker itself reports an empty URL or an endpoint refusal;
  // only a field the card already refuses (or a staged key removal) blocks it.
  const probeBlocked = keyRemoval !== undefined
    ? 'keyRemovePending' as const
    : trimmedFailure
  const probe = {
    settingsNs: NS,
    provider: ROUTE,
    baseURL: probeBaseURL,
    api: protocol,
    ...keyValue.length === 0 ? {} : { apiKey: keyValue },
  }
  const credentialHint = keyText.length > 0
    ? undefined
    : keyRemoval !== undefined
      ? tModel('keyRemovePending')
      : savedKey
        ? undefined
        : envKeyDetected
          ? tModel('keyFallbackDetected').replace('{hint}', () => apiKeyRef)
          : described
            ? tModel('keyFallbackMissing').replace('{hint}', () => apiKeyRef)
            : undefined
  const keyPlaceholder = savedKey
    ? tModel('keyReplacementPlaceholder')
    : envKeyDetected && keyRemoval === undefined
      ? tModel('keyPlaceholderFallback').replace('{hint}', () => apiKeyRef)
      : tModel('keyPlaceholder')
  const keyHintClass = keyRemoval !== undefined || missingKey
    ? 'notice'
    : envKeyDetected ? 'savedNotice' : 'advancedHint'

  const own = (patch: JsonRecord): void => {
    setDraft((prev) => ({ ...prev, ...patch }))
    setSaved(false)
    setFailure(undefined)
  }
  const setOss = (patch: JsonRecord): void => {
    setDraft((prev) => ({ ...prev, oss: { ...(isRecord(prev.oss) ? prev.oss : {}), ...patch } }))
    setSaved(false)
    setFailure(undefined)
  }
  const changeModels = useCallback((next: ModelDraft[]): void => {
    setDraft((prev) => ({ ...prev, models: (next as unknown[]).map(normalizeModel) }))
    setModelsError(undefined)
    setSaved(false)
    setFailure(undefined)
  }, [])
  const clearNotices = (): void => {
    setSaved(false)
    setFailure(undefined)
    setApiError(undefined)
    setUrlError(undefined)
    setModelsError(undefined)
    setOssFieldsError(undefined)
    setOssCredsError(undefined)
  }

  // The stock Models page renders a read-only "unknown layout" editor for
  // this namespace beside our slot. Its only useful control is Cancel, which
  // carries the stock section's own onClose and so folds the row exactly as
  // a built-in provider does. That editor is hidden by CSS while our card is
  // the visible one; a programmatic click still reaches its handler.
  const closeRowEditor = useCallback((): void => {
    const anchor = card.current?.closest('[data-slot="settings.models.provider-card"]')
    const editor = anchor?.nextElementSibling
    if (!(editor instanceof HTMLElement)) return
    const button = editor.querySelector<HTMLButtonElement>('[class*="_editorActions"] button:not(:disabled)')
    button?.click()
  }, [])

  const discard = (): void => {
    if (busy) return
    const current = form.getSnapshot()
    lastSig.current = current.value?.profile === undefined ? '\u2205' : JSON.stringify(current.value?.profile)
    setDraft(draftFrom(current.value?.profile))
    setKeyText('')
    setKeyRemoval(undefined)
    setKeySession((n) => n + 1)
    setOssIdText('')
    setOssSecretText('')
    clearNotices()
    setAttempt(0)
    void describe()
    closeRowEditor()
  }

  const submit = async (): Promise<void> => {
    if (busy || readOnly) return
    clearNotices()

    const baseURL = normalizeBaseURL(draft.baseURL)
    let invalid = false
    let openAdvanced = false

    if (protocol !== OPENAI_RESPONSES) {
      setApiError(t('protocolUnsupported'))
      invalid = true
      openAdvanced = true
    }
    if (!validBaseURL(baseURL)) {
      setUrlError(tModel('customBaseUrlInvalid'))
      invalid = true
      openAdvanced = true
    }
    if (trimmedFailure !== undefined) invalid = true
    if (retryFailure !== undefined) {
      setFailure(tModel('retryPolicy') + ': ' + retryFailure.message)
      invalid = true
      openAdvanced = true
    }
    const modelFailure = validateDeepSeekModels(models)
    if (modelFailure !== undefined) {
      setModelsError(`${tModel('model')} ${String(modelFailure.index + 1)}: ${tModel(modelFailure.key)}`)
      invalid = true
    } else {
      const reasoningFailure = validateReasoningEfforts(models)
      if (reasoningFailure !== undefined) {
        setModelsError(`${tModel('model')} ${String(reasoningFailure.index + 1)}: ${tModel(reasoningFailure.key)}`)
        invalid = true
      }
    }

    const typedId = ossIdText.trim()
    const typedSecret = ossSecretText.trim()
    const ttl = Number(oss.urlTtlSeconds)
    const bucket = typeof oss.bucket === 'string' ? oss.bucket.trim() : ''
    const endpoint = normalizeEndpoint(oss.endpoint)
    const ttlValid = Number.isFinite(ttl) && Number.isInteger(ttl) && ttl > 0
    if (ossEnabled) {
      if (bucket.length === 0 || endpoint.length === 0 || !ttlValid) {
        setOssFieldsError(t('ossNeedsFields'))
        invalid = true
        openAdvanced = true
      }
      if ((typedId.length > 0) !== (typedSecret.length > 0)) {
        setOssCredsError(t('ossPairError'))
        invalid = true
        openAdvanced = true
      } else if (typedId.length === 0) {
        const idOk = cred[ossIdRef]?.configured === true
        const secretOk = cred[ossSecretRef]?.configured === true
        if (!idOk || !secretOk) {
          setOssCredsError(t('ossMissingError'))
          invalid = true
          openAdvanced = true
        }
      }
    }
    if (invalid) {
      setAttempt((n) => n + 1)
      if (openAdvanced) setAdvancedOpen(true)
      return
    }

    const typedKey = keyText.trim()
    const dedicatedWritten = ossEnabled && typedId.length > 0 && typedSecret.length > 0
    const next: JsonRecord = {
      ...draft,
      displayName: textOf(draft.displayName, DEFAULT_DISPLAY_NAME),
      baseURL,
      api: protocol,
      apiKeyEnv: apiKeyRef,
      models,
      oss: {
        ...oss,
        enabled: ossEnabled,
        bucket: bucket.length > 0 ? bucket : DEFAULT_OSS_BUCKET,
        endpoint: endpoint.length > 0 ? endpoint : DEFAULT_OSS_ENDPOINT,
        keyPrefix: typeof oss.keyPrefix === 'string' ? oss.keyPrefix : DEFAULT_OSS_PREFIX,
        urlTtlSeconds: ttlValid ? Math.floor(ttl) : DEFAULT_OSS_TTL,
        accessKeyIdEnv: dedicatedWritten ? DEFAULT_OSS_ID_REF : ossIdRef,
        accessKeySecretEnv: dedicatedWritten ? DEFAULT_OSS_SECRET_REF : ossSecretRef,
      },
    }

    setBusy(true)
    try {
      // Store a newly typed OSS pair under the dedicated references before the
      // settings switch to them, so a refused settings write never leaves the
      // profile pointing at values that were not stored.
      if (dedicatedWritten) {
        const idStored = await operations.storeCredential(DEFAULT_OSS_ID_REF, typedId)
        if (idStored !== undefined) {
          setFailure(t('credentialSaveFailed', { message: idStored }))
          return
        }
        const secretStored = await operations.storeCredential(DEFAULT_OSS_SECRET_REF, typedSecret)
        if (secretStored !== undefined) {
          setFailure(t('credentialSaveFailed', { message: secretStored }))
          return
        }
      }

      const accepted = await form.mutate([{ op: 'set', path: ['profile'], value: next }])
      if (!accepted) {
        setFailure(t('saveRefused'))
        return
      }

      // The profile now points at `apiKeyEnv`; removing its old stored key or
      // storing the newly typed one comes after, as in the stock editor.
      if (keyRemoval !== undefined) {
        const removed = await operations.removeCredential(keyRemoval)
        if (removed !== undefined) {
          setFailure(t('credentialRemoveFailed', { message: removed }))
          return
        }
      }
      if (typedKey.length > 0) {
        const stored = await operations.storeCredential(apiKeyRef, typedKey)
        if (stored !== undefined) {
          setFailure(t('credentialSaveFailed', { message: stored }))
          return
        }
      }

      setDraft(next)
      setKeyText('')
      setKeyRemoval(undefined)
      setKeySession((n) => n + 1)
      setOssIdText('')
      setOssSecretText('')
      setSaved(true)
      setAttempt(0)
      await describe()
      // Saving commits the settings, but the stock `editing` state still holds
      // this row open: it is cleared only by the stock editor's onClose. Use
      // the same hidden Cancel path as discard so a successful save folds the
      // row back, matching the built-in providers.
      closeRowEditor()
    } catch (error) {
      const message = isRecord(error) && typeof error.message === 'string' ? error.message : String(error)
      setFailure(t('saveFailed', { message }))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      ref={card}
      className={`${modelsStyles['editor']} ${styles['card']}`}
      data-aliyun-model-router-card="true"
      data-footer-note={failure !== undefined || undefined}
      hidden={!editingRow}
    >
      <div className={modelsStyles['field']}>
        <span className={modelsStyles['fieldLabel']}>{tModel('keyInput')}</span>
        <ApiKeyInput
          key={keySession}
          t={tModel}
          value={keyText}
          saved={savedKey && keyRemoval === undefined
            ? {
                masked: apiKeyInfo?.masked,
                ...apiKeyInfo?.writable === true
                  ? { clear: () => {
                      setKeyRemoval(apiKeyRef)
                      setKeyText('')
                      setSaved(false)
                      setFailure(undefined)
                    } }
                  : {},
              }
            : undefined}
          placeholder={keyPlaceholder}
          aria-label={tModel('keyInput')}
          invalid={shownKeyError !== undefined}
          disabled={disabled}
          onChange={(event) => {
            setKeyText(event.target.value)
            if (event.target.value.length > 0) setKeyRemoval(undefined)
            setSaved(false)
            setFailure(undefined)
          }}
        />
        {credentialHint === undefined
          ? null
          : <p className={modelsStyles[keyHintClass]}>{credentialHint}</p>}
        {shownKeyError === undefined ? null : <p className={modelsStyles['error']}>{shownKeyError}</p>}
      </div>

      <ModelListEditor
        models={models}
        onChange={changeModels}
        attempt={attempt}
        listFailure={modelsError}
        probe={probe}
        probeBlocked={probeBlocked}
        operations={operations}
        t={tModel}
        disabled={disabled}
        onBusyChange={setListBusy}
        defaultInput={['text', 'image']}
        reasoningLevels={[...REASONING_LEVELS]}
      />

      <FoldSection title={tModel('customized')} open={advancedOpen} onToggle={setAdvancedOpen}>
        <div className={modelsStyles['fieldPair']}>
          <div className={modelsStyles['field']}>
            <span className={modelsStyles['fieldLabel']}>{tModel('customApi')}</span>
            <select
              className={`${modelsStyles['input']} ${modelsStyles['selectInput']}`}
              value={protocol}
              aria-label={tModel('customApi')}
              aria-invalid={apiError !== undefined || undefined}
              disabled={disabled}
              onChange={(event) => { own({ api: event.target.value }); setApiError(undefined) }}
            >
              {protocol !== OPENAI_RESPONSES
                ? <option value={protocol} disabled>{protocol}</option>
                : null}
              <option value={OPENAI_RESPONSES}>{tModel('protocolOpenAiResponses')}</option>
            </select>
            {apiError === undefined ? null : <p className={modelsStyles['error']}>{apiError}</p>}
          </div>
          <div className={modelsStyles['field']}>
            <span className={modelsStyles['fieldLabel']}>{tModel('baseUrl')}</span>
            <input
              className={modelsStyles['input']}
              type="text"
              value={typeof draft.baseURL === 'string' ? draft.baseURL : ''}
              placeholder={DEFAULT_BASE_URL}
              aria-label={tModel('baseUrl')}
              aria-invalid={urlError !== undefined || undefined}
              disabled={disabled}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              onChange={(event) => { own({ baseURL: event.target.value }); setUrlError(undefined) }}
            />
            {urlError === undefined ? null : <p className={modelsStyles['error']}>{urlError}</p>}
          </div>
        </div>

        {retryDefaults === undefined
          ? null
          : (
            <RetryPolicyEditor
              policy={isRecord(draft.retryPolicy) ? draft.retryPolicy : undefined}
              defaults={retryDefaults}
              failure={retryFailure}
              failureId={`${provider?.provider ?? ROUTE}-retry-failure`}
              t={tModel}
              disabled={disabled}
              onChange={setRetryPolicy}
            />
          )}

        <div className={modelsStyles['field']}>
          <div className={styles['switchRow']}>
            <span className={modelsStyles['fieldLabel']}>{t('ossHeading')}</span>
            <Switch
              checked={ossEnabled}
              label={t('ossEnable')}
              disabled={disabled}
              onChange={(next) => { setOss({ enabled: next }); setOssFieldsError(undefined); setOssCredsError(undefined) }}
            />
          </div>
          <p className={modelsStyles['advancedHint']}>{t('ossDescription')}</p>
        </div>

        {ossEnabled
          ? (
            <>
              <div className={modelsStyles['fieldPair']}>
                <div className={modelsStyles['field']}>
                  <span className={modelsStyles['fieldLabel']}>{t('ossBucket')}</span>
                  <input
                    className={modelsStyles['input']}
                    type="text"
                    value={typeof oss.bucket === 'string' ? oss.bucket : ''}
                    placeholder={DEFAULT_OSS_BUCKET}
                    aria-label={t('ossBucket')}
                    aria-invalid={ossFieldsError !== undefined || undefined}
                    disabled={disabled}
                    spellCheck={false}
                    onChange={(event) => { setOss({ bucket: event.target.value }); setOssFieldsError(undefined) }}
                  />
                </div>
                <div className={modelsStyles['field']}>
                  <span className={modelsStyles['fieldLabel']}>{t('ossEndpoint')}</span>
                  <input
                    className={modelsStyles['input']}
                    type="text"
                    value={typeof oss.endpoint === 'string' ? oss.endpoint : ''}
                    placeholder={DEFAULT_OSS_ENDPOINT}
                    aria-label={t('ossEndpoint')}
                    aria-invalid={ossFieldsError !== undefined || undefined}
                    disabled={disabled}
                    spellCheck={false}
                    onChange={(event) => { setOss({ endpoint: event.target.value }); setOssFieldsError(undefined) }}
                  />
                </div>
              </div>
              <div className={modelsStyles['fieldPair']}>
                <div className={modelsStyles['field']}>
                  <span className={modelsStyles['fieldLabel']}>{t('ossPrefix')}</span>
                  <input
                    className={modelsStyles['input']}
                    type="text"
                    value={typeof oss.keyPrefix === 'string' ? oss.keyPrefix : ''}
                    placeholder={DEFAULT_OSS_PREFIX}
                    aria-label={t('ossPrefix')}
                    disabled={disabled}
                    spellCheck={false}
                    onChange={(event) => { setOss({ keyPrefix: event.target.value }) }}
                  />
                </div>
                <div className={modelsStyles['field']}>
                  <span className={modelsStyles['fieldLabel']}>{t('ossTtl')}</span>
                  <input
                    className={modelsStyles['input']}
                    type="text"
                    inputMode="numeric"
                    value={oss.urlTtlSeconds === undefined ? '' : String(oss.urlTtlSeconds)}
                    placeholder={String(DEFAULT_OSS_TTL)}
                    aria-label={t('ossTtl')}
                    aria-invalid={ossFieldsError !== undefined || undefined}
                    disabled={disabled}
                    onChange={(event) => { setOss({ urlTtlSeconds: event.target.value }); setOssFieldsError(undefined) }}
                  />
                </div>
              </div>
              {ossFieldsError === undefined ? null : <p className={modelsStyles['error']}>{ossFieldsError}</p>}
              <div className={modelsStyles['fieldPair']}>
                <div className={modelsStyles['field']}>
                  <span className={modelsStyles['fieldLabel']}>{t('ossAccessId')}</span>
                  <input
                    className={modelsStyles['input']}
                    type="password"
                    value={ossIdText}
                    placeholder={cred[ossIdRef]?.configured === true ? t('ossSavedKeep') : t('ossAccessIdPlaceholder')}
                    aria-label={t('ossAccessId')}
                    aria-invalid={ossCredsError !== undefined || undefined}
                    disabled={disabled}
                    autoComplete="new-password"
                    spellCheck={false}
                    onChange={(event) => { setOssIdText(event.target.value); setOssCredsError(undefined); setSaved(false) }}
                  />
                </div>
                <div className={modelsStyles['field']}>
                  <span className={modelsStyles['fieldLabel']}>{t('ossAccessSecret')}</span>
                  <input
                    className={modelsStyles['input']}
                    type="password"
                    value={ossSecretText}
                    placeholder={cred[ossSecretRef]?.configured === true ? t('ossSavedKeep') : t('ossAccessSecretPlaceholder')}
                    aria-label={t('ossAccessSecret')}
                    aria-invalid={ossCredsError !== undefined || undefined}
                    disabled={disabled}
                    autoComplete="new-password"
                    spellCheck={false}
                    onChange={(event) => { setOssSecretText(event.target.value); setOssCredsError(undefined); setSaved(false) }}
                  />
                </div>
              </div>
              {ossCredsError === undefined ? null : <p className={modelsStyles['error']}>{ossCredsError}</p>}
              <p className={modelsStyles['advancedHint']}>
                {t('ossCredHint', { id: DEFAULT_OSS_ID_REF, secret: DEFAULT_OSS_SECRET_REF })}
              </p>
            </>
          )
          : null}
      </FoldSection>

      <EditorFooter
        t={tModel}
        busy={busy}
        sticky
        submitDisabled={readOnly || busy || listBusy}
        submitLabelKey="apply"
        submitBusyLabelKey="applying"
        cancelLabelKey="cancel"
        onCancel={discard}
        onSubmit={() => { void submit() }}
      >
        {readOnly ? <p className={modelsStyles['notice']}>{tModel('readOnly')}</p> : null}
        {failure === undefined ? null : <p className={modelsStyles['error']} role="alert">{failure}</p>}
        {saved && failure === undefined ? <p className={modelsStyles['savedNotice']} role="status">{t('saved')}</p> : null}
      </EditorFooter>
    </div>
  )
}

interface ClientContext {
  locale: LocaleLike
  configForms: {
    get(ns: string): ConfigFormLike
    describe(): DescribeFace
    whileServed(ns: string[], register: () => () => void): () => void
  }
  remote: { credentials: CredentialsLike }
  settingsSchema: {
    rehydrate(serialized: unknown): unknown
    validate(schema: unknown, draft: unknown): string | undefined
    nodeAtPath(root: unknown, path: readonly string[]): unknown
    getPath(value: unknown, path: readonly string[]): unknown
    hasPath(value: unknown, path: readonly string[]): boolean
    setPath(root: Record<string, unknown>, path: readonly string[], value: unknown): Record<string, unknown>
    deletePath(root: Record<string, unknown>, path: readonly string[]): Record<string, unknown>
  }
  slots: {
    inject(name: string, register: () => () => void): () => void
    register(def: JsonRecord, component: unknown): () => void
  }
  effect(fn: () => (() => void) | void, label?: string): void
}

export const inject = ['slots', 'locale', 'configForms', 'settingsSchema', 'remote', 'remote.credentials', 'remote.llm', 'remote.settings']

/** Native dictionaries plus this card's own copy, under this plugin's locale namespace. */
const DICTIONARIES: Record<string, Record<string, string>> = {
  zh: { ...zh, ...EXTRA.zh } as Record<string, string>,
  en: { ...en, ...EXTRA.en } as Record<string, string>,
  ja: ja as unknown as Record<string, string>,
  es: es as unknown as Record<string, string>,
  fr: fr as unknown as Record<string, string>,
  de: de as unknown as Record<string, string>,
  ru: ru as unknown as Record<string, string>,
  pt: pt as unknown as Record<string, string>,
}

export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(LOCALE_NS, DICTIONARIES), 'llm-aliyun-model-router: copy dictionaries')
  const t = ctx.locale.bind(LOCALE_NS)
  const form = ctx.configForms.get(NS)
  const operations = createModelsOperations(ctx as never)
  const services: RouterServices = {
    form,
    operations,
    credentials: ctx.remote.credentials,
    locale: ctx.locale,
    t,
    tModel: t as unknown as (key: ModelsKey) => string,
    schema: createSettingsSchemaOperations(ctx.settingsSchema),
    describe: () => ctx.configForms.describe(),
  }
  ctx.effect(() => ctx.configForms.whileServed([NS], () => ctx.slots.inject('settings.models.provider-card', () => ctx.slots.register({
    name: 'settings.models.provider-card',
    key: NS,
  }, (props: ProviderProps) => RouterCard(props, services)))), 'llm-aliyun-model-router: provider settings card')
}