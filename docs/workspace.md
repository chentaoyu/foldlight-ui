# 折光 v1.1.1 · 从一个工作台开始

在目标项目的父目录运行以下命令，生成可移动的 React 工程。需要 Node.js 20.19+，具体版本同时满足本地 Vite 要求。

```sh
npx @foldlight/cli create research --template workspace --theme graphite
cd research
npm install
npm run dev
```

也可以[直接试用工作台](https://chentaoyu.github.io/foldlight-ui/?v=1.1.1#workspace)。先打开「研报批注」，写下一句话，再切到「收藏夹」并关闭收藏夹标签。批注会保留在页面内存中，刷新或切换模板会清空。

## v0.4 的十个工作区组件

| 入口 | 组件与参数 | 接入注意 |
|---|---|---|
| [workspace](../starters/workspace.tsx) | AppShell 用 groups 组织分组和页面，actions 放顶栏操作。SplitPane 的 initial 是左侧宽度百分比 | 页面 id 全局唯一。切换标签保留挂载，关闭会卸载。分隔条支持拖动、左右键、Home 和 End。容器宽度 ≤ 520px 时上下排列 |
| [documents](../starters/documents.tsx) | FileDropzone 的 onFile 提供本地 File。PdfViewer 的 file 接受 Blob 或 null | 默认上限 20 MiB。模板只检查后缀、大小和 PDF 文件头。浏览器负责显示，文档切换时会释放临时 URL。未实现上传、OCR、表格抽取或文件安全扫描 |
| [filters](../starters/filters.tsx) | DateRange 返回 start / end。FilterBuilder 返回 mode 和 rules | 日期含两端，日期范围与条件组同时生效。组内可选全部或任一满足。模板忽略空条件，比较数值和文本。服务端需另行校验字段与操作符 |
| [icons](../starters/icons.tsx) | Icon 接收 glyph、size、stroke 和可选的无障碍 label | 仅传入可信图形数据。装饰图标默认对读屏隐藏。256 个图标取自 Lucide 0.550.0，再分发需保留[许可](../dist/LUCIDE-LICENSE) |
| [assistant](../starters/assistant.tsx) | ChatComposer 收集消息，MessageList 显示对话，AgentTimeline 展示任务状态和记录 | 本地手动推进固定样例。接入实际系统时，传入可公开的任务摘要与脱敏后的工具结果。消息可用 Ctrl / ⌘ + Enter 发送 |

### 单独使用一个图标

```tsx
import { Icon } from '@chentaoyu/foldlight-ui/react'
import { fileText } from '@chentaoyu/foldlight-ui/icons'
export const DocumentIcon = () => <Icon glyph={fileText} size={20} label="文档" />
```

### 从 v0.3 升级主题

原有主题名、编号和导入路径保留。请一起升级 JS 和 CSS。11 套主题共用组件结构，每套有独立的[布局与外观参数](../skill/references/systems.json)，亮暗与常规、紧凑两两组合共 44 种。试试在工作台切换「石墨」「玫瑰」「朱砂」，比较字体、标题字重和字距、导航宽度、选中标记、控件圆角、卡片阴影与留白。

旧版按固定间距写死的高度可能需要调整。getTokens 和 brief 导出的字段有增加，按字段名读取即可。Python 工作台保留原有 01–10 号主题，库另提供 11 号极光。

## 本地只读 MCP

在仓库根目录执行 `node bin/mcp.mjs`，或让支持本地进程的客户端直接启动它。服务使用 [stdio 传输](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports)和 [MCP 工具接口](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)，等待标准输入，每行一条 JSON-RPC 消息。它不启动网络端口、调用模型或写入业务项目。读取库内随包分发的目录、示例和模板，并在内存中校验与转换页面配置，不访问任意路径。

以下是使用 mcpServers 配置格式的示例。将路径替换成克隆仓库的绝对路径，或安装包中的 `node_modules/@chentaoyu/foldlight-ui/bin/mcp.mjs`。具体字段以客户端为准。仅支持远程 HTTP 的客户端无法直接使用该入口。

```json
{
  "mcpServers": {
    "foldlight": {
      "command": "node",
      "args": ["/absolute/path/to/foldlight-ui/bin/mcp.mjs"]
    }
  }
}
```

| 工具 | 参数示例 | 结果 |
|---|---|---|
| plan_project | `{"prompt":"深色数据中台"}` | 推荐组件、主题、脚手架命令、App.tsx 和 layout.css。自定义看板附 page.json |
| compose_page | 传入 [page 对象](studio.md) | 生成可导入的页面配置、TSX 和 CSS |
| search_library | `{"query":"PDF"}` | 返回分类、名称与 id。可按 kind 过滤。空关键词可列目录，每页最多 30 项，offset 从 0 开始 |
| get_template | `{"id":"workspace"}` | 模板源码和脚手架命令，需由调用者决定是否执行 |
| get_component | `{"id":"SplitPane"}` | 可复制的最小示例与模板引用 |
| get_theme | `{"id":"石墨","mode":"dark","density":"compact"}` | 主题变量 |
| get_icon | `{"id":"fileText"}` | SVG 节点、导入示例与许可 |

可向已接入的助手提问「用折光查 PDF 阅读器模板和 SplitPane 用例，给出左右分栏方案」。示例智能体页面与 MCP 服务相互独立。
