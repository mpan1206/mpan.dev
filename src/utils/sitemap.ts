import { getPostUrl } from './getPostPaths'
import { readFileSync, readdirSync } from 'node:fs'

let lastmodByPath: Map<string, string> | null = null

export function parseFrontmatterPublishDate(raw: string): Date | null {
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!fmMatch) return null

  const dateMatch = fmMatch[1].match(/^publishDate:\s*(.+)$/m)
  if (!dateMatch) return null

  const cleaned = dateMatch[1]
    .replace(/\s+#.*$/, '')
    .trim()
    .replace(/^(['"])(.*)\1$/, '$2')
  const date = new Date(cleaned)
  return Number.isNaN(date.valueOf()) ? null : date
}

function initLastmodMap() {
  if (lastmodByPath) return
  lastmodByPath = new Map<string, string>()
  const postsDir = new URL('../content/posts/', import.meta.url)

  try {
    for (const file of readdirSync(postsDir, { recursive: true })) {
      const fileStr = String(file)
      if (!/\.(md|mdx)$/.test(fileStr)) continue
      const raw = readFileSync(new URL(fileStr, postsDir), 'utf-8')
      const date = parseFrontmatterPublishDate(raw)
      if (!date) continue
      const slug = fileStr.replace(/\.(md|mdx)$/, '').replace(/\\/g, '/')
      lastmodByPath.set(getPostUrl(slug), date.toISOString())
    }
  } catch (error) {
    console.error('Error reading posts for sitemap lastmod:', error)
  }
}

export function getLastmod(url: string): string | undefined {
  initLastmodMap()
  try {
    const { pathname } = new URL(url)
    return lastmodByPath!.get(pathname)
  } catch {
    return undefined
  }
}
