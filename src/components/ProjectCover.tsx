import type { ProjectCategoryKey } from '@/types'
import { CATEGORY_LABELS } from '@/types'

interface ProjectCoverProps {
  title: string
  category?: ProjectCategoryKey
  language?: string
  license?: string
}

/**
 * Pure CSS/HTML architectural wireframe covers tailored per project so the
 * projects grid stays visually distinct without depending on external images.
 */
export function ProjectCover({ title, category, language, license }: ProjectCoverProps) {
  if (title === 'create-vite-uniapp') {
    return (
      <div className="relative flex aspect-[2/1] w-full flex-col justify-between overflow-hidden border border-border bg-background p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-border pb-2 text-muted-foreground">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-foreground/25" />
            <span className="size-2 rounded-full bg-foreground/25" />
            <span className="size-2 rounded-full bg-foreground/25" />
          </span>
          <span>bash · {title}</span>
        </div>
        <div className="my-auto space-y-1.5 text-foreground">
          <div>
            <span className="text-muted-foreground">$</span> npx create-vite-uniapp my-app
          </div>
          <div className="text-muted-foreground">✓ 模板: Vue 3 + TypeScript + Pinia</div>
          <div className="text-muted-foreground">✓ 目标端: 微信小程序 / H5 / App</div>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-2 text-muted-foreground">
          <span>CLI SCAFFOLD</span>
          <span className="text-foreground">v2.x · Ready</span>
        </div>
      </div>
    )
  }

  if (title === '.github') {
    return (
      <div className="relative flex aspect-[2/1] w-full flex-col justify-between overflow-hidden border border-border bg-muted/30 p-4 font-mono text-xs">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>.github / community-health</span>
          <span className="border border-border bg-background px-1.5 py-0.5 text-foreground">
            Templates
          </span>
        </div>
        <div className="my-auto grid grid-cols-2 gap-2">
          <div className="border border-border bg-background p-2 text-foreground">README.md</div>
          <div className="border border-border bg-background p-2 text-foreground">
            ISSUE_TEMPLATE/
          </div>
          <div className="border border-border bg-background p-2 text-foreground">
            PULL_REQUEST.md
          </div>
          <div className="border border-border bg-background p-2 text-foreground">
            workflows/ci.yml
          </div>
        </div>
        <div className="flex items-center justify-between text-muted-foreground">
          <span>mpan1206/.github</span>
          <span>{license ?? 'MIT'}</span>
        </div>
      </div>
    )
  }

  if (title === 'renovate-config') {
    return (
      <div className="relative flex aspect-[2/1] w-full flex-col justify-between overflow-hidden border border-border bg-background p-4 font-mono text-xs">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>renovate-config · pipeline</span>
          <span className="inline-flex items-center gap-1.5 text-foreground">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Auto PR
          </span>
        </div>
        <div className="my-auto flex items-center justify-between gap-2">
          <div className="flex-1 border border-border bg-muted/40 px-2.5 py-2 text-center text-foreground">
            Deps Check
          </div>
          <span className="text-muted-foreground" aria-hidden="true">
            →
          </span>
          <div className="flex-1 border border-border bg-muted/40 px-2.5 py-2 text-center text-foreground">
            Group Rules
          </div>
          <span className="text-muted-foreground" aria-hidden="true">
            →
          </span>
          <div className="flex-1 border border-primary bg-primary px-2.5 py-2 text-center text-primary-foreground">
            Merge PR
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-2 text-muted-foreground">
          <span>Astro · Pinia · Tailwind</span>
          <span>Semantic Commit</span>
        </div>
      </div>
    )
  }

  if (title === 'mpan.dev') {
    return (
      <div className="relative flex aspect-[2/1] w-full flex-col justify-between overflow-hidden border border-border bg-muted/30 p-4 font-mono text-xs">
        <div className="flex items-center justify-between border border-border bg-background px-2.5 py-1.5 text-foreground">
          <span>mpan.dev</span>
          <span className="text-muted-foreground">首页 · 文章 · 项目</span>
        </div>
        <div className="my-auto grid grid-cols-3 gap-2">
          <div className="col-span-2 border border-border bg-background p-2.5">
            <div className="text-foreground">Astro 7 + React 19</div>
            <div className="mt-1 text-muted-foreground">Wireframe Architecture</div>
          </div>
          <div className="border border-border bg-background p-2.5 text-center">
            <div className="text-foreground">⌘K</div>
            <div className="mt-1 text-muted-foreground">Pagefind</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Tailwind v4 · shadcn/ui</span>
          <span>Light / Dark</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex aspect-[2/1] w-full flex-col justify-between overflow-hidden border border-border bg-muted/30 p-4 font-mono text-xs">
      <div className="flex items-center justify-between text-muted-foreground">
        <span>// {category ? CATEGORY_LABELS[category] : 'Project'}</span>
        {license && <span>{license}</span>}
      </div>
      <div className="my-auto border border-border bg-background p-3 text-center text-sm font-semibold text-foreground">
        {title}
      </div>
      <div className="flex items-center justify-between text-muted-foreground">
        <span>{language ?? 'Source'}</span>
        <span>Open Source</span>
      </div>
    </div>
  )
}
