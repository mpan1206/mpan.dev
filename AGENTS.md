# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

Personal website & blog: **Astro 7 + React 19 + TypeScript + shadcn/ui + Tailwind CSS v4**.

Static site (no SSR adapter). Content-driven: blog posts and project showcases via Astro content collections (MD / MDX).

Author: Min Pan (mpan1206). Site language: zh-CN. Live at <https://mpan.dev>.

## Stack

| Layer           | Choice                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------ |
| Framework       | Astro 7 (`astro` ^7), file-based routing in `src/pages/`                                                           |
| UI islands      | React 19 via `@astrojs/react`                                                                                      |
| Components      | shadcn/ui `base-nova`; primitives from `@base-ui/react`                                                            |
| Styling         | Tailwind CSS v4 via `@tailwindcss/vite`, tokens in `theme.css` (`@theme inline`), `tw-animate-css` for transitions |
| Content         | Astro content collections (MDX via `@astrojs/mdx`), glob loader                                                    |
| Code blocks     | `shiki` + `rehypeCodeMeta` + `MdxPre.astro` + shadcn `CodeBlock` (`github-light` / `github-dark`)                  |
| Diagrams        | `rehype-mermaid` (build-time SVG rendering of standard `mermaid` code blocks, `neutral` theme)                     |
| Search          | `pagefind` ^1 (post-build index, React UI in `src/components/search/`, opened from `/posts/` or `⌘K`)              |
| OG images       | Static `public/og.png` (default) + per-post images via frontmatter `image` (`src/assets/images/*`)                 |
| Icons           | `lucide-react` + `react-icons` (social/share brand icons)                                                          |
| Font            | Inter Variable (`@fontsource-variable/inter`)                                                                      |
| Language        | TypeScript strict (`extends: astro/tsconfigs/strict`), path alias `@/*` → `./src/*`                                |
| Package manager | **pnpm** only (`packageManager` pinned in `package.json`)                                                          |
| Node            | `engines.node` `>=24.0.0` (`.nvmrc`)                                                                               |
| Unit tests      | `vitest` ^5 — config in `vitest.config.ts`, test files at `tests/unit/**/*.test.ts`                                |
| E2E tests       | `@playwright/test` ^1 — config in `playwright.config.ts`, test files at `tests/e2e/**/*.spec.ts`                   |

## Commands

```bash
pnpm install       # install deps
pnpm dev           # dev server
pnpm build         # playwright install chromium + astro build + pagefind --site dist
pnpm preview       # preview production build
pnpm lint          # ESLint (flat config; **/*.{ts,tsx} only)
pnpm format        # Prettier write (astro + tailwindcss plugins)
pnpm format:check  # Prettier check
pnpm typecheck     # astro check (.astro + .ts/.tsx)
pnpm test          # vitest run (unit tests, no build needed)
pnpm test:watch    # vitest watch mode
pnpm test:e2e      # playwright test (requires prior pnpm build)
pnpm test:e2e:ui   # playwright test --ui (interactive)
```

CI (`.github/workflows/ci.yml`) runs: `lint` → `format:check` → `typecheck` → `test` → `build` → `test:e2e` with `pnpm install --frozen-lockfile`.

Add shadcn/ui components (prefer CLI over hand-rolling equivalents):

```bash
npx shadcn@latest add <component>
```

Config: `components.json` (style `base-nova`, CSS variables, aliases under `@/`).

## Layout

