# 关键技术

写给维护者。本文说明插件在不修改 DSH 代码的前提下怎样接入宿主：包结构与加载入口、Host 生命周期、适配器契约、设置卡片如何复用原生组件、OSS 与推理的实现细节，以及测试 / 构建方法。产品层面的约定见 [design.md](./design.md)，需求来源见 [requirements.md](./requirements.md)。

## 1. 包结构与加载入口

```
llm-aliyun-model-router/
├── package.json        # "type": "module"，dsh.bundle.patch + dsh.client.inject
├── index.js            # Host 插件：Config/apply、规范化、模型发现、OssClient 引用
├── client.js           # 构建产物：window.__ModuleLoader__ 加载的浏览器半（勿手改）
├── build.mjs           # esbuild 打包脚本
├── cordis.patch.yml    # bundle 基础层：仅 insert 本插件
├── src/
│   ├── adapter.js      # LLM 适配器：请求构造、SSE → StreamChunk、图片分支
│   ├── model-name.js   # Host 与浏览器共用的显示名纯函数
│   ├── watchdog.js     # 按需计时的流空闲 watchdog
│   ├── errors.js       # 错误分类、Retry-After、requestId
│   ├── retry-policy.js # retryPolicy schema + 本地 resolveRetryPolicy
│   ├── oss.js          # 最小 OSS V1 签名客户端（PUT/DELETE/预签名 GET）
│   └── client/         # 设置卡片源码（见 §6）
├── vendor/             # schemastery / cosmokit（Host 侧 schema）
├── locale/             # zh.json / en.json 插件元数据（标题、描述）
├── test/               # features.mjs（离线）与 run.mjs（真实网络）
├── docs/               # requirements.md / design.md / technical.md
└── README.md
```

- `package.json`：`private: true`；`exports` 暴露 `.`、`./client`、`./locale/*.json`、`./icon`、`./package.json`。`dsh.bundle.patch` 指向 `cordis.patch.yml`；`dsh.client.platform = "web"`，`dsh.client.inject` 声明依赖的客户端插件（locale、ui-primitives、ui-settings、ui-settings-models、api-remotes）。
- `cordis.patch.yml` 只有一行 `insert` 插件行，**绝不能带 `config.profile`**：否则 `profile` 会被默认物化，供应商永远显示已配置且没有删除按钮。
- Host 侧 `index.js` 是 ESM 插件：`export const name = 'llm-aliyun-model-router'`、`export const inject = ['llm']`、`export function apply(ctx, rawConfig)`。它只 `import` 同目录文件和 `vendor/`，不依赖 DSH 内部包（否则从 profile 链接加载时解析不到）。
- 浏览器侧 `client.js` 由 `build.mjs` 用 esbuild 打成原生 client 模块外壳：`window.__ModuleLoader__.load({ id: '@local/llm-aliyun-model-router', factory(require) {...}, meta: () => ({ stylesheets: {...} }) })`。外部依赖只有宿主提供的 `react`、`react/jsx-runtime`、`@deepseek-ai/dsh-client-ui-primitives/client`。
- 本地桌面 profile 里该包是一个 `link:` 依赖（`~/.dsh/profiles/desktop/node_modules/@local/llm-aliyun-model-router → 本目录`），并列入 `package.json` 的 `dsh.profile.bundles`；用户在 **设置 → 模型 → 添加模型提供商** 添加。`locale/zh.json` / `en.json` 的 `meta.title` / `description` 显示在插件列表。当前 `meta.detail` 已移除：DSH 找不到它时 fallback 到包内 `README.md`（插件详情会展示 README；三篇内部文档放在 `docs/`）。

## 2. Host 侧：Config、生命周期、模型发现

### 2.1 配置模型

- `Config = z.object({ profile: z.union([profileSchema, z.const(undefined)]).volatile() })`。`profile` 是**可选**且 volatile 的：未配置时 `.get()` 是 `undefined`，但设置路径 `['profile']` 仍可投影。不可换成 `z.object().volatile()`，否则默认值会把 profile 物化，无法删除。
- `profileSchema` 主要字段：

  | 字段 | 默认 / 说明 |
  | --- | --- |
  | `displayName` | `'阿里云 Model Router'` |
  | `baseURL` | `https://model-router.edu-aliyun.com/v1` |
  | `api` | 仅 `'openai-responses'`（`z.union([DEFAULT_API])`） |
  | `apiKeyEnv` | 凭据引用，默认 `ALIYUN_MODEL_ROUTER_API_KEY` |
  | `defaultReasoningEffort` | 可选字符串；仅作为 profile 级默认档位（无卡片控件，不做“必须在档位内”的 schema 校验） |
  | `defaultMaxTokens` | 正整数，可选 |
  | `streamIdleTimeoutMs` | 正数，默认 `300000`，上限 `MAX_TIMER_DELAY_MS`（2147483647） |
  | `retryPolicy` | 可选，`RetryPolicySchema`（见 §4） |
  | `models[]` | `id` 必填、`name`、`contextWindow`、`maxTokens`、`input`（默认 `['text','image']`）、`reasoningEfforts` |
  | `oss` | `enabled`（默认 `false`）、`bucket`、`endpoint`、`keyPrefix`、`urlTtlSeconds`、`accessKeyIdEnv`、`accessKeySecretEnv` |

  `reasoningEfforts` 接受：`false`（不支持推理）、`{ 档位: wire 字符串或 null }`、旧版 `string[]`；未声明时 schema 默认 `{ low:'low', high:'high', max:'max' }`。
