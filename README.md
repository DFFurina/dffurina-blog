# DFFurina の小屋

DFFurina 的个人博客，使用 Astro 7、Tailwind CSS 4 和 Pagefind 构建。结构参考了 [roitium.com](https://www.roitium.com/)，但页面样式、头像、项目卡片、配色和文案都按本站重做。

## 环境要求

- Node.js >= 22.23.4
- pnpm

## 本地运行

```sh
pnpm install
pnpm dev
```

开发服务器默认运行在 `http://localhost:4321`。搜索索引在构建时生成，本地验证搜索需要先构建：

```sh
pnpm build
pnpm preview
```

然后打开 `http://localhost:8787`。`pnpm preview` 现在使用 Wrangler，配置来自 `wrangler.jsonc`。旧的 Astro 预览仍然保留：

```sh
pnpm preview:astro
```

## 写文章

文章放在 `src/content/blog/`，使用 Markdown。文件名是 URL 的 slug，分类写在 front matter 里：

```md
---
title: '文章标题'
description: '一句话摘要'
publishedAt: 2026-12-30
category: 'tech'
tags: ['Astro', 'Web']
draft: false
---

正文内容。
```

文章地址为 `/blog/<category>/<slug>/`。分类页、标签页、分页、RSS 和搜索索引都会自动生成。

不想在本地改文件的话，仓库根目录的 `.pages.yml` 已经配好给 [Pages CMS](https://app.pagescms.org/)：用 GitHub 登录并选择 `DFFurina/dffurina-blog`，就能在浏览器或手机上新建、编辑“文章”和“回忆”，保存后直接提交到仓库。文章文件名由标题生成，回忆文件名由创建时间生成，字段和上面的 front matter 一致。也可以直接在 GitHub 网页里新建 `src/content/blog/<slug>.md`。

## 写 memories

memories 放在 `src/content/memories/`，同样使用 Markdown，但只需要日期：

```md
---
date: 2026-12-30
tags: ['随记']
draft: false
---

今天折腾了一个下午，终于把想做的事跑起来了。
```

发布后会同时出现在首页“最近想法”和 `/memory/` 页面。`draft: true` 的内容不会进入构建结果。

## 个性化修改

| 想改什么 | 改哪里 |
| --- | --- |
| 标题、作者、简介、GitHub、RSS 地址 | `src/config.ts` 的 `SITE` |
| 首页“正在折腾”标签 | `src/config.ts` 的 `INTERESTS` |
| 首页头像 | 替换 `public/me.png` |
| 首页介绍区和两栏布局 | `src/pages/index.astro` |
| 项目卡片 | `src/config.ts` 的 `PROJECTS` |
| 关于页正文和身份 | `src/pages/about.astro` |
| 导航项和图标 | `src/components/Header.astro` |
| 配色、字体、圆角、阴影 | `src/styles/global.css` 的 `@theme` 和 `@font-face` |
| 页脚问候语、版权、主题切换 | `src/components/Footer.astro` |
| 评论开关与 Giscus 仓库 | `src/config.ts` 的 `GISCUS` |
| 404 文案和头像位置 | `src/pages/404.astro` |
| memories 页面文案 | `src/pages/memory.astro` |

例如改站点标题，只需要编辑：

```ts
export const SITE = {
  title: '新的标题',
  description: '新的简介',
  author: 'DFFurina',
  github: 'https://github.com/DFFurina',
};
```

改主题色时，修改 `src/styles/global.css` 里的 `--color-accent`、`--color-page` 等变量即可，页面会统一跟着变化。字体子集放在 `public/fonts/`，替换字体时同时更新 `@font-face`。

## 开通评论

评论使用 Giscus（GitHub Discussions），配置在 `src/config.ts` 的 `GISCUS`：

- 评论仓库是 `DFFurina/dffurina-blog-comments`，需要公开并开启 Discussions，分类用 `Announcements`。
- [giscus app](https://github.com/apps/giscus) 需要授权给评论仓库。
- `public/_headers` 已经允许 `https://giscus.app` 的脚本和 iframe。
- 评论区跟随站点的浅色/深色主题；站点的“初音”主题使用 `public/giscus-miku-light.css` 和 `public/giscus-miku-dark.css`（主色 `#39C5BB`），这两个文件通过 `Access-Control-Allow-Origin: *` 供 giscus 拉取。

Giscus 的仓库、分类和 app 权限都在 GitHub 侧配置，不需要额外的服务器。

## 已知问题

- 文章或 memories 目录为空时，Astro 构建会输出 `No files found matching "**/*.md"` 提示；不影响产物，写入对应内容后提示消失。
- 开发模式没有 Pagefind 索引，搜索框只会在 `pnpm build` 后由预览服务器加载。
- 本地预览建议使用 Wrangler，静态 404 行为与线上一致。
