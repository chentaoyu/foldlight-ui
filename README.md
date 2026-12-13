<img src="https://raw.githubusercontent.com/chentaoyu/foldlight-ui/main/brand/icon.svg" alt="折光标志" width="56">

# Foldlight UI · 折光

折光提供 60 个基础组件、16 项基础交互和一套极光主题。打开官网即可编辑属性、操作示例并复制配置。

[**折光官网**](https://chentaoyu.github.io/foldlight-ui/) · [基础组件](https://chentaoyu.github.io/foldlight-ui/#/directory) · [基础交互](https://chentaoyu.github.io/foldlight-ui/#/interactions) · [设计规范](https://chentaoyu.github.io/foldlight-ui/#/spec) · [本地开发](#本地开发)

[![折光极光主题下的按钮、输入框、选择器、表格和对话框预览](https://raw.githubusercontent.com/chentaoyu/foldlight-ui/main/brand/component-lab.png)](https://chentaoyu.github.io/foldlight-ui/#/all)

## 官网导航

| 栏目 | 内容 | 试用方式 |
| --- | --- | --- |
| [基础组件](https://chentaoyu.github.io/foldlight-ui/#/directory) | 7 类、60 个组件，149 个示例 | 在左侧搜索，选择组件后独立调整各个类型的属性 |
| [基础交互](https://chentaoyu.github.io/foldlight-ui/#/interactions) | 5 类、16 项交互，32 个示例 | 直接操作卡片，点击标题调整参数，比较不同配置 |
| [设计规范](https://chentaoyu.github.io/foldlight-ui/#/spec) | 极光主题、控件状态、动效与键盘操作 | 查看颜色、尺寸和反馈规则，对照组件的默认设置 |

## 先试几个交互

| 在线示例 | 操作 | 观察结果 |
| --- | --- | --- |
| [表格 · 固定列与虚拟滚动](https://chentaoyu.github.io/foldlight-ui/#/t) | 选择「固定列与虚拟滚动」，把数据量调到 50,000 行，分别横向和纵向滚动 | 首尾固定列和表头保持可见，页面只渲染视口附近的行 |
| [选择器 · 限选两项](https://chentaoyu.github.io/foldlight-ui/#/s) | 修改多选上限，搜索颜色，选中几项后展开「配置」 | 预览和 JSON 同步变化，其他示例保留各自设置 |
| [排序 · 平滑换位](https://chentaoyu.github.io/foldlight-ui/#/sortable) | 把「设计」拖过「开发」和「测试」，再反向拖动，按 Esc 取消 | 相邻行滑动让位，松手时落位，取消时恢复原顺序。聚焦后也可按 ↑ ↓ 排序 |
| [画布 · 节点连接](https://chentaoyu.github.io/foldlight-ui/#/connectable) | 从「采集」右侧拖到「清洗」，或依次点按两个端口，再移动节点 | 连线随节点更新，可切换线型和流动指示，重复连接可断开 |
| [图标库](https://chentaoyu.github.io/foldlight-ui/#/icons) | 搜索图标，调整尺寸和风格，点击图标复制 SVG | 可选 60 个折光组件图标和 256 个 Lucide 通用图标 |

每种示例都有独立的属性面板。通过 `effect` 选择回弹、滑移或聚合，具体动作随控件而变。默认值由主题提供，系统的「减少动态效果」设置优先。切换页面保留当前修改，刷新会重置示例状态。

[60 个组件逐项说明](https://github.com/chentaoyu/foldlight-ui/blob/main/component-lab/features.md) · [16 项交互与操作指南](https://github.com/chentaoyu/foldlight-ui/blob/main/component-lab/README.md#基础交互)

## 在项目中使用 3.4.0

**升级提醒**　3.4.0 是一次不兼容的重构。旧版 Studio、画布、独立动效入口和旧模板已移除。依赖旧 API 的项目请先精确锁定 3.3.0，检查锁文件，逐项迁移。React 组件从 3.4.0 开始直接使用官网的属性定义和浏览器交互实现。

```sh
npm install --save-exact @foldlight/ui@3.4.0
```

```tsx
import { useState } from 'react'
import { Input, Button, Stack } from '@foldlight/ui'
import '@foldlight/ui/style.css'

export function Search({ submit }: { submit: (q: string) => void }) {
  const [query, setQuery] = useState('')
  return (
    <Stack align="end">
      <Input label="搜索" icon="search" limit="0" value={query} onValueChange={setQuery} />
      <Button label="查询" effect="ripple" onClick={() => submit(query)} />
    </Stack>
  )
}
```

适用 React 18.2+ 和 19。交互在客户端挂载，服务端只输出容器。组件的可调参数可在官网复制，或通过 `npx --yes @foldlight/cli@3.4.0 inspect Input` 查看。默认值包含示例数据，使用时按项目传参并接入应用状态。

| 入口或组件 | 用法 |
| --- | --- |
| `@foldlight/ui`、`@foldlight/ui/react` | 60 个基础组件和 16 项交互的命名导出，包含 TypeScript 类型 |
| `@foldlight/ui/catalog`、`@foldlight/ui/icons` | 命名导出 catalog、icons，后者同时导出 Icon |
| Input、Select | onValueChange 返回字符串或键数组。Select 的 options 是键到显示文字的映射 |
| Table | 同时传 rows 与至少两列 columns，每列含 key 和 title。首列筛选、末列排序、fixed="both"、onSelectionChange 回传选中行 |
| Sortable、Connectable | order 用逗号分隔 2–6 个不同名称，通过 onChange 接收更新。nodes 依次为源和两个目标，onConnectionsChange 返回目标索引 |
| Dialog | 传 trigger 使用内置入口，或传 open 和 onOpenChange 控制显隐，确认触发 onConfirm |
| 交互动效 | 实例属性 effect 可取 theme、ripple、sweep、particles、none。系统减少动效优先 |

## 新模板与 Agent

```sh
npx --yes @foldlight/cli@3.4.0 create my-app --template dispatch
cd my-app
npm install
npm run dev
```

三个起点分别是 [工单分拣](templates/dispatch.tsx)、[演出排期](templates/rundown.tsx) 和 [库存核查](templates/inventory.tsx)。用 `rundown` 或 `inventory` 替换上面的 `dispatch` 即可试用。所有项目使用相同版本的 npm 包，演示数据仅在内存中。

[CLI、MCP 与 Skill 安装](docs/cli.md) · [visual-choice](skill/SKILL.md)

> 请使用 $visual-choice 和 Foldlight MCP，先调用 list_templates、search_library 与 get_component，按现有项目组件选型。用极光主题实现工单队列，支持分派、完成和重新打开。检查窄屏和键盘操作，说明哪些数据仍需接后端。如果没有 MCP，使用 npx --yes @foldlight/cli@3.4.0 list 和 inspect 查询。

## 本地开发

准备 Node.js、npm 和 Python 3.9+。克隆仓库后，在项目根目录安装依赖并启动官网。

```sh
git clone https://github.com/chentaoyu/foldlight-ui.git
cd foldlight-ui
npm ci
npm run build
npm run dev
```

| 任务 | 命令 | 结果 |
| --- | --- | --- |
| 开发官网 | `npm run dev` | [本机 5176](http://127.0.0.1:5176/)，同一局域网可使用终端显示的 Network 地址 |
| 预览构建结果 | `npm run preview` | [本机 4176](http://127.0.0.1:4176/)，启动前自动构建 |
| 生成离线页面 | `npm run preview:offline` | `preview/foldlight-ui.html` |
| 检查库与文档 | `npm test`、`npm run check:license` | 校验组件、文档链接与许可 |
| 官网浏览器回归 | `npm run test:lab`、`ENGINE=webkit npm run test:lab` | 默认 Chromium，可切换 WebKit。先运行 `npx playwright install chromium webkit` |
| 打包与检查 | `npm run pack:ui`、`npm run test:package`、`npm run test:cli` | 检查组件包、MCP 和项目模板 |

官网开发和预览服务会监听所有 IPv4 网卡，请在可信网络使用。离线查看最新交互时，请从 `main` 自行构建。Release 附件保留对应版本的内容。

**源码导航**　[官网与交互](https://github.com/chentaoyu/foldlight-ui/tree/main/component-lab) · [组件与主题](https://github.com/chentaoyu/foldlight-ui/tree/main/src) · [脚手架模板](templates/) · [构建脚本](https://github.com/chentaoyu/foldlight-ui/tree/main/scripts)

推送 `main` 后，GitHub Actions 自动更新 Pages。发布与包版本匹配的正式 GitHub Release 才会触发 npm 发布。详见[发布指南](docs/release.md)。

## License

Copyright (c) 2026 chentaoyu

Foldlight UI 自 v1.1.1 起，原创代码、模板与 CLI 采用 [Apache License 2.0](LICENSE)（`Apache-2.0`）。允许商业使用、修改和分发。再分发时请附许可证，保留适用的版权、归属和 [NOTICE](NOTICE) 声明，并在修改过的文件中标明变更。完整条件以许可证原文为准。

[第三方声明](THIRD_PARTY_NOTICES.md)列出图标与前端运行时等资源的许可。引用资料和第三方作品保留原许可。

生成项目中的折光授权文件位于 `public/licenses/foldlight-ui/`（React，构建时复制到 dist）。业务代码可自行选择许可。发版前运行 `npm run check:license`，组件包和 CLI 打包时也会自动校验。
