import * as React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HighlightedCodeContent } from '@/components/HighlightedCodeContent'
import { tokenizeCode } from '@/lib/highlighter'

describe('tokenizeCode', () => {
  it('tokenizes supported languages and aliases into plain token arrays', async () => {
    const tsTokens = await tokenizeCode('const x: number = 1', 'ts')
    expect(tsTokens).not.toBeNull()
    expect(tsTokens).toHaveLength(1)
    expect(tsTokens![0].map((t) => t.content).join('')).toBe('const x: number = 1')

    const astroTokens = await tokenizeCode('---\nconst a = 1\n---', 'astro')
    expect(astroTokens).not.toBeNull()
    expect(astroTokens).toHaveLength(3)
  })

  it('returns null for unknown or empty languages', async () => {
    expect(await tokenizeCode('hello', '')).toBeNull()
    expect(await tokenizeCode('hello', 'unknown-lang-xyz')).toBeNull()
  })
})

describe('HighlightedCodeContent', () => {
  it('renders highlighted tokens without [object Object]', async () => {
    const code = 'const greeting = "hello"\n\nconsole.log(greeting)'
    const tokens = await tokenizeCode(code, 'typescript')
    const html = renderToStaticMarkup(React.createElement(HighlightedCodeContent, { code, tokens }))

    expect(html).toContain('data-slot="code-block-content"')
    expect(html).toContain('data-slot="code-block-line"')
    expect(html).toContain('greeting')
    expect(html).toContain('console')
    expect(html).not.toContain('[object Object]')
  })

  it('renders plain text fallback when tokens is null', () => {
    const code = 'line 1\nline 2'
    const html = renderToStaticMarkup(
      React.createElement(HighlightedCodeContent, { code, tokens: null })
    )

    expect(html).toContain('line 1')
    expect(html).toContain('line 2')
    expect(html).not.toContain('[object Object]')
  })
})
