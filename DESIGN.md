---
version: alpha
name: mpan.dev
description: Architectural wireframe personal blog and project showcase built with Astro 7, React 19, Tailwind CSS v4, and shadcn/ui (base-nova).
colors:
  background: 'oklch(1 0 0)'
  background-dark: 'oklch(0.145 0 0)'
  foreground: 'oklch(0.145 0 0)'
  foreground-dark: 'oklch(0.985 0 0)'
  card: 'oklch(1 0 0)'
  card-dark: 'oklch(0.205 0 0)'
  card-foreground: 'oklch(0.145 0 0)'
  card-foreground-dark: 'oklch(0.985 0 0)'
  popover: 'oklch(1 0 0)'
  popover-dark: 'oklch(0.205 0 0)'
  popover-foreground: 'oklch(0.145 0 0)'
  popover-foreground-dark: 'oklch(0.985 0 0)'
  primary: 'oklch(0.205 0 0)'
  primary-dark: 'oklch(0.922 0 0)'
  primary-foreground: 'oklch(0.985 0 0)'
  primary-foreground-dark: 'oklch(0.205 0 0)'
  secondary: 'oklch(0.97 0 0)'
  secondary-dark: 'oklch(0.269 0 0)'
  secondary-foreground: 'oklch(0.205 0 0)'
  secondary-foreground-dark: 'oklch(0.985 0 0)'
  muted: 'oklch(0.97 0 0)'
  muted-dark: 'oklch(0.269 0 0)'
  muted-foreground: 'oklch(0.556 0 0)'
  muted-foreground-dark: 'oklch(0.708 0 0)'
  accent: 'oklch(0.97 0 0)'
  accent-dark: 'oklch(0.269 0 0)'
  accent-foreground: 'oklch(0.205 0 0)'
  accent-foreground-dark: 'oklch(0.985 0 0)'
  destructive: 'oklch(0.577 0.245 27.325)'
  destructive-dark: 'oklch(0.704 0.191 22.216)'
  border: 'oklch(0.922 0 0)'
  border-dark: 'oklch(1 0 0 / 10%)'
  input: 'oklch(0.922 0 0)'
  input-dark: 'oklch(1 0 0 / 15%)'
  ring: 'oklch(0.708 0 0)'
  ring-dark: 'oklch(0.556 0 0)'
  callout-info: 'oklch(0.6 0.18 240)'
  callout-info-dark: 'oklch(0.7 0.15 240)'
  callout-warning: 'oklch(0.75 0.18 75)'
  callout-warning-dark: 'oklch(0.8 0.15 75)'
  callout-danger: 'oklch(0.577 0.245 27.325)'
  callout-danger-dark: 'oklch(0.704 0.191 22.216)'
  callout-tip: 'oklch(0.65 0.2 300)'
  callout-tip-dark: 'oklch(0.75 0.15 300)'
  callout-success: 'oklch(0.65 0.18 155)'
  callout-success-dark: 'oklch(0.75 0.15 155)'
  chart-1: 'oklch(0.87 0 0)'
  chart-2: 'oklch(0.556 0 0)'
  chart-3: 'oklch(0.439 0 0)'
  chart-4: 'oklch(0.371 0 0)'
  chart-5: 'oklch(0.269 0 0)'
  sidebar: 'oklch(0.985 0 0)'
  sidebar-dark: 'oklch(0.205 0 0)'
  sidebar-foreground: 'oklch(0.145 0 0)'
  sidebar-foreground-dark: 'oklch(0.985 0 0)'
  sidebar-primary: 'oklch(0.205 0 0)'
  sidebar-primary-dark: 'oklch(0.488 0.243 264.376)'
  sidebar-primary-foreground: 'oklch(0.985 0 0)'
  sidebar-primary-foreground-dark: 'oklch(0.985 0 0)'
  sidebar-accent: 'oklch(0.97 0 0)'
  sidebar-accent-dark: 'oklch(0.269 0 0)'
  sidebar-accent-foreground: 'oklch(0.205 0 0)'
  sidebar-accent-foreground-dark: 'oklch(0.985 0 0)'
  sidebar-border: 'oklch(0.922 0 0)'
  sidebar-border-dark: 'oklch(1 0 0 / 10%)'
  sidebar-ring: 'oklch(0.708 0 0)'
  sidebar-ring-dark: 'oklch(0.556 0 0)'
