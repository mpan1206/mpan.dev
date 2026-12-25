const NAMED_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#x27;': "'",
  '&apos;': "'",
  '&nbsp;': '\u00a0',
}

/**
 * Decode HTML entities produced by markdown/rehype inside `<code>` slots.
 */
export function decodeHtmlEntities(html: string): string {
  return html.replace(/&(?:#x([0-9a-fA-F]+)|#(\d+)|[a-zA-Z]+);/g, (match, hex, dec) => {
    if (hex) return String.fromCodePoint(parseInt(hex, 16))
    if (dec) return String.fromCodePoint(parseInt(dec, 10))
    return NAMED_ENTITIES[match] ?? match
  })
}

/**
 * Extract plain source code from the inner HTML of an MDX `<pre>` slot (`<code ...>...</code>`).
 */
export function extractCodeFromSlotHtml(slotHtml: string): string {
  const withoutWrapper = slotHtml
    .replace(/^\s*<code(?:\s[^>]*)?>/i, '')
    .replace(/<\/code>\s*$/i, '')
  const decoded = decodeHtmlEntities(withoutWrapper)
  return decoded.endsWith('\n') ? decoded.slice(0, -1) : decoded
}