- `normalizeConfig(raw)` 把任意来源（已解析 profile、旧版扁平配置、单元测试）归一：兼容旧 `oss.enabled` 缺省为 `true`（显式 `false` 才内联）；旧 `urlMode` 非 `presigned` 报错；`api` 非 Responses 报错；`resolveRetryPolicy(input.retryPolicy)` 并校验 `streamIdleTimeoutMs`；`baseURL` 去尾部斜杠。**它会保留新字段**，profile 的 `retryPolicy` 由此变成扁平策略。
- `liveConfig(rawConfig)` = 读取 `profile` 的 volatile 值 → `normalizeConfig({ ...profile, provider: ROUTE })`；无 profile 返回 `undefined`（dormant）。
- `readProfile` 兼容 `.get()` 访问器与纯对象；`readProfile` 读不出来（或配置无效）时 `apply` 记日志并把该供应商当未配置，不会崩掉宿主。

### 2.2 apply(ctx, rawConfig)

1. 捕获 `settingsNs = ctx.fiber?.entry?.options?.id ?? name`（默认 `llm-aliyun-model-router`）。
2. `resolveCredential(ref)`：先 `ctx.get('credentials')?.resolve(ref)`，空则回退 `process.env[ref]`；trim 后非空才算有。凭据**只存引用名**。
3. 初始 `config = liveConfig(rawConfig)`。
4. 用 `ctx.effect` 注册三样东西（卸载时自动清理）：
   - **可配置供应商目录** `ctx.llm.registerConfigurableProviders([entry])`。`entry` 含 `provider: ROUTE`、`displayName`（dormant 时是 `aliyun-model-router（阿里云 Model Router）` 方便下拉键入）、`settingsNs`、`settingsPath: ['profile']`、`declared: true`、`defaultBaseURL`、`nativeAuth: { env: [...], oauth: false }`。无论是否配置 profile 都存在，所以 dormant 时能“添加”。
   - **适配器路由** `ctx.llm.registerAdapter(routes, adapter)`，只在有 profile 时传 `[ROUTE]`。`adapterHandle.replace(routes)` 用于热切换：profile 删除时 `replace([])` 注销路由但保留句柄；重新添加时 `replace([ROUTE])` 恢复，无需重启。适配器构造时传的是 `get config() { return config }`，每次请求读实时配置。
   - **模型发现** `ctx.llm.registerModelDiscovery(settingsNs, handler)`：无条件注册（添加草稿也会调用）。每次请求读 `rawConfig` 的 profile；`request.baseURL` / `request.api` / `request.apiKey` 优先（草稿里的未保存输入），否则 profile 的 `baseURL`/`api`，Key 从凭据引用解析。没有 Key 抛 `MISSING_CREDENTIAL`。
5. 监听 `ctx.on('loader/volatile-update', reconcile)`。`reconcile` 重新 `liveConfig(rawConfig)` → 更新闭包 `config` → `directory.replace([entry])` → `ensureAdapter()`。`registerAdapter` 在每次 `replace` 时会重新调用 `adapter.providerRetryPolicy(provider)` 并捕获策略，所以 `retryPolicy` 改动在下一次 `replace` 后立即生效。`liveConfig` 抛错时只记录日志并保留旧配置。
6. `apply` 末尾根据是否有 profile 输出一条 `logger.info`。

### 2.3 模型发现 `discoverModelCatalog(options)`

- 输入 `{ baseURL, api, apiKey, fetchImpl, signal, timeoutMs }`。默认 `api = openai-responses`；其他值报错。
- 校验 URL 必为 `http:`/`https:`；拼 `${baseURL}/models`，`GET`，头 `authorization: Bearer <apiKey>`、`accept: application/json`。默认 30 秒超时（AbortController），可被调用方 signal 取消。
- 非 2xx：401/403 明确提示 Key 无效或无权限，其他为 `HTTP <status>`；JSON 解析失败 / 缺 `data` 数组都报错。
- 只把每行的 `id`（去重、trim）与可选 `name` 返回为 `{id[, name]}`，不带容量/模态；真实候选的容量由原生 `LlmDiscoveredModel` 约定保留，界面会带入可选元数据。输出不泄漏 API Key。

