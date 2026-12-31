# JayZ-Bee

一个克制、轻盈的个人开源作品集单页。暖白底色、深墨文字、银蓝色点缀，配合充足留白与细分隔线。

- **技术栈**：React 19 + Vite 8 + TypeScript 7
- **样式**：原生 CSS Modules + 全局设计变量（`src/styles/tokens.css`），没有 Tailwind 或 UI 组件库
- **范围**：单页、无路由、无后端、无数据库；运行时没有外部字体或图片请求
- **字体**：Manrope、Instrument Serif、Caveat（本地打包，SIL OFL 1.1，许可证见 `public/licenses/`）

## 启动

需要 Node.js `^20.19.0` 或 `>=22.12.0`（当前环境为 v22）。

```bash
npm install
npm run dev
```

终端会打印本地地址（默认 `http://localhost:5173/`）。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

`npm run build` 会先执行 TypeScript 类型检查，再输出静态文件到 `dist/`。`vite.config.ts` 中设置了 `base: './'`，所以构建产物可以放在域名根目录、GitHub Pages 子路径或任意静态托管目录。本项目不会创建远程仓库，也不会自动推送。

## 目录结构

```text
.
├─ index.html                 页面标题、描述、favicon、#root
├─ public/
│  ├─ favicon.svg
│  └─ licenses/               字体许可证（随构建产物一并复制）
├─ src/
│  ├─ main.tsx                入口：挂载 React、引入全局样式
│  ├─ App.tsx                 跳过链接 + Header + main 各区块 + Footer
│  ├─ components/
│  │  ├─ Header.tsx           固定导航、滚动高亮、移动端菜单
│  │  ├─ Hero.tsx             首屏文案与按钮
│  │  ├─ HeroArtwork.tsx      纯 CSS 银蓝色主视觉
│  │  ├─ Projects.tsx         精选作品区块外壳与网格
│  │  ├─ FeaturedProject.tsx  大项目卡片
│  │  ├─ ProjectCard.tsx      普通项目卡片
│  │  ├─ ProjectPreview.tsx   4 种纯 CSS 小界面占位（无截图）
│  │  ├─ ProjectLinks.tsx     仅渲染有真实 href 的项目链接
│  │  ├─ About.tsx            关于我
│  │  ├─ Contact.tsx          邮箱按钮（mailto）与复制邮箱
│  │  ├─ Footer.tsx           页脚与 JayZ-Bee 字标
│  │  ├─ Icons.tsx            内联 SVG 图标
│  │  └─ Intro.tsx            开场动画叠层（落位、跳过与兜底逻辑）
│  ├─ data/
│  │  ├─ site.ts              ★ 个人信息与全站文案
│  │  └─ projects.ts          ★ 项目数据
│  ├─ hooks/
│  │  ├─ useReveal.ts         滚动进入视口时显现
│  │  └─ useActiveSection.ts  导航随滚动高亮当前区块
│  ├─ styles/
│  │  ├─ fonts.css            本地 @font-face
│  │  ├─ tokens.css           所有设计变量
│  │  └─ global.css           reset、基础排版、通用工具类、减弱动效
│  ├─ utils/reveal.ts         data-reveal 延迟工具
│  └─ assets/fonts/           本地 woff2 字体与许可证
└─ dist/                      构建产物（已在 .gitignore 中忽略）
```

## 需要替换的内容

所有个人信息只放在 `src/data/` 中，搜索 `YOUR`、`待填写`、`待补充` 即可定位全部占位符。

### 1. `src/data/site.ts`

| 字段 | 当前占位 | 说明 |
| --- | --- | --- |
| `name` | `JayZ-Bee` | 导航、页脚、版权处显示的名字 |
| `email` | `you@example.com` | `mailto:` 链接与复制邮箱都读取它 |
| `github` | `https://github.com/648866407-dev` | GitHub 主页地址 |
| `role` | `独立开发者 · 开源创作者` | 首屏顶部的小标签 |
| `hero.description` | 3 段自我介绍 | 首屏介绍，数组里每一项渲染为一段 |
| `hero.title` | 三行标语 | `lines` 里每一项是一行，一行可拆成多段；`accent: true` 的段用银蓝色 |
| `hero.art.*` | `JayZ-Bee`、`VOL. 01` 等 | 主视觉装饰卡上的文字（仅视觉，对读屏隐藏） |
| `about.body` | `关于介绍待填写…` | 关于我正文 |
| `about.facts` | `所在城市待填写` 等 | 左侧信息栏，可增删条目 |
| `about.focusAreas` | 4 条通用方向 | 关注方向，可按实际方向改写 |
| `contact.*`、`footer.*` | 通用文案 | 联系区与页脚文案 |
| `footer.wordmark` | `JayZ-Bee` | 页脚超大字标，可换成你的名字或品牌名 |

