import type { PostCardProps } from '@/types'

function formatMonoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const PostCard: React.FC<PostCardProps> = ({
  title,
  description,
  date,
  href,
  image,
  tags,
  readingTime,
}: PostCardProps) => {
  const eyebrow = tags?.[0] ?? 'ARTICLE'

  return (
    <article>
      <a
        href={href}
        data-testid="post-card"
        className="group flex flex-col gap-5 p-5 transition-colors hover:bg-muted/60 sm:p-8 md:flex-row md:items-center md:gap-8"
      >
        {image && (
          <div className="aspect-[2/1] w-full shrink-0 overflow-hidden border border-border bg-muted md:w-[320px]">
            <img
              src={image}
              alt={title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        )}

        <div className="flex min-w-0 grow flex-col gap-2.5">
          <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
            // {eyebrow}
          </span>

          <h3 className="text-xl leading-snug font-medium text-foreground transition-colors group-hover:text-primary">
            {title}
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>

          {tags && tags.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-3 font-mono text-xs tracking-wide text-muted-foreground uppercase md:w-28 md:flex-col md:items-end md:gap-1.5 md:text-right">
          <time dateTime={date.toISOString()}>{formatMonoDate(date)}</time>
          {readingTime && <span className="text-muted-foreground/80">{readingTime}</span>}
        </div>
      </a>
    </article>
  )
}

export default PostCard
