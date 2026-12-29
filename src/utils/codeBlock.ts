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
    if (hex || dec) {
      const codePoint = hex ? parseInt(hex, 16) : parseInt(dec, 10)
      if (codePoint >= 0 && codePoint <= 0x10ffff) {
        return String.fromCodePoint(codePoint)
      }
      return match
    }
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
