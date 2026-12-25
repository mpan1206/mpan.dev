interface HastNode {
  type?: string
  tagName?: string
  properties?: Record<string, unknown>
  data?: {
    meta?: unknown
  }
  children?: HastNode[]
}

/**
 * Rehype plugin that copies `language-*` and `title="..."` from fenced code
 * block `<code>` nodes onto their parent `<pre>` as `data-language` / `data-title`.
 */
export function rehypeCodeMeta() {
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      if (!node || typeof node !== 'object') return
      if (node.type === 'element' && node.tagName === 'pre' && Array.isArray(node.children)) {
        const codeNode = node.children.find(
          (child) => child && child.type === 'element' && child.tagName === 'code'
        )
        if (codeNode) {
          const classNames = Array.isArray(codeNode.properties?.className)
            ? codeNode.properties.className
            : []
          const langClass = classNames.find(
            (c): c is string => typeof c === 'string' && c.startsWith('language-')
          )
          const language = langClass ? langClass.slice('language-'.length) : ''
          const meta = typeof codeNode.data?.meta === 'string' ? codeNode.data.meta : ''
          const titleMatch = meta.match(/title=(?:"([^"]+)"|'([^']+)')/)
          const title = titleMatch ? (titleMatch[1] ?? titleMatch[2]) : ''

          node.properties = node.properties || {}
          if (language) node.properties['data-language'] = language
          if (title) node.properties['data-title'] = title
        }
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) visit(child)
      }
    }
    visit(tree)
  }
}
