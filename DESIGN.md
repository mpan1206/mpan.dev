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

Authoritative design system specification extracted from `src/styles/` (`theme.css`, `global.css`, `components.css`, `animations.css`, `utilities.css`), `components.json`, and core Astro/React components. Site language: `zh-CN` (with English monospace eyebrows and display greeting). Theme toggle uses the `.dark` class on `<html>` (no `prefers-color-scheme` CSS media query fallback).

## 1. Visual Theme & Atmosphere

**Architectural wireframe minimalism**, inspired by VoidZero and shadcn/ui `base-nova` (`neutral` base palette).

- **Surfaces & Temperature**: Pure neutral zero-chroma grayscale — stark **Pure White (`#ffffff`)** canvas in light mode and **Carbon Black (`#0a0a0a`)** in dark mode. No warm beige or cool blue cast in structural surfaces.
- **Density & Framing**: Editorial, breathable vertical bands framed by continuous `1px` left/right outer rails (`.wrapper`) capped at `90rem` (`1440px`), intersected by full-bleed `1px` horizontal rules and `5px` triangular corner ticks (`.wrapper--ticks`, `.wrapper--ticks-bottom`, `.tick-left`, `.tick-right`).
- **Elevation Philosophy**: Completely flat. Hierarchy comes from hairline borders (`1px`), `gap-px bg-border` grid seams, subtle hover surface shifts (`hover:bg-muted/60`), and `focus-visible` outer rings — never drop shadows.
- **Controlled Color Punctuation**: Color is reserved strictly for (1) the violet-indigo display text gradient (`.vz-shine-text`) on the homepage hero `<h1>`, (2) MDX `Callout` semantic accents, (3) subtle status indicator dots (active emerald, contributing indigo, other amber), (4) destructive states, and (5) programming language/brand icon colors.

## 2. Color Palette & Roles

All tokens are authored in `oklch` in `src/styles/theme.css` for uniform perceptual lightness across light and dark modes; approximate sRGB hex equivalents are listed for Stitch compatibility.

### Primary Foundation

| Token                                  | Light (OKLCH / Hex)            | Dark (OKLCH / Hex)             | Role                                                                         |
| :------------------------------------- | :----------------------------- | :----------------------------- | :--------------------------------------------------------------------------- |
| `--background`                         | `oklch(1 0 0)` / `#ffffff`     | `oklch(0.145 0 0)` / `#0a0a0a` | Root page canvas, sticky header, footer, grid cells                          |
| `--card`                               | `oklch(1 0 0)` / `#ffffff`     | `oklch(0.205 0 0)` / `#171717` | Card & panel surface (slightly lifted in dark mode)                          |
| `--popover`                            | `oklch(1 0 0)` / `#ffffff`     | `oklch(0.205 0 0)` / `#171717` | Dropdown menus, popovers, dialogs                                            |
| `--secondary` / `--muted` / `--accent` | `oklch(0.97 0 0)` / `#f5f5f5`  | `oklch(0.269 0 0)` / `#262626` | Hover fills (`hover:bg-muted/60`), image placeholders, subtle tag chips      |
| `--border`                             | `oklch(0.922 0 0)` / `#e5e5e5` | `oklch(1 0 0 / 10%)`           | Structural wireframe rails, corner ticks, grid seams (`bg-border`), dividers |
| `--input`                              | `oklch(0.922 0 0)` / `#e5e5e5` | `oklch(1 0 0 / 15%)`           | Input borders, dark-mode outline button borders                              |
| `--sidebar`                            | `oklch(0.985 0 0)` / `#fafafa` | `oklch(0.205 0 0)` / `#171717` | Reserved sidebar surface token                                               |

### Accent & Interactive

| Token / Class                  | Light                                             | Dark                                              | Role                                                        |
| :----------------------------- | :------------------------------------------------ | :------------------------------------------------ | :---------------------------------------------------------- |
| `--primary`                    | `oklch(0.205 0 0)` / `#171717`                    | `oklch(0.922 0 0)` / `#e5e5e5`                    | Primary CTA buttons, hover title highlights, active accents |
| `--primary-foreground`         | `oklch(0.985 0 0)` / `#fafafa`                    | `oklch(0.205 0 0)` / `#171717`                    | Text on primary surfaces                                    |
| `--ring`                       | `oklch(0.708 0 0)` / `#a1a1a1`                    | `oklch(0.556 0 0)` / `#737373`                    | Keyboard `focus-visible` outline rings (`ring-ring/50`)     |
| `--sidebar-primary`            | `oklch(0.205 0 0)` / `#171717`                    | `oklch(0.488 0.243 264.376)` / `#1447e6`          | Reserved sidebar primary token                              |
| `.vz-shine-text` (Hero `<h1>`) | `#0a0a0a → #6d28d9 → #7c3aed → #4f46e5 → #0a0a0a` | `#fafafa → #a78bfa → #c4b5fd → #818cf8 → #fafafa` | `110deg` clipped text gradient spanning 34%–72% of headline |