typography:
  sans:
    fontFamily: "'Inter Variable', sans-serif"
  heading:
    fontFamily: "'Inter Variable', sans-serif"
  mono:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
rounded:
  none: '0'
  base: '0.625rem'
  sm: 'calc(0.625rem * 0.6)'
  md: 'calc(0.625rem * 0.8)'
  lg: '0.625rem'
  xl: 'calc(0.625rem * 1.4)'
  2xl: 'calc(0.625rem * 1.8)'
  3xl: 'calc(0.625rem * 2.2)'
  4xl: 'calc(0.625rem * 2.6)'
spacing:
  base: '0.25rem'
  containerMax: '90rem'
  scrollPaddingTop: '6rem'
---

# Design System: mpan.dev

Authoritative design system specification extracted from `src/styles/` (`theme.css`, `global.css`, `components.css`, `animations.css`, `utilities.css`), `components.json`, and current Astro/React components. Site language: `zh-CN` (with English monospace eyebrows and display greeting). Theme toggle uses the `.dark` class on `<html>` (no `prefers-color-scheme` CSS media query fallback).

## 1. Visual Theme & Atmosphere

**Architectural wireframe minimalism**, inspired by VoidZero and shadcn/ui `base-nova` (`neutral` base palette).

- **Surfaces & Temperature**: Pure neutral zero-chroma grayscale — stark **Pure White (`#ffffff`)** canvas in light mode and **Carbon Black (`#0a0a0a`)** in dark mode. No warm beige or cool blue cast in structural surfaces.
- **Density & Framing**: Editorial, breathable vertical bands framed inside `.wrapper` (`max-width: min(90rem, calc(100vw - 2rem))`, continuous `1px` left/right rails at `>= 48rem`), with contained `1px` horizontal borders and `5px` triangular corner ticks (`.wrapper--ticks` top border/ticks, `.wrapper--ticks-bottom` bottom border/ticks). Horizontal dividers do **not** bleed past the outer `.wrapper` rails.
- **Elevation Philosophy**: Completely flat. Hierarchy comes from hairline borders (`1px`), `gap-px bg-border` seams inside sparse wireframe grids (homepage projects & experience, `/posts/` 2-column grid), explicit spaced `border border-border` cards on `/projects/`, subtle hover surface shifts (`hover:bg-muted/50` or `hover:bg-muted/60`), and `focus-visible` outer rings — never drop shadows.
- **Controlled Color Punctuation**: Color is reserved strictly for (1) the violet-indigo display text gradient (`.vz-shine-text`) on the homepage hero `<h1>`, (2) MDX `Callout` semantic accents, (3) subtle status indicator dots (active emerald, contributing indigo, other amber), (4) destructive states, and (5) programming language color dots.

## 2. Color Palette & Roles

All tokens are authored in `oklch` in `src/styles/theme.css` for uniform perceptual lightness across light and dark modes; approximate sRGB hex equivalents are listed for Stitch compatibility.

### Primary Foundation

