# 需求记录

本文依据 2026-12-15 至 2026-12-21 的对话记录、工作区里的插件代码与测试整理，回答“为什么做成现在这样”。逐条需求以表格列出并标注当前实现；纯实现细节见 [technical.md](./technical.md)，界面与交互规则见 [design.md](./design.md)。

## 1. 背景与起点

- **2026-12-15**：在排查“阿里云 Model Router 请求体过大”时，用户看到接口返回
  `400 BadRequest.TooLarge: Exceeded limit on max bytes to request body : 10485760`（10 MB）。
  原因是 DSH 把图片以 base64 内联在请求体里，图片随会话历史反复发送。用户随即提出：
  “**能否改为不在内容中包含图片数据，上传至指定对象存储**”。
  这成为本插件区别于普通自定义第三方提供商的核心能力：图片可以上传到私有 OSS，
  请求里只带预签名 URL；也可以按需关闭 OSS，退回 base64 内联。
- **2026-12-16 上午**：插件已经存在，用户在设置里发现“阿里云 Model Router 作为第三方模型
  提供商好像只能添加一次”。排查结论是：插件把路由 id 写死为 `aliyun-model-router`，只有一份
  `profile`，而 DSH 的 LLM 注册表又按 provider id 唯一，因此**同一时间只能保留一份**；
  需要换配置时用内置“删除”后再“添加”。用户没有要求改成多实例，后续保留了单实例设计。
- **2026-12-16 上午起**：用户要求把这张设置卡片“改得像原生第三方提供商”：复用原生组件和
  CSS，高级设置里才放本插件的特有项；随后连续补充了编辑态样式、底部固定按钮、非编辑态
  折叠、模型推理等级、模型显示名规则等细节。
- **2026-12-16 晚 — 12-17**：用户要求对照 `llm-pi-ai` 与 `llm-deepseek` 检查本插件在
  **模型请求重试**与**推理等级**上的差异，随后拍板“先做前三个”关键修复（详见 §3）。
- **2026-12-21**：修复“点保存后不会自动收折”；随后对源码做了一次敏感信息检查并重新整理
  文档（即本文所属的文档分层）。

## 2. 需求清单

### 2.1 设置卡片：与原生第三方提供商一致

| 编号 | 用户要求 | 当前实现 |
| --- | --- | --- |
| S1 | 配置界面尽量复用其他第三方提供商的配置界面，只在高级设置里有特殊性 | 设置 → 模型中注册 keyed `settings.models.provider-card` 卡片；主体复用原生 API Key 输入、`ModelListEditor`、`FoldSection`、`EditorFooter` 等；特殊字段集中在“高级设置” |
| S2 | 高级设置包括 API 协议、API 地址（参考自定义模型 API 的配置界面），还要包括 OSS 相关配置；控件风格、尺寸、布局与其它设置一致 | 高级设置里先是“API 协议 + API 地址”的 `fieldPair`，接着重试策略，再是 OSS 开关及开启后的 Bucket / Endpoint / 前缀 / TTL 与两个 AccessKey 输入；全部用原生 `field` / `fieldLabel` / `input` 样式 |
| S3 | 获取模型列表采用与其他模型提供商一致的配置界面 | 原生 `ModelListEditor` 的“获取可用模型”：GET `{模型 API 地址}/models`，带搜索、全选/取消全选、多选复选框的弹窗，“更新列表”写回草稿，再点保存才生效 |
| S4 | 不要搞那么多选项；能直接引用原生组件就引用，不能就基于原始代码改；目标是长得跟原生一致 | `src/client/native/` 保存原生 `dsh-client-ui-settings-models` 源码副本，只按本插件 schema 做必要适配（见 technical.md §6） |
| S5 | 模型供应商编辑状态应为灰色底；保存、取消按钮锁定在模态窗口底部，不用滚动翻找 | 卡片使用原生 `.editor` 样式，在原生 `rowCardOpen` 行内自动获得灰底/圆角/内边距；`EditorFooter` 开启 `sticky`，使用原生 `editorFooterSticky` |
| S6 | 非编辑状态下“阿里云 Model Router”的配置项应折叠起来，像其它模型提供商一样 | 卡片随原生供应商行的 `rowCardOpen` / `setupCard` 类显示或隐藏；未编辑时只剩标准行头（名称、自定义标签、凭据圆点、编辑/删除） |
| S7 | 保存后自动收折，与其它模型提供商一致 | 保存成功并完成凭据写入、`describe()` 刷新后，调用隐藏的原生 `Cancel` 走 `onClose(false)` 收起整行 / 关闭添加面板；失败或校验不过仍留在编辑态 |

