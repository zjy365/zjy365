# 个人主页

这是 **zjy365** 的个人主页，线上地址为 https://zjy365.dev。统一使用品牌代号 `zjy365`（不在页面展示真实姓名），介绍在 Sealos 的开发工作，并展示桌面应用、开发者工具、AI 产品与实验项目。公开资料、项目和联系信息以 `src/data/resume.tsx` 为事实来源。

作者确认的能力包括 TypeScript、React、Next.js 与 Node.js 全栈开发，Electron 桌面应用，Expo 移动应用，以及 Agent Harness 和 MCP。关于区直接展示精选技术栈，不加分类标签；横向排列并自然换行，不展示完整技能清单。不强调 Tailwind CSS，也不列出微信小程序。

## 访问者要完成的事

快速认识 `zjy365`，了解作品的实际用途（选中项目时在首屏即可查看项目简介与源码入口），打开项目网站或源码，或通过邮箱、GitHub、X 联系作者。三个精选项目依次为 Aster、vfx-ui、ReplyWink；ScrollExport 与其他已有项目在下方项目索引中展示（保持活跃状态与链接）。可点击项目与纯文本归档项目有明确视觉区分。关于区链接至开源项目 [Sealos](https://github.com/labring/sealos) 仓库作为核心贡献者背景背书，与个人独立作品区隔展示，且不写死 GitHub star 数。`README.md` 项目列表精简为 Aster、vfx-ui、ReplyWink（不展示 ScrollExport）。

站点专注作品集展示，不再维护博客路由；历史 `/blog*` 与 `/zh/blog*` 路径通过 `public/_redirects` 301 重定向至首页。

## 已确认的设计约束

- 用户批准 Paper A「Fold / 折页样本」，大标题为 `zjy365.`。设计源为 https://app.paper.design/file/01M5YNM32P21JQKE81MJG1WE10/p-4-0 中的 A 画板。
- 白色纸面、衬线大标题、朱红细节、真实项目截图纸样和专属 Z·365 金属夹。
- 动效限于纸样切换、轻微透视和金属夹的拨动回弹，不自动轮播、不依赖声音。支持键盘、触屏与减少动态效果。
- 不虚构用户数、收入、客户或其他指标。没有公开链接的项目保持文字介绍。

## 技术与范围

Next.js 16 App Router、TypeScript、React 19、CSS Modules，静态导出（`output: 'export'`）。Framer Motion 仅用于金属夹轻物理回弹。提交前验证 `pnpm exec tsc --noEmit`、`pnpm lint`、`pnpm build` 和本地浏览器实机巡检。
