import config from '@/config'
import { SocialIcon } from '@/components/SocialIcon'
import { Mail, Search } from 'lucide-react'
import { SiAstro, SiReact, SiShadcnui, SiTailwindcss, SiTypescript } from 'react-icons/si'

const START_YEAR = 2026

const BUILT_WITH = [
  { name: 'Astro', url: 'https://astro.build/', Icon: SiAstro },
  { name: 'React', url: 'https://react.dev/', Icon: SiReact },
  { name: 'TypeScript', url: 'https://www.typescriptlang.org/', Icon: SiTypescript },
  { name: 'Tailwind CSS', url: 'https://tailwindcss.com/', Icon: SiTailwindcss },
  { name: 'shadcn/ui', url: 'https://ui.shadcn.com/', Icon: SiShadcnui },
  { name: 'Pagefind', url: 'https://pagefind.app/', Icon: Search },
]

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
        <div className="grid grid-cols-1 gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1.6fr_0.7fr_1.4fr] lg:px-10">
          <div>
            <p className="mb-3 font-mono text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
              // Built With
            </p>
            <ul className="grid max-w-sm grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-muted-foreground sm:grid-cols-3 md:grid-cols-2">
              {BUILT_WITH.map(({ name, url, Icon }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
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
            <p className="mb-3 font-mono text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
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
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-4 font-mono text-xs text-muted-foreground sm:px-8 lg:px-10">
          <span>
            <span data-footer-year data-start-year={START_YEAR}>
              {yearRange}
            </span>{' '}
            &copy; {config.site.meta.title}
          </span>
          <a
            target="_blank"
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground hover:underline"
          >
            CC BY-NC-SA 4.0
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