### 2.2 模型列表、推理等级与显示名

| 编号 | 用户要求 | 当前实现 |
| --- | --- | --- |
| M1 | 每个模型可配置推理等级，默认 `low`、`high`、`max` | 复用原生 `ModelReasoningEfforts`：总开关 + “档位 / API 参数值”两列；可增删 `off`、`minimal`、`low`、`medium`、`high`、`xhigh`、`max` 档位并改 API 参数值；新建/打开开关时默认 trio `low/high/max`，参数值与档位同名 |
| M2 | 模型不支持推理时应能关闭 | 关闭开关保存为 `reasoningEfforts: false`；保存时拒绝“只有 off 或空”的档位表（至少要有一个非 `off` 档位）以及非 `off` 档位的空值 |
| M3 | 模型显示名自动优化：1) 去掉第一个 `/` 之前的路径；2) 去掉最后 `/v1`、`/v2` 这类版本；3) 中间部分首字母大写，`-` 之后字母也大写，去掉 `-` | `modelDisplayName()`：去尾部 `/vN` 版本 → 取最后一段 → 按 `-` 分段首字母大写 → 以空格连接。例：`qwen/deepseek-v4.1-flash-1214` → `DeepSeek V4.1 Flash 1214`；`qwen/MiniMax/MiniMax-M2.7/v1` → `MiniMax M2.7` |
| M4 | 进一步内置 DeepSeek、MiniMax、GPT 等常见多大小写模型名的纠错 | 品牌表（最长前缀优先）：`DeepSeek`、`MiniMax`、`ChatGPT`、`Moonshot`、`Mistral`、`Hunyuan`、`OpenAI`、`Gemini`、`Claude`、`Doubao`、`Llama`、`Qwen`、`Kimi`、`Grok`、`ERNIE`、`GPT`、`GLM`；前缀在版本后缀前也生效（`qwen3.8-max` → `Qwen3.8 Max`） |
| M5 | 修正：“-” 不是移除，是替换为空格 | 词间用一个空格连接；连续连字符视为空段被过滤 |
| M6 | 已手工填写的显示名不能丢 | `displayNameOfModel(id, name)`：非空且不等于原始 id 的显式 `name` 保留；空名称、等于 id 的占位名才回退生成名；获取模型勾选时自动填生成名，改 ID 时旧自动名跟随更新 |
| M7 | 发现的新模型容量未填时要有合理默认 | 上下文窗口默认 1,000,000；输入类型默认 text/image；最大输出 token 数 `maxTokens` 留空时用 profile 的 `defaultMaxTokens`，再留空由适配器决定；选中已有 maxTokens 时优先模型自己的值 |

### 2.3 附件：OSS 与内联

| 编号 | 用户要求 | 当前实现 |
| --- | --- | --- |
| O1 | 图片不要内联进内容，改上传到指定对象存储 | 可选 OSS 模式：图片先上传到私有 Bucket，请求里给 `input_image.image_url` 一个 OSS 官方预签名 GET URL；Bucket / Endpoint / 前缀 / TTL / AccessKey 引用均可配置 |
| O2 | 不总需要 OSS | 新 profile 默认 `oss.enabled: false`，图片以 base64 data URL 内联，零 OSS 调用、不需要 OSS 凭据；旧 profile 缺 `enabled` 时仍按旧行为 `true` |
| O3 | 设置界面里开关和其它 OSS 控件风格与其它设置一致 | 原生 `Switch` 开关 + 原生输入样式；开启后才出现 Bucket 等字段；两个 AccessKey 是 password 输入，已保存时 placeholder 显示“已保存，留空表示保持不变”，绝不回显原值 |
| O4 | 凭据不入配置文件 | profile 只保存凭据引用名（默认 `ALIYUN_MODEL_ROUTER_OSS_ACCESS_KEY_ID` / `..._SECRET`），值写 `~/.dsh/.credentials.yaml`；API Key 同样通过引用 |
| O5 | 预签名 URL 的安全边界 | URL 在 TTL（默认 300 秒）内可重复访问，不是一次性签名；对象按 `dsh/<sha256>.<ext>` 命名并保留，可用 OSS 生命周期规则清理 |

