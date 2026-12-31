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
  Icon: SkillIconComponent
  color: string
}

export interface SkillDomain {
  title: string
  items: SkillItem[]
}

export const skillDomains: SkillDomain[] = [
  {
    title: 'React 生态',
    items: [
      { name: 'React', Icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', Icon: SiNextdotjs, color: 'currentColor' },
      { name: 'Redux', Icon: SiRedux, color: '#764ABC' },
      {
        name: 'TanStack Query',
        Icon: SiReactquery,
        color: '#FF4154',
      },
      { name: 'Router', Icon: SiReactrouter, color: '#CA4245' },
      { name: 'Zod', Icon: SiZod, color: '#3E67B1' },
      { name: 'Ant Design', Icon: SiAntdesign, color: '#0170FE' },
      {
        name: 'shadcn/ui',
        Icon: SiShadcnui,
        color: 'currentColor',
      },
    ],
  },
  {
    title: 'Vue 生态',
    items: [
      { name: 'Vue 2/3', Icon: SiVuedotjs, color: '#4FC08D' },
      { name: 'Nuxt', Icon: SiNuxt, color: '#00DC82' },
      { name: 'Pinia', Icon: SiPinia, color: '#EAB308' },
      { name: 'Vuex', Icon: Database, color: '#4FC08D' },
      { name: 'Vue Router', Icon: Layers, color: '#4FC08D' },
      { name: 'VueUse', Icon: SiVueuse, color: '#41B883' },
      {
        name: 'Element Plus',
        Icon: SiElement,
        color: '#409EFF',
      },
      {
        name: 'Vant UI',
        Icon: Smartphone,
        color: '#1989FA',
      },
    ],
  },
  {
    title: '鸿蒙原生',
    items: [
      {
        name: 'HarmonyOS',
        Icon: SiHuawei,
        color: '#FF0000',
      },
      {
        name: 'ArkTS / ArkUI',
        Icon: Cpu,
        color: '#0EA5E9',
      },
      {
        name: 'NAPI C++',
        Icon: Boxes,
        color: '#6366F1',
      },
    ],
  },
  {
    title: '跨端与微前端',
    items: [
      { name: 'Electron', Icon: SiElectron, color: '#47848F' },
      { name: 'uni-app', Icon: Globe, color: '#2B9939' },
      {
        name: 'micro-app',
        Icon: Layers,
        color: '#F97316',
      },
      {
        name: 'qiankun',
        Icon: LayoutGrid,
        color: '#1890FF',
      },
    ],
  },
  {
    title: '音视频与通信',
    items: [
      { name: 'WebRTC', Icon: SiWebrtc, color: 'currentColor' },
      { name: 'mediasoup', Icon: Radio, color: '#10B981' },
      {
        name: 'Socket.IO',
        Icon: SiSocketdotio,
        color: 'currentColor',
      },
      {
        name: 'coturn',
        Icon: Network,
        color: '#0EA5E9',
      },
    ],
  },
  {
    title: '后端与数据库',
    items: [
      { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Go', Icon: SiGo, color: '#00ADD8' },
      {
        name: 'PostgreSQL',
        Icon: SiPostgresql,
        color: '#4169E1',
      },
      { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
      { name: 'Redis', Icon: SiRedis, color: '#DC382D' },
    ],
  },
  {
    title: 'DevOps 运维',
    items: [
      { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
      { name: 'Kubernetes', Icon: SiKubernetes, color: '#326CE5' },
      { name: 'Jenkins', Icon: SiJenkins, color: '#D24939' },
      { name: 'Nginx', Icon: SiNginx, color: '#009639' },
      { name: 'Linux', Icon: SiLinux, color: 'currentColor' },
      { name: 'Git', Icon: SiGit, color: '#F05032' },
    ],
  },
  {
    title: 'Web 前沿探索',
    items: [
      { name: 'Astro', Icon: SiAstro, color: '#FF5D01' },
      {
        name: 'Cloudflare',
        Icon: SiCloudflare,
        color: '#F38020',
      },
      { name: 'Vite', Icon: SiVite, color: '#646CFF' },
      { name: 'Rolldown', Icon: Zap, color: '#F59E0B' },
      { name: 'Oxc', Icon: Wrench, color: '#14B8A6' },
    ],
  },
  {
    title: 'Agentic Coding',
    items: [
      {
        name: 'Claude Code',
        Icon: SiAnthropic,
        color: '#D97757',
      },
      {
        name: 'Antigravity',
        Icon: SiGoogle,
        color: '#4285F4',
      },
      {
        name: 'ChatGPT',
        Icon: RiOpenaiFill,
        color: 'currentColor',
      },
      { name: 'MCP', Icon: Workflow, color: '#8B5CF6' },
      { name: 'Skill / Plugin', Icon: Sparkles, color: '#EC4899' },
    ],
  },
]