```
src/
├── assets/                    # Assets processed by Vite
│   └── images/                # Local cover/OG images
├── pages/                     # Routes (.astro / .ts → URLs)
│   ├── index.astro            # / (split hero, 2x2 projects, writing, tech index, experience)
│   ├── 404.astro              # 404
│   ├── robots.txt.ts          # /robots.txt (dynamic)
│   ├── rss.xml.ts             # /rss.xml
│   ├── posts/
│   │   ├── index.astro        # /posts/ (PostArchive + Pagefind Search)
│   │   └── [slug].astro       # /posts/:slug (blog post)
│   └── projects/
│       └── index.astro        # /projects/ (ProjectList)
├── layouts/                   # Layout shells
│   ├── Layout.astro           # Base HTML shell, SEO/OG, FOUC-free theme init, ClientRouter
│   └── PostLayout.astro       # Reading layout (sticky TOC, copy actions, tags/share, prev/next)
├── components/
│   ├── ui/                    # shadcn/ui primitives (17: alert, badge, button, code-block, dialog,
│   │                          #   dropdown-menu, empty, input-group, input, kbd, scroll-area, sheet,
│   │                          #   skeleton, spinner, textarea, toggle-group, toggle)
│   ├── search/                # Pagefind search UI (React)
│   │   ├── Search.tsx         # Orchestrator (listens to `mpan:open-search` custom event)
│   │   ├── SearchDialog.tsx   # Modal/dialog shell
│   │   ├── SearchTrigger.tsx  # Optional trigger button (hidden on /posts/ via `hideTrigger`)
│   │   ├── SearchInput.tsx    # Query input
│   │   ├── SearchResults.tsx  # Result list
│   │   ├── SearchHit.tsx      # Single result item
│   │   ├── SearchGroup.tsx    # Grouped results
│   │   ├── SearchEmpty.tsx    # Empty state
│   │   ├── SearchLoading.tsx  # Loading state
│   │   ├── SearchFooter.tsx   # Footer with keyboard hints
│   │   └── hooks/             # usePagefind, useKeyboard, useMobile
│   ├── Header.astro           # Sticky header (logo, nav, social icons, ThemeToggle, MobileMenu)
│   ├── Footer.tsx             # 3-column directory footer + centered copyright bar
│   ├── Main.astro             # Content wrapper (`flush` for full-width wireframe sections)
│   ├── ThemeToggle.astro      # Light/dark toggle with View Transition wipe
│   ├── MobileMenu.tsx         # Mobile nav sheet
│   ├── BackToTop.astro        # Circular scroll-progress ring back-to-top button
│   ├── TableOfContents.astro  # Desktop sticky TOC (h2/h3 + active marker)
│   ├── MobileTableOfContents.tsx  # Mobile TOC bottom sheet
│   ├── PostArchive.tsx        # /posts/ header, category dropdown, search trigger, hero + 2-col grid
│   ├── PostCard.tsx           # Text-only editorial post card
│   ├── PostFeaturedCover.tsx  # Featured/inline post cover (image or SVG/wireframe diagram)
│   ├── PostCopyActions.tsx    # Copy URL & raw Markdown buttons on post detail page
│   ├── ProjectList.tsx        # /projects/ category ToggleGroup + spaced 2-col bordered grid
│   ├── ProjectCard.tsx        # Project card (header above wireframe cover, highlights, tags, links)
│   ├── ProjectCover.tsx       # Pure CSS/HTML wireframe covers tailored per project
│   ├── MdxPre.astro           # MDX `<pre>` override wrapping shadcn CodeBlock + Shiki tokens
│   ├── HighlightedCodeContent.tsx  # Renders pre-tokenized Shiki lines + copy button React component
│   ├── CodeBlockCopyIsland.astro   # Hydrates copy button inside static `MdxPre.astro`
│   ├── Callout.tsx            # MDX callout/admonition built on Alert
│   └── SocialIcon.tsx         # Social/share brand icon switch
├── content/
│   ├── posts/                 # Blog posts (.md / .mdx)
│   └── projects/              # Project entries (.md / .mdx)
├── data/
│   ├── experiences.ts         # Work experience entries for homepage
│   └── skills.ts              # Skill domain entries for homepage technical index
├── lib/
│   ├── highlighter.tsx        # Shiki core highlighter (github-light / github-dark, lazy langs)
│   └── utils.ts               # cn() — clsx + tailwind-merge
├── utils/
│   ├── codeBlock.ts           # Extracts raw code text from rendered MDX `<pre>` slot HTML
│   ├── formatDate.ts          # Monospace date formatter (`YYYY-MM-DD`)
│   ├── getPostPaths.ts        # Post URL/path helper
│   ├── readingTime.ts         # Word-count based reading time (zh-CN)
│   ├── rehypeCodeMeta.ts      # Parses fenced code block `title` / lang metadata into `data-*`
│   ├── share-url.ts           # Share URL builders (Twitter, Weibo, QQ)
│   ├── sitemap.ts             # `lastmod` resolver for `@astrojs/sitemap`
│   └── withBase.ts            # Base-path asset URL helper
├── styles/
│   ├── global.css             # Imports Inter, Tailwind, plugins, and modular stylesheets
│   ├── theme.css              # `@theme inline` + `:root` / `.dark` OKLCH design tokens
│   ├── animations.css         # View Transition theme wipe rules
│   ├── components.css         # Wireframe `.wrapper` rails/ticks, nav indicator, `.post-prose`, `.vz-shine-text`
│   └── utilities.css          # `.hidden-scrollbar` utility
├── scripts/
│   └── theme.ts               # Client-side theme toggle controller (imported in Layout.astro)
├── config.ts                  # Site config (meta, locale, brand, nav, social, share)
├── types.ts                   # Shared config & component prop types + defineConfig helper
├── content.config.ts          # Content collection schemas (posts + projects)
└── env.d.ts                   # Astro + React type references
public/                        # Static assets (favicons, logos, default og.png, manifest, .assetsignore)
tests/
├── unit/                      # Vitest unit tests (9 files)
└── e2e/                       # Playwright E2E specs (4 files)
```