## 3. 适配器（src/adapter.js）

类 `AliyunModelRouterAdapter`；构造参数 `{ config(getter), oss, getAttachments, resolveCredential, logger }`。`this.options.config` 每此都读实时配置。

### 3.1 对外契约

| 方法 | 说明 |
| --- | --- |
| `providerInfo(provider)` | `{ id, name: displayName ?? provider }` |
| `listModels(provider)` | 返回 `models()` 的 `{provider,id,name,inputModalities}` |
| `resolveModel(provider, model)` | 找 `models()` 的条目（找不到时用带默认 trio 的虚拟条目）；输出 `name`、`inputModalities`、`context.contextWindow`、可选 `defaultMaxTokens`（`meta.maxTokens ?? config.defaultMaxTokens`）、以及在档位非空时的 `reasoning.efforts` / `defaultEffort`（仅当 `defaultReasoningEffort` 在已声明档位内时才给） |
| `prepareCall(provider, model, signal)` | `{ model: resolveModel(...), stream: options => this.stream(options) }` |
| `providerRetryPolicy()` | `config.retryPolicy ?? resolveRetryPolicy(undefined)`，返回冻结的扁平解析结果（DSH 捕获后交给 `llm-retry`） |
| `stream(options)` | 核心；async generator 产出 DSH `StreamChunk` |
| `imageRequestTarget` / `imageRequestPricing` | 图片尺寸目标（等于原图）与无定价 |

`models()`：profile 的 `models` 非空用它，否则返回内置默认模型 `qwen/deepseek-v4.1-flash-1214`（contextWindow 1000000，input text/image，默认 reasoning trio）。

### 3.2 推理等级解析

- `reasoningEffortsOf(value)` 统一成 `[level, wire][]`：`false` → `[]`；数组 → 每项 `[x, x]`；对象 → 过滤 value 为 string 或 null 的 entries；缺省/null/其他 → 默认 trio。
- `reasoningWire(value, effort)`：找同名档位；找不到时非 `off` 回退为档位名本身（兼容旧行为），`off` 返回 `undefined`；找到时只接受**非空字符串** wire，`null` / 空串 → 省略。
- `stream()`：`effort = options.reasoningEffort ?? config.defaultReasoningEffort`。**若 `model.reasoningEfforts === false`**（或 effort 为 undefined）→ 不发 reasoning；否则用 `reasoningWire` → 非 undefined 时 payload 里 `reasoning: { effort: wire }`。`off: "none"` 正是经此路径发送。
- `resolveModel` 的 `defaultEffort` 只在声明档位内时提供（第 2 项修复的附带一致性处理）。

### 3.3 请求构造与输入转换

- 入口校验 `options.provider === config.provider`，否则 `NO_ADAPTER`；解析 API Key 失败 `MISSING_CREDENTIAL`。
- `buildInput(options)`：
  - `system` 消息与开头的 system 文本合并进顶层 `instructions`；之后的 role=system / developer 文本改成 `<system-reminder>` 包裹的 user input_text。
  - user：`text` → `input_text`；`image` → 附件服务读取后 `input_image`（见 §5）；`file` → 一行 `[file attachment: name (bytes bytes)]` 文字；`offloaded` 图片 → 文字占位。
  - assistant：只回放 text（`message` + `output_text`）与 tool-call（`function_call`），工具参数为字符串；**不回放 reasoning block**（已知差异，未改）。
  - tool：变成 `function_call_output`；纯文本输出拼成字符串；含图片则保留 content 数组；`isError` 加 `[tool error]` 前缀。
- tools 映射为 `{ type:'function', name, description, parameters }`，带工具时 `tool_choice:'auto'`、`parallel_tool_calls:true`。
- Payload：`model`, `input`, `stream:true`, `store:false`，条件字段 `instructions`, `tools`, `reasoning`, `max_output_tokens`, `temperature`。
- 请求：`POST {baseURL}/responses`，`authorization: Bearer`，`content-type: application/json`，`accept: text/event-stream`，`user-agent` = `deepseek-harness/<...>` 可选加 `DSH_USER_AGENT_SUFFIX`。

### 3.4 流读取：SSE → StreamChunk

`sseEvents(body)` 用 `TextDecoder` + `ReadableStream` reader 按行解析：忽略空行 / `:` 注释 / `event:` 行；把 `data:` 行拼接成多行 JSON；`[DONE]` 跳过；无效 JSON → `MALFORMED_RESPONSE`；`reader.read()` 抛错 → `TRANSPORT`（带 `cause`）；解析器 `finally` 释放 reader lock。