另外，`index.html` 中的 `<title>`、`<meta name="description">` 建议同步改成你的真实名称与简介。

### 2. `src/data/projects.ts`

- `featuredProject`：首屏下方的大卡片（精选项目）。
- `projects`：下面 3 张普通项目卡片。
- 每个项目包含 `index`、`title`、`category`、`summary`、`tags`、`links`、`preview`；精选项目另有 `description`。
- `preview` 可选 `'dashboard' | 'editor' | 'mobile' | 'system'`，对应 4 种 CSS 界面占位图。
- **链接规则**：`links` 默认为空数组 `[]`，此时卡片只显示“项目链接待补充”的占位提示，不产生任何可点击的项目链接。填入真实地址后才会自动渲染链接按钮：

```ts
links: [
  { label: '在线预览', href: 'https://你的真实演示地址' },
  { label: '源代码', href: 'https://github.com/你的用户名/仓库名' },
],
```

想减少普通项目卡片，直接删掉 `projects` 数组里的对应项即可；多于 3 个时网格会自动换行。

## 设计与实现要点

- **色彩与圆角**：集中在 `src/styles/tokens.css`；修改 `--bg`、`--ink`、`--blue-*` 即可整体换色。
- **排版**：大标题使用 `clamp()` 流式字号；中文使用系统字体栈，英文数字使用本地 Manrope，斜体点缀使用 Instrument Serif；`hero.description` 里每次出现的 `site.name` 会自动用手写体 Caveat + 银蓝色强调，换名字只需改 `site.name`。
- **主视觉**：`HeroArtwork` 与 `Contact` 的银色球体、金属环、玻璃卡片全部由 CSS 渐变、遮罩与阴影完成，没有位图素材。
- **项目预览**：`ProjectPreview` 的 4 种小界面都由 CSS 绘制并设置 `aria-hidden`，不冒充真实项目截图，也不需要图片替代文本。
- **响应式**：主要断点约 1080px（Hero 改为上下堆叠）、980px（精选卡片堆叠）、999px / 641px（普通卡片由三列改单列横排，再改竖排）、720px / 900px（导航与页脚）。已检查 320–1920px 无横向溢出。
- **交互**：锚点滚动带固定导航偏移；滚动时自动高亮当前区块；移动端菜单支持点击外部、`Esc` 关闭并把焦点还给按钮；点击菜单项后焦点移到目标区块。
- **动效**：`IntersectionObserver` 实现进场显现；`prefers-reduced-motion: reduce` 下停用平滑滚动、循环动画与长过渡，内容直接可见。滚动显现的初始隐藏样式只在 `<html>` 带 `.js` 类时生效。
- **开场动画**：`Intro.tsx` 在第一帧绘制前给 `<html>` 加 `intro-lock`，隐藏顶栏和首屏文案；叠层用纯 CSS 播放“银蓝球体弹出 → 8 个银蓝小件磁吸落位 → 金属环锁紧脉冲 → 玻璃卡片滑入 → 小件被吸回”（约 1.4s），然后把与真实主视觉等大的 `HeroArtwork intro` 平移到插画位置，同时淡出、正文沿用 `data-reveal` 的延迟错峰淡入（总计约 2.3s）。**会跳过的情形**：`prefers-reduced-motion: reduce`、URL 带锚点（如 `/#work`）、已经滚动过；播放中点击、按任意键、滚轮或滚动会立即结束。不引入任何依赖或图片。
- **无障碍**：语义化 `header/nav/main/section/footer`、跳转到主内容的 skip link、单一 `h1` 逐级标题、可见焦点环、触控目标至少 44px、`aria-expanded` / `aria-controls` / `aria-current` / `aria-live`，图标与装饰元素对读屏隐藏。
- **键盘**：`Tab` 可依次到达跳过链接、品牌、导航、按钮与页脚；`Esc` 关闭移动端菜单；`Enter` 触发锚点与按钮。
- **对比度**：正文、次级文字、标签、联系区按钮与状态文字均按 WCAG AA 选取颜色；页脚超大字标与界面预览属于 `aria-hidden` 装饰。

## 说明

- 没有执行 `git init`、创建远程仓库或推送代码。
- 没有添加路由、数据库、后端、状态管理或 UI 框架依赖。
- 如果之后接入收藏的 React 组件，请先看该组件的 peer dependencies，再决定是否安装；本项目目前只依赖 `react`、`react-dom` 及 Vite/TypeScript 工具链。