| Token                                  | Light (OKLCH / Hex)            | Dark (OKLCH / Hex)             | Role                                                                         |
| :------------------------------------- | :----------------------------- | :----------------------------- | :--------------------------------------------------------------------------- |
| `--background`                         | `oklch(1 0 0)` / `#ffffff`     | `oklch(0.145 0 0)` / `#0a0a0a` | Root page canvas, sticky header, footer, cards, grid cells                   |
| `--card`                               | `oklch(1 0 0)` / `#ffffff`     | `oklch(0.205 0 0)` / `#171717` | Reserved card token (slightly lifted in dark mode)                           |
| `--popover`                            | `oklch(1 0 0)` / `#ffffff`     | `oklch(0.205 0 0)` / `#171717` | Dropdown menus, popovers, dialogs                                            |
| `--secondary` / `--muted` / `--accent` | `oklch(0.97 0 0)` / `#f5f5f5`  | `oklch(0.269 0 0)` / `#262626` | Hover fills (`hover:bg-muted/60`), subtle panels, tag chips                  |
| `--border`                             | `oklch(0.922 0 0)` / `#e5e5e5` | `oklch(1 0 0 / 10%)`           | Structural wireframe rails, corner ticks, grid seams (`bg-border`), dividers |
| `--input`                              | `oklch(0.922 0 0)` / `#e5e5e5` | `oklch(1 0 0 / 15%)`           | Input borders, dark-mode outline button borders, code block frame            |
| `--sidebar`                            | `oklch(0.985 0 0)` / `#fafafa` | `oklch(0.205 0 0)` / `#171717` | Reserved sidebar surface token                                               |

### Accent & Interactive

| Token / Class                  | Light                                             | Dark                                              | Role                                                        |
| :----------------------------- | :------------------------------------------------ | :------------------------------------------------ | :---------------------------------------------------------- |
| `--primary`                    | `oklch(0.205 0 0)` / `#171717`                    | `oklch(0.922 0 0)` / `#e5e5e5`                    | Primary CTA buttons, hover title highlights, active accents |
| `--primary-foreground`         | `oklch(0.985 0 0)` / `#fafafa`                    | `oklch(0.205 0 0)` / `#171717`                    | Text on primary surfaces                                    |
| `--ring`                       | `oklch(0.708 0 0)` / `#a1a1a1`                    | `oklch(0.556 0 0)` / `#737373`                    | Keyboard `focus-visible` outline rings (`ring-ring/50`)     |
| `--sidebar-primary`            | `oklch(0.205 0 0)` / `#171717`                    | `oklch(0.488 0.243 264.376)` / `#1447e6`          | Reserved sidebar primary token                              |
| `.vz-shine-text` (Hero `<h1>`) | `#0a0a0a → #6d28d9 → #7c3aed → #4f46e5 → #0a0a0a` | `#fafafa → #a78bfa → #c4b5fd → #818cf8 → #fafafa` | `110deg` static clipped text gradient across hero headline  |

### Typography & Text Hierarchy

| Token                                            | Light (OKLCH / Hex)            | Dark (OKLCH / Hex)             | Role                                                                           |
| :----------------------------------------------- | :----------------------------- | :----------------------------- | :----------------------------------------------------------------------------- |
| `--foreground`                                   | `oklch(0.145 0 0)` / `#0a0a0a` | `oklch(0.985 0 0)` / `#fafafa` | Primary headings, body copy, active nav, high-contrast labels                  |
| `--secondary-foreground` / `--accent-foreground` | `oklch(0.205 0 0)` / `#171717` | `oklch(0.985 0 0)` / `#fafafa` | Text on secondary/accent controls and badges                                   |
| `--muted-foreground`                             | `oklch(0.556 0 0)` / `#737373` | `oklch(0.708 0 0)` / `#a1a1a1` | `//` eyebrows, descriptions, timestamps, reading times, tag text, footer links |

### Functional States