## Patterns

### Content collections

Posts and projects are defined in `src/content.config.ts` using the glob loader and Zod schemas (`astro/zod`).

**Posts** (`src/content/posts/`): `title`, `description`, `publishDate` (required); `tags`, `image`, `featured` (optional).

**Projects** (`src/content/projects/`): `title`, `description`, `publishDate` (required); `tags`, `image`, `githubUrl`, `demoUrl`, `npmUrl`, `featured`, `status`, `language`, `license`, `category` (`web` | `cli` | `devops` | `template` | `other`), `highlights` (optional).

### Astro + React

- Prefer **Astro** for pages, layouts, and static structure.
- Use **React** for interactive UI; hydrate from `.astro` with an appropriate `client:*` directive (e.g. `client:load`, `client:idle`, `client:media`).
- Import UI from `@/components/ui/...` and shared helpers from `@/lib/...`.
- Config values come from `@/config`.

```astro
---
import Layout from '@/layouts/Layout.astro'
import { Button } from '@/components/ui/button'
---

<Layout>
  <Button client:load>Click</Button>
</Layout>
```

### Config-driven site

`src/config.ts` defines all site-level data via a typed `defineConfig()` helper:

- `site.meta` — title, author, description, URL, email
- `site.locale` — lang (zh-CN), dir, timezone
- `site.brand` — favicon, logo, logoDark, ogImage, themeColor
- `nav` — navigation links (href + label); `Header.astro` prepends `/` (`首页`)
- `social` — social links with `placements` (`navbar`, `hero`, `footer`)
- `share` — share targets (`twitter`, `weibo`, `qq`)

### Search (Pagefind)

