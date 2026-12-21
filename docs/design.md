# 设计说明

本文描述本插件对用户可见的产品形态：设置卡片怎么摆、什么情况下显示什么、换来的交互是什么。数值和样式来自 `src/client/router.tsx`、`router-copy.ts`、`aliyun-models.module.css` 以及复制的原生 `ModelsSection.module.css`。实现见 [technical.md](./technical.md)，需求来源见 [requirements.md](./requirements.md)。

## 1. 在 DSH 设置页里的位置

- 供应商显示名：**阿里云 Model Router**；供应商 id / 路由 id：`aliyun-model-router`。
- 未配置时，它出现在 **设置 → 模型 → 添加模型提供商 → 第三方模型提供商 → 提供商** 的下拉里，名字前带供应商 id 方便键入定位（`aliyun-model-router（阿里云 Model Router）`）。
- 配置后，它作为 **设置 → 模型** 的一个普通供应商行出现。行头包含：显示名、“自定义”标签、凭据状态圆点、**编辑** 按钮、**删除** 按钮（只有用户层有 profile 时才可删）。
- 同一时间只能有一份 Model Router 配置。删除后它回到添加下拉中，可以重新添加。

```
设置 → 模型
┌─ 阿里云 Model Router   自定义  ●        编辑   删除 ─┐   ← 未编辑（收起）
├─ 点“编辑”后 ↓                                       ┤
│  ┌─ 灰色编辑区 ───────────────────────────────────┐  │
│  │ API Key  [masked / 输入框]                       │  │
│  │ 模型列表（原生 ModelListEditor）                 │  │
│  │  ▸ 高级设置                                   │  │
│  │    API 协议 | API 地址                          │  │
│  │    重试策略                                    │  │
│  │    独立附件存储（OSS） [开关]                   │  │
│  │ ────────────────────────────────────          │  │
│  │ [取消]                                [保存]    │  │  ← sticky footer
└──┴──────────────────────────────────────────────┴──┘
```

## 2. 编辑区：从上到下

### 2.1 API Key

- 复用原生 `ApiKeyInput`，有凭据时只显示掩码，永不回显明文。
- 状态与提示（由凭据 `describe` 结果驱动）：
  - 已保存在凭据库（`source === 'file'`）：显示已保存掩码和“更换 API 密钥”“清除 API 密钥”操作。
  - 仅从环境变量检测到：显示“已检测到环境变量（引用名）”，提示可以留空。
  - 两者都没有：显示“未检测到环境变量…”提示，输入新的 Key。
- “清除 API 密钥”只是**暂存**：提示“保存以清除已保存的 API 密钥，并改用环境认证”；点保存后才真正删除凭据。
- “留空”表示沿用已保存的凭据或环境变量；新输入的值会先做 `apiKeyFailure`（空、非法字符）检查。

### 2.2 模型列表（原生 `ModelListEditor`）

- 空列表表示使用适配器内置的默认目录：只有一个 `qwen/deepseek-v4.1-flash-1214`，上下文 1M、输入 text/image、推理档位默认 low/high/max。
- 有模型时只提供列出的模型；每行可折叠/展开、拖动排序、删除。
- 行内字段：模型 ID（必填，不重复）、显示名称（可留空 → 自动派生）、上下文窗口、最大输出 token 数、输入类型（文本 / 图片）、**推理等级**。
- **获取可用模型**：`GET {baseURL}/models`；请求优先用输入框里尚未保存的 API Key，其次已保存凭据/环境变量。打开弹窗后可搜索、全选/取消全选、多选；“更新列表”写进草稿，点 **保存** 才生效（取消则丢弃）。没有勾选任何模型时不允许“更新列表”。获取过程中按钮转 busy；暂存了清除 Key 或 Key 文本非法时，按钮禁用并提示。弹窗和搜索沿用原生组件与样式。
- 没有保存过 profile 的**添加草稿**里，模型列表同样可用；草稿的 `settingsNs` 与 `provider` 会传给发现接口。

### 2.3 高级设置（原生 `FoldSection`，默认收起）

按顺序：

1. **API 协议 + API 地址**（一行两个原生 `field`）：
   - 协议下拉只有 `OpenAI Responses`（协议值 `openai-responses`）。如果手写 profile 里是其他值，会显示为禁用的选项，保存时报“当前适配器仅支持 OpenAI Responses 协议”。
   - API 地址默认 `https://model-router.edu-aliyun.com/v1`，可编辑；保存时要求是有效的 `http(s)` URL，并去掉末尾 `/`。外部已有其它地址的旧配置不会被强制改回默认。
