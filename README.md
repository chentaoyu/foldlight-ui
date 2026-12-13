<img src="https://raw.githubusercontent.com/chentaoyu/foldlight-ui/main/brand/icon.svg" alt="折光标志" width="56">

# Foldlight UI · 折光

折光是一套面向 Web 应用的 React 组件库。你可以在浏览器里调试组件和交互，用 CLI 创建项目，或在 Studio 里和 Agent 一起编辑页面。

[**打开组件实验室**](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/all) · [**试用基础交互**](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/interactions) · [极光设计规范](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/spec) · [React 组件文档](https://chentaoyu.github.io/foldlight-ui/#components) · [Studio 画布](https://chentaoyu.github.io/foldlight-ui/#studio/canvas) · [快速开始](#快速开始)

[![折光极光主题下的按钮、输入框、选择器、表格和对话框预览](https://raw.githubusercontent.com/chentaoyu/foldlight-ui/main/brand/component-lab.png)](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/all)

## 选一个入口

| 你想做什么 | 从哪里开始 | 可以拿到什么 |
| --- | --- | --- |
| 调整一个控件 | [基础组件目录](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/directory) | 7 类、60 个基础组件，149 个独立示例，可修改属性、重播动效、复制配置 |
| 验证拖拽、缩放或连线 | [基础交互](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/interactions) | 5 类、16 项交互，32 个可操作示例，支持鼠标、键盘和触控的不同用法 |
| 在已有项目中写 React | [@foldlight/ui](https://www.npmjs.com/package/@foldlight/ui) | 78 个 UI 组件、111 个动效组件、11 套主题及 TypeScript 声明 |
| 从模板创建应用 | [@foldlight/cli](https://www.npmjs.com/package/@foldlight/cli) | 58 个 React 页面模板和 1 个静态 HTML 模板 |
| 搭建多页应用 | [Studio](https://chentaoyu.github.io/foldlight-ui/#studio) | 从页面或 6 个项目模板开始，编辑图层、预览交互、导出 React 工程 |

> **版本说明**　实验室跟随 `main` 更新，目前使用极光主题。下面的安装示例固定为 **3.3.0**。实验室的 16 项基础交互尚未作为独立 npm 组件导出。实验室 JSON 记录示例参数，接入项目请查阅 [React API 与示例](docs/coverage.md)。

## 先试几个交互

| 在线示例 | 操作 | 观察结果 |
| --- | --- | --- |
| [表格 · 固定列与虚拟滚动](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/t) | 选择「固定列与虚拟滚动」，把数据量调到 50,000 行，分别横向和纵向滚动 | 首尾固定列和表头保持可见，页面只渲染视口附近的行 |
| [选择器 · 限选两项](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/s) | 修改多选上限，搜索颜色，选中几项后展开「配置」 | 预览和 JSON 同步变化，其他示例保留各自设置 |
| [排序 · 平滑换位](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/sortable) | 把「设计」拖过「开发」和「测试」，再反向拖动，按 Esc 取消 | 相邻行滑动让位，松手时落位，取消时恢复原顺序。聚焦后也可按 ↑ ↓ 排序 |
| [画布 · 节点连接](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/connectable) | 从「采集」右侧拖到「清洗」，或依次点按两个端口，再移动节点 | 连线随节点更新，可切换线型和流动指示，重复连接可断开 |
| [图标库](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/icons) | 搜索图标，调整尺寸和风格，点击图标复制 SVG | 可选 60 个折光组件图标和 256 个 Lucide 通用图标 |

每种示例都有独立的属性面板。通过 `effect` 选择回弹、滑移或聚合，具体动作随控件而变。默认值由主题提供，系统的「减少动态效果」设置优先。切换页面保留当前修改，刷新会重置实验室状态。

[60 个组件逐项说明](https://github.com/chentaoyu/foldlight-ui/blob/main/component-lab/features.md) · [16 项交互与操作指南](https://github.com/chentaoyu/foldlight-ui/blob/main/component-lab/README.md#基础交互)

## 快速开始

### 已有 React 项目

使用 React 18.2+ 或 19，在应用入口引入一次样式。下面的示例展示订单总数和四天的变化趋势。

```sh
npm install @foldlight/ui@3.3.0
```

```tsx
import '@foldlight/ui/style.css'
import { Theme, Grid, Stat, Card, Trend } from '@foldlight/ui/react'

export function Overview() {
  return (
    <Theme theme="aurora" mode="light" density="regular">
      <Grid>
        <Stat label="近四天订单" value="1,280" />
        <Card>
          <Trend label="每日订单 240、310、280、450" values={[240, 310, 280, 450]} />
        </Card>
      </Grid>
    </Theme>
  )
}
```

将 `mode` 改为 `dark` 可切换深色，将 `density` 改为 `compact` 可缩小间距。Next.js App Router 可在根布局引入样式，把需要事件回调的交互放入客户端组件。

### 新建项目

建议使用 Node.js 22.12+ 和 npm。将 `my-app` 换成一个尚未创建的目录名。

```sh
npx @foldlight/cli@3.3.0 create my-app --template dashboard --theme aurora
cd my-app
npm install
npm run dev
```

打开终端输出的地址，修改 `App.tsx` 查看效果。生成的 React 工程通过 `@foldlight/ui` 引用随项目复制的 `vendor/foldlight-ui`，移动项目时请保留该目录。模板使用演示数据，接入业务时需自行配置后端。

| 目标 | 命令 |
| --- | --- |
| 浏览模板 | `npx @foldlight/cli@3.3.0 list templates` |
| 查看主题 | `npx @foldlight/cli@3.3.0 list themes` |
| 先看选型建议 | `npx @foldlight/cli@3.3.0 plan '深色紧凑石墨数据中台'` |
| 用中文需求创建项目 | `npx @foldlight/cli@3.3.0 create warehouse --prompt '深色紧凑石墨数据中台'` |
| 生成可直接打开的静态页 | `npx @foldlight/cli@3.3.0 create landing-page --template html` |

[CLI 用法](docs/cli.md) · [模板与组件索引](docs/coverage.md) · [旧项目迁移](docs/upgrade.md) · [版本与离线下载](https://github.com/chentaoyu/foldlight-ui/releases)

## Studio 与 Agent 协作

直接打开[在线画布](https://chentaoyu.github.io/foldlight-ui/#studio/canvas)即可手动搭建。也可以运行 `npx @foldlight/cli@3.3.0 studio` 在本机编辑。要继续编辑，导出画布 JSON。要在项目里运行，导出 React 工程 ZIP，解压后执行 `npm install` 和 `npm run dev`。

**让 Agent 编辑当前选区**

1. 在[官网首页](https://chentaoyu.github.io/foldlight-ui/#home)点击「复制给 Agent」，把提示词交给支持本地 MCP 的客户端。也可按[配置指南](docs/agent-studio.md#外部-agent)添加命令 `npx -y @foldlight/cli@3.3.0 mcp`。
2. 让 Agent 调用 `open_studio`，在本机打开返回的配对链接。确认客户端可信后，在画布的 Agent 面板点击「允许连接」。只在本机使用配对链接。
3. 选中需要调整的区域，锁定想保留的图层。把下面这段话交给 Agent。

> 先用 get_canvas 读取选区和当前版本。请给我两种订单看板布局，一种突出趋势，另一种突出待处理订单。用 propose_plans 让我预览，等我选好再修改。保留锁定图层和我的手动修改，完成后用 audit_canvas 检查手机和桌面宽度下的溢出。

MCP 已内置 [visual-choice 设计指南](https://github.com/chentaoyu/foldlight-ui/blob/main/skill/SKILL.md)。只需查阅设计资料时，也可以使用只读的 `foldlight-mcp`。详见 [Studio 配对、撤销与导出](docs/agent-studio.md)。

## 按需引用

| 包入口 | 主要用途 |
| --- | --- |
| `@foldlight/ui`、`@foldlight/ui/style.css` | 主题变量与样式。原生网页可用 `applyTheme` 设置主题 |
| `@foldlight/ui/react` | [表单和导航](docs/controls.md)、[图表与数据展示](docs/advanced.md)、[组件示例源码](site/examples/) |
| `@foldlight/ui/icons` | 256 个 Lucide 图标，见[图标许可](dist/LUCIDE-LICENSE) |
| `@foldlight/ui/animation`、`@foldlight/ui/effects`、`@foldlight/ui/particles` | [52 个动画、45 个特效和 14 个粒子组件](docs/motion.md) |
| `@foldlight/ui/live` | [转场、关系球与传输](docs/live-motion.md)，[事件驱动的审批示例](docs/motion-events.md) |
| `@foldlight/ui/studio`、`@foldlight/ui/canvas` | 页面配置、图层操作与画布状态 |
| `@foldlight/ui/catalog` | 场景与设计参考检索，见[工作台指南](docs/workspace.md) |

[动效实验室](https://chentaoyu.github.io/foldlight-ui/#components?panel=lab) · [采购审批与失败重试](https://chentaoyu.github.io/foldlight-ui/#scenes/approval) · [业务项目与覆盖范围](https://github.com/chentaoyu/foldlight-ui/blob/main/projects/README.md) · [官网导航](docs/gallery.md)

## 本地开发

准备 Node.js、npm 和 Python 3.9+。克隆仓库后，在项目根目录安装依赖并启动实验室。

```sh
git clone https://github.com/chentaoyu/foldlight-ui.git
cd foldlight-ui
npm ci
npm run build
npm run dev:lab
```

| 任务 | 命令 | 结果 |
| --- | --- | --- |
| 开发实验室 | `npm run dev:lab` | [本机 5176](http://127.0.0.1:5176/)，同一局域网可使用终端显示的 Network 地址 |
| 预览构建结果 | `npm run preview:lab` | [本机 4176](http://127.0.0.1:4176/)，启动前自动构建 |
| 开发官网与 Studio | `npm run dev` | 使用 Vite 输出的本机地址 |
| 生成离线页面 | `npm run preview:offline` | `preview/foldlight-lab.html` 和 `preview/foldlight-ui.html` |
| 检查库与文档 | `npm test`、`npm run check:license` | 校验组件、文档链接与许可 |
| 实验室浏览器回归 | `npm run test:lab`、`ENGINE=webkit npm run test:lab` | 默认 Chromium，可切换 WebKit。先运行 `npx playwright install chromium webkit` |
| 打包与检查 | `npm run pack:ui`、`npm run test:package`、`npm run test:cli` | 检查组件包、MCP 和项目模板 |

实验室开发和预览服务会监听所有 IPv4 网卡，请在可信网络使用。离线查看最新交互时，请从 `main` 自行构建。Release 附件保留对应版本的内容。

**源码导航**　[实验室与交互](https://github.com/chentaoyu/foldlight-ui/tree/main/component-lab) · [组件与主题](https://github.com/chentaoyu/foldlight-ui/tree/main/src) · [官网与 Studio](https://github.com/chentaoyu/foldlight-ui/tree/main/site) · [脚手架模板](starters/) · [构建脚本](https://github.com/chentaoyu/foldlight-ui/tree/main/scripts)

推送 `main` 后，GitHub Actions 自动更新 Pages。发布与包版本匹配的正式 GitHub Release 才会触发 npm 发布。详见[发布指南](docs/release.md)。

## License

Copyright (c) 2026 chentaoyu

Foldlight UI 自 v1.1.1 起，原创代码、模板与 CLI 采用 [Apache License 2.0](LICENSE)（`Apache-2.0`）。允许商业使用、修改和分发。再分发时请附许可证，保留适用的版权、归属和 [NOTICE](NOTICE) 声明，并在修改过的文件中标明变更。完整条件以许可证原文为准。

[第三方声明](THIRD_PARTY_NOTICES.md)列出图标、动效、字体及图表等资源的许可。引用资料和第三方作品保留原许可。

生成项目中的折光授权文件位于 `licenses/foldlight-ui/`（静态 HTML）或 `public/licenses/foldlight-ui/`（React，构建时复制到 dist）。业务代码可自行选择许可。发版前运行 `npm run check:license`，组件包和 CLI 打包时也会自动校验。