### Typography & Text Hierarchy

| Token                                            | Light (OKLCH / Hex)            | Dark (OKLCH / Hex)             | Role                                                                           |
| :----------------------------------------------- | :----------------------------- | :----------------------------- | :----------------------------------------------------------------------------- |
| `--foreground`                                   | `oklch(0.145 0 0)` / `#0a0a0a` | `oklch(0.985 0 0)` / `#fafafa` | Primary headings, body copy, active nav, high-contrast labels                  |
| `--secondary-foreground` / `--accent-foreground` | `oklch(0.205 0 0)` / `#171717` | `oklch(0.985 0 0)` / `#fafafa` | Text on secondary/accent controls and badges                                   |
| `--muted-foreground`                             | `oklch(0.556 0 0)` / `#737373` | `oklch(0.708 0 0)` / `#a1a1a1` | `//` eyebrows, descriptions, timestamps, reading times, tag text, footer links |

### Functional States

| Token / Role               | Light (OKLCH / Hex)                                                          | Dark (OKLCH / Hex)                           | Usage                                                                  |
| :------------------------- | :--------------------------------------------------------------------------- | :------------------------------------------- | :--------------------------------------------------------------------- |
| `--destructive`            | `oklch(0.577 0.245 27.325)` / `#e7000b`                                      | `oklch(0.704 0.191 22.216)` / `#ff6467`      | Destructive actions, invalid field rings                               |
| `--callout-info`           | `oklch(0.6 0.18 240)` / `#0089df`                                            | `oklch(0.7 0.15 240)` / `#26a9f1`            | Info callout left bar, icon, `/10` tinted fill                         |
| `--callout-warning`        | `oklch(0.75 0.18 75)` / `#ef9900`                                            | `oklch(0.8 0.15 75)` / `#f5ae39`             | Warning callout left bar, icon, `/10` tinted fill                      |
| `--callout-danger`         | `oklch(0.577 0.245 27.325)` / `#e7000b`                                      | `oklch(0.704 0.191 22.216)` / `#ff6467`      | Danger callout left bar, icon, `/10` tinted fill                       |
| `--callout-tip`            | `oklch(0.65 0.2 300)` / `#a46bf5`                                            | `oklch(0.75 0.15 300)` / `#bd96fe`           | Tip callout left bar, icon, `/10` tinted fill                          |
| `--callout-success`        | `oklch(0.65 0.18 155)` / `#00ad5b`                                           | `oklch(0.75 0.15 155)` / `#4ec983`           | Success callout left bar, icon, `/10` tinted fill                      |
| Project & role status dots | Emerald (`bg-emerald-500`), Indigo (`bg-indigo-500`), Amber (`bg-amber-500`) | Same (`emerald-400` text on `CURRENT` badge) | Active/Current (pulsing on timeline), Contributing/WIP, Other/Archived |
| Chart palette              | `--chart-1` `#d4d4d4` → `--chart-5` `#262626`                                | Monochrome ramp                              | Reserved chart series tokens (`oklch(0.87)` to `0.269`)                |

## 3. Typography Rules

- **Primary Sans & Headings (`--font-sans`, `--font-heading`)**: `'Inter Variable', sans-serif` (loaded via `@fontsource-variable/inter`), with `-webkit-font-smoothing: antialiased` and `text-rendering: optimizeLegibility`. Chinese copy (`zh-CN`) falls back cleanly to system CJK sans-serif.
- **Technical Monospace (`font-mono`)**: Tailwind default monospace stack — deliberately paired with Inter for developer-editorial cues: `// SECTION` eyebrows, dates (`YYYY-MM-DD` / `YYYY-MM`), reading times, counters (`09 DOMAINS`, `04 PROJECTS`), tag chips, hero CTA labels, filter toggles, and footer copyright bar.