2. **重试策略**（原生 `RetryPolicyEditor`，设置页按 Host 下发的 schema 渲染）：
   - 模式二选一：`normal`（默认，“仅临时错误”：按错误码和次数上限重试）或 `always`（“所有错误”：一直重试到成功或本轮被停止）。
   - `normal` 展开的字段：最大重试次数（默认 5，非负整数）、错误码多选（默认 `EMPTY_RESPONSE`、`INVALID_TOOL_ARGUMENTS`、`RATE_LIMIT`、`SERVER`、`TIMEOUT`、`TRANSPORT`；可勾选其它内置码，也可添加自定义非空码）、退避（初始延迟、最大延迟、抖动比例，默认 500 ms / 10000 ms / 0.1）。
   - `always` 只有退避字段；从 `normal` 切过来时，界面保留的 `maxRetries`/`retryableCodes` 在运行时被忽略。
   - 未设置时继承 DSH 的默认策略。选中的模式或任何字段出错都会在提交前拦住并定位到字段。
   - 切换成“默认”时不会在 profile 里留下空 policy 对象；只有实际输入过才会写。
3. **独立附件存储（OSS）**：
   - 一个原生 `Switch` 开关 + 一段说明文字。关闭时（新 profile 默认）图片以 base64 内联，不调用 OSS、不需要 OSS 凭据。
   - 开启后依次出现：**OSS Bucket**、**OSS Endpoint（地域节点）**；**对象前缀**、**预签名 URL 有效期（秒）**；**专用 AccessKey ID**、**专用 AccessKey Secret**（password 框）。
   - 默认值：Bucket `model-router`、Endpoint `oss-cn-beijing.aliyuncs.com`、前缀 `dsh/`、TTL 300 秒。
   - 已保存的 AccessKey 不会显示；placeholder 变为“已保存，留空表示保持不变”。两个输入框必须**成对**填写或都留空；开启 OSS 时凭据必须存在（新填写的成对值，或之前已经配置好的引用）。否则阻止保存并提示。
   - 保存时新填写的 AccessKey 对先写入凭据库，再写 profile 的引用；之后字段清空。

### 2.4 底部按钮与保存流程

- **保存**：先做本地校验（URL、协议、模型行、推理档位、OSS 字段/凭据），失败时首个错误字段用原生样式标红，必要时自动展开“高级设置”，并把焦点移到第一个 `aria-invalid` 字段。
- 校验通过后，按顺序：
  1. 若填了新的 OSS AccessKey 对 → 写凭据库；
  2. 写 profile（一次性替换整段 `profile`）；
  3. 若暂存了清除 API Key → 删除该凭据；
  4. 若有新输入的 API Key → 写凭据库；
  5. 刷新凭据状态；
  6. **收起编辑态**：与原生同类卡片点击 Apply 后的行为一致。保存失败、凭据保存失败、Host 拒绝写入都会留在编辑态并显示错误。
- **取消**：恢复为已保存的草稿、清空所有新输入、丢弃暂存的 Key 删除、清除错误、收起该行；不删除已保存的凭据。添加草稿里则关闭整个添加面板。
- **保存成功后不会残留“已保存”提示**：卡片在行收起时清掉 saved 状态，再次点“编辑”看到的是干净的表单。
- 保存成功立即生效，无需重启；profile 与凭据引用写入 `~/.dsh/profiles/desktop/cordis.patch.yml` 与 `~/.dsh/.credentials.yaml`。

## 3. 模型行里的推理等级

沿用原生 `ModelReasoningEfforts` 的布局：一个总开关，打开后是两列表格（**档位** / **API 参数值**），可“添加档位”、每行删除。

- 档位可选：`off`、`minimal`、`low`、`medium`、`high`、`xhigh`、`max`。
- 新打开默认三个档位 **low / high / max**，API 参数值与档位同名。
- 每个 `off` 以外的档位必须有非空参数值；至少保留一个非 `off` 档位。
- `off` 的 API 参数值可不填（为空表示“不发送 reasoning”）；如果给 `off` 填了值（如 `none`），请求会发送 `reasoning: { effort: "none" }`，用于“总是在思考、需要显式关闭”的模型。
- 关闭总开关 = 该模型不支持推理，保存为 `reasoningEfforts: false`；此时即使 profile 有 `defaultReasoningEffort` 也不会向该模型发送 reasoning。
- 数据形态是 `{ 档位: "wire 值" }`；早期保存的 `string[]` 仍能读入，并在下次保存时变成对象。

## 4. 模型显示名

