<img src="brand/icon.svg" alt="Foldlight" width="72">

# Foldlight UI · 折光

[**打开基础组件实验室**](https://chentaoyu.github.io/foldlight-ui/projects/lab/) · [本地运行](component-lab/README.md) · [下载 3.3.0 离线版](https://github.com/chentaoyu/foldlight-ui/releases/download/v3.3.0/foldlight-lab.html)

在[基础交互](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/interactions)里直接试用拖拽排序、双指缩放、框选和节点连线。16 项交互共 32 个可调示例，详见[交互说明](component-lab/README.md#基础交互)。

在极光主题下试用 60 个基础组件和 149 个可编辑示例。修改属性后可以直接操作组件，查看交互动效或复制 JSON。实验室与 Studio 独立，示例配置仅在当前页面会话中保留。见[60 个组件的功能增强清单](component-lab/features.md)。

[**打开 Foldlight Studio 3.3**](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/canvas) · [Agent 配对、设计方案与多页工程导出](docs/agent-studio.md)

在[官网首页](https://chentaoyu.github.io/foldlight-ui/#home)点击「复制给 Agent」，粘贴到支持本地 MCP 的客户端。展开「接入详情」可附上界面需求、检查完整提示词或复制配置。

运行 `npx @foldlight/cli@3.3.0 studio` 开启本机编辑。外部 Agent 使用 `npx -y @foldlight/cli@3.3.0 mcp`，无需另外安装 visual-choice，即可检索设计参考和动效资源，读取当前选区并提交可撤销的批量操作。旧版看板可导入 Studio，组件、动效、模板和项目都能从详情页加入画布。

[**试用采购审批**](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#scenes/approval) · [事件运行时用法](docs/motion-events.md)

勾选「模拟本次提交失败」，输入意见后提交，再点击重试。弹窗会保留意见。成功后，只有对应的采购单会高亮。展开「查看事件绑定示例」可以核对事件顺序并复制代码。

[![License Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-12695f.svg)](LICENSE)

一套可离线使用的 Web 组件库和项目脚手架。默认主题「极光 Aurora」以深海蓝为底，薄荷色折带构成字母 F。11 套主题各有亮暗、常规和紧凑模式。浏览器预览、React 组件和静态网页使用同一组语义变量。

[在线体验 Foldlight UI](https://chentaoyu.github.io/foldlight-ui/) · [版本与离线预览](https://github.com/chentaoyu/foldlight-ui/releases/latest) · [图标 SVG](brand/icon.svg) · [图标 PNG](brand/icon.png) · [设计技能](skill/SKILL.md)

[**官网导航**](docs/gallery.md) · [189 个组件](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#components) · [48 个业务场景](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#scenes) · [6 个项目模板](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio?cat=projects) · [59 个页面模板](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio?cat=pages)

**v3.3.0** · [动效实验室](https://chentaoyu.github.io/foldlight-ui/#components?panel=lab) · [111 个具名 React 动效](docs/motion.md) · [6 个业务项目](projects/README.md) · [覆盖清单](https://chentaoyu.github.io/foldlight-ui/#studio?cat=projects&panel=coverage)

52 个动画、45 个特效和 14 个粒子场景分别从 `@foldlight/ui/animation`、`@foldlight/ui/effects`、`@foldlight/ui/particles` 导入。6 个业务项目使用 78 个 UI 组件和 16 种动效。所有动效均可在实验室单独运行。

当前在线预览和 main 分支采用浅底控件。展开[动效示例](https://chentaoyu.github.io/foldlight-ui/#gallery/motion/C1.7)可选择 11 套主题并切换明暗。CLI 1.1.1 及以前的模板使用旧的本地包名，CLI 1.1.2 起模板使用 `@foldlight/ui`。

![折光示例库](brand/gallery.png)

**78 个 React 组件 · 59 个起步模板**　[按任务查模板与对照结果](docs/coverage.md) · [单组件用例](site/examples/)

[基础控件在线体验](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#components?cat=base) · [控件与键盘操作指南](docs/controls.md) · [打开 Studio](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/canvas) · [页面配置、导出与 AI 辅助生成指南](docs/studio.md)

[分版计划与验收标准](docs/roadmap.md) · [旧项目迁移](docs/upgrade.md)

## 使用 npm 创建项目

**@foldlight/cli** 提供 `foldlight` 命令。首个 npm 正式版为 1.1.0。

v1.1.1 的 `plan` 输出已使用 `npx @foldlight/cli create`，可直接复制执行。

[折光 CLI](https://www.npmjs.com/package/@foldlight/cli) · [命令说明](docs/cli.md)

```sh
npx @foldlight/cli@latest create my-app --template dashboard
cd my-app
npm install
npm run dev
```

CLI 会把组件库复制到项目的 vendor 目录，现有组件导入路径保持不变。只需创建静态网页时使用 `--template html`。

从 Studio 进入「页面模板」，展开「用一句话选型」，输入「深色数据中台」试用。已安装本库后，也可在终端执行以下命令。

```sh
npx @foldlight/cli plan '深色数据中台'
npx @foldlight/cli create my-app --prompt '石墨主题，做一个带指标、趋势和排名的看板'
```

## v1.1.1 交互示例

| 模板 | 试用 |
|---|---|
| [组合压力测试](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-portfolio) | 设置资产权重，检查输入约束，切换压力情景。 |
| [知识库问答](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-copilot) | 输入制度问题，按关键词查找条款并回到出处。 |
| [数据中台](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-warehouse) | 按树选表，定位缺失字段，搜索和隐藏列。 |
| [租户开通](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-tenant) | 填写租户资料，设置角色权限，模拟开通。 |
| [内容发布台](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-publisher) | 编辑轻量 Markdown，管理附件，模拟发布与恢复。 |
| [工作室官网](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-agency) | 筛选案例，生成本机咨询草稿。 |
| [Studio](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/canvas) | 编辑多页项目、迁移旧看板，导出 React 工程、JSON 和品牌 CSS。 |
| [PDF 联动复核](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-evidence) | 选择字段跳转原文页码，核对并导出 JSON。 |
| [投研对比](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-research) | 切换自选标的与区间，查看相对表现和最大回撤。 |
| [多标签工作台](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-workspace) | 展开侧栏，切换研报批注与收藏夹，拖动分隔条。 |
| [PDF 阅读器](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-documents) | 预览示例或拖入本机 PDF，浏览器本地读取。 |
| [组合筛选](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-filters) | 选择日期范围，叠加项目、金额和地区条件。 |
| [图标中心](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-icons) | 中英文搜索 256 个图标，复制 SVG 或 JSX。 |
| [智能体协作](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-assistant) | 发送消息，分步查看模拟的资料检索、统计与审核记录。 |
| [万行数据表](https://chentaoyu.github.io/foldlight-ui/#ledger) | 下滑到第 10,000 行，按编号排序。点击已收款金额，输入数字后按回车，再撤销。 |
| [流程画布](https://chentaoyu.github.io/foldlight-ui/#canvas) | 拖动节点，用「开始连线」指定目标。试着把末节点连到入口，查看循环校验。 |
| [行情研究](https://chentaoyu.github.io/foldlight-ui/#markets) | 切换区间，滑动时间点查看 OHLC、成交量和换手率。 |
| [渠道归因](https://chentaoyu.github.io/foldlight-ui/#attribution) | 选一条流向，再查看矩形区域占比。 |
| [依赖关系](https://chentaoyu.github.io/foldlight-ui/#network) | 选择节点重排关联网络，在下表核对上下游方向。 |

查看[工作台、图标按需导入与本地只读 MCP 接入](docs/workspace.md)。图表详见[组件参数、输入约束与接入示例](docs/advanced.md)。

![页面搭建与属性编辑](brand/showcase.png)

GitHub Actions 在 main 更新后自动部署官网。发布与包版本匹配的正式 GitHub Release 时，工作流会测试所有模板、发布 npm CLI、验证安装并上传附件。详见[自动发布指南](docs/release.md)。

## 现有项目安装

组件库为 `@foldlight/ui`，创建新项目使用 `@foldlight/cli`。官网示例使用 v3.3.0 的导入路径。旧版 CLI 生成的项目请先阅读[迁移说明](docs/upgrade.md)。

用 `npm install @foldlight/ui@3.3.0` 安装。离线使用时，下载[官网配套组件包](https://chentaoyu.github.io/foldlight-ui/foldlight-ui-3.3.0.tgz)，放入项目的 vendor 目录并提交到版本控制。组件包提供 ESM、类型声明、CSS、图标、MCP 和模板。

```sh
npm install ./vendor/foldlight-ui-3.3.0.tgz
```

React 18 或 19 项目在应用入口引入一次 CSS。Next.js App Router 可以在根布局引入 CSS，交互式组件的回调放在客户端组件内。

```tsx
import '@foldlight/ui/style.css'
import { Theme, Grid, Stat, Card, Trend } from '@foldlight/ui/react'

export function Overview() {
  return (
    <Theme theme="aurora" mode="dark" density="regular">
      <Grid>
        <Stat label="本周订单" value="1,280" />
        <Card><Trend label="近四天订单 240、310、280、450" values={[240,310,280,450]} /></Card>
      </Grid>
    </Theme>
  )
}
```

## 创建独立项目

使用独立的 npm 包 `@foldlight/cli` 创建项目。目标路径须为新目录。请使用 Node 20.19+ 或 22.12+ 和 npm。

```sh
npx @foldlight/cli create my-app --template dashboard --theme aurora --dark
cd my-app
npm install
npm run dev
```

运行 `npx @foldlight/cli list templates` 查看完整目录，运行 `npx @foldlight/cli list components` 查看可导入的 React 组件。

- 经营　ledger、attribution、dashboard、customers、analytics、performance、reports、board
- 系统　settings、auth、integrations、notifications
- 网站　landing、html、help
- 安全　secrets、security、video、audit、policies
- 营销　mail、campaigns、content、segments
- 智能体　canvas、network、agents、pipeline、evaluation、workflow、review、comparison、runs、datasets
- 财务　markets、finance、spending、team-spend、subscriptions、approvals、transactions、cards、invoices、goals、forecast

[全部模板及具体操作](docs/coverage.md)中，html 直接打开 index.html，其余 58 个为 React + TypeScript + Vite 示例，带可编辑的 App.tsx 和本地 `vendor/foldlight-ui` 运行库快照，新项目能独立移动。接入后端时用项目真实数据替换示例，并按实际权限及错误路径验收。升级快照时用新版本包替换本地文件依赖。预览页上的命令适用于已安装 CLI 的目录。

## 按需引用

| 入口 | 能力 |
|---|---|
| `@foldlight/ui` | 无框架依赖的 themes、themeId、getTokens、themeCSS、applyTheme |
| `@foldlight/ui/react` | [78 个具名组件](docs/coverage.md)，包括表单、布局、图表、反馈、导航、编辑与财务模块 |
| `@foldlight/ui/studio` | planProject、PageSpec、parsePage、pageSource、pageCSS 与内置区块 |
| `@foldlight/ui/icons` | 256 个 Lucide 图标的具名导出，附 [ISC 与 MIT 许可](dist/LUCIDE-LICENSE) |
| `@foldlight/ui/catalog` | catalog、getBrief、searchVisuals。48 个任务、77 项元素检查、16 个分类、221 个视觉参考 |
| `@foldlight/ui/style.css` | 限定在 .fl 内的语义变量和组件样式 |
| `@foldlight/ui/icon.svg` | 品牌图标，可作为站点图标 |

在 Vue、原生网页或其他框架中，加载 CSS 后即可写 `<section class="fl" data-theme="aurora" data-mode="dark"><div class="fl-card">内容</div></section>`。也可调用 `applyTheme(element, { theme: 'cobalt', density: 'compact' })`。主题支持编号、中英文名。覆盖颜色时同时检查文字、背景、焦点与状态的对比度。

```sh
npx @foldlight/cli --version
npx @foldlight/cli list themes
npx @foldlight/cli list cases
npx @foldlight/cli brief 市场日报 --visual V09 --theme cobalt --dark
npx @foldlight/cli search 面积
npx @foldlight/cli css --theme aurora --dark
```

## 维护和验证

```sh
npm ci
npm run build
npm test
npm run test:browser
npm run dev
npm run test:templates
node tests/a11y.mjs
node tests/enterprise.mjs
node tests/fields.mjs
# 安装相应 Playwright 浏览器后，可分别选 chromium、firefox、webkit
ENGINE=firefox node tests/engines.mjs
npm run test:package
npm run test:cli
npm pack
# GitHub Pages 发布完成后执行
npm run test:live
```

源码构建需要 Python 3.9+，浏览器回归使用本机 Chrome 和 Playwright。开发预览使用 Vite，离线版本输出到 `preview/foldlight-ui.html`。test:templates 重新构建离线页，test:package 验证组件包和 MCP，test:cli 从独立包逐个创建和构建模板。测试覆盖 React 服务端渲染、场景与 Python 原版逐项核对、创建目录保护，以及 1440、390、320 像素的交互回归。

- [skill/](skill/) 是 visual-choice 的项目源，含原选型册、阅读器、工作台、目录、脚本和对应测试。页面预览可直接打开 [flows.html](skill/assets/studio/flows.html) 或 [atlas.html](skill/assets/studio/atlas.html)。原本机的帖子快照、视频与上游压缩档是可选个人资料，只在本机保存。涉及这些资料的旧离线链接需要本机收藏。
- [scripts/build.py](scripts/build.py) 从原技能的场景、元素和视觉目录生成类型化数据与 CSS，合并品牌主题。更新时从 `skill/`、[主题英文名](brand/themes.json)、[组件](src/react.tsx) 和 [样式](src/style.css) 修改，再构建并提交生成物。技能原有的 01–10 和库的 11 极光独立编号。
- [starters/](starters/) 同时用于交互站和脚手架。[site/](site/) 用实际包入口呈现模板、源码、组件和目录。业务模拟数据保存在页面内存中。

## License

Copyright (c) 2026 chentaoyu

Foldlight UI 自 v1.1.1 起，原创代码、模板与 CLI 采用 [Apache License 2.0](LICENSE)（`Apache-2.0`）。允许商业使用、修改和分发。再分发时请附许可证，保留适用的版权、归属和 [NOTICE](NOTICE) 声明，并在修改过的文件中标明变更。完整条件以许可证原文为准。

[第三方声明](THIRD_PARTY_NOTICES.md)列出图标、动效、字体及图表等资源的许可。引用资料和第三方作品保留原许可。

生成项目中的折光授权文件位于 `licenses/foldlight-ui/`（静态 HTML）或 `public/licenses/foldlight-ui/`（React，构建时复制到 dist）。业务代码可自行选择许可。发版前运行 `npm run check:license`，组件包和 CLI 打包时也会自动校验。