| Role                          | Font                             | Size                                             | Weight                  | Line Height / Tracking                           |
| :---------------------------- | :------------------------------- | :----------------------------------------------- | :---------------------- | :----------------------------------------------- |
| Hero Display (`<h1>` home)    | Sans + `.vz-shine-text`          | `2.25rem` → `3rem` (`sm`) → `3.75rem` (`lg`)     | `600` (`semibold`)      | `tracking-tight`, `text-balance`                 |
| Article Hero (`<h1>` post)    | Sans                             | `1.875rem` → `2.25rem` (`md`) → `2.75rem` (`xl`) | `600`                   | `leading-tight`, `tracking-tight`, `text-pretty` |
| Page Title (`<h1>` listing)   | Sans                             | `1.875rem` → `2.25rem` (`md`)                    | `600`                   | `tracking-tight`                                 |
| Featured Post Lead (`<h2>`)   | Sans                             | `1.5rem` → `1.875rem` (`md`)                     | `500` (`medium`)        | `leading-tight`, `tracking-tight`                |
| Section Heading (`<h2>`)      | Sans                             | `1.5rem` → `1.875rem` (`md`)                     | `500`                   | `tracking-tight`                                 |
| Card Title (`<h3>` / `<h2>`)  | Sans                             | `1.125rem`–`1.25rem`                             | `500`–`600`             | `leading-snug` / `tracking-tight`                |
| Body / Lead Copy              | Sans                             | `0.875rem`–`1.125rem` (`base`–`lg`)              | `400`–`500`             | `leading-relaxed`                                |
| Article Prose (`.post-prose`) | Sans (`@tailwindcss/typography`) | `1rem` (`prose-base`, `max-w-3xl`)               | `400` (`headings: 600`) | Editorial prose scale                            |
| Eyebrow (`// LABEL`)          | Mono, uppercase                  | `0.6875rem`–`0.75rem` (`11px`–`12px`)            | `500`                   | `tracking-wide` to `tracking-widest`             |
| Tag Chips / Status / Counts   | Mono                             | `0.625rem`–`0.75rem` (`10px`–`12px`)             | `400`–`500`             | `tabular-nums` for periods/counts                |

## 4. Component Stylings

### Core Primitives (`shadcn/ui` `base-nova`, `@base-ui/react`)

- **Buttons (`src/components/ui/button.tsx`)**: Managed via `cva`, `rounded-lg` (`0.625rem`), `text-sm font-medium`, `focus-visible:ring-3 focus-visible:ring-ring/50`, `active:translate-y-px`, `disabled:opacity-50`.
  - Variants: `default` (primary fill, `hover:bg-primary/80`), `outline` (`border-border`, dark `bg-input/30`), `secondary` (`bg-secondary` + `color-mix` hover), `ghost` (`hover:bg-muted`), `destructive` (`bg-destructive/10 text-destructive`), `link` (`underline-offset-4`).
  - Sizes: `default` (`h-8`), `xs` (`h-6`), `sm` (`h-7`), `lg` (`h-9`), `icon` (`size-8`), `icon-xs` (`size-6`), `icon-sm` (`size-7`), `icon-lg` (`size-9`).
- **Hero CTAs (`src/pages/index.astro`)**: Architectural sharp override — `rounded-none`, `1px` border (`border-primary` filled / `border-border` outlined), `px-5 py-2.5`, `font-mono text-xs font-medium tracking-wide`.
- **Badges (`src/components/ui/badge.tsx`)**: Pill `rounded-4xl`, `h-5 px-2 text-xs font-medium`, same 6 variants as Button. Count badges inside project filters override to `rounded-none h-4 min-w-4 px-1 font-mono text-[10px]`.
- **Category Filter ToggleGroup (`ProjectList.tsx`)**: `variant="outline" size="sm"`, `rounded-none font-mono text-xs`, paired with `// CATEGORIES` eyebrow on the left and `04 PROJECTS` counter on the right.
- **Callout / Admonition (`Callout.tsx`)**: Built on `Alert` — `not-prose my-6 gap-x-3 rounded-none rounded-r-lg border-0 border-l-4 p-4`, `size-5` Lucide icon (`Info`, `AlertTriangle`, `AlertOctagon`, `Lightbulb`, `CheckCircle2`), semantic `border-l-callout-* bg-callout-*/10` fill.

