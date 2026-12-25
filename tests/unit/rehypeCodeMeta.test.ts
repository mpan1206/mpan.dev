import { describe, expect, it } from 'vitest'
import { rehypeCodeMeta } from '@/utils/rehypeCodeMeta'

describe('rehypeCodeMeta', () => {
  it('copies language and double-quoted title onto pre', () => {
    const pre = {
      type: 'element',
      tagName: 'pre',
      properties: {},
      children: [
        {
          type: 'element',
          tagName: 'code',
          properties: { className: ['language-astro'] },
          data: { meta: 'title="src/pages/index.astro"' },
          children: [],
        },
      ],
    }
    const tree = { type: 'root', children: [pre] }

    rehypeCodeMeta()(tree)

    expect(pre.properties).toEqual({
      'data-language': 'astro',
      'data-title': 'src/pages/index.astro',
    })
  })

  it('supports single-quoted title and nested pre elements', () => {
    const pre = {
      type: 'element',
      tagName: 'pre',
      properties: {},
      children: [
        {
          type: 'element',
          tagName: 'code',
          properties: { className: ['language-ts'] },
          data: { meta: "title='src/config.ts'" },
          children: [],
        },
      ],
    }
    const tree = {
      type: 'root',
      children: [{ type: 'element', tagName: 'div', children: [pre] }],
    }

    rehypeCodeMeta()(tree)

    expect(pre.properties).toEqual({
      'data-language': 'ts',
      'data-title': 'src/config.ts',
    })
  })

  it('ignores missing meta and pre elements without code children', () => {
    const plainPre = {
      type: 'element',
      tagName: 'pre',
      properties: {},
      children: [{ type: 'element', tagName: 'code', properties: {}, children: [] }],
    }
    const nonCodePre = {
      type: 'element',
      tagName: 'pre',
      properties: {},
      children: [{ type: 'element', tagName: 'span', children: [] }],
    }

    rehypeCodeMeta()({ type: 'root', children: [plainPre, nonCodePre] })

    expect(plainPre.properties).toEqual({})
    expect(nonCodePre.properties).toEqual({})
  })
})
