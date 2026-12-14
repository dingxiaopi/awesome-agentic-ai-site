# awesome-agentic-ai-site

一个基于 **Astro** 构建的学习型网站，用来把 [WenyuChiou/awesome-agentic-ai-zh](https://github.com/WenyuChiou/awesome-agentic-ai-zh) 网站化，并支持定期同步内容。

## 当前多语言策略

- **默认语言：简体中文（zh-CN）**
- 繁体中文：`/zh-tw/...`
- English：`/en/...`

这样可以避免不同语言页面混在同一套路由里。

## 已实现

- Astro 项目骨架
- 内容集合：`stages`、`tracks`、`branches`、`resources`、`walkthroughs`
- 首页、Roadmap、Updates、各内容列表页与详情页
- 语言切换器（简中 / 繁中 / English）
- 内容同步脚本：直接从上游仓库拉取 Markdown 与 `resources/` 静态资源；内容没有变化时不产生提交
- Markdown 相对链接重写为站内多语言路由
- GitHub Actions：每 12 小时定时同步上游内容
- Vercel 部署配置

## 本地启动

```bash
cd awesome-agentic-ai-site
npm ci
npm run dev
```

默认内容源：

- `https://github.com/WenyuChiou/awesome-agentic-ai-zh.git`
- 分支：`main`

如果想临时改成别的仓库（比如自己的 fork），可以覆盖：

```bash
REPO_URL=https://github.com/<yourname>/awesome-agentic-ai-zh.git npm run sync:content
```

## 部署建议

### Vercel
- Build command: `npm run build`
- Output directory: `dist`

### Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`

## 工作流说明

工作流文件：[`.github/workflows/sync-content.yml`](./.github/workflows/sync-content.yml)

流程：每 12 小时（也可手动触发）拉取上游内容 → 生成站内 Markdown → 构建并校验站内链接、锚点和索引 → 有变化才提交 → push 触发 Vercel 部署。

上游的提交经常只改动网站用不到的文件，这种情况脚本会保留原有的 `src/data/sync-manifest.json`，不产生提交，也不触发部署。

可在 GitHub 仓库 Variables 中覆盖内容源：
- `CONTENT_REPO_URL`：内容仓库地址，默认 `https://github.com/WenyuChiou/awesome-agentic-ai-zh.git`
- `CONTENT_REPO_REF`：分支名，默认 `main`


## 学习功能

- 首页提供论文摘要助手模拟练习、最近阅读、收藏和学习统计。`/lab/` 可反复尝试三个测试用例，题目和反馈来自 `src/lib/lab.ts`，不调用模型。
- `/roadmap/` 提供系统、项目、CLI 三条路线，可叠加身份指南。项目节点链接至七步实战的对应小节。
- 文章支持清单勾选、收藏、完成标记、术语解释与复习提示词。提示词仅在本机整理，由读者自行选择是否复制给外部助手。
- 学习记录使用当前站点的 localStorage。阅读与路线按语言分别保存，实验室进度跨语言共用。清除站点数据会删除记录。
- `Ctrl/⌘ K` 打开全文搜索。构建时从渲染后的 HTML 生成三份索引，搜索页只加载当前语言。修改搜索索引逻辑见 `src/pages/[lang].json.ts`。
- `/updates/` 显示章节核验日期和最近一次同步新增或修改的文章。明确提供 `verified_on` 和 `max_age_days` 的章节才参与提醒，提前 14 天显示即将复核。同步变化列表从启用新同步脚本后的首次内容变更开始记录。

## 校验

仓库已包含同步内容，开发和构建无需重新同步。手动运行 `npm run sync:content` 会重新生成 `src/content`，持久的导入修正应写在 `scripts/sync-content.mjs` 中。

使用 Node.js 22.6+ 运行构建和站内检查。

```bash
npm run build
npm run check:site
npm run preview
```
