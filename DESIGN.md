---
name: zjy365 · Fold 主页
description: 白纸、真实项目纸样与专属朱红金属夹组成的个人作品集。
colors:
  paper: "#fff"
  ink: "#1b1b1b"
  secondary: "#565653"
  rule: "#d9d9d5"
  accent: "#ec4936"
  accent-ink: "#bf3c2b"
typography:
  display:
    fontFamily: "Instrument Serif, serif"
    fontSize: "172px"
    fontWeight: 400
    lineHeight: "172px"
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "15px"
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "11px"
spacing:
  gutter: "64px"
---

# Design System: zjy365 · Fold

## Overview

这是已落地并打磨完成的 A / Fold 个人主页，视觉中心是 `zjy365.` 大标题、真实项目纸样和 Z·365 弹片夹。以纸面编辑排版容纳软件作品，个性集中于纸样局部，阅读与访问始终清楚。全站统一使用 `zjy365` 标识，专注作品集，不设博客页面。

权威设计源为 [Paper A 画板](https://app.paper.design/file/01M5YNM32P21JQKE81MJG1WE10/p-4-0)。主页样式见 `src/app/page.module.css`，结构见 `src/app/page.tsx`，交互见 `src/app/project-samples.tsx`。项目和联系资料以 `src/data/resume.tsx` 为事实源，产品边界见 `PRODUCT.md`。延续克制的文字交互：导航、社交与回顶在悬停或聚焦时显示细下划线；有外链的项目标题、Email 和 Open project 保留轻下划线，避免重复装饰箭头。

## Colors

白纸和墨色承载正文，次级灰用于简介，细灰线分隔章节。朱红只强调标题句点、夹子和当前标签；小字链接使用更深的 `accent-ink`，以保证对比度。关于区采用略暖的浅色纸面 `#f8f8f5`，全站保持纯亮色纸面体验。

## Typography

Instrument Serif 用于大标题、章节标题与局部斜体；Manrope 负责可读正文、导航和项目名；IBM Plex Mono 用于副标签、项目索引号与年份。三种字体由 `src/app/fonts.ts` 统一通过 `next/font/google` 自托管并注入根布局变量。

## Layout

桌面容器最大宽 `1440px`，左右留白使用 `--gutter`；首屏控制高度使 `zjy365.` 标题、左右双栏纸样和 3 个项目切换 Tab 完整落在 `1440×900` 视口内。精选区左侧随 Tab 联动展示当前项目编号、简介与 `Source` 入口。更多项目、About 和联系区顺序向下展开。断点为 `1199`、`899`、`639px`，留白依次缩为 `40`、`32`、`24px`。手机端将纸样置于介绍前，并在 Tab 下方展示项目名、年份、源码链接与分隔线，避免与作者介绍混排。

## Elevation & Depth

纸样以细边框、柔和投影、内描边（稳住浅底截图边界）和前后叠放形成厚度。桌面前纸初始旋转 −4°、后纸 7°；指针轻透视最大约 ±1.5°，离开复位。手机缩小倾角。深度服务于纸样关系，不扩展为全屏 WebGL 场景。

## Shapes

主结构以直角纸张和细分隔线为主，头像为圆形。专属夹子使用透明 WebP 静态渲染素材 `public/images/z-365-clip.webp`。静态社交分享卡片使用 `public/og-image.png`（1200×630）。

## Components

- **FeaturedWork**（`src/app/project-samples.tsx`）：单面板 WAI-ARIA `tablist`/`tabpanel` 结构，支持鼠标悬停、点击、键盘方向键与 Home/End，切换动画 380ms；夹子通过 Framer Motion 支持水平 ±20px 拨动回弹与点击轻摆，支持 `prefers-reduced-motion`。
- **About**：短简介下直接列出 `React`、`TypeScript`、`Next.js`、`Electron`、`Expo`、`Agent Harness`、`MCP`，横向自然换行。

## Do's and Don'ts

保持真实截图、完整项目与联系入口，不虚构指标；可点击项目与纯文本归档项目保持视觉区分；验证使用 `pnpm exec tsc --noEmit`、`pnpm lint`、`pnpm build` 与真实浏览器截图检查。
