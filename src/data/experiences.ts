export interface Experience {
  period: string
  role: string
  company: string
  location?: string
  current?: boolean
  highlights: string[]
  tags: string[]
}

export const experiences: Experience[] = [
  {
    period: '2024.01 — 2026.09',
    role: '鸿蒙开发工程师',
    company: '中软国际科技服务有限公司',
    location: '西安',
    highlights: [
      '负责鸿蒙 APP 产品的技术迭代与业务需求开发，独立完成多个核心功能模块的设计与落地',
      '参与 PPM Online 企业级项目组合管理平台前端开发，基于 React + TypeScript + Umi3 构建多业务模块',
      '负责 Vue 后台管理系统的业务需求实现与版本维护',
    ],
    tags: ['HarmonyOS', 'ArkTS', 'React', 'TypeScript', 'Umi3', 'Vue'],
  },
  {
    period: '2022.07 — 2023.12',
    role: '前端开发工程师',
    company: '北京北信源软件股份有限公司西安分公司',
    location: '西安',
    highlights: [
      '基于 MediaSoup 二次封装音视频会议 SDK，支持 1 对 1 通话与最多 100 人的多人视频会议，推动产品从 0 到 1 上线',
      '独立搭建网页端多人音视频会议项目框架，完成核心功能开发并主导部署上线',
      '负责微前端技术选型，采用 micro-app 框架将自研 Web 会议系统以微服务方式内嵌至政企/军工类客户内部系统，完成对接',
      '主导公司 App 产品适配鸿蒙原生版本：原安卓端音视频 SDK（C++编写）通过 Java NAPI 接入，鸿蒙端改为 ArkTS 对接，设计新的互调技术方案完成从安卓到鸿蒙的整体迁移',
    ],
    tags: ['MediaSoup', 'WebRTC', 'micro-app', 'HarmonyOS', 'ArkTS', 'C++ NAPI'],
  },
]