| Token / Role        | Light (OKLCH / Hex)                                                          | Dark (OKLCH / Hex)                      | Usage                                                  |
| :------------------ | :--------------------------------------------------------------------------- | :-------------------------------------- | :----------------------------------------------------- |
| `--destructive`     | `oklch(0.577 0.245 27.325)` / `#e7000b`                                      | `oklch(0.704 0.191 22.216)` / `#ff6467` | Destructive actions, invalid field rings               |
| `--callout-info`    | `oklch(0.6 0.18 240)` / `#0089df`                                            | `oklch(0.7 0.15 240)` / `#26a9f1`       | Info callout left bar, icon, `/10` tinted fill         |
| `--callout-warning` | `oklch(0.75 0.18 75)` / `#ef9900`                                            | `oklch(0.8 0.15 75)` / `#f5ae39`        | Warning callout left bar, icon, `/10` tinted fill      |
| `--callout-danger`  | `oklch(0.577 0.245 27.325)` / `#e7000b`                                      | `oklch(0.704 0.191 22.216)` / `#ff6467` | Danger callout left bar, icon, `/10` tinted fill       |
| `--callout-tip`     | `oklch(0.65 0.2 300)` / `#a46bf5`                                            | `oklch(0.75 0.15 300)` / `#bd96fe`      | Tip callout left bar, icon, `/10` tinted fill          |
| `--callout-success` | `oklch(0.65 0.18 155)` / `#00ad5b`                                           | `oklch(0.75 0.15 155)` / `#4ec983`      | Success callout left bar, icon, `/10` tinted fill      |
| Project status dots | Emerald (`bg-emerald-500`), Indigo (`bg-indigo-500`), Amber (`bg-amber-500`) | Same                                    | Static dot for Active, Contributing/WIP, Other/Archive |
| Chart palette       | `--chart-1` `#d4d4d4` → `--chart-5` `#262626`                                | Monochrome ramp                         | Reserved chart series tokens (`oklch(0.87)`–`0.269`)   |

## 3. Typography Rules

- **Primary Sans & Headings (`--font-sans`, `--font-heading`)**: `'Inter Variable', sans-serif` (loaded via `@fontsource-variable/inter`), with `-webkit-font-smoothing: antialiased` and `text-rendering: optimizeLegibility`. Chinese copy (`zh-CN`) falls back cleanly to system CJK sans-serif.
- **Technical Monospace (`font-mono`)**: Tailwind default monospace stack — deliberately paired with Inter for developer-editorial cues: `// SECTION` eyebrows, dates (`YYYY-MM-DD` / `YYYY-MM`), reading times, counters (`09 DOMAINS`, `04 PROJECTS`), tag chips, hero CTA labels, filter toggles, and footer copyright bar.

| Role                          | Font                             | Size                                              | Weight             | Line Height / Tracking               |
| :---------------------------- | :------------------------------- | :------------------------------------------------ | :----------------- | :----------------------------------- |
| Hero Display (`<h1>` home)    | Sans + `.vz-shine-text`          | `2.25rem` → `3rem` (`sm`) → `3.75rem` (`lg`)      | `600` (`semibold`) | `tracking-tight`, `text-balance`     |
| Article Hero (`<h1>` post)    | Sans                             | `1.875rem` → `2.25rem` (`md`) → `2.125rem` (`lg`) | `600`              | `leading-tight`, `text-pretty`       |
| Page Title (`<h1>` listing)   | Sans                             | `1.875rem` → `2.25rem` (`md`)                     | `600`              | `tracking-tight`                     |
| Featured Post Lead (`<h3>`)   | Sans                             | `1.5rem` → `1.75rem` (`lg`)                       | `600`              | `leading-snug`, `tracking-tight`     |
| Section Heading (`<h2>`)      | Sans                             | `1.5rem` → `1.875rem` (`md`)                      | `500` (`medium`)   | `tracking-tight`                     |
| Card Title (`<h3>` / `<h2>`)  | Sans                             | `1.125rem`–`1.25rem`                              | `500`–`600`        | `leading-snug` / `tracking-tight`    |
| Body / Lead Copy              | Sans                             | `0.875rem`–`1.125rem` (`sm`–`lg`)                 | `400`–`500`        | `leading-relaxed`                    |
| Article Prose (`.post-prose`) | Sans (`@tailwindcss/typography`) | `1rem` (`prose-base`, `max-w-3xl`)                | `400` (`h*: 600`)  | Editorial prose scale                |
| Eyebrow (`// LABEL`)          | Mono, uppercase                  | `0.75rem` (`12px`)                                | `500`              | `tracking-wide` to `tracking-widest` |
| Tag Chips / Status / Counts   | Mono                             | `0.75rem` (`12px`)                                | `400`–`500`        | `tabular-nums` for dates/counts      |

## 4. Component Stylings

### Core Primitives (`shadcn/ui` `base-nova`, `@base-ui/react`)

