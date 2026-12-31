/* ==========================================================================
   Site content — edit everything you want to personalise in this file.
   Any ALL-CAPS or Chinese "待填写 / 待补充" value is an intentional placeholder.
   ========================================================================== */

export interface NavItem {
  label: string;
  href: string;
  /** Matches the id of the page section, used for scroll-spy highlighting. */
  sectionId: string;
}

export interface FocusArea {
  title: string;
  description: string;
}

export interface Fact {
  label: string;
  value: string;
}

export const site = {
  /** Shown in the header, hero intro, contact panel and footer. */
  name: 'JayZ-Bee',

  /** Change this to your role or a short personal positioning line. */
  role: '独立开发者 · 开源创作者',

  /** Used for the mailto button and the copy-email action. */
  email: 'you@example.com',

  /** GitHub profile used by the header, hero, contact and footer links. */
  github: 'https://github.com/648866407-dev',

  nav: [
    { label: '作品', href: '#work', sectionId: 'work' },
    { label: '关于', href: '#about', sectionId: 'about' },
    { label: '联系', href: '#contact', sectionId: 'contact' },
  ] satisfies NavItem[],

  sectionIds: ['top', 'work', 'about', 'contact'] as const,

  hero: {
    /**
     * The headline is a list of visual lines; each line is split into segments.
     * Segments with `accent: true` are painted in silver-blue.
     */
    title: {
      lines: [
        [{ text: '把想法化为行动，', accent: false }],
        [
          { text: '将行动', accent: false },
          { text: '产出作品', accent: true },
        ],
        [{ text: '千锤百炼，只求完美', accent: false }],
      ],
    },
    /** Each item renders as its own paragraph under the headline. */
    description: [
      '你好，我是 JayZ-Bee，一名资深开发工程师，长期关注计算机技术及其应用。我擅长 Java、Rust 等后端开发，也熟悉前端、大数据与 AI 编程。',
      '我喜欢探索技术、拆解问题，并把想法一步步打磨成实用的产品。工作之余，我也热爱游戏。这里记录着我近期的开源作品与各种尝试。',
      '如果你有有趣的想法，欢迎联系我——也许我们可以一起把它实现。',
    ],
    primaryCta: '浏览作品',
    secondaryCta: 'GitHub',
    scrollHint: '向下探索',
    meta: ['OPEN SOURCE', 'DESIGN', 'ENGINEERING'],
    art: {
      wordmark: 'JayZ-Bee',
      caption: 'PORTFOLIO — VOL. 01',
      note: 'SILVER / BLUE / QUIET',
      tag: '2026',
    },
  },

  work: {
    eyebrow: 'Selected Work',
    title: '精选作品',
    intro:
      '从一个小工具到一次完整的产品尝试，这里收录了不同阶段的构建记录。比起堆叠功能，我更在意问题是否被真正解决。',
    featuredLabel: '精选项目',
    linkPlaceholder: '项目链接待补充',
    tagsAriaLabel: '技术标签',
    externalHint: '在新标签页打开',
  },

  about: {
    eyebrow: 'About',
    title: '关于我',
    asideNote: 'Thoughtful by default.',
    lead: '在代码与设计之间，寻找刚刚好的平衡。',
    /** Replace this paragraph with your own short bio. */
    body:
      '关于介绍待填写：可以写写你的背景、正在做的事，以及你如何理解「好的作品」。不必很长，两三句话就够。我相信好的体验来自克制的选择：删掉多余的装饰，留下真正有用的部分。',
    focusTitle: '关注方向',
    focusAreas: [
      {
        title: '前端与体验',
        description: '关注界面细节、交互手感，以及不同设备上的一致体验。',
      },
      {
        title: '开源与工具',
        description: '喜欢把好用的工具开放出来，也享受和社区一起慢慢打磨。',
      },
      {
        title: '性能与可访问性',
        description: '让作品更快、更稳，也能被更多人顺畅地使用。',
      },
      {
        title: '从想法到落地',
        description: '把模糊的问题拆清楚，一步一步做成真实可用的产品。',
      },
    ] satisfies FocusArea[],
    facts: [
      { label: '所在地', value: '所在城市待填写' },
      { label: '当前', value: '正在整理新的作品' },
    ] satisfies Fact[],
  },

  contact: {
    eyebrow: 'Contact',
    title: {
      lead: '有想法，',
      accent: '就聊聊。',
    },
    body: '无论是开源协作、设计交流，还是你正在构建的东西，都欢迎写信给我。',
    emailLabel: '发一封邮件',
    copyLabel: '复制邮箱',
    copiedLabel: '已复制邮箱',
    copyFailedLabel: '复制失败，请手动选择邮箱地址',
    githubLabel: '或者到 GitHub 看看',
  },

  footer: {
    tagline: '我将不断探索，路漫漫其修远兮',
    builtWith: '用 React、Vite 与一点耐心构建',
    backToTop: '回到顶部',
    wordmark: 'JayZ-Bee',
  },
} as const;

export type SiteContent = typeof site;
