import type { ProjectCardProps } from '@/types'
import { CATEGORY_LABELS } from '@/types'
import { ProjectCover } from '@/components/ProjectCover'
import { ArrowUpRight, Scale } from 'lucide-react'

const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Golang: '#00ADD8',
  Go: '#00ADD8',
  Python: '#3572A5',
  Rust: '#dea584',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Astro: '#ff5a03',
  Markdown: '#083fa1',
  JSON: '#292929',
  YAML: '#cb171e',
}

const getStatusBadge = (status: string) => {
  if (status.includes('活跃') || status.toLowerCase().includes('active')) {
    return { dotClass: 'bg-emerald-500', text: status }
  }
  if (status.includes('贡献') || status.includes('开发') || status.toLowerCase().includes('wip')) {
    return { dotClass: 'bg-indigo-500', text: status }
  }
  return { dotClass: 'bg-amber-500', text: status }
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  date,
  tags,
  githubUrl,
  demoUrl,
  npmUrl,
  license,
  status,
  language,
  category,
  highlights,
}: ProjectCardProps) => {
  const primaryLink = demoUrl || githubUrl || npmUrl
  const statusInfo = status ? getStatusBadge(status) : null

  const dateObj = typeof date === 'string' ? new Date(date) : date
  const isoString =
    dateObj instanceof Date && !isNaN(dateObj.getTime()) ? dateObj.toISOString() : ''
  const formattedDate =
    dateObj instanceof Date && !isNaN(dateObj.getTime())
      ? `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}`
      : ''

  const cover = (
    <ProjectCover title={title} category={category} language={language} license={license} />
  )

  return (
    <article className="group flex h-full flex-col bg-background transition-colors hover:bg-muted/60">
      <div className="border-b border-border p-5 pb-0 sm:p-6 sm:pb-0">
        <div className="mb-5">
          {primaryLink ? (
            <a
              href={primaryLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden
              tabIndex={-1}
              className="block"
            >
              {cover}
            </a>
          ) : (
            cover
          )}
        </div>
      </div>

      <div className="flex grow flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
            // {category ? CATEGORY_LABELS[category] || category : 'Project'}
          </span>

          {statusInfo && (
            <div className="inline-flex items-center gap-1.5 border border-border bg-background px-2 py-0.5 font-mono text-xs text-foreground">
              <span className={`size-1.5 rounded-full ${statusInfo.dotClass}`} aria-hidden="true" />
              <span>{statusInfo.text}</span>
            </div>
          )}
        </div>

        {primaryLink ? (
          <a
            href={primaryLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <h2 className="text-xl font-medium tracking-tight text-foreground transition-colors hover:text-primary">
              {title}
            </h2>
          </a>
        ) : (
          <h2 className="text-xl font-medium tracking-tight text-foreground">{title}</h2>
        )}

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        {highlights && highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5 border border-border bg-muted/30 p-3 text-xs text-foreground">
            {highlights.slice(0, 2).map((highlight) => (
              <li key={highlight} className="line-clamp-2 leading-snug">
                • {highlight}
              </li>
            ))}
          </ul>
        )}

        {tags && tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="border border-border bg-background px-2 py-0.5 font-mono text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5 font-mono text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              {isoString && (
                <time dateTime={isoString} className="tabular-nums">
                  {formattedDate}
                </time>
              )}
              {language && (
                <span className="inline-flex items-center gap-1.5 text-foreground" title="主要语言">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: languageColors[language] || 'currentColor' }}
                    aria-hidden="true"
                  />
                  {language}
                </span>
              )}
              {license && (
                <span className="inline-flex items-center gap-1" title="开源协议">
                  <Scale className="size-3.5" aria-hidden="true" />
                  {license}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} 在线演示`}
                  className="inline-flex items-center gap-1 border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground transition-colors outline-none hover:bg-muted hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span>体验</span>
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              )}
              {npmUrl && (
                <a
                  href={npmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} NPM 包`}
                  className="inline-flex items-center gap-1 border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground transition-colors outline-none hover:bg-muted hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span>NPM</span>
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} GitHub 仓库`}
                  className="inline-flex items-center gap-1 border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground transition-colors outline-none hover:bg-muted hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span>源码</span>
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
