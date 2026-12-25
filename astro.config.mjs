// @ts-check

import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { unified } from '@astrojs/markdown-remark'
import { defineConfig } from 'astro/config'
import rehypeMermaid from 'rehype-mermaid'
import config from './src/config.ts'
import { rehypeCodeMeta } from './src/utils/rehypeCodeMeta.ts'
import { getLastmod } from './src/utils/sitemap.ts'

// https://astro.build/config
export default defineConfig({
  site: config.site.meta.url,
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      rehypePlugins: [
        [
          rehypeMermaid,
          {
            mermaidConfig: {
              theme: 'neutral',
            },
          },
        ],
        rehypeCodeMeta,
      ],
    }),
  },
  integrations: [
    react(),
    mdx(),
    sitemap({
      serialize(item) {
        const lastmod = getLastmod(item.url)
        if (lastmod) item.lastmod = lastmod
        return item
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