### 2.4 重试、空闲超时与错误分类（对齐 `llm-pi-ai` / `llm-deepseek`）

> 2026-12-16 用户要求对比两版内置实现，检查本插件在“模型请求重试”与“推理等级”的差异；2026-12-17 用户说“先做前三个”。以下 R1–R3 即报告里最关键的前三项，R4 为用户明确暂未做的第 4 点。

| 编号 | 要求 / 问题 | 当前实现 |
| --- | --- | --- |
| R1 | 增加流空闲超时 `streamIdleTimeoutMs`，超时要真正 abort 当前请求；流中读取错误归为 `TRANSPORT` | 默认 300000 ms；只对“一次未完成的等待”计时（等待首包、等待每个 SSE 事件）；超时 abort 正在进行的 fetch 并抛 `TIMEOUT`；流中 `reader.read()` 失败转 `TRANSPORT`（保留 `cause`）；调用方取消为 `ABORTED`；流无终止事件为 `STREAM_CLOSED` |
| R2 | 修 `reasoningEfforts: false` 仍套用 `defaultReasoningEffort` 的 bug；`off` 支持显式 wire 值 | 模型为 `false` 时无论 profile 默认档位是什么都不发 `reasoning` 字段；`off: "none"` 这类显式值会发送 `reasoning: { effort: "none" }`（未声明/空值仍省略）；`resolveModel` 不再把不在声明档位中的默认值报给宿主 |
| R3 | `profileSchema` 增加 `retryPolicy`；`providerRetryPolicy()` 返回解析后的策略；补 `Retry-After`、`EMPTY_RESPONSE`、`INVALID_TOOL_ARGUMENTS`，细分流内错误码 | profile schema 接受可选 `retryPolicy`（`normal` / `always`），适配器返回解析后的扁平策略（`mode`、`maxRetries`、`retryableCodes`、`initialDelayMs`、`maxDelayMs`、`jitterRatio`），profile 热更新后路由 `replace` 重新捕获；错误附带 `providerRetryAfterMs`（`retry-after-ms` 优先，`retry-after` 支持秒或 HTTP 日期）与 `requestId`；HTTP 与流内共用分类器（`AUTH`、`QUOTA`、`RATE_LIMIT`、`CONTEXT_WINDOW_EXCEEDED`、`INVALID_REQUEST`、`SERVER`、`HTTP_<status>`）；新增 `EMPTY_RESPONSE`（completed 且没有任何内容块）与 `INVALID_TOOL_ARGUMENTS`（完成的工具调用参数必须是 JSON 对象） |
| R4 | Host schema 校验 `reasoningEfforts` 值形状、`defaultReasoningEffort` 是否属于声明档位 | **未做**（用户只批准前三项）。目前 schema 仍接受空字符串值、`null` 与任意 `defaultReasoningEffort` 字符串；适配器对空值/null 会省略 wire，不声明默认档位不在列表就不回传 `defaultEffort` |
| R5 | 未声明档位的行为 | 保持旧行为：选择未声明的非 `off` 档位时，wire 值回退为档位名；`off` 未声明则省略 |

### 2.5 质量与交付

| 编号 | 要求 | 当前实现 |
| --- | --- | --- |
| Q1 | 不修改 DSH 的 app.asar，只走公开扩展点 | 只注册 LLM adapter / 可配置供应商 / 模型发现 / client slot；对未知布局的只读兄弟节点用 CSS 隐藏 |
| Q2 | 修改后按 DSH 机制生效 | Host 改动（`index.js`、`src/*.js`）需重启 DSH；仅 `client.js` 改动刷新/重开窗口即可；保存 profile 立即生效（live update） |
| Q3 | 源码不包含密钥、密码或其他机密 | 2026-12-21 全目录扫描（模式匹配、高熵字面量、与真实凭据逐字节比对）0 命中；只出现凭据引用名、示例假值和公共端点；测试运行 JSON 无密钥 |
| Q4 | 文档分层：需求 / 设计 / 技术放 `docs/`，根 README 只保留最终用户视角 | 本目录三篇文档 + 精简后的 [README.md](../README.md) |

## 3. 需求演进中的关键修正

