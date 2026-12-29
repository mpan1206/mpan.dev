import { describe, expect, it } from 'vitest'
import { decodeHtmlEntities, extractCodeFromSlotHtml } from '@/utils/codeBlock'

describe('decodeHtmlEntities', () => {
  it('decodes named HTML entities', () => {
    expect(decodeHtmlEntities('&lt;div class=&quot;a&quot;&gt;a &amp; b&#39;s&lt;/div&gt;')).toBe(
      '<div class="a">a & b\'s</div>'
    )
  })

  it('decodes decimal and hex numeric entities', () => {
    expect(decodeHtmlEntities('&#123;&#x7D;')).toBe('{}')
  })

  it('leaves out-of-range numeric entities intact instead of throwing', () => {
    expect(decodeHtmlEntities('&#99999999; &#x110000;')).toBe('&#99999999; &#x110000;')
  })
})

describe('extractCodeFromSlotHtml', () => {
  it('strips outer code tags, decodes entities, and trims trailing newline', () => {
    const slotHtml = '<code class="language-ts">const x = a &lt; b &amp;&amp; c &gt; d\n</code>'
    expect(extractCodeFromSlotHtml(slotHtml)).toBe('const x = a < b && c > d')
  })

  it('handles code without trailing newline or attributes', () => {
    expect(extractCodeFromSlotHtml('<code>echo "hi"</code>')).toBe('echo "hi"')
  })
})
