import type { PostCardProps } from '@/types'
import { formatMonoDate } from '@/utils/formatDate'

const PostCard: React.FC<PostCardProps> = ({
  title,
  description,
  date,
  formattedDate,
  href,
  tags,
  readingTime,
}: PostCardProps) => {
  const primaryTag = tags?.[0]
  const displayDate = formattedDate ?? formatMonoDate(date)

  return (
    <article className="h-full bg-background">
      <a
        href={href}
        data-testid="post-card"
        className="group flex h-full flex-col p-5 transition-colors outline-none hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-8 lg:p-10"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
            <time dateTime={date.toISOString()}>{displayDate}</time>
            {readingTime && (
              <>
                <span aria-hidden="true">·</span>
                <span>{readingTime}</span>
              </>
            )}
          </div>
          {primaryTag && (
            <span className="border border-border bg-muted/40 px-2 py-0.5 font-mono text-xs text-muted-foreground">
              {primaryTag}
            </span>
          )}
        </div>

        <h3 className="mb-3 text-xl leading-snug font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>

        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>

        <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-foreground">
          <span>阅读全文</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </div>
      </a>
    </article>
  )
}

export default PostCard
