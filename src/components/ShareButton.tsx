import { useEffect, useState } from 'react'
import { Check, ChevronDown, Link2 } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SocialIcon } from '@/components/SocialIcon'
import { generateShareUrl } from '@/utils/share-url'
import type { ShareLink } from '@/types'

interface ShareButtonProps {
  url: string
  title: string
  description?: string
  targets: ShareLink[]
}

export function ShareButton({ url, title, description, targets }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <div className="inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="复制文章链接"
        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-l border border-border bg-muted/40 px-3 font-mono text-xs tracking-wide text-foreground transition-colors hover:bg-muted focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {copied ? (
          <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        ) : (
          <Link2 className="size-3.5" aria-hidden="true" />
        )}
        <span>{copied ? '已复制' : '复制链接'}</span>
      </button>
      <span aria-live="polite" role="status" className="sr-only">
        {copied ? '文章链接已复制到剪贴板' : ''}
      </span>

      {targets.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="分享文章"
            className="inline-flex h-9 w-8 cursor-pointer items-center justify-center rounded-r border border-l-0 border-border bg-muted/40 text-foreground transition-colors hover:bg-muted focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <ChevronDown className="size-3.5" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="w-44 rounded border border-border bg-background p-1 shadow-lg ring-0"
          >
            {targets.map((target) => (
              <DropdownMenuItem
                key={target.name}
                render={
                  <a
                    href={generateShareUrl(target.name, url, title, description)}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                className="flex cursor-pointer items-center gap-2.5 rounded-sm px-2.5 py-2 font-mono text-xs tracking-wide text-foreground hover:bg-muted"
              >
                <SocialIcon name={target.name} className="size-3.5" />
                <span>{target.linkTitle}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}