`stream()` 用状态机把 SSE 事件映射到 DSH 块：

| 事件 | 处理 |
| --- | --- |
| `response.output_item.added` | 按 `item.type` 建 `text` / `reasoning` / `tool-call` 状态；tool-call 立刻 `block-start` + 空的 `tool-call-delta`（带 id/name） |
| `response.output_text.delta` | 首次出现则 `block-start`，随后 `text-delta` |
| `response.reasoning_text.delta` / `response.reasoning_summary_text.delta` | 首次 `block-start`，随后 `reasoning-delta` |
| `response.function_call_arguments.delta` | 累加 `state.args` 并 emit `tool-call-delta` |
| `response.output_item.done` | reasoning / message 补齐未通过 delta 送来的全文并闭合；function_call 只保存参数，**不在此闭合** |
| `response.completed` / `response.incomplete` | 终止处理，见下 |
| `response.failed` | 提取 `response.error` 分类后抛 `llmError` |
| `type === 'error'` | 用同一个分类器抛错 |

终止处理：

1. 若 `response.status === 'failed'` 或带 `error` → 分类抛错。
2. 把所有未闭合的内容块闭合（文本 / 推理），tool-call 在此时校验并闭合。**工具参数**：`reason.kind !== 'max-tokens'` 时要求 `JSON.parse(args)` 是**非 null、非数组的对象**，否则 `INVALID_TOOL_ARGUMENTS`（错误消息含工具名与收到的原文）；被截断的 max-tokens 保留部分 JSON、不报错。校验失败的 tool-call 不发 `block-end`。
3. 有 `usage` 时 emit `usage`（`inputTokens = input - cached`；`cacheReadTokens`、`reasoningTokens`、`totalTokens` 按存在与否给出）。
4. `response.incomplete`（或 status incomplete）：`max_output_tokens` → `{kind:'max-tokens'}`，其他 → `{kind:'stop'}`；否则 `toolCallEmitted ? {kind:'tool-calls'} : {kind:'stop'}`。
5. **非 incomplete 且没有任何内容块** → `EMPTY_RESPONSE`（`tool-call` / text / reasoning 都算内容块）。
6. 正常 emit `finish`；终止后 `finished = true` 不再消费后续事件。
7. 流结束仍没见到终止事件 → `STREAM_CLOSED`。

块 index 是首次出现顺序（`nextIndex++`）；每个块类型为 `text` / `reasoning` / `tool-call`。

### 3.5 空闲超时 watchdog 与取消

- `src/watchdog.js` 导出 `idleWatchdog(upstreamSignal, timeoutMs, code)`、`TimeoutReason`、`timeoutOf`、`DEFAULT_STREAM_IDLE_TIMEOUT_MS = 300_000`、`MAX_TIMER_DELAY_MS`。
- 语义：**计时只覆盖一次未完成的“等待提供方”**。`watchdog` 创建自己的 `AbortController`，其 `signal = AbortSignal.any([upstream, timeout.signal])`；`next(iterator)` 开始计时并 `Promise.race` 迭代器的 `next()` 与超时 promise；拿到结果后清掉 timer；`pulse()` 可重置未完成等待的计时；`dispose()` 清理。`AbortSignal` 同时传给 `fetch`，超时会**真正 abort 当前请求**。消费者在两次 `yield` 之间的停顿不在计时内（没有未完成的 `next`）。
- 在 `stream()` 里的包装：外层 `consumer = new AbortController()`，`upstream = options.signal ? AbortSignal.any([options.signal, consumer.signal]) : consumer.signal`；`watchdog.next` 包住 `fetch`、错误响应 `response.text()`、以及 `consume()` 迭代器的每次 `next`。因此**首包等待**和**每次 SSE 事件读取**都受同一空闲预算约束。generator 提前结束时 `consumer.abort()` 并 `iterator.return()`，防止悬挂的 reader。
- 错误映射（最外层 catch）：`timeoutOf(signal) !== undefined` → `TIMEOUT`（message 含毫秒数，`cause` 是 TimeoutReason）；`options.signal?.aborted` → `ABORTED`；已有 `error.failure` 的 `llmError` 原样抛；其他 → `TRANSPORT`（带 `cause`）。`sseEvents` 内的 reader 错误已带 `TRANSPORT`。
- `TIMEOUT` 的 signal reason code 为 `LLM_STREAM_IDLE_TIMEOUT`；`watchdog` 的 `TimeoutReason` 自身带 `code` / `timeoutMs`。

### 3.6 错误对象与分类（src/errors.js）