- **Buttons (`src/components/ui/button.tsx`)**: Managed via `cva`, `rounded-lg` (`0.625rem`), `text-sm font-medium`, `focus-visible:ring-3 focus-visible:ring-ring/50`, `active:translate-y-px`, `disabled:opacity-50`.
  - Variants: `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`.
  - Sizes: `default` (`h-8`), `xs` (`h-6`), `sm` (`h-7`), `lg` (`h-9`), `icon` (`size-8`), `icon-xs` (`size-6`), `icon-sm` (`size-7`), `icon-lg` (`size-9`).
- **Architectural Controls**: Hero CTAs, category filters, archive search trigger, tag chips, copy buttons, share links, and 404 CTAs override to sharp `rounded-none`, `1px` border (`border-primary` filled / `border-border` outlined), and `font-mono text-xs`.
- **Badges (`src/components/ui/badge.tsx`)**: Pill `rounded-4xl` by default; count badges inside project category toggles override to `rounded-none h-4 min-w-4 px-1 font-mono text-xs tabular-nums`.
- **Callout / Admonition (`Callout.tsx`)**: Built on `Alert` — `not-prose my-6 gap-x-3 rounded-none rounded-r-lg border-0 border-l-4 p-4`, `size-5` Lucide icon (`Info`, `AlertTriangle`, `AlertOctagon`, `Lightbulb`, `CheckCircle2`), semantic `border-l-callout-* bg-callout-*/10` fill.
- **CodeBlock (`src/components/ui/code-block.tsx`, `MdxPre.astro`)**: `rounded-lg border border-input dark:bg-input/30`, build-time Shiki tokens (`github-light` / `github-dark`, toggled by `.dark`), optional header title, and hover/focus-revealed copy button hydrated via `CodeBlockCopyIsland.astro`.

### Navigation & Shell

- **Header (`Header.astro`)**: Sticky `top-0 z-50 bg-background`, containing `.wrapper.wrapper--ticks-bottom` (`px-5 py-4 sm:px-8 sm:py-5`). Light/dark logo swap (`h-9 sm:h-10`), `ghost` nav links (`首页`, `文章`, `项目`) with `.nav-active-link` bottom indicator (`1px` foreground rule + `bg-muted`), navbar social icons (`GitHub`, `RSS`), `ThemeToggle`, and `MobileMenu` sheet below `md` (`768px`).
- **Footer (`Footer.tsx`)**: `bg-background` containing `.wrapper.wrapper--ticks`. 3-column directory band (`// Built With`, `// Navigation`, `// Connect`, `grid-cols-1 md:grid-cols-[1.2fr_0.5fr_1.2fr] lg:grid-cols-[2fr_1fr_3fr]`) and a `border-t border-border` **centered** copyright bar (`2026 © MPan · CC BY-NC-SA 4.0`, `font-mono text-xs text-muted-foreground`).

### Page Sections & Domain Components

- **Homepage (`src/pages/index.astro`)**: Five wireframe bands inside `.wrapper`:
  1. **Split Hero**: `lg:col-span-8` greeting (`Hey! I’m Min Pan` with `.vz-shine-text`), intro copy, and sharp CTAs (`联系合作`, `浏览项目`, `阅读文章`) paired with `lg:col-span-4` `bg-muted/30` column (`// Snapshot` 2×2 counters + `// Current Focus` and GitHub link).
  2. **Featured Projects (`2×2`)**: Sparse `grid-cols-1 gap-px bg-border lg:grid-cols-2` wireframe grid (eyebrow/date, status dot chip, title, 2-line description, footer meta + links).
  3. **Featured Writing**: 3-row list (`divide-y divide-border`), 12-column row (`date` / `title` / `tag · readingTime`).
  4. **Technical Index**: 5-row compact index (`divide-y divide-border`), grouping `skillDomains` from `src/data/skills.ts` (`label` / `items.join(' · ')`).
  5. **Work Experience Summary**: 2-column `gap-px bg-border lg:grid-cols-2` grid reading from `src/data/experiences.ts` (`period` chip, optional location, role `@ company`, top 2 bullet highlights).
