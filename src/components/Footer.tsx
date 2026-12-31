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
  const footerSocials = config.social.filter((s) => s.placements.includes('footer'))

  return (
    <footer className="box-border w-full bg-background">
      <div className="wrapper wrapper--ticks">
        {/* Directory Band */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 px-5 py-10 sm:px-8 md:grid-cols-[1.2fr_0.5fr_1.2fr] lg:grid-cols-[2fr_1fr_3fr] lg:px-10">
          <div>
            <p className="mb-3 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              // Built With
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-muted-foreground sm:grid-cols-3 md:grid-cols-2">
              {BUILT_WITH.map(({ name, url, Icon }) => (
                <li key={name} className="flex">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm whitespace-nowrap transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              // Navigation
            </p>
            <ul className="flex flex-col gap-y-2.5 text-sm text-muted-foreground">
              <li className="flex">
                <a
                  href="/"
                  className="inline-flex items-center rounded-sm whitespace-nowrap transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  首页
                </a>
              </li>
              {config.nav.map((link) => (
                <li key={link.href} className="flex">
                  <a
                    href={link.href}
                    className="inline-flex items-center rounded-sm whitespace-nowrap transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
              // Connect
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-muted-foreground sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
              {footerSocials.map((s) => (
                <li key={s.name} className="flex">
                  <a
                    href={s.url}
                    target={s.url.startsWith('http') ? '_blank' : undefined}
                    rel={s.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    title={s.linkTitle}
                    aria-label={s.linkTitle}
                    className="inline-flex items-center gap-2 rounded-sm whitespace-nowrap transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <SocialIcon name={s.name} className="size-4 shrink-0" />
                    <span>{s.linkTitle}</span>
                  </a>
                </li>
              ))}
              {config.site.meta.email && (
                <li className="flex">
                  <a
                    href={`mailto:${config.site.meta.email}`}
                    className="inline-flex items-center gap-2 rounded-sm whitespace-nowrap transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    <span>{config.site.meta.email}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-border px-5 py-4 text-center font-mono text-xs text-muted-foreground sm:px-8 lg:px-10">
          <span>
            <span data-footer-year data-start-year={START_YEAR}>
              {yearRange}
            </span>{' '}
            &copy; {config.site.meta.title}
          </span>
          <span aria-hidden="true">·</span>
          <a
            target="_blank"
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
            rel="noopener noreferrer"
            className="rounded-sm transition-colors outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            CC BY-NC-SA 4.0
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