- `llmError(message, code, extra)` 创建 `Error`：`code`、附带 `status` / `providerRetryAfterMs` / `requestId` 等，并设置 `failure = { message, code, ...extra }`（DSH 的错误契约）。
- `classifyFailure({status,type,code,message})` 共用给 HTTP 响应与流内 error 事件，优先顺序：
  1. `AUTH`：401/403 或 `authentication_error` 等；
  2. `QUOTA`：配额/余额文案（`insufficient quota/balance`、`quota exceeded` 等）或 402；
  3. `RATE_LIMIT`：429 / `rate_limit` / 限流文案；
  4. `CONTEXT_WINDOW_EXCEEDED`：上下文长度类文案；
  5. `INVALID_REQUEST`：400/413 / `invalid_request` / 参数错误；
  6. `SERVER`：5xx 或 `api_error` / `overloaded_error` 等；
  7. 否则 `HTTP_<status>`；无 status 时回落 `SERVER`。
- `errorInfo(payload)` 解析扁平或 `{error:{...}}` 信封里的 `message`/`type`/`code`/`status`；非法/空响应体仍给出可读的 fallback。
- `responseFacts(headers)`：`retryAfterMs` 先读 `retry-after-ms`（毫秒数字），再读 `retry-after`（秒数 ×1000 或 HTTP 日期 `Date.parse - Date.now`），仅正值有限数保留为 `providerRetryAfterMs`；`requestIdOf` 依次尝试 `request-id`、`x-request-id`、`x-amzn-requestid`、`x-dashscope-request-id`，有则 `requestId`。头读取兼容 `Headers` 与纯对象，大小写不敏感。
- HTTP 非 2xx：先消费 `response.text()`（受 watchdog 约束），解析 JSON 取信息分类，message 带 HTTP 状态与错误详情（截断 800 字符），附加 `status` 与 `responseFacts`。流内错误事件会重新分类（`response.failed` 从 `response.error`；`error` 事件从 `event.error ?? event`）。

## 4. 重试策略（src/retry-policy.js）

- 设计对齐 DSH `@deepseek-ai/dsh-llm` 的 `RetryPolicySchema` 与 `resolveRetryPolicy`，但**本地实现**（只能从 profile 链接加载，解析不到宿主内部包）。纯 JS + 本地 vendor 的 schemastery。
- `RetryPolicySchema = union(normal, always)`：
  - `normal`: `mode:'normal'`（必填）、`maxRetries`（默认 5，非负整数 ≤ MAX_SAFE_INTEGER）、`retryableCodes`（默认 `EMPTY_RESPONSE, INVALID_TOOL_ARGUMENTS, RATE_LIMIT, SERVER, TIMEOUT, TRANSPORT`，非空、去重、非空字符串）、`backoff: { initialDelayMs=500, maxDelayMs=10000, jitterRatio=0.1 }`（正有限且 ≤ MAX_TIMER_DELAY_MS，初始 ≤ 最大；jitter 0–1）。
  - `always`: `mode:'always'`、`backoff`；兼容层里残留的 `maxRetries`/`retryableCodes` 被忽略，未知键照样拒绝。
- `resolveRetryPolicy(config, path)` 校验键（不允许未知键）并返回**扁平冻结对象**：`normal` 为 `{mode, maxRetries, retryableCodes, initialDelayMs, maxDelayMs, jitterRatio}`；`always` 为 `{mode, initialDelayMs, maxDelayMs, jitterRatio}`；`undefined` 返回默认 normal。它比 schema 多做的跨字段校验：初始延迟 ≤ 最大延迟、`retryableCodes` 非空/不重复、未知键。`normalizeConfig` 里调用一次，`adapter.providerRetryPolicy()` 直接返回 `config.retryPolicy`（或默认解析）。
- 插件**不执行**重试；DSH 在注册路由时从 `providerRetryPolicy(provider)` 捕获策略，由 `dsh-llm-retry` 在失败步上执行。`adapterHandle.replace(routes)` 会重新调用该方法（见 §2.2），所以设置页保存后无需重启即可让新策略生效。
- 默认重试码/默认值由 DSH 决定；`RETRY_CODE_CHOICES` 列出设置页可选项：`EMPTY_RESPONSE, INVALID_TOOL_ARGUMENTS, MALFORMED_RESPONSE, QUOTA, RATE_LIMIT, SERVER, STREAM_CLOSED, TIMEOUT, TRANSPORT`（另可自定义字符串）。

## 5. 附件处理（OSS / 内联）