- **Posts Archive (`PostArchive.tsx`, `PostCard.tsx`, `PostFeaturedCover.tsx`)**:
  - Header band with `// Writing · XX Articles` eyebrow, title, category `DropdownMenu` filter (`全部分类`, `测试与工程化`, `架构与框架`), and `搜索 ⌘K` button (dispatches `mpan:open-search` to `<Search client:idle hideTrigger />`).
  - Asymmetric featured hero (`lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]`), unified hover fill, pairing article metadata on the left with `PostFeaturedCover` on the right (frontmatter `image` if provided, bespoke inline SVG for `frontend-testing`, or sharp wireframe fallback).
  - 2-column text-only editorial grid (`grid-cols-1 gap-px bg-border md:grid-cols-2`, spanning odd last item across 2 columns). Each `PostCard` uses generous padding (`p-5 sm:p-8 lg:p-10`).
- **Projects Listing (`ProjectList.tsx`, `ProjectCard.tsx`, `ProjectCover.tsx`)**:
  - Category filter toolbar (`// Categories` + `ToggleGroup` with count badges).
  - **Spaced 2-column bordered card grid** (`grid-cols-1 gap-6 p-5 sm:p-8 lg:grid-cols-2 lg:gap-8 lg:p-10`): each project sits in its own `border border-border bg-background hover:border-foreground/25 hover:bg-muted/60` frame so dense internal wireframe boxes stay visually distinct from neighboring projects on desktop and mobile.
  - Inside `ProjectCard`: header (`// Category`, status dot badge) and title placed _above_ the pure CSS/HTML `aspect-[2/1]` `ProjectCover`, followed by 2-line description, bordered `highlights` list (`•` bullets), sharp mono tags, and `border-t` metadata/action bar (`YYYY-MM`, language dot, license, `体验`/`NPM`/`源码`).
- **Article Reading Page (`PostLayout.astro`, `components.css`)**:
  - 2-column layout inside `.wrapper`: sticky left `TableOfContents` sidebar (`hidden lg:block lg:w-64 xl:w-72 border-r`, `h2` + `h3` with animated `#toc-marker`) + centered `max-w-3xl` article column.
  - Single-column article header: clean back link (`返回文章`), title, `border-y` meta row (`date · readingTime · approxWords`) with `PostCopyActions` (`复制链接`, `复制 Markdown`).
  - Optional inline `PostFeaturedCover` when frontmatter `image` is present, followed by `.post-prose` (`<h2>` top hairline divider, `<blockquote>` top/bottom hairline rules, duplicate divider collapsing via `hr + h2` / `blockquote + h2`, hover heading anchors on `lg+`), build-time Rehype Mermaid SVGs (`theme: 'neutral'`), and Shiki `CodeBlock`s.
  - Bottom `// Related Tags` & `// Share` band, Prev/Next switcher band, `MobileTableOfContents` bottom sheet (`< lg`), and `BackToTop` circular scroll-progress ring button.
- **Empty & 404 States**: Sharp `rounded-none border border-dashed border-border py-16` `Empty` container inside `PostArchive` and `ProjectList`; centered wireframe `404` page with `返回首页` / `返回上一页` buttons and `/posts/` + `/projects/` quick-link band.

## 5. Layout Principles

