import { useId } from 'react'

interface PostFeaturedCoverProps {
  id: string
  title: string
  image?: string
  tags?: string[]
  readingTime?: string
  formattedDate?: string
}

/**
 * Architectural wireframe cover for the featured post slot on `/posts/`.
 * Uses explicit frontmatter images when provided; otherwise renders a
 * self-contained monochrome editorial diagram that adapts to light/dark themes.
 */
export function PostFeaturedCover({
  id,
  title,
  image,
  tags,
  readingTime,
  formattedDate,
}: PostFeaturedCoverProps) {
  const patternId = useId()

  if (image) {
    return (
      <div className="aspect-[2/1] w-full overflow-hidden border border-border bg-background">
        <img
          src={image}
          alt={title}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    )
  }

  if (id === 'frontend-testing') {
    return (
      <div className="w-full border border-border bg-background p-4">
        <svg
          viewBox="0 0 560 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-auto w-full text-foreground"
          aria-hidden="true"
        >
          <defs>
            <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="currentColor" fillOpacity="0.14" />
            </pattern>
          </defs>
          <rect width="560" height="280" fill={`url(#${patternId})`} />
          <rect
            x="12"
            y="12"
            width="536"
            height="256"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M12 20V12H20M540 12H548V20M12 260V268H20M540 268H548V260"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.25"
          />
          <text
            x="28"
            y="34"
            fill="currentColor"
            fillOpacity="0.6"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="11"
            letterSpacing="1.2"
          >
            // TESTING ARCHITECTURE PYRAMID
          </text>
          <text
            x="532"
            y="34"
            textAnchor="end"
            fill="currentColor"
            fillOpacity="0.45"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="11"
          >
            CI / CD GATE
          </text>

          <rect
            x="150"
            y="54"
            width="260"
            height="48"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.85"
            strokeWidth="1.25"
          />
          <text
            x="166"
            y="74"
            fill="currentColor"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="11"
            fontWeight="600"
          >
            03 / E2E &amp; VISUAL
          </text>
          <text
            x="166"
            y="91"
            fill="currentColor"
            fillOpacity="0.62"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="11"
          >
            Playwright · Critical Flows
          </text>
          <rect
            x="364"
            y="66"
            width="34"
            height="22"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <text
            x="381"
            y="81"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.7"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="10"
          >
            10%
          </text>

          <line
            x1="280"
            y1="102"
            x2="280"
            y2="118"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeDasharray="3 3"
            strokeWidth="1"
          />

          <rect
            x="96"
            y="118"
            width="368"
            height="54"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.25"
          />
          <text
            x="112"
            y="140"
            fill="currentColor"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="11"
            fontWeight="600"
          >
            02 / COMPONENT &amp; CONTRACT
          </text>
          <text
            x="112"
            y="158"
            fill="currentColor"
            fillOpacity="0.62"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="11"
          >
            Testing Library · MSW API Mocking
          </text>
          <rect
            x="418"
            y="133"
            width="34"
            height="22"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <text
            x="435"
            y="148"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.7"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="10"
          >
            30%
          </text>

          <line
            x1="280"
            y1="172"
            x2="280"
            y2="188"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeDasharray="3 3"
            strokeWidth="1"
          />

          <rect
            x="42"
            y="188"
            width="476"
            height="58"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <text
            x="58"
            y="211"
            fill="currentColor"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="11"
            fontWeight="600"
          >
            01 / UNIT, HOOKS &amp; STATIC
          </text>
          <text
            x="58"
            y="230"
            fill="currentColor"
            fillOpacity="0.62"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="11"
          >
            Vitest · TypeScript · ESLint · Fast Feedback
          </text>
          <rect
            x="472"
            y="206"
            width="34"
            height="22"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <text
            x="489"
            y="221"
            textAnchor="middle"
            fill="currentColor"
            fillOpacity="0.7"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="10"
          >
            60%
          </text>
        </svg>
      </div>
    )
  }

  const displayTags = tags?.slice(0, 3) ?? []
  const eyebrow = displayTags[0] ?? 'ARTICLE'

  return (
    <div className="relative flex aspect-[2/1] w-full flex-col justify-between overflow-hidden border border-border bg-background p-5 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-border pb-2.5 text-muted-foreground">
        <span className="uppercase">// {eyebrow}</span>
        {formattedDate && <span className="tabular-nums">{formattedDate}</span>}
      </div>

      <div className="my-auto py-4">
        <p className="line-clamp-2 font-sans text-lg leading-snug font-semibold tracking-tight text-foreground sm:text-xl">
          {title}
        </p>
        {displayTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {displayTags.map((tag) => (
              <span
                key={tag}
                className="border border-border bg-muted/40 px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-2.5 text-muted-foreground">
        <span>mpan.dev / posts</span>
        {readingTime && <span>{readingTime}</span>}
      </div>
    </div>
  )
}