未手填显示名时由模型 ID 派生：

| 模型 ID | 显示名 |
| --- | --- |
| `qwen/deepseek-v4.1-flash-1214` | `DeepSeek V4.1 Flash 1214` |
| `qwen/MiniMax/MiniMax-M2.7/v1` | `MiniMax M2.7` |
| `qwen/glm-5.3/v1` | `GLM 5.3` |
| `qwen/gpt-4o-mini/v1` | `GPT 4o Mini` |
| `qwen3.8-max` | `Qwen3.8 Max` |

规则与行为：

1. 去掉末尾的 `/v1`、`/v2`…（可带小版本）版本段；
2. 取最后一个 `/` 后的模型名（去掉前面的供应商/路径前缀）；
3. 按 `-` 分词，每段首字母大写，已知品牌用约定大小写（`DeepSeek`、`MiniMax`、`ChatGPT`、`Moonshot`、`Mistral`、`Hunyuan`、`OpenAI`、`Gemini`、`Claude`、`Doubao`、`Llama`、`Qwen`、`Kimi`、`Grok`、`ERNIE`、`GPT`、`GLM`），最后用**一个空格**连接（`-` 被替换，不是删除）；
4. 用户手工填写的显示名始终保留；空名称或与 ID 完全相同的旧占位名视为“没填”，自动更新。获取模型、勾选新模型、修改模型 ID 时也按这条规则补名。

设置页、模型选择器和适配器对外声明的名称都用同一个派生函数。

## 5. 附件：OSS 与内联两种模式

```
用户消息里的图片
      │
      ├─ oss.enabled === false ──→ data:<mime>;base64,...  → input_image.image_url
      │
      └─ oss.enabled === true  ──→ sha256 → 上传 oss://<bucket>/<prefix><sha256>.<ext>
                                   → 生成预签名 GET URL（TTL 默认 300s）
                                   → input_image.image_url = 预签名 URL
```

- 对象名是内容寻址的 `dsh/<sha256>.<ext>`；同一内容、同一 OSS 目标只上传一次，后续请求只重新生成 URL。
- 上传缓存按 bucket / endpoint / keyPrefix / 内容 / MIME 区分；修改目标后会重新上传。
- 模型拿到的只是短时 URL；对象本身按常规对象保留，可在 OSS 控制台用生命周期规则清理 `dsh/` 前缀。
- 预签名 URL 在有效期内可被重复访问（不是一次性签名）。
- 文本与工具调用不走 OSS；`file` 附件只以一行文字说明出现，不上传。

## 6. 错误与重试时的用户可见行为

- 请求失败会依据错误码由 DSH 的请求重试层决定是否自动重试；卡片上配置的“重试策略”就是给这一层的提供方策略。插件本身不循环重试。
- `Retry-After` 响应头（或 `retry-after-ms`）会被读成建议等待时间，DSH 重试层会尽量遵守。
- 空闲超过 `streamIdleTimeoutMs`（默认 5 分钟，profile 里手写）没有任何流数据，会中止这次请求并作为 `TIMEOUT` 交给重试层；用户在两次读取之间慢慢等待不算超时。
- 空响应、参数不是合法 JSON 对象的工具调用、连接中断、流提前结束都会是明确的错误码，便于重试层判断；`max-tokens` 截断的工具调用保留部分参数并以“最大 token 数”结束，不报参数错误。
- 401/403 是认证错误，402/配额不足是 `QUOTA`（默认策略不重试），429 是 `RATE_LIMIT`，上下文过长、请求无效、服务端错误各有单独错误码，界面不直接展示这些内部错误码，但重试策略的错误码选择会用到它们。

## 7. 已知限制（用户可见）

- 一份配置只能对应一个路由：同一供应商不能同时添加两次。
- `streamIdleTimeoutMs`、`defaultReasoningEffort`、`defaultMaxTokens` 没有设置页输入框，需要手写 profile。
- 设置页里，内置 **编辑** 按钮还可能让 DSH 挂载它自己的“unknown layout”只读编辑器；那部分被隐藏了，编辑请用本插件卡片上的字段和“保存”。
- 如果 DSH 之后的版本改动供应商行的内部类名（`rowCardOpen` / `setupCard` 等），卡片的显隐和收折可能失效，需要跟随适配。
- 添加草稿保存成功后，沿用与已配置行相同的原生关闭路径（点击原生编辑器自带的“取消”按钮）一并关闭添加面板。
- `maxTokens` 等容量字段的 placeholder（`1M` / `128K`）只是原生提示，不代表默认值。