### Navigation & Shell

- **Header (`Header.astro`)**: Sticky `top-0 z-50`, `bg-background border-b border-border`, `.wrapper.wrapper--ticks-bottom`, `px-5 py-4 sm:px-8 sm:py-5`. Light/dark logo image swap (`h-9 sm:h-10`), `ghost` nav links (`text-base font-medium`), social icons, `SearchTrigger` (`⌘K` / `Ctrl+K`), `ThemeToggle`, and `MobileMenu` below `md` (`768px`).
- **Footer (`Footer.tsx`)**: `border-t border-border bg-background`, `.wrapper.wrapper--ticks`. 3-column directory band (`// BUILT WITH`, `// NAVIGATION`, `// CONNECT`, `grid-cols-1 md:grid-cols-[1.2fr_0.5fr_1.2fr] lg:grid-cols-[2fr_1fr_3fr]`), separated by a `border-t` copyright bar (`font-mono text-xs text-muted-foreground`, `CC BY-NC-SA 4.0`).

### Domain Components

- **PostCard (`PostCard.tsx`)**: Full-row link divided by `divide-y divide-border`, `hover:bg-muted/60`, `p-5 sm:p-8`. On `md+`: horizontal flex with `320px` `aspect-[2/1]` bordered thumbnail left, middle column (`// EYEBROW`, `title`, 2-line description, sharp `border border-border bg-background px-2 py-0.5 font-mono text-[11px]` tags), right-aligned `w-28` date & reading time column. On `/posts/`, the top band uses a 3-column featured split (`md:col-span-2` lead + stacked right column of 2 secondary posts).
- **ProjectCard (`ProjectCard.tsx`)**: Sits inside a `gap-px bg-border` 3-column wireframe grid (`md:grid-cols-2 lg:grid-cols-3`), `hover:bg-muted/60`. Features `aspect-[2/1]` bordered cover image, `// CATEGORY` eyebrow + status dot chip (`rounded-none`), highlights panel (`border border-border bg-muted/30 p-3 text-xs` with `Sparkles` icon), sharp mono tag chips, and bottom metadata bar (`YYYY-MM`, GitHub language color dot, license, and bordered `体验`/`NPM`/`源码` action links).
- **Skills Logo Grid (`index.astro`)**: `lg:grid-cols-3 gap-px bg-border` domains; each domain holds a `grid-cols-2 sm:grid-cols-3 gap-2.5` grid of `rounded-lg border border-border px-2 py-3.5` tiles with `size-6` colored brand icons and truncated `font-mono text-xs` labels.
- **Experience Timeline (`index.astro`)**: Left vertical `border-l border-border` rail (`pl-7 sm:pl-9`), circular nodes (current role uses emerald pulsing `.vz-status-dot` with `ring-4 ring-background`), `tabular-nums` period chip, optional `CURRENT` badge, and `rounded-lg border border-border p-5 sm:p-6` role cards.
- **Article Prose (`PostLayout.astro`, `components.css`)**: 2-column hero (`1200/630` cover right), author & share toolbar (`border-t`), sticky left TOC sidebar (`lg:w-64 xl:w-72 border-r`), centered `max-w-3xl` `.post-prose` where `<h2>` gets a top hairline divider and `<blockquote>` uses top/bottom hairline rules (no left bar, no italic), collapsing redundant adjacent dividers (`hr + h2`, `blockquote + h2`). Includes build-time Rehype Mermaid SVGs (`theme: 'neutral'`) and Expressive Code (`github-light` / `github-dark`).
- **Empty & 404 States**: Sharp `rounded-none border border-dashed border-border py-16` empty container inside `ProjectList`; minimal hairline-banded `404` page with quick-links to `/posts/` and `/projects/`.

## 5. Layout Principles

