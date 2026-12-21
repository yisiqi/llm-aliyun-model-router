/**
 * Minimal dependency-free Alibaba Cloud OSS helper.
 *
 * Uses OSS V1 header signatures for PUT/DELETE and query signatures for
 * short-lived presigned GET URLs. Only what this plugin needs is implemented.
 */
import { createHash, createHmac } from 'node:crypto'

const MIME_EXT = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

function encodeKey(key) {
  return String(key).split('/').map(encodeURIComponent).join('/')
}

function hmacSha1(secret, text) {
  return createHmac('sha1', secret).update(text).digest('base64')
}

export class OssError extends Error {
  constructor(message, status, body) {
    super(message)
    this.name = 'OssError'
    this.status = status
    this.body = body
  }
}

export class OssClient {
  constructor(options) {
    this.bucket = options.bucket
    this.endpoint = String(options.endpoint).replace(/^https?:\/\//, '').replace(/\/+$/, '')
    this.accessKeyId = options.accessKeyId
    this.accessKeySecret = options.accessKeySecret
    this.keyPrefix = (options.keyPrefix ?? '').replace(/^\/+/, '')
    if (this.keyPrefix && !this.keyPrefix.endsWith('/')) this.keyPrefix += '/'
    this.host = `${this.bucket}.${this.endpoint}`
  }

  objectKey(data, mediaType) {
    const digest = createHash('sha256').update(data).digest('hex')
    const ext = MIME_EXT[mediaType] ?? 'bin'
    return `${this.keyPrefix}${digest}.${ext}`
  }

  async upload(key, data, contentType = 'application/octet-stream') {
    const date = new Date().toUTCString()
    const stringToSign = `PUT\n\n${contentType}\n${date}\n/${this.bucket}/${key}`
    const signature = hmacSha1(this.accessKeySecret, stringToSign)
    const response = await fetch(`https://${this.host}/${encodeKey(key)}`, {
      method: 'PUT',
      headers: {
        'content-type': contentType,
        'content-length': String(data.length),
        date,
        authorization: `OSS ${this.accessKeyId}:${signature}`,
      },
      body: data,
    })
    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new OssError(
        `OSS upload failed (${response.status}): ${body.slice(0, 300)}`,
        response.status,
        body,
      )
    }
    return { key, bytes: data.length }
  }

  async delete(key) {
    const date = new Date().toUTCString()
    const stringToSign = `DELETE\n\n\n${date}\n/${this.bucket}/${key}`
    const signature = hmacSha1(this.accessKeySecret, stringToSign)
    const response = await fetch(`https://${this.host}/${encodeKey(key)}`, {
      method: 'DELETE',
      headers: { date, authorization: `OSS ${this.accessKeyId}:${signature}` },
    })
    if (!response.ok && response.status !== 404) {
      const body = await response.text().catch(() => '')
      throw new OssError(
        `OSS delete failed (${response.status}): ${body.slice(0, 300)}`,
        response.status,
        body,
      )
    }
  }

  /**
   * Generate a short-lived OSS presigned GET URL.
   * NOTE: OSS presigned URLs are reusable until they expire; they are not
   * single-use by themselves.
   */
  presignGetUrl(key, ttlSeconds = 300) {
    const expires = Math.floor(Date.now() / 1000) + Math.max(1, Math.floor(ttlSeconds))
    const stringToSign = `GET\n\n\n${expires}\n/${this.bucket}/${key}`
    const signature = hmacSha1(this.accessKeySecret, stringToSign)
    return `https://${this.host}/${encodeKey(key)}`
      + `?OSSAccessKeyId=${encodeURIComponent(this.accessKeyId)}`
      + `&Expires=${expires}`
      + `&Signature=${encodeURIComponent(signature)}`
  }
}