- 图片输入依赖宿主 attachments 服务（`getAttachments()`）：`readImageRequest(ref, target, signal)` 或 `readImage(...)` 读回字节与 mediaType；不可用时报 `UNSUPPORTED_CONTENT`。
- **内联**（`config.oss.enabled === false`）：`data:<mediaType>;base64,<...>`，不计算 hash、不调用 OSS、不写缓存、不需要 OSS 凭据。
- **OSS**：`sha256(data).hex` + MIME 后缀作为对象名（默认前缀 `dsh/`）；`src/oss.js` 的 `OssClient` 用 OSS V1 头签名对 PUT/DELETE 签名（HMAC-SHA1），用查询签名生成短时 GET（`OSSAccessKeyId` + `Expires` + `Signature`，默认 TTL 300s）。上传成功后缓存 `{key, mediaType}`，后续请求只 `presignGetUrl`。
- 上传缓存键 = `bucket \0 endpoint \0 keyPrefix \0 sha256:mime`（不含 TTL 与凭据：它们只在预签名时用）。修改目标 → 新键 → 重新上传。上传失败映射为 `FILES_API` 错误并带原 status。
- **凭据解析顺序**：`ctx.get('credentials')?.resolve(ref)` → 非空值则用；否则 `process.env[ref]`。`getOssClient()` 按凭据 + bucket/endpoint/prefix 缓存 `OssClient`；每次 profile 更新后得到的 config 是新的对象，但缓存按 key 重建。`normalizeConfig` 默认 OSS 引用是 `ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_ID` / `_SECRET`；没有凭据且启用 OSS 时抛 `MISSING_CREDENTIAL`（不发起请求）。
- 旧 profile 缺 `oss.enabled` 视为 `true`；新保存的 profile 由 schema 填 `false`（内联）。

## 6. 设置卡片（src/client + client.js）

### 6.1 注册与数据来源

- `apply(ctx)`：注册本地化字典（原生 8 种语言的 `settings.models` 拷贝 + `router-copy.ts` 的 zh/en 补充）；`ctx.configForms.get(NS)` 拿 profile form；`ctx.configForms.whileServed([NS], ...)` 里 `ctx.slots.inject('settings.models.provider-card', () => ctx.slots.register({ name, key: NS }, RouterCard))`。
- `inject`：`slots, locale, configForms, settingsSchema, remote, remote.credentials, remote.llm, remote.settings`。其中 `settingsSchema` 用于重试策略 schema，`configForms.describe()` 用于读取共享的 `settings.describe` 镜像（带命名空间 schema、value、base、user、revision）。
- 卡片状态：`form.getSnapshot()` 订阅 → `{status, value.profile, base, user, writable, revision}`；profile 结构签名变化时用 `draftFrom(profile)` 重置草稿。`writable === false` 时只读。
- `save` 走 `form.mutate([{op:'set', path:['profile'], value: next}])`（整段替换），成功后重新 `credentials.describe` 并调用 `describe` 刷新；写入被拒绝时保留草稿并显示 `saveRefused`。

### 6.2 原生组件复用

`src/client/native/` 是从 DSH `dsh-client-ui-settings-models/src/client/` 复制的源码（`ModelListEditor`、`ModelRow`、`ModelInputTypes`、`ModelReasoningEfforts`、`DeepSeekModelsEditor`、`useModelRows`、`useInvalidFocus`、`apiKey.ts`、`ApiKeyInput`、`FoldSection`、`EditorFooter`、`ModelsSection.module.css`、`locales.ts` 等）和 `RetryPolicyEditor.tsx` / `schema-operations.ts`；搜索用 vendored fuzzysort 4.0.2 与复制的 `dsh-util-text-search`，放 `src/client/vendor-*`。导入改为本地相对路径；native 模块只用 `import type` 引 DSH 类型（esbuild 擦除）。为适配本插件 schema 的两处行为修改：

- `ModelReasoningEfforts` 打开开关的默认档位 `['low','high','max']`（原生按协议/catalog 推导）；关闭开关写 `reasoningEfforts: false`（原生删除字段以继承 catalog，而本插件 schema 会把缺省解释成默认 trio）。未改视觉。
- 其余 native 组件只做路径/类型适配，不改行为。

### 6.3 卡片状态与字段