Search uses [Pagefind](https://pagefind.app/). `pnpm build` runs `pagefind --site dist` after `astro build` to index elements marked with `data-pagefind-body` (article pages). On `/posts/`, `PostArchive.tsx` dispatches the `mpan:open-search` window event to open `<Search client:idle hideTrigger />`; `useKeyboard` also binds `⌘K` / `Ctrl+K` / `/`.

### OG images

Posts declare cover/OG images via frontmatter `image` (validated by Astro's `image()` helper, stored under `src/assets/images/`). Pages without an explicit `image` fall back to `public/og.png` configured at `site.brand.ogImage`.

### Components & class names

- Variants: `class-variance-authority` (`cva`); merge with `cn()` from `@/lib/utils`.
- Prefer semantic theme tokens: `bg-background`, `text-foreground`, `bg-primary`, `border-border`, etc.
- All OKLCH tokens live in `src/styles/theme.css` (`@theme inline`, `:root`, `.dark`); `src/styles/global.css` imports fonts, Tailwind, plugins, and modular CSS files.
- Icons: `lucide-react` (UI icons) and `react-icons` (social/share brand icons).

### Mermaid diagrams

Mermaid diagrams are rendered at build time via `rehype-mermaid` (`theme: 'neutral'`). Use standard fenced code blocks with the `mermaid` language:

````markdown
```mermaid
graph TD
  A[Start] --> B[End]
```
````

### Code blocks (Shiki + shadcn `CodeBlock`)

Astro's built-in syntax highlighting is disabled (`markdown.syntaxHighlight: false`). `rehypeCodeMeta` preserves language and optional `title` metadata as `data-language` / `data-title`. `MdxPre.astro` tokenizes code at build time via `tokenizeCode()` in `src/lib/highlighter.tsx` (`github-light` / `github-dark`, switching via `.dark` class — no media query) and renders it inside `src/components/ui/code-block.tsx` with a hydrated copy button (`CodeBlockCopyIsland.astro`).

### Tooling conventions

- Prettier: no semicolons, single quotes, trailing commas `es5`, print width 100.
- ESLint flat config (`eslint.config.js`): JavaScript config (not `.mjs`), covers `**/*.{ts,tsx}`, ignores `dist` and `.astro`.
- Husky + lint-staged on commit: `*.{ts,tsx}` → `eslint --fix` + `prettier`; everything else → `prettier` only.
- Use **pnpm**, not npm/yarn, for installs and scripts.

## Agent rules

1. **Match existing style** — Read nearby files before editing; keep naming, imports, and formatting consistent.
2. **Minimal diffs** — Change only what the task needs; no drive-by refactors or unrelated file churn.
3. **Do not commit secrets** — No API keys, tokens, or `.env` contents (`.env*` is gitignored).
4. **Prefer CLI for shadcn** — `npx shadcn@latest add <name>`; avoid inventing a parallel UI kit.
5. **Do not hand-edit lockfile** — Change deps via `pnpm add` / `pnpm remove`.
6. **Verify before claiming done** — At minimum run what CI runs for your change: `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, and `pnpm build` when relevant.
7. **Astro client directives** — Interactive React components used from `.astro` need an appropriate `client:*` directive.
8. **Path alias** — Use `@/` for `src/` imports; avoid deep relative paths when the alias works.
9. **Content changes** — Posts and projects go in `src/content/`; validate frontmatter against schemas in `content.config.ts`.
10. **Build includes Pagefind** — `pnpm build` also runs `pagefind --site dist`; the build output must include a search index.
11. **CSS organization** — Tokens in `theme.css`; imports/base in `global.css`; animations in `animations.css`; component styles in `components.css`; utilities in `utilities.css`.
12. **Config, not hardcoding** — Use `src/config.ts` for site metadata, nav links, and social links instead of hardcoding values in templates.
13. **Tests** — Unit tests (Vitest) go in `tests/unit/`. E2E tests (Playwright) go in `tests/e2e/`. Unit tests must not depend on a build; E2E tests run against `pnpm preview` and require `pnpm build` first.

## Out of scope (unless asked)

- Rewriting the design system away from shadcn / base-nova / `@base-ui/react`
- Switching package managers or Node major without reason
- Adding SSR, an Astro adapter, backend, auth, or DB without an explicit request
- Changing the content collection schema or loader strategy

## Related docs

- `README.md` — site overview, tech stack, commands, and licenses
- `DESIGN.md` — visual design system tokens, layout rules, and component specs
- `components.json` — shadcn generator config
- `src/config.ts` — site-wide configuration
- `src/content.config.ts` — content collection schemas
- `src/types.ts` — TypeScript type definitions for config and components
- `.github/workflows/ci.yml` — required checks on PRs
