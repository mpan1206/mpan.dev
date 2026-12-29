import config from '@/config'
import { SocialIcon } from '@/components/SocialIcon'
import { Mail } from 'lucide-react'

const START_YEAR = 2026

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()
  const yearRange = currentYear > START_YEAR ? `${START_YEAR}-${currentYear}` : `${START_YEAR}`
  const footerSocials = config.social.filter(
    (s) => s.placements.includes('hero') || s.placements.includes('navbar')
  )

  return (
    <footer className="box-border w-full border-t border-border bg-background">
      <div className="wrapper wrapper--ticks">
        {/* Directory Band */}
        <div className="grid grid-cols-1 gap-8 px-5 py-8 sm:px-8 md:grid-cols-[1.6fr_0.7fr_1.4fr] lg:px-10">
          <div>
            <a href="/" className="font-mono text-lg font-semibold tracking-tight text-foreground">
              {config.site.meta.title}
            </a>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {config.site.meta.description}
            </p>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
              // Navigation
            </p>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>
                <a href="/" className="transition-colors hover:text-foreground">
                  首页
                </a>
              </li>
              {config.nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
              // Connect
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground sm:grid-cols-3 md:grid-cols-2">
              {footerSocials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target={s.url.startsWith('http') ? '_blank' : undefined}
                    rel={s.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    title={s.linkTitle}
                    aria-label={s.linkTitle}
                    className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <SocialIcon name={s.name} className="size-4" />
                    <span>{s.linkTitle}</span>
                  </a>
                </li>
              ))}
              {config.site.meta.email && (
                <li>
                  <a
                    href={`mailto:${config.site.meta.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    <span>{config.site.meta.email}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-border px-5 py-4 font-mono text-xs text-muted-foreground sm:px-8 lg:px-10">
          <a
            target="_blank"
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground hover:underline"
          >
            CC BY-NC-SA 4.0
          </a>
          <span>
            <span data-footer-year data-start-year={START_YEAR}>
              {yearRange}
            </span>{' '}
            &copy; {config.site.meta.title}
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