- `draftFrom(profile)` 保留未知字段（clone 后展开），补齐默认值并规范化 `reasoningEfforts`（数组 → 对象、缺省 → 默认 trio、`false` 保留）；`normalizeModel` 在加载与每次 `onChange` 后运行，补派生显示名（显式名称不动）。
- API Key：`ApiKeyInput`；`cred` 来自 `credentials.describe([apiKeyRef, ossIdRef, ossSecretRef, 默认引用...])`。已保存（`source==='file'`）显示掩码与更换/清除；`keyRemoval` 只是暂存，保存时 `removeCredential`。保存键有顺序（见 §6.5）。
- 模型列表：`ModelListEditor` 的 props：`attempt`（校验失败递增以展开并标记行）、`listFailure`、`probe`（`settingsNs`、`provider: ROUTE`、草稿 `baseURL`/`api`、未保存的 `apiKey`）、`probeBlocked`、`defaultInput`、`reasoningLevels`（不传 `levelsOnly`，允许自定义 wire 拼写）、`operations.discoverModels`。`onBusyChange` 影响保存按钮禁用。
- 高级设置：`FoldSection`（标题用原生 `customized`）。内部：`fieldPair` 的协议 `<select>` 与 `baseURL` `<input>`；`RetryPolicyEditor`；OSS `Switch` + 条件字段（Bucket/Endpoint、prefix/TTL、两个 password 输入）。OSS 文案见 `router-copy.ts`；`ossIdRef` / `ossSecretRef` 默认专用引用，来自 `profile.oss.*Env`。
- 校验顺序（`submit`）：协议 → URL → `apiKeyFailure` → `retryPolicyFailure` → `validateDeepSeekModels` / `validateReasoningEfforts` → OSS 开关必填与凭据成对/已存在。有错 `setAttempt(n+1)`（聚焦第一个 invalid）并按需 `setAdvancedOpen(true)`。
- 保存顺序（`submit`）：新填写的 OSS 凭据对先 `storeCredential` → `form.mutate` 写 profile → 需要时 `removeCredential(old apiKeyRef)` → 新 API Key `storeCredential` → setDraft/清空输入/`setSaved(true)` → `describe()` → `closeRowEditor()`。任一步失败会 `setFailure` 并 return/进入 catch，不收起。
- 取消 `discard`：用 `form.getSnapshot()` 重载草稿和 `lastSig`，清空输入、`keySession++`（remount `ApiKeyInput`）、清错误、重新 describe，`closeRowEditor()`。
- 重试策略的 schema 读法：`settings.describe` 的 namespace view 带 `schema` JSON → `settingsSchema.rehydrate(view.schema)` → 这是本插件的 Config 根（`profile` 是 union）→ 取 union 里的 `type === 'object'` 分支 → `nodeAtPath(profileBranch, ['retryPolicy'])` 得 union 节点；`retryPolicyDefaults(schema, node, base?)` 解析模式分支与默认值；`retryPolicyFailure(...)` 在提交时校验。默认值来自 `namespace.base`（实际继承的层），不是 `value`。schema 或 describe 尚未就绪时不渲染编辑器（优雅降级）。

### 6.4 开合、隐藏与保存后收起

- 原生 slot 没有“该行是否展开”的入参。`useLayoutEffect` 观察 `card.closest('li')` 的 class：包含 `rowCardOpen` 或 `setupCard` 才显示，否则 `hidden`。添加草稿没有 `li`，所以始终可见。
- DSH 只识别 `llm-deepseek` / `llm-pi-ai` 两个家族，会为本命名空间额外渲染一个只读的 “unknown layout” 编辑器（旁边兄弟节点）。CSS 规则 `li [data-slot="settings.models.provider-card"]:has(> [data-aliyun-model-router-card]) + div { display: none }` 把它隐藏；添加面板（无 `li`）保留自己的 footer。
- 收起方式：原生编辑器的 `Cancel` 是其 `onClose(false)`（stock `ModelsSection.closeEditor` 会清 `editing` → `rowCardOpen` 消失）。`closeRowEditor()` 找到 slot 锚点 `[data-slot="settings.models.provider-card"]` 的 `nextElementSibling` 里的 `[class*="_editorActions"] button:not(:disabled)` 并 `.click()`。**取消**和**保存成功**都走它（保存成功路径在 `describe()` 后调用）；保存失败不调用。
- 保存成功后 `setSaved(true)`；行收起时 `useEffect([editingRow])` 把 `saved` 复位为 false，避免重新打开时看到旧的“已保存并立即生效”。如果 DSH 改了相关类名（`rowCardOpen` / `setupCard` / `_editorActions`）或 slot 锚点结构，这里需要同步调整。
- 卡片外层：`<div className={modelsStyles['editor'] ...} data-aliyun-model-router-card>`；`hidden={!editingRow}`；`Footer` 传 `sticky`，使用原生 `editorFooterSticky`。

### 6.5 样式与文案

- `aliyun-models.module.css` 只保留卡片自身布局（flex 列、gap 14px、`[hidden]`）与一个 `switchRow`；其余都是原样复制的 `ModelsSection.module.css`。所有颜色使用 `--dsw-alias-*` token，不自带浅/深主题字面量。
- `router-copy.ts` 的 zh/en 是本插件自己的 26 个键（OSS 标题/说明/字段/占位符/错误、保存状态、加载/不可用提示等）；其余文案来自复制的原生 `locales.ts`（8 语言）——包括 `retryPolicy`、`retryMode*`、`retryCode*`、`retryValue*`、`modelReasoning*` 等。
- 校验失败消息通过原生 modal 的 `useInvalidFocus(attempt)` 聚焦第一个 `[aria-invalid="true"]`。

