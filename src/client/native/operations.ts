/**
 * Wire operations the native Models cards invoke. This mirrors the contract of
 * dsh-client-ui-settings-models/operations.ts with local type definitions, so
 * the copied cards need no Host-only package imports.
 */
export interface LlmDiscoveredModel {
  readonly id: string
  readonly name?: string
  readonly contextWindow?: number
  readonly maxTokens?: number
  readonly inputModalities?: readonly string[]
}

export interface LlmModelDiscoveryRequest {
  provider?: string
  baseURL?: string
  api?: string
  apiKey?: string
}

export interface ModelsOperations {
  storeCredential(ref: string, value: string): Promise<string | undefined>
  removeCredential(ref: string): Promise<string | undefined>
  writeSettings(
    ns: string,
    ops: readonly unknown[],
    expectedRevision: number | undefined,
  ): Promise<
    | { readonly kind: 'written'; readonly view: unknown }
    | { readonly kind: 'conflict'; readonly message: string }
    | { readonly kind: 'refused'; readonly message: string }
  >
  discoverModels(
    settingsNs: string,
    request: LlmModelDiscoveryRequest,
  ): Promise<
    | { readonly kind: 'found'; readonly models: readonly LlmDiscoveredModel[] }
    | { readonly kind: 'refused'; readonly message: string }
  >
}