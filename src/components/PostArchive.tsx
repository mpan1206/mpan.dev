import { useMemo, useState } from 'react'
import { FileText, SearchIcon, X } from 'lucide-react'
import PostCard from '@/components/PostCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export interface ArchivePostItem {
  id: string
  title: string
  description: string
  href: string
  image?: string
  publishDate: string
  formattedDate: string
  year: number
  tags: string[]
  readingTime: string
}

interface PostArchiveProps {
  posts: ArchivePostItem[]
}

const ARCHIVE_GROUPS = [
  { key: 'all', label: '全部', match: () => true },
  {
    key: 'engineering',
    label: '测试与工程化',
    match: (tags: string[]) =>
      tags.some((t) =>
        [
          'vitest',
          'playwright',
          'testing library',
          'msw',
          'prettier',
          'git',
          '工程化',
          '最佳实践',
          'ast',
        ].includes(t.toLowerCase())
      ),
  },
  {
    key: 'architecture',
    label: '架构与框架',
    match: (tags: string[]) =>
      tags.some((t) =>
        ['前端', '架构', 'astro', 'web开发', '静态网站生成器', '技术演进'].includes(t.toLowerCase())
      ),
  },
] as const

type ArchiveFilterKey = (typeof ARCHIVE_GROUPS)[number]['key']

export default function PostArchive({ posts }: PostArchiveProps) {
  const [selectedGroup, setSelectedGroup] = useState<ArchiveFilterKey>('all')
  const [query, setQuery] = useState('')

  const normalizedQuery = query.trim().toLowerCase()

  const filterTabs = useMemo(
    () =>
      ARCHIVE_GROUPS.map((group) => ({
        ...group,
        count: posts.filter((post) => group.match(post.tags)).length,
      })),
    [posts]
  )

  const filteredPosts = useMemo(() => {
    const active = ARCHIVE_GROUPS.find((g) => g.key === selectedGroup) ?? ARCHIVE_GROUPS[0]
    return posts.filter((post) => {
      if (!active.match(post.tags)) return false
      if (!normalizedQuery) return true
      const haystack = `${post.title} ${post.description} ${post.tags.join(' ')}`.toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [posts, selectedGroup, normalizedQuery])

  const yearGroups = useMemo(() => {
    const map = new Map<number, ArchivePostItem[]>()
    filteredPosts.forEach((post) => {
      const list = map.get(post.year) ?? []
      list.push(post)
      map.set(post.year, list)
    })
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0])
  }, [filteredPosts])

  const handleOpenGlobalSearch = () => {
    window.dispatchEvent(new CustomEvent('mpan:open-search'))
  }

  const handleReset = () => {
    setSelectedGroup('all')
    setQuery('')
  }

  return (
    <div className="flex grow flex-col">
      {/* Filter & Inline Search Toolbar */}
      <section aria-label="归档筛选与搜索" className="w-full border-t border-border bg-background">
        <div className="wrapper wrapper--ticks">
          <div className="flex flex-col justify-between gap-4 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
                // Filter
              </span>
              <ToggleGroup
                value={[selectedGroup]}
                onValueChange={(values) => {
                  if (values.length > 0) {
                    setSelectedGroup(values[0] as ArchiveFilterKey)
                  }
                }}
                variant="outline"
                size="sm"
                className="flex-wrap"
                aria-label="文章分类筛选"
              >
                {filterTabs.map(({ key, label, count }) => (
                  <ToggleGroupItem
                    key={key}
                    value={key}
                    className="gap-1.5 rounded-none font-mono text-xs focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span>{label}</span>
                    <Badge
                      variant="secondary"
                      className="h-4 min-w-4 rounded-none px-1 font-mono text-xs tabular-nums"
                    >
                      {count}
                    </Badge>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="flex w-full items-center gap-2 lg:w-auto">
              <div className="relative flex min-w-0 flex-1 items-center lg:w-72">
                <SearchIcon
                  className="pointer-events-none absolute left-3 size-3.5 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索标题、简介或标签…"
                  aria-label="搜索文章"
                  className="h-8 w-full rounded-none border border-border bg-background pr-8 pl-8 font-mono text-xs text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="清空搜索词"
                    className="absolute right-2 inline-flex size-5 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleOpenGlobalSearch}
                title="打开全站全文搜索 (⌘K)"
                aria-label="打开全站全文搜索"
                className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-none border border-border bg-muted/40 px-2.5 font-mono text-xs text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span>全文</span>
                <kbd className="font-mono text-xs text-muted-foreground">⌘K</kbd>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Year-grouped Post Cards (left cover + right description) */}
      <section
        aria-labelledby="archive-heading"
        className="w-full grow border-t border-border bg-background"
      >
        <div className="wrapper wrapper--ticks flex h-full flex-col">
          <h2 id="archive-heading" className="sr-only">
            全部文章
          </h2>

          {yearGroups.length > 0 ? (
            yearGroups.map(([year, items], groupIdx) => (
              <div
                key={year}
                className={groupIdx < yearGroups.length - 1 ? 'border-b border-border' : undefined}
              >
                <div className="border-b border-border bg-muted/30 px-5 py-2.5 sm:px-8 lg:px-10">
                  <h3 className="font-mono text-xs font-semibold tracking-widest text-foreground uppercase tabular-nums">
                    {year} · {String(items.length).padStart(2, '0')}{' '}
                    {items.length === 1 ? 'Article' : 'Articles'}
                  </h3>
                </div>

                <div className="flex flex-col divide-y divide-border">
                  {items.map((post) => (
                    <PostCard
                      key={post.id}
                      title={post.title}
                      description={post.description}
                      date={new Date(post.publishDate)}
                      href={post.href}
                      image={post.image}
                      tags={post.tags}
                      readingTime={post.readingTime}
                    />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="p-5 sm:p-8 lg:p-10">
              <Empty className="rounded-none border border-dashed border-border py-16">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <FileText />
                  </EmptyMedia>
                  <EmptyTitle>暂无匹配文章</EmptyTitle>
                  <EmptyDescription className="text-xs">
                    {normalizedQuery
                      ? `未找到包含「${query.trim()}」的文章，可尝试清空关键词或切换分类。`
                      : '当前筛选条件下没有找到文章，请重置筛选或使用全站搜索。'}
                  </EmptyDescription>
                </EmptyHeader>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleReset}
                  className="mt-4 rounded-none font-mono text-xs"
                >
                  重置筛选条件
                </Button>
              </Empty>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
