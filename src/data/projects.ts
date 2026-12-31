/* ==========================================================================
   Project data — replace placeholders with real, verifiable work.

   Links: a project link is only rendered when its `href` is a non-empty string.
   Leave `links: []` (as below) until you have a real URL — no fake links will
   appear. Example once you have real destinations:

     links: [
       { label: '在线预览', href: 'https://your-real-demo.example' },
       { label: '源代码', href: 'https://github.com/YOUR_GITHUB_USERNAME/your-repo' },
     ],
   ========================================================================== */

export type PreviewVariant = 'dashboard' | 'editor' | 'mobile' | 'system';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  /** Displayed index, e.g. "01". */
  index: string;
  title: string;
  category: string;
  summary: string;
  /** Longer description — shown on the featured project only. */
  description?: string;
  tags: string[];
  links: ProjectLink[];
  /** Which CSS-only interface placeholder to draw on the card. */
  preview: PreviewVariant;
}

export const featuredProject: Project = {
  id: 'featured-project',
  index: '01',
  title: '项目名称待填写',
  category: '项目类型待填写',
  summary: '一句话简介待填写：这个项目是什么，解决了怎样的问题。',
  description:
    '项目介绍待填写：可以补充项目背景、你承担的角色，以及最有成就感的一个细节。',
  tags: ['技术标签 01', '技术标签 02', '技术标签 03'],
  links: [],
  preview: 'dashboard',
};

export const projects: Project[] = [
  {
    id: 'project-02',
    index: '02',
    title: '项目名称待填写',
    category: '项目类型待填写',
    summary: '项目简介待填写：用一两句话说明它的用途与亮点。',
    tags: ['技术标签 01', '技术标签 02'],
    links: [],
    preview: 'editor',
  },
  {
    id: 'project-03',
    index: '03',
    title: '项目名称待填写',
    category: '项目类型待填写',
    summary: '项目简介待填写：用一两句话说明它的用途与亮点。',
    tags: ['技术标签 01', '技术标签 02', '技术标签 03'],
    links: [],
    preview: 'mobile',
  },
  {
    id: 'project-04',
    index: '04',
    title: '项目名称待填写',
    category: '项目类型待填写',
    summary: '项目简介待填写：用一两句话说明它的用途与亮点。',
    tags: ['技术标签 01', '技术标签 02'],
    links: [],
    preview: 'system',
  },
];
