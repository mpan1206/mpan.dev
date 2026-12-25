import { describe, expect, it } from 'vitest'
import { parseFrontmatterPublishDate } from '@/utils/sitemap'

describe('parseFrontmatterPublishDate', () => {
  it('parses unquoted ISO date in frontmatter', () => {
    const raw = `---\ntitle: Hello\npublishDate: 2026-01-15\n---\n\nBody`
    const date = parseFrontmatterPublishDate(raw)
    expect(date?.toISOString()).toBe('2026-01-15T00:00:00.000Z')
  })

  it('parses quoted date and strips inline YAML comment', () => {
    const raw = `---\npublishDate: "2026-02-20" # initial publish\n---\n`
    const date = parseFrontmatterPublishDate(raw)
    expect(date?.toISOString()).toBe('2026-02-20T00:00:00.000Z')
  })

  it('ignores publishDate appearing in article body', () => {
    const raw = `---\ntitle: Test\n---\n\npublishDate: 2026-01-01\n`
    expect(parseFrontmatterPublishDate(raw)).toBeNull()
  })

  it('returns null for invalid date', () => {
    const raw = `---\npublishDate: not-a-date\n---\n`
    expect(parseFrontmatterPublishDate(raw)).toBeNull()
  })
})