- **Container & Frame**: Fluid full-bleed `<section>` bands with `border-t` / `border-b` rules wrapping `.wrapper` (`max-width: min(90rem, calc(100vw - 2rem))` with left/right `1px` borders on `>= 48rem` / `768px`, `overflow-x: clip`).
- **Spacing Unit & Padding**: `0.25rem` (`4px`) baseline. Standard band horizontal padding scales `px-5 sm:px-8 lg:px-10`. Grid gaps for wireframe cells use `gap-px bg-border` (1px hairline gutters); internal card grids use `gap-2.5` or `gap-3`.
- **Breakpoints** (Tailwind v4 defaults): `sm: 640px (40rem)`, `md: 768px (48rem)` (outer wireframe rails appear, mobile menu switches to desktop nav, `PostCard` turns horizontal), `lg: 1024px (64rem)` (3-column skills & projects grids, sticky article TOC appears), `xl: 1280px (80rem)` (wider TOC `w-72`, larger article cover `580px`).
- **Corner Geometry Convention**: Use **sharp `0px` (`rounded-none`)** for architectural bands, primary wireframe cards, hero CTAs, filter buttons, tags, cover frames, and empty states. Use **rounded (`0.625rem` / `rounded-lg`)** for shadcn/ui primitives (`Button`, `Dialog`), skill icon tiles, and timeline role cards.
- **Motion & Scroll**: Smooth anchor scrolling with `scroll-padding-top: 6rem` and `scroll-margin-top: 6rem` on prose headings. View-transition theme wipe (`.theme-transition-dark` / `.theme-transition-light`), `slide-enter`, `vz-pulse-dot` (`2.2s`), and staggered `vz-card-in` (`0.38s cubic-bezier(0.22, 1, 0.36, 1)`, `--stagger * 35ms`). All ambient/entrance motion respects `prefers-reduced-motion: no-preference`.

## 6. Design System Notes for Stitch Generation

- **Atmosphere Keywords**: Architectural wireframe minimalism, VoidZero-inspired hairline grid, corner tick intersections, zero drop shadows, stark `#ffffff` / `#0a0a0a` neutral monochrome, Inter Variable + monospace `//` technical eyebrows, violet-indigo hero text gradient (`.vz-shine-text`), sharp `0px` editorial frames paired with `10px` rounded UI primitives.
- **Canonical Colors**: Surface `#ffffff` / `#0a0a0a`, Card `#ffffff` / `#171717`, Primary `#171717` / `#e5e5e5`, Muted `#f5f5f5` / `#262626`, Muted Text `#737373` / `#a1a1a1`, Border `#e5e5e5` / `rgba(255,255,255,0.1)`, Callouts Info `#0089df`, Warning `#ef9900`, Danger `#e7000b`, Tip `#a46bf5`, Success `#00ad5b`.
- **Component Prompts for New Screens**:
  - _Section Band Header_: "Create a full-width `#ffffff` band bordered top and bottom by `1px #e5e5e5` rules with `5px` triangular corner ticks at the left/right rails (`max-width: 1440px`), featuring a small uppercase monospace eyebrow (`// SECTION`) above a medium Inter heading on the left and a zero-padded mono count (`06 ITEMS`) aligned right."
  - _Wireframe Grid Cards_: "Arrange cards inside a 3-column `1px` `#e5e5e5` hairline grid (`gap-px bg-border`, no shadows, sharp `0px` corners). Hovering shifts the cell to `#f5f5f5` at 60% opacity. Each cell shows a `2:1` bordered preview image, uppercase mono category label + status dot badge, crisp title, 2-line muted description, sharp mono tag chips, and a `border-t` action footer."
  - _Editorial Detail Page_: "Pair a 2-column hero (left: back link, `// TAGS`, semibold title, mono date; right: `1200x630` cover image) with a sticky left table-of-contents sidebar separated by a `1px` vertical rail and a centered `768px` prose column where `h2` headings have top hairline rules and blockquotes have top and bottom hairline rules."

## Do's and Don'ts

- **Do** use OKLCH CSS variables from `src/styles/theme.css` (`bg-background`, `text-foreground`, `border-border`, `text-callout-*`) so light and dark themes invert cleanly.
- **Do** pair `Inter Variable` headings/body with `font-mono` technical eyebrows (`// LABEL`), dates, counts, and tag chips.
- **Do** preserve the architectural outer `.wrapper` rails, `gap-px bg-border` grid seams, and corner ticks instead of adding drop shadows.
- **Do** keep keyboard accessibility (`focus-visible:ring-3 focus-visible:ring-ring/50`) and gate animations with `prefers-reduced-motion: no-preference`.
- **Don't** introduce arbitrary drop shadows, frosted glass blur, or bright unmapped brand colors outside `.vz-shine-text`, callouts, status dots, and language/brand icons.
- **Don't** mix sharp wireframe card layouts with heavy rounded outer containers; reserve `rounded-lg` (`0.625rem`) for shadcn/ui controls, skill tiles, and timeline role cards.