- **Container & Frame**: Full-width `<section>` backgrounds wrap `.wrapper` (`max-width: min(90rem, calc(100vw - 2rem))`, `border-left` / `border-right` at `>= 48rem`, `overflow-x: clip`). All horizontal band dividers stay contained inside `.wrapper` via `.wrapper--ticks` / `.wrapper--ticks-bottom`.
- **Spacing Unit & Padding**: `0.25rem` (`4px`) baseline. Standard horizontal padding scales `px-5 sm:px-8 lg:px-10`. Sparse wireframe grids use `gap-px bg-border`; dense project cards use `gap-6 lg:gap-8` with `p-5 sm:p-8 lg:p-10` outer alignment.
- **Breakpoints** (Tailwind v4 defaults): `sm: 640px`, `md: 768px` (outer wireframe rails appear, mobile menu switches to desktop nav, `/posts/` grid turns 2-column), `lg: 1024px` (homepage split hero & 2-col grids, `/projects/` 2-col card grid, sticky TOC appears), `xl: 1280px` (wider TOC `w-72`).
- **Corner Geometry Convention**: Sharp `0px` (`rounded-none`) for wireframe bands, cards, hero/404 CTAs, filters, tags, cover frames, copy/share buttons, and empty states. Rounded (`0.625rem` / `rounded-lg`) for shadcn/ui primitives (`Button`, `Dialog`, `CodeBlock`). Full circle (`rounded-full`) for status/language dots and floating `BackToTop` / mobile TOC buttons.
- **Motion & Scroll**: Smooth anchor scrolling with `scroll-padding-top: 6rem` and `scroll-margin-top: 6rem` on prose headings. View-transition theme wipe (`.theme-transition-dark` / `.theme-transition-light`) in `animations.css`. Transition animations respect `prefers-reduced-motion` where applicable (`BackToTop`).

## 6. Design System Notes for Stitch Generation

- **Atmosphere Keywords**: Architectural wireframe minimalism, VoidZero-inspired contained hairline frame, corner tick intersections, zero drop shadows, stark `#ffffff` / `#0a0a0a` neutral monochrome, Inter Variable + monospace `//` technical eyebrows, static violet-indigo hero text gradient (`.vz-shine-text`), sharp `0px` editorial frames paired with `10px` rounded UI primitives.
- **Canonical Colors**: Surface `#ffffff` / `#0a0a0a`, Popover `#ffffff` / `#171717`, Primary `#171717` / `#e5e5e5`, Muted `#f5f5f5` / `#262626`, Muted Text `#737373` / `#a1a1a1`, Border `#e5e5e5` / `rgba(255,255,255,0.1)`, Callouts Info `#0089df`, Warning `#ef9900`, Danger `#e7000b`, Tip `#a46bf5`, Success `#00ad5b`.
- **Component Prompts for New Screens**:
  - _Contained Section Band Header_: "Create a `#ffffff` band inside a `max-width: 1440px` `1px #e5e5e5` outer vertical rail container with a top hairline rule and `5px` triangular corner ticks (rules do not bleed past the rails). Put a small uppercase mono eyebrow (`// SECTION`) above a medium Inter heading on the left and a zero-padded mono count (`04 PROJECTS`) on the right."
  - _Dense Project Cards_: "Place cards in a 2-column grid with `32px` gaps and `40px` container padding on desktop. Give each card its own sharp `0px` `1px #e5e5e5` border (darkens subtly on hover), header + title above a `2:1` wireframe preview, 2-line muted description, bordered highlights box, mono tags, and a `border-t` action footer."
  - _Editorial Detail Page_: "Pair a sticky left table-of-contents sidebar (`1px` right rail) with a centered `768px` prose column featuring a clean back link, title, `border-y` meta + copy buttons bar, `h2` top hairline dividers, top/bottom hairline blockquotes, and bottom Tags/Share and Prev/Next bands."

## Do's and Don'ts

- **Do** use OKLCH CSS variables from `src/styles/theme.css` (`bg-background`, `text-foreground`, `border-border`, `text-callout-*`) so light and dark themes invert cleanly.
- **Do** pair `Inter Variable` headings/body with `font-mono` technical eyebrows (`// LABEL`), dates, counts, and tag chips.
- **Do** keep horizontal band dividers contained within `.wrapper` via `.wrapper--ticks` / `.wrapper--ticks-bottom`, and separate dense cards with explicit gaps + individual borders.
- **Do** keep keyboard accessibility (`focus-visible:ring-3 focus-visible:ring-ring/50`).
- **Don't** introduce arbitrary drop shadows, frosted glass blur on structural bands, or bright unmapped brand colors outside `.vz-shine-text`, callouts, status dots, and language color dots.
- **Don't** mix sharp wireframe card layouts with heavy rounded outer containers; reserve `rounded-lg` (`0.625rem`) for shadcn/ui controls and `CodeBlock`.
