import { useEffect, useState } from 'react'
import { Check, Copy, Link2 } from 'lucide-react'

interface PostCopyActionsProps {
  url: string
  markdownSourceId: string
}

export function PostCopyActions({ url, markdownSourceId }: PostCopyActionsProps) {
  const [copiedState, setCopiedState] = useState<'url' | 'markdown' | null>(null)

  useEffect(() => {
    if (!copiedState) return
    const timer = window.setTimeout(() => setCopiedState(null), 1800)
    return () => window.clearTimeout(timer)
  }, [copiedState])

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopiedState('url')
    } catch {
      // Clipboard API unavailable
    }
  }

  const handleCopyMarkdown = async () => {
    try {
      const sourceEl = document.getElementById(markdownSourceId)
      if (!sourceEl?.textContent) return
      const payload = JSON.parse(sourceEl.textContent) as { markdown?: string }
      if (typeof payload.markdown !== 'string') return
      await navigator.clipboard.writeText(payload.markdown)
      setCopiedState('markdown')
    } catch {
      // Clipboard API or JSON parse unavailable
    }
  }

  const buttonClass =
    'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-none border border-border bg-background px-3 font-mono text-xs text-foreground transition-colors outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50'

  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={handleCopyUrl}
        aria-label="复制文章链接"
        className={buttonClass}
      >
        {copiedState === 'url' ? (
          <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        ) : (
          <Link2 className="size-3.5 text-muted-foreground" aria-hidden="true" />
        )}
        <span>{copiedState === 'url' ? '已复制' : '复制链接'}</span>
      </button>

      <button
        type="button"
        onClick={handleCopyMarkdown}
        aria-label="复制文章 Markdown 原文"
        className={buttonClass}
      >
        {copiedState === 'markdown' ? (
          <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5 text-muted-foreground" aria-hidden="true" />
        )}
        <span>{copiedState === 'markdown' ? '已复制' : '复制 Markdown'}</span>
      </button>

      <span aria-live="polite" role="status" className="sr-only">
        {copiedState === 'url'
          ? '文章链接已复制到剪贴板'
          : copiedState === 'markdown'
            ? '文章 Markdown 原文已复制到剪贴板'
            : ''}
      </span>
    </div>
  )
}
