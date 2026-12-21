import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  AliyunModelRouterAdapter,
  OssClient,
  normalizeConfig,
} from '../index.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const workspace = path.resolve(here, '..', '..')
const creds = {}
for (const line of fs.readFileSync(path.join(os.homedir(), '.dsh', '.credentials.yaml'), 'utf8').split('\n')) {
  const m = line.match(/^\s*([A-Z][A-Z0-9_]*):\s*(\S+)\s*$/)
  if (m) creds[m[1]] = m[2]
}
const resolveCredential = async ref => creds[ref]

const config = normalizeConfig({
  provider: 'aliyun-model-router-oss',
  displayName: '阿里云 Model Router',
  baseURL: 'https://model-router.edu-aliyun.com/v1',
  apiKeyEnv: 'ALIYUN_MODEL_ROUTER_API_KEY',
  defaultReasoningEffort: 'low',
  oss: {
    bucket: 'model-router',
    endpoint: 'oss-cn-beijing.aliyuncs.com',
    keyPrefix: 'dsh/',
    urlTtlSeconds: 300,
    accessKeyIdEnv: 'ALIBABA_CLOUD_ACCESS_KEY_ID',
    accessKeySecretEnv: 'ALIBABA_CLOUD_ACCESS_KEY_SECRET',
  },
  models: [{
    id: 'qwen/deepseek-v4.1-flash-1214',
    name: 'DeepSeek V4.1 Flash 1214',
    contextWindow: 1000000,
    input: ['text', 'image'],
    reasoningEfforts: ['low', 'high', 'max'],
  }],
})

const oss = new OssClient({
  bucket: config.oss.bucket,
  endpoint: config.oss.endpoint,
  keyPrefix: 'dsh-test/',
  accessKeyId: creds.ALIBABA_CLOUD_ACCESS_KEY_ID,
  accessKeySecret: creds.ALIBABA_CLOUD_ACCESS_KEY_SECRET,
})

const pngPath = path.join(workspace, 'aliyun-model-router-demo', 'secret-code.png')
const png = fs.readFileSync(pngPath)
const expectedCode = 'ROUTER-1214-K7Q9'
let okCount = 0
const results = []
const record = (name, detail) => {
  okCount++
  results.push({ name, detail })
  console.log(`PASS ${name}: ${detail}`)
}

async function collect(adapter, options) {
  const chunks = []
  for await (const chunk of adapter.stream(options)) chunks.push(chunk)
  return chunks
}

function summarize(chunks) {
  const text = chunks.filter(c => c.type === 'text-delta').map(c => c.text).join('')
  const blocks = chunks.filter(c => c.type === 'block-end').map(c => c.block)
  const finish = chunks.find(c => c.type === 'finish')?.reason
  const usage = chunks.find(c => c.type === 'usage')?.usage
  return { text, blocks, finish, usage, chunks }
}

// 1. OSS raw upload / private / presign
{
  const key = oss.objectKey(png, 'image/png')
  await oss.upload(key, png, 'image/png')
  const anon = await fetch(`https://model-router.oss-cn-beijing.aliyuncs.com/${key}`)
  assert.equal(anon.status, 403, 'anonymous OSS access must be denied')
  const signed = oss.presignGetUrl(key, 120)
  const got = await fetch(signed)
  assert.equal(got.status, 200)
  const bytes = Buffer.from(await got.arrayBuffer())
  assert.equal(bytes.length, png.length)
  assert.equal(createHash('sha256').update(bytes).digest('hex'), createHash('sha256').update(png).digest('hex'))
  await oss.delete(key)
  record('OSS', `private anonymous=403, presigned GET=200 (${bytes.length} bytes), cleanup ok`)
}

const adapter = new AliyunModelRouterAdapter({
  config,
  oss,
  resolveCredential,
  getAttachments: () => undefined,
})

// 2. Text call
{
  const chunks = await collect(adapter, {
    provider: config.provider,
    model: 'qwen/deepseek-v4.1-flash-1214',
    reasoningEffort: 'low',
    messages: [{ role: 'user', content: [{ type: 'text', text: '请只回答两个字：收到' }] }],
  })
  const s = summarize(chunks)
  assert.ok(s.text.includes('收到'), `unexpected text: ${s.text}`)
  assert.equal(s.finish.kind, 'stop')
  record('TEXT', `reply=${JSON.stringify(s.text)}, finish=${s.finish.kind}, usage=${JSON.stringify(s.usage)}`)
}

// 3. Tool call
{
  const chunks = await collect(adapter, {
    provider: config.provider,
    model: 'qwen/deepseek-v4.1-flash-1214',
    reasoningEffort: 'low',
    tools: [{
      name: 'get_weather',
      description: '查询指定城市天气',
      parameters: {
        type: 'object',
        properties: { city: { type: 'string', description: '城市名' } },
        required: ['city'],
        additionalProperties: false,
      },
    }],
    messages: [{ role: 'user', content: [{ type: 'text', text: '请调用 get_weather 工具查询北京天气，不要直接回答。' }] }],
  })
  const s = summarize(chunks)
  const toolCall = s.blocks.find(b => b.type === 'tool-call')
  assert.ok(toolCall, `no tool call block: ${JSON.stringify(s.chunks)}`)
  assert.equal(toolCall.name, 'get_weather')
  assert.equal(JSON.parse(toolCall.arguments).city, '北京')
  assert.equal(s.finish.kind, 'tool-calls')
  record('TOOL_CALL', `name=${toolCall.name}, id=${toolCall.id}, args=${toolCall.arguments}, finish=${s.finish.kind}`)
}

// 4. Image through OSS presigned URL
let uploadedKey
{
  const fakeAttachments = {
    async readImageRequest() {
      return { data: png, mediaType: 'image/png' }
    },
  }
  const imageAdapter = new AliyunModelRouterAdapter({
    config,
    oss,
    resolveCredential,
    getAttachments: () => fakeAttachments,
  })
  const chunks = await collect(imageAdapter, {
    provider: config.provider,
    model: 'qwen/deepseek-v4.1-flash-1214',
    reasoningEffort: 'low',
    messages: [{
      role: 'user',
      content: [
        { type: 'text', text: 'Read the exact code printed in this image. Reply with only the code.' },
        {
          type: 'image',
          attachment: {
            attachmentId: 'test-image',
            mediaType: 'image/png',
            bytes: png.length,
            width: 1400,
            height: 300,
            name: 'secret-code.png',
          },
        },
      ],
    }],
  })
  const s = summarize(chunks)
  assert.ok(s.text.includes(expectedCode), `model did not read image URL: ${s.text}`)
  assert.equal(s.finish.kind, 'stop')
  const usage = s.usage
  uploadedKey = `dsh-test/${createHash('sha256').update(png).digest('hex')}.png`
  const head = await fetch(oss.presignGetUrl(uploadedKey, 60))
  assert.equal(head.status, 200, 'uploaded object must exist under content-addressed key')
  await oss.delete(uploadedKey)
  record('IMAGE_URL', `model read ${expectedCode} via OSS presigned URL, usage=${JSON.stringify(usage)}, cleanup ok`)
}

const report = {
  timestamp: new Date().toISOString(),
  model: 'qwen/deepseek-v4.1-flash-1214',
  ossBucket: 'model-router',
  ok: okCount,
  results,
}
fs.writeFileSync(path.join(here, 'last-run.json'), JSON.stringify(report, null, 2))
console.log(`\nALL PASS (${okCount})`)
