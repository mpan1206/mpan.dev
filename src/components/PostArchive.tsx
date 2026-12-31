import { useMemo, useState } from 'react'
import { ChevronDown, FileText, SearchIcon } from 'lucide-react'
import PostCard from '@/components/PostCard'
import { PostFeaturedCover } from '@/components/PostFeaturedCover'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'

export interface ArchivePostItem {
  id: string
  title: string
  description: string
  href: string
  image?: string
  publishDate: string
  formattedDate: string
  tags: string[]
  readingTime: string
}

interface PostArchiveProps {
  posts: ArchivePostItem[]
}

const ARCHIVE_GROUPS = [
  { key: 'all', label: '全部分类', match: () => true },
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

  const filterOptions = useMemo(
    () =>
      ARCHIVE_GROUPS.map((group) => ({
        ...group,
        count: posts.filter((post) => group.match(post.tags)).length,
      })),
    [posts]
  )

  const activeGroup = useMemo(
    () => filterOptions.find((g) => g.key === selectedGroup) ?? filterOptions[0],
    [filterOptions, selectedGroup]
  )

  const filteredPosts = useMemo(
    () => posts.filter((post) => activeGroup.match(post.tags)),
    [posts, activeGroup]
  )

  const [featuredPost, ...gridPosts] = filteredPosts

  const handleOpenGlobalSearch = () => {
    window.dispatchEvent(new CustomEvent('mpan:open-search'))
  }

  return (
    <div className="flex grow flex-col">
      {/* Intro Header Band with Category Dropdown & Search Trigger */}
      <section className="w-full bg-background">
        <div className="wrapper px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div>
              <p
                lang="en"
                className="mb-2.5 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase tabular-nums"
              >
                // Writing · {String(filteredPosts.length).padStart(2, '0')}{' '}
                {filteredPosts.length === 1 ? 'Article' : 'Articles'}
              </p>
              <h1 className="mb-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                文章
              </h1>
              <p className="max-w-2xl text-base text-muted-foreground">
                关于设计与工程的思考、教程和见解。
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label="筛选文章分类"
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-none border border-border bg-background px-3.5 font-mono text-xs text-foreground transition-colors outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span>{activeGroup.label}</span>
                  <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-auto min-w-48 rounded-none border border-border bg-popover p-1 shadow-none ring-0"
                >
                  <DropdownMenuRadioGroup
                    value={selectedGroup}
                    onValueChange={(value) => setSelectedGroup(value as ArchiveFilterKey)}
                  >
                    {filterOptions.map(({ key, label, count }) => (
                      <DropdownMenuRadioItem
                        key={key}
                        value={key}
                        closeOnClick
                        className="cursor-pointer justify-between gap-4 rounded-none py-2 pl-2.5 font-mono text-xs text-muted-foreground data-[checked]:text-foreground"
                      >
                        <span>{label}</span>
                        <span className="tabular-nums">{String(count).padStart(2, '0')}</span>
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>

              <button
                type="button"
                onClick={handleOpenGlobalSearch}
                aria-label="打开全站全文搜索"
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-none border border-border bg-background px-3.5 font-mono text-xs text-muted-foreground transition-colors outline-none hover:bg-muted/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <SearchIcon className="size-3.5" aria-hidden="true" />
                <span>搜索</span>
                <kbd className="border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-xs text-foreground">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>
        </div>
      </section>

      {featuredPost ? (
        <>
          {/* Asymmetric Featured Hero */}
          <section
            aria-labelledby="featured-posts-heading"
            className="w-full border-t border-border bg-background"
          >
            <div className="wrapper wrapper--ticks">
              <h2 id="featured-posts-heading" className="sr-only">
                精选文章
              </h2>
              <article>
                <a
                  href={featuredPost.href}
                  data-testid="post-card"
                  className="group grid grid-cols-1 transition-colors outline-none hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
                >
                  <div className="flex h-full flex-col p-5 sm:p-8 lg:p-10">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
                        <span className="font-medium text-foreground uppercase">// Featured</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={featuredPost.publishDate}>
                          {featuredPost.formattedDate}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>{featuredPost.readingTime}</span>
                      </div>
                      {featuredPost.tags[0] && (
                        <span className="border border-border bg-muted/40 px-2 py-0.5 font-mono text-xs text-muted-foreground">
                          {featuredPost.tags[0]}
                        </span>
                      )}
                    </div>

                    <h3 className="mb-4 text-2xl leading-snug font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary lg:text-[1.75rem]">
                      {featuredPost.title}
                    </h3>

                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground lg:text-base">
                      {featuredPost.description}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-foreground">
                      <span>阅读全文</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center p-5 sm:p-6 lg:p-8"
                  >
                    <PostFeaturedCover
                      id={featuredPost.id}
                      title={featuredPost.title}
                      image={featuredPost.image}
                      tags={featuredPost.tags}
                      readingTime={featuredPost.readingTime}
                      formattedDate={featuredPost.formattedDate}
                    />
                  </div>
                </a>
              </article>
            </div>
          </section>

          {/* 2-Column Text-Only Editorial Grid */}
          {gridPosts.length > 0 && (
            <section
              aria-labelledby="archive-heading"
              className="w-full grow border-t border-border bg-background"
            >
              <div className="wrapper wrapper--ticks flex h-full flex-col">
                <h2 id="archive-heading" className="sr-only">
                  全部文章
                </h2>
                <div className="grid grid-cols-1 gap-px border-b border-border bg-border md:grid-cols-2">
                  {gridPosts.map((post, index) => {
                    const isOddLast = gridPosts.length % 2 === 1 && index === gridPosts.length - 1
                    return (
                      <div key={post.id} className={isOddLast ? 'md:col-span-2' : undefined}>
                        <PostCard
                          title={post.title}
                          description={post.description}
                          date={new Date(post.publishDate)}
                          formattedDate={post.formattedDate}
                          href={post.href}
                          tags={post.tags}
                          readingTime={post.readingTime}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          )}
        </>
      ) : (
        <section className="w-full grow border-t border-border bg-background">
          <div className="wrapper wrapper--ticks p-5 sm:p-8 lg:p-10">
            <Empty className="rounded-none border border-dashed border-border py-16">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FileText />
                </EmptyMedia>
                <EmptyTitle>暂无匹配文章</EmptyTitle>
                <EmptyDescription className="text-xs">
                  当前分类下没有找到文章，请重置筛选或使用全站搜索。
                </EmptyDescription>
              </EmptyHeader>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedGroup('all')}
                className="mt-4 rounded-none font-mono text-xs"
              >
                查看全部分类
              </Button>
            </Empty>
          </div>
        </section>
      )}
    </div>
  )
}