- **从“像原生”到“直接用原生”**：初版曾自造多种控件；用户明确“不要搞那么多选项……能引用组件就直接引用，不能就基于原始代码改”，最终改成复制原生 Models 组件和 CSS，视觉差异只剩本插件字段。
- **编辑态视觉**：先做成普通卡片，用户截图指出原生编辑态是灰底、且保存/取消应固定在模态底部；后改用原生 `.editor` + `rowCardOpen` 样式和 sticky `EditorFooter`。
- **收起态**：界面最初一直展开；用户补充“非编辑状态应折叠”，才加上观察原生行 class 的显隐逻辑。2026-12-21 又发现“保存后不收折”，补上成功路径的关闭调用。
- **显示名**：第一版规则把 `-` 去掉了，用户指出应为“替换为空格”；随后又追加品牌大小写纠错，并把显式手填名称的保留作为硬约束。
- **重试范围**：用户先说“先做前三个”，所以对比报告里的第 4 点（更严格的 schema 校验）和若干低优先级差异（例如历史 assistant 消息里的 reasoning block 回放、未声明档位回退）没有纳入本轮。
- **文档拆分**：原来只有 `docs/DETAIL.md`（实现笔记与用户说明混在一起）；这次拆成需求、设计、技术三篇，README 不再讲内部类名、slot、esbuild、测试命令等实现事实，插件详情页改为展示精简的 README。

## 4. 非目标与已知边界

- 不支持同一时间配置两份 Model Router（路由 id 与 DSH 注册表唯一性决定）；“删除后重新添加”是官方路径。
- `streamIdleTimeoutMs` 没有设置页输入框，只能手写 profile 字段；`defaultReasoningEffort` 也没有卡片控件，保持 profile 级兼容字段。
- 未做 Host schema 的第 4 点严格校验（见 R4）。
- 一段 assistant 历史消息里的 reasoning block 不会回放给模型（当前 buildInput 只保留 text 与 tool-call）。
- 只有图片会上传 OSS；`file` 块只转为一段文字说明。
- 内置复制组件中的容量 placeholder（`1M` / `128K`）仍是原生提示，不代表自动填入该值。
- DSH 若改动 `rowCardOpen` / `setupCard` / `_editorActions` 等内部类名，卡片的显隐与收起需同步适配。
- 添加草稿保存后也走同一套原生关闭按钮；如果某版 DSH 的添加面板不走这个按钮，仍需点面板自带的“取消”。

## 5. 验收与证据

- 离线功能测试：`ALIYUN_TEST_NO_NETWORK=1 node test/features.mjs` → 8 项全部通过
  （含 `RETRY_POLICY_IDLE_TIMEOUT_REASONING_FIXES` 回归块；运行后会在本地生成 `test/features-last-run.json`，该文件的输出目录不纳入版本库）。
- 真实网络回归：`node test/run.mjs` → 4 项（OSS 预签名、文本、工具调用、OSS 图片）；需外部凭据，不在离线验收范围。
- 构建：`node build.mjs` 生成 `client.js`；`node --check` 通过；client bundle 通过 `window.__ModuleLoader__` 的 VM 加载 smoke。
- 界面交互（灰底、折叠、保存收折）主要是用户在桌面里验收；代码侧做了构建与模块加载检查，没有把 UI 冒烟写成自动化测试。
- 敏感信息检查：见 Q3；没有把任何真实密钥写入本仓库。

## 6. 时间线（据对话整理）

| 日期 | 事项 |
| --- | --- |
| 2026-12-15 | 10 MB 请求体报错；提出“图片传对象存储，不内联”；后续实现为 OSS / 内联两种附件模式 |
| 2026-12-16 上午 | 排查“只能添加一次”；按“像原生第三方”重做设置卡片：API Key、模型列表、模型发现、高级设置、推理等级、编辑态样式与折叠 |
| 2026-12-16 晚间 | 模型显示名自动派生与品牌大小写；修正 `-` → 空格 |
| 2026-12-16 晚—17 日 | 对照 `llm-pi-ai` / `llm-deepseek` 检查请求重试与推理等级；实现用户批准的前三项修复；补重试策略设置 UI |
| 2026-12-21 | 保存成功后自动收折；源码敏感信息检查；文档按需求 / 设计 / 技术三篇重组 |
