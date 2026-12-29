import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { getCachedOgImage, setCachedOgImage } from '@/lib/og/cache'

describe('OG image cache', () => {
  let tmpDir: string

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'og-cache-test-'))
  })

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true })
  })

  it('returns null on cache miss', async () => {
    const result = await getCachedOgImage('post-slug', 'some content', tmpDir)
    expect(result).toBeNull()
  })

  it('returns the buffer after setting cache', async () => {
    const key = 'post-slug'
    const content = 'title: Hello World'
    const buffer = Buffer.from('fake-png-data')

    await setCachedOgImage(key, content, buffer, tmpDir)
    const result = await getCachedOgImage(key, content, tmpDir)

    expect(result).not.toBeNull()
    expect(result!.equals(buffer)).toBe(true)
  })

  it('returns null for a different content hash (cache miss)', async () => {
    const key = 'post-slug'
    await setCachedOgImage(key, 'original content', Buffer.from('img-v1'), tmpDir)

    // Different content → different hash → cache miss
    const result = await getCachedOgImage(key, 'different content', tmpDir)
    expect(result).toBeNull()
  })

  it('cleans up old cache files when content changes', async () => {
    const key = 'post-slug'
    await setCachedOgImage(key, 'content-v1', Buffer.from('img-v1'), tmpDir)
    await setCachedOgImage(key, 'content-v2', Buffer.from('img-v2'), tmpDir)

    const files = await fs.readdir(tmpDir)
    const keyFiles = files.filter((f) => f.startsWith(`${key}-`))
    // Only one file should remain (the latest)
    expect(keyFiles).toHaveLength(1)
  })

  it('different keys do not interfere with each other', async () => {
    const content = 'same content'
    const bufferA = Buffer.from('img-a')
    const bufferB = Buffer.from('img-b')

    await setCachedOgImage('key-a', content, bufferA, tmpDir)
    await setCachedOgImage('key-b', content, bufferB, tmpDir)

    const resultA = await getCachedOgImage('key-a', content, tmpDir)
    const resultB = await getCachedOgImage('key-b', content, tmpDir)

    expect(resultA!.equals(bufferA)).toBe(true)
    expect(resultB!.equals(bufferB)).toBe(true)
  })

  it('creates cache directory automatically if it does not exist', async () => {
    const nestedDir = path.join(tmpDir, 'nested', 'og-images')
    await setCachedOgImage('key', 'content', Buffer.from('data'), nestedDir)

    const result = await getCachedOgImage('key', 'content', nestedDir)
    expect(result).not.toBeNull()
  })

  it('supports nested slug keys and cleans up old files in subdirectories', async () => {
    const key = '2026/nested-post'
    await setCachedOgImage(key, 'v1', Buffer.from('img-v1'), tmpDir)
    await setCachedOgImage(key, 'v2', Buffer.from('img-v2'), tmpDir)

    const result = await getCachedOgImage(key, 'v2', tmpDir)
    expect(result!.equals(Buffer.from('img-v2'))).toBe(true)

    const files = await fs.readdir(path.join(tmpDir, '2026'))
    expect(files.filter((f) => f.startsWith('nested-post-'))).toHaveLength(1)
  })

  it('does not delete cache files of keys with overlapping prefixes', async () => {
    await setCachedOgImage('post', 'content-v1', Buffer.from('img-post-v1'), tmpDir)
    await setCachedOgImage('post-extra', 'content-extra', Buffer.from('img-extra'), tmpDir)
    await setCachedOgImage('post', 'content-v2', Buffer.from('img-post-v2'), tmpDir)

    const postResult = await getCachedOgImage('post', 'content-v2', tmpDir)
    const extraResult = await getCachedOgImage('post-extra', 'content-extra', tmpDir)

    expect(postResult!.equals(Buffer.from('img-post-v2'))).toBe(true)
    expect(extraResult!.equals(Buffer.from('img-extra'))).toBe(true)
  })

  it('uses MD5 hash of content as cache key', async () => {
    const key = 'slug'
    const content = 'my content'
    await setCachedOgImage(key, content, Buffer.from('img'), tmpDir)

    const expectedHash = crypto.createHash('md5').update(content).digest('hex')
    const files = await fs.readdir(tmpDir)
    expect(files.some((f) => f === `${key}-${expectedHash}.png`)).toBe(true)
  })
})
