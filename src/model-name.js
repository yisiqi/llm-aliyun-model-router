/**
 * Derive a human-readable display name from a model id.
 *
 * The router's catalog ids look like `qwen/deepseek-v4.1-flash-1214`,
 * `qwen/MiniMax/MiniMax-M2.7/v1` or `qwen/glm-5.3/v1`. A model's display
 * name is the model id's own (last) path segment: the path in front of it is
 * a provider/vendor prefix, and a trailing `/v1`..`/vN` is a version. The
 * remaining part has each `-`-separated word capitalized and the hyphens
 * replaced with single spaces, e.g. `qwen/deepseek-v4.1-flash-1214` ->
 * `DeepSeek V4.1 Flash 1214`.
 *
 * Brand names whose conventional spelling has more than one capital letter
 * are corrected: `DeepSeek`, `MiniMax`, `GPT`, `GLM`, `Qwen`, `Kimi`,
 * `Claude`, `Gemini`, `Llama`, `Grok`, ... (`qwen/glm-5.3/v1` -> `GLM 5.3`,
 * `qwen/gpt-4o-mini/v1` -> `GPT 4o Mini`). A brand prefix also applies when a
 * size/version follows directly, as in `qwen3.8-max` -> `Qwen3.8 Max`.
 *
 * An explicit display name is never rewritten; see {@link displayNameOfModel}.
 */

/**
 * Well-known brand spellings. Keys are lower case; values are the
 * conventional casing. Longest keys first so a longer brand wins over a
 * shorter one that happens to be its prefix.
 * @type {readonly (readonly [string, string])[]}
 */
const BRAND_SPELLINGS = Object.freeze([
  ['deepseek', 'DeepSeek'],
  ['minimax', 'MiniMax'],
  ['chatgpt', 'ChatGPT'],
  ['moonshot', 'Moonshot'],
  ['mistral', 'Mistral'],
  ['hunyuan', 'Hunyuan'],
  ['openai', 'OpenAI'],
  ['gemini', 'Gemini'],
  ['claude', 'Claude'],
  ['doubao', 'Doubao'],
  ['llama', 'Llama'],
  ['qwen', 'Qwen'],
  ['kimi', 'Kimi'],
  ['grok', 'Grok'],
  ['ernie', 'ERNIE'],
  ['gpt', 'GPT'],
  ['glm', 'GLM'],
].sort(([a], [b]) => b.length - a.length))

/**
 * Capitalize one hyphen-separated word, correcting a known brand spelling
 * (including when a version/size follows the brand without a hyphen).
 * @param {string} word the token between hyphens
 * @returns {string} the display spelling
 */
function spellWord(word) {
  const lower = word.toLowerCase()
  for (const [brand, spelled] of BRAND_SPELLINGS) {
    if (lower.startsWith(brand)) return spelled + word.slice(brand.length)
  }
  return word.charAt(0).toUpperCase() + word.slice(1)
}

/**
 * Turn a raw model id into the generated display name.
 *
 * @param {unknown} id model id (a raw string is also accepted as a name)
 * @returns {string} display name, or '' for a non-string/blank id
 */
export function modelDisplayName(id) {
  if (typeof id !== 'string') return ''
  const raw = id.trim().replace(/\/+$/, '')
  if (raw.length === 0) return ''
  // Drop a trailing `/vN` version segment, then take the last remaining path
  // segment: earlier segments are provider/vendor path prefixes.
  const unversioned = raw.replace(/\/[vV]\d+(?:\.\d+)*$/, '')
  const slash = unversioned.lastIndexOf('/')
  const base = slash >= 0 ? unversioned.slice(slash + 1) : unversioned
  if (base.length === 0) return ''
  return base
    .split('-')
    .filter(part => part.length > 0)
    .map(spellWord)
    .join(' ')
}

/**
 * A model's display name: its explicit, meaningful `name` when present,
 * otherwise the name generated from its id. A name identical to the id is
 * what discovery/older saves used as a placeholder, so it is regenerated.
 *
 * @param {unknown} id model id
 * @param {unknown} name explicit display name
 * @returns {string} display name
 */
export function displayNameOfModel(id, name) {
  const rawId = typeof id === 'string' ? id.trim() : ''
  if (typeof name === 'string') {
    const explicit = name.trim()
    if (explicit.length > 0 && explicit !== rawId) return name
  }
  return modelDisplayName(id)
}
