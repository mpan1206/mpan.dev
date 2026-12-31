# [mpan.dev](https://mpan.dev)

个人网站与技术博客，基于 **Astro 7 + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui** 构建的纯静态站点（无 SSR 适配器）。

## 主要特性

- **架构线框风格**：中性极简黑白灰（OKLCH 语义令牌），支持 `.dark` 类切换浅色 / 深色主题与 View Transition 过渡
- **内容集合**：基于 Astro Content Collections（MD / MDX + Zod schema）管理文章（`src/content/posts/`）与项目（`src/content/projects/`）
- **代码高亮与图表**：构建期 Shiki 高亮（`github-light` / `github-dark`）+ shadcn `CodeBlock`（含标题与复制按钮），以及 `rehype-mermaid` 构建期渲染 SVG 图表
- **全文检索**：构建后生成 Pagefind 索引，在 `/posts/` 页面或通过 `⌘K` / `Ctrl+K` 唤起搜索弹窗
- **工程与测试**：ESLint + Prettier + Husky/lint-staged、Vitest 单元测试、Playwright E2E 测试及 GitHub Actions CI

## 常用命令

```bash
pnpm install       # 安装依赖（Node >= 24）
pnpm dev           # 启动本地开发服务器
pnpm build         # 安装 Chromium、构建站点并生成 Pagefind 搜索索引
pnpm preview       # 预览构建产物
pnpm lint          # ESLint 检查（**/*.{ts,tsx}）
pnpm format        # Prettier 格式化
pnpm format:check  # Prettier 格式校验
pnpm typecheck     # Astro / TypeScript 类型检查
pnpm test          # Vitest 单元测试
pnpm test:e2e      # Playwright E2E 测试（需先 pnpm build）
```

## 目录概览

```text
src/
├── pages/         # 路由页面（/、/posts/、/projects/、404、rss.xml、robots.txt）
├── layouts/       # Layout.astro / PostLayout.astro
├── components/    # 业务组件、ui/（shadcn/ui）、search/（Pagefind UI）
├── content/       # posts/ 与 projects/ 内容集合
├── data/          # 首页工作经历与技术栈索引数据
├── lib/           # Shiki 高亮器与 cn() 工具
├── utils/         # 日期、阅读时间、分享链接、代码元数据、sitemap 等工具函数
├── styles/        # theme.css、global.css、components.css、animations.css、utilities.css
├── scripts/       # 客户端主题切换脚本
├── config.ts      # 站点元数据、导航、社交与分享配置
└── types.ts       # 配置与组件共享类型定义
tests/
├── unit/          # Vitest 单元测试
└── e2e/           # Playwright E2E 测试
```

## 相关文档

- [`AGENTS.md`](./AGENTS.md) — 面向 AI 协作与开发者的详细约定、架构与命令说明
- [`DESIGN.md`](./DESIGN.md) — 视觉设计系统令牌、排版与组件规范

## 许可协议

<samp>Source code is licensed under <a href='./LICENSE'>MIT</a>.<br> Website content (articles, text, images) is licensed under <a href='https://creativecommons.org/licenses/by-nc-sa/4.0/'>CC BY-NC-SA 4.0</a>.</samp>
