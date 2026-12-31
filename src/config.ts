import { defineConfig } from './types'

const config = defineConfig({
  site: {
    meta: {
      title: 'MPan',
      author: 'Min Pan',
      description: '一名普通的前端开发工程师',
      url: 'https://mpan.dev',
      email: 'hi@mpan.dev',
    },
    locale: {
      lang: 'zh-CN',
      dir: 'ltr',
      timezone: 'Asia/Shanghai',
    },
    brand: {
      favicon: '/favicon.svg',
      logo: '/logo.png',
      logoDark: '/logo-dark.png',
      ogImage: '/og.png',
      themeColor: '#ffffff',
    },
  },
  nav: [
    { href: '/posts/', label: '文章' },
    { href: '/projects/', label: '项目' },
  ],
  social: [
    {
      name: 'github',
      url: 'https://github.com/mpan1206',
      linkTitle: 'GitHub',
      placements: ['navbar', 'hero', 'footer'],
    },
    {
      name: 'twitter',
      url: 'https://x.com/mpan1206',
      linkTitle: 'Twitter',
      placements: ['hero', 'footer'],
    },
    {
      name: 'bluesky',
      url: 'https://bsky.app/profile/mpan.dev',
      linkTitle: 'Bluesky',
      placements: ['hero', 'footer'],
    },
    {
      name: 'discord',
      url: 'https://discord.gg/s6Z8d4kaAp',
      linkTitle: 'Discord',
      placements: ['hero', 'footer'],
    },
    {
      name: 'weibo',
      url: 'https://weibo.com/u/6686849996',
      linkTitle: '微博',
      placements: ['hero', 'footer'],
    },
    {
      name: 'zhihu',
      url: 'https://www.zhihu.com/people/minpan-dev',
      linkTitle: '知乎',
      placements: ['hero', 'footer'],
    },
    {
      name: 'bilibili',
      url: 'https://space.bilibili.com/490523113',
      linkTitle: '哔哩哔哩',
      placements: ['hero', 'footer'],
    },
    {
      name: 'rss',
      url: '/rss.xml',
      linkTitle: 'RSS 订阅',
      placements: ['navbar', 'footer'],
    },
  ],
  share: [
    { name: 'twitter', linkTitle: '分享到 X (Twitter)' },
    { name: 'weibo', linkTitle: '分享到微博' },
    { name: 'qq', linkTitle: '分享到 QQ' },
  ],
})

export default config
