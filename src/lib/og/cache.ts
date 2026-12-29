import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'

const CACHE_DIR = path.resolve('.astro-cache/og-images')

function getHash(data: string): string {
  return crypto.createHash('md5').update(data).digest('hex')
}

export async function getCachedOgImage(
  key: string,
  contentToHash: string,
  cacheDir: string = CACHE_DIR
): Promise<Buffer | null> {
  const hash = getHash(contentToHash)
  const cacheFilePath = path.join(cacheDir, `${key}-${hash}.png`)

  try {
    // Check if cache file exists
    await fs.access(cacheFilePath)
    // Read and return cache
    const cachedBuffer = await fs.readFile(cacheFilePath)
    return cachedBuffer
  } catch {
    // Cache miss
    return null
  }
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export async function setCachedOgImage(
  key: string,
  contentToHash: string,
  imageBuffer: Buffer,
  cacheDir: string = CACHE_DIR
): Promise<void> {
  const hash = getHash(contentToHash)
  const cacheFilePath = path.join(cacheDir, `${key}-${hash}.png`)
  const targetDir = path.dirname(cacheFilePath)
  const keyBase = path.basename(key)
  const staleFilePattern = new RegExp(`^${escapeRegExp(keyBase)}-[0-9a-f]{32}\\.png$`)
  const targetFileName = path.basename(cacheFilePath)

  try {
    // Ensure cache directory (and any nested slug subdirectories) exists
    await fs.mkdir(targetDir, { recursive: true })

    // Clean up older cache files for this exact key to prevent cache inflation
    try {
      const files = await fs.readdir(targetDir)
      for (const file of files) {
        if (staleFilePattern.test(file) && file !== targetFileName) {
          await fs.unlink(path.join(targetDir, file))
        }
      }
    } catch (err) {
      console.warn('Failed to clean up old cache files', err)
    }

    // Write new cache file
    await fs.writeFile(cacheFilePath, imageBuffer)
  } catch (error) {
    console.error(`Failed to write cache for key: ${key}`, error)
  }
}
