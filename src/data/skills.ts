import type { ComponentType, CSSProperties } from 'react'
import {
  Boxes,
  Cpu,
  Database,
  Globe,
  Layers,
  LayoutGrid,
  Network,
  Radio,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react'
import {
  SiAnthropic,
  SiAntdesign,
  SiAstro,
  SiCloudflare,
  SiDocker,
  SiElectron,
  SiElement,
  SiGit,
  SiGo,
  SiGoogle,
  SiHuawei,
  SiJenkins,
  SiKubernetes,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiNuxt,
  SiPinia,
  SiPostgresql,
  SiReact,
  SiReactquery,
  SiReactrouter,
  SiRedis,
  SiRedux,
  SiShadcnui,
  SiSocketdotio,
  SiVite,
  SiVuedotjs,
  SiVueuse,
  SiWebrtc,
  SiZod,
} from 'react-icons/si'
import { RiOpenaiFill } from 'react-icons/ri'

export type SkillIconComponent = ComponentType<{
  className?: string
  style?: CSSProperties
  'aria-hidden'?: boolean | 'true' | 'false'
}>

export interface SkillItem {
  name: string
  href: string
  Icon: SkillIconComponent
  color: string
}

export interface SkillDomain {
  eyebrow: string
  title: string
  items: SkillItem[]
}

export const skillDomains: SkillDomain[] = [
  {
    eyebrow: 'Frontend',
    title: 'React 生态',
    items: [
      { name: 'React', href: 'https://react.dev/', Icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', href: 'https://nextjs.org/', Icon: SiNextdotjs, color: 'currentColor' },
      { name: 'Redux', href: 'https://redux-toolkit.js.org/', Icon: SiRedux, color: '#764ABC' },
      {
        name: 'TanStack Query',
        href: 'https://tanstack.com/query/latest',
        Icon: SiReactquery,
        color: '#FF4154',
      },
      { name: 'Router', href: 'https://reactrouter.com/', Icon: SiReactrouter, color: '#CA4245' },
      { name: 'Zod', href: 'https://zod.dev/', Icon: SiZod, color: '#3E67B1' },
      { name: 'Ant Design', href: 'https://ant.design/', Icon: SiAntdesign, color: '#0170FE' },
      {
        name: 'shadcn/ui',
        href: 'https://ui.shadcn.com/',
        Icon: SiShadcnui,
        color: 'currentColor',
      },
    ],
  },
  {
    eyebrow: 'Frontend',
    title: 'Vue 生态',
    items: [
      { name: 'Vue 2/3', href: 'https://vuejs.org/', Icon: SiVuedotjs, color: '#4FC08D' },
      { name: 'Nuxt', href: 'https://nuxt.com/', Icon: SiNuxt, color: '#00DC82' },
      { name: 'Pinia', href: 'https://pinia.vuejs.org/', Icon: SiPinia, color: '#EAB308' },
      { name: 'Vuex', href: 'https://vuex.vuejs.org/', Icon: Database, color: '#4FC08D' },
      { name: 'Vue Router', href: 'https://router.vuejs.org/', Icon: Layers, color: '#4FC08D' },
      { name: 'VueUse', href: 'https://vueuse.org/', Icon: SiVueuse, color: '#41B883' },
      {
        name: 'Element Plus',
        href: 'https://element-plus.org/',
        Icon: SiElement,
        color: '#409EFF',
      },
      {
        name: 'Vant UI',
        href: 'https://vant-ui.github.io/vant/',
        Icon: Smartphone,
        color: '#1989FA',
      },
    ],
  },
  {
    eyebrow: 'Native',
    title: '鸿蒙原生',
    items: [
      {
        name: 'HarmonyOS',
        href: 'https://developer.huawei.com/consumer/cn/harmonyos/',
        Icon: SiHuawei,
        color: '#FF0000',
      },
      {
        name: 'ArkTS / ArkUI',
        href: 'https://developer.huawei.com/consumer/cn/harmonyos/',
        Icon: Cpu,
        color: '#0EA5E9',
      },
      {
        name: 'NAPI C++',
        href: 'https://developer.huawei.com/consumer/cn/harmonyos/',
        Icon: Boxes,
        color: '#6366F1',
      },
    ],
  },
  {
    eyebrow: 'Cross-Platform',
    title: '跨端与微前端',
    items: [
      { name: 'Electron', href: 'https://www.electronjs.org/', Icon: SiElectron, color: '#47848F' },
      { name: 'uni-app', href: 'https://uniapp.dcloud.net.cn/', Icon: Globe, color: '#2B9939' },
      {
        name: 'micro-app',
        href: 'https://github.com/jd-opensource/micro-app',
        Icon: Layers,
        color: '#F97316',
      },
      {
        name: 'qiankun',
        href: 'https://qiankun.umijs.org/',
        Icon: LayoutGrid,
        color: '#1890FF',
      },
    ],
  },
  {
    eyebrow: 'Realtime',
    title: '音视频与通信',
    items: [
      { name: 'WebRTC', href: 'https://webrtc.org/', Icon: SiWebrtc, color: 'currentColor' },
      { name: 'mediasoup', href: 'https://mediasoup.org/', Icon: Radio, color: '#10B981' },
      {
        name: 'Socket.IO',
        href: 'https://socket.io/',
        Icon: SiSocketdotio,
        color: 'currentColor',
      },
      {
        name: 'coturn',
        href: 'https://github.com/coturn/coturn',
        Icon: Network,
        color: '#0EA5E9',
      },
    ],
  },
  {
    eyebrow: 'Backend',
    title: '后端与数据库',
    items: [
      { name: 'Node.js', href: 'https://nodejs.org/', Icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Go', href: 'https://go.dev/', Icon: SiGo, color: '#00ADD8' },
      {
        name: 'PostgreSQL',
        href: 'https://www.postgresql.org/',
        Icon: SiPostgresql,
        color: '#4169E1',
      },
      { name: 'MySQL', href: 'https://www.mysql.com/', Icon: SiMysql, color: '#4479A1' },
      { name: 'Redis', href: 'https://redis.io/', Icon: SiRedis, color: '#DC382D' },
    ],
  },
  {
    eyebrow: 'Infra',
    title: 'DevOps 运维',
    items: [
      { name: 'Docker', href: 'https://www.docker.com/', Icon: SiDocker, color: '#2496ED' },
      { name: 'Kubernetes', href: 'https://kubernetes.io/', Icon: SiKubernetes, color: '#326CE5' },
      { name: 'Jenkins', href: 'https://www.jenkins.io/', Icon: SiJenkins, color: '#D24939' },
      { name: 'Nginx', href: 'https://nginx.org/', Icon: SiNginx, color: '#009639' },
      { name: 'Linux', href: 'https://www.linux.org/', Icon: SiLinux, color: 'currentColor' },
      { name: 'Git', href: 'https://git-scm.com/', Icon: SiGit, color: '#F05032' },
    ],
  },
  {
    eyebrow: 'Exploration',
    title: 'Web 前沿探索',
    items: [
      { name: 'Astro', href: 'https://astro.build/', Icon: SiAstro, color: '#FF5D01' },
      {
        name: 'Cloudflare',
        href: 'https://workers.cloudflare.com/',
        Icon: SiCloudflare,
        color: '#F38020',
      },
      { name: 'Vite', href: 'https://vite.dev/', Icon: SiVite, color: '#646CFF' },
      { name: 'Rolldown', href: 'https://rolldown.rs/', Icon: Zap, color: '#F59E0B' },
      { name: 'Oxc', href: 'https://oxc.rs/', Icon: Wrench, color: '#14B8A6' },
    ],
  },
  {
    eyebrow: 'AI Workflow',
    title: 'Agentic Coding',
    items: [
      {
        name: 'Claude Code',
        href: 'https://code.claude.com/docs/en/overview',
        Icon: SiAnthropic,
        color: '#D97757',
      },
      {
        name: 'Antigravity',
        href: 'https://antigravity.google/',
        Icon: SiGoogle,
        color: '#4285F4',
      },
      {
        name: 'ChatGPT',
        href: 'https://chatgpt.com/',
        Icon: RiOpenaiFill,
        color: 'currentColor',
      },
      { name: 'MCP', href: 'https://modelcontextprotocol.io/', Icon: Workflow, color: '#8B5CF6' },
      { name: 'Skill / Plugin', href: 'https://mpan.dev', Icon: Sparkles, color: '#EC4899' },
    ],
  },
]