## 7. 测试与构建

- 离线：`ALIYUN_TEST_NO_NETWORK=1 node test/features.mjs` → 8 个记录项全部 PASS（运行后在本地生成 `test/features-last-run.json` 作为摘要，已在 `.gitignore` 中忽略）：
  1. `CONFIG_OPTIONAL_PROFILE`：空 Config 不物化 profile；默认值填充；旧 `normalizeConfig` 保留 OSS 语义；
  2. `IMAGE_INLINE_BASE64`：OSS 关闭 → data URL，0 次 OSS 调用；
  3. `IMAGE_OSS_CACHE_TARGET`：上传 + 预签名、目标变更重传、关闭路径不触 OSS；
  4. `MODEL_DISCOVERY_UNIT`：GET `/models`、Bearer、去重、缺 Key/HTTP 错误；
  5. `HOST_PROFILE_LIFECYCLE`：dormant → 添加注册 → 删除 `replace([])` 保留句柄 → 重新添加 → dispose；
  6. `API_PROTOCOL_AND_MODEL_MAX_TOKENS`：api 默认/拒绝其他协议、`maxTokens` 优先级、推理档位的默认/对象/false/数组与 wire 映射；
  7. `RETRY_POLICY_IDLE_TIMEOUT_REASONING_FIXES`：策略 schema/解析、providerRetryPolicy、Retry-After/request-id、细分错误、流中断、空闲超时（慢消费者不误判）、空响应、非法工具参数、`false` 忽略默认档、`off` 显式 wire；
  8. `MODEL_DISPLAY_NAME`：去路径/版本、分词、品牌纠错、显式名称保留、适配器回退。
- 真实网络：`node test/run.mjs` → 4 项（OSS 预签名、文本、工具调用、OSS 图片）；从 `~/.dsh/.credentials.yaml` 读取凭据且不打印；需要可用网络，不在离线检查中运行。
- 构建：`ESBUILD_MODULE=<esbuild>/lib/main.js node build.mjs`（本机 esbuild 0.25.x 位于 worktree 的 `node_modules/esbuild/lib/main.js`）；输出 `client.js`，`node --check client.js` 与一个 `vm` 里通过 `window.__ModuleLoader__.load` 加载的 smoke。Host 改动后 `node --check index.js src/*.js`，并重启 DSH；只有 client 改动只需刷新/重开窗口。
- 运行环境：DSH Desktop 0.3.0-rc.3（开发时也用 rc.2）；Node 26（测试代码用到了 `Promise.withResolvers`、`AbortSignal.any`）。
- 插件加载：本地桌面 profile 通过 symlink 安装；保存 profile 写 `~/.dsh/profiles/desktop/cordis.patch.yml` 的 `llm-aliyun-model-router.config.profile`，凭据写 `~/.dsh/.credentials.yaml`（值不进本仓库）。

## 8. 维护时容易踩的点

- 不要给 `Config.profile` 加默认对象，也不要改 `cordis.patch.yml` 加 profile；那会让供应商不可删除。
- 改 `profileSchema` 后要重启 DSH 让 Host 重新加载 schema，否则设置页的 `settings.describe` 还是旧形状。
- `normalizeConfig` 输出必须是**新的**完整对象（覆盖所有 profile 字段）；漏字段最高优先级排查。新增 schema 字段时要同时：schema、normalizeConfig、适配器/客户端读取、`Config.toJSON()` 往返测试。
- 适配器 `providerRetryPolicy()` 的返回值必须与 DSH `ResolvedRetryPolicy` 的扁平结构一致；不要返回 `{ backoff: {...} }` 嵌套形状。
- 空闲超时按“一次未完成的 next”计；别把 timer 改成全局固定 timer，否则慢消费者会被误判。abort 必须同时交给 `fetch`，否则底层请求不释放。
- `reasoningEfforts: false` 要在 `stream()` 入口短路；只修 `resolveModel` 不够。
- `closeRowEditor` 依赖 DOM 结构：slot 锚点、nextElementSibling、`_editorActions` 按钮；改 CSS 隐藏规则时别把添加面板的 footer 一起藏掉。
- 文案/语言：`router-copy.ts` 只补了 zh/en；其余语言回退到复制的英文原生词典（注册时提供 8 语言原生副本）。
- 凭据扫描结论（2026-12-21）：全目录无 `LTAI…`、`sk-…`、JWT、PEM、Bearer 字面量；`test/features.mjs` 里的 `test-key-only` / `draft-key` 是 mock 假值；实际凭据只从 `~/.dsh/.credentials.yaml` 或环境变量运行时解析。
