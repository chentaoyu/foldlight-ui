# PageBuilder · 嵌入式看板组件

[打开 Studio](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/canvas) · [下载版本包和离线 HTML](https://github.com/chentaoyu/foldlight-ui/releases/latest)

新项目请使用 [Studio 工作台](agent-studio.md)。以下说明适用于嵌入到其他应用中的 [PageBuilder 示例](https://chentaoyu.github.io/foldlight-ui/#preview/builder)。原有 page.json 可直接导入 Studio，作为新页保存。

## 一次完整操作

1. 点击「趋势图」在末尾添加区块，或者把它拖到已有区块前面。拖动画布上的卡片可调整顺序。触屏和键盘可用「选中区块」和前移、后移。
2. 选中区块修改标题、内容和列宽。三列网格按顺序自动排布，容器可用宽度不超过 560px 时按顺序折成单列。支持复制、删除、撤销、重做，保留最近 60 次编辑。
3. 在右侧「页面主题」调整品牌色、间距和圆角。站点左栏切换编辑器外观。若自定义颜色过浅或过深，请检查图表与底色的对比度。
4. 点击「预览成品」核对页面。下载 JSON 后可重新导入继续编辑。切换模板、切换到其他栏目或刷新前请先导出，页面没有云端保存。导入时仅接收通过校验的配置，失败保留草稿。
5. 下载 TSX，把文件放进已安装折光的 React 项目。导出的 App.tsx 依赖库的 PageCanvas。另可下载品牌 CSS，在加载折光样式后，给主题容器加上 foldlight-brand 类。

用 npm 直接创建一个新目录。第二条命令中的 page.json 是搭建器导出的文件。

```sh
npx @foldlight/cli --version
npx @foldlight/cli create my-report --spec ./page.json
cd my-report
npm install
npm run dev
```

要从编辑器本身起步，请用 `npx @foldlight/cli create my-editor --template builder`。--spec 自带主题，不与 --template、--theme、--dark 或 --compact 合用。CLI 拒绝覆盖已有目录。

### 草稿与窄屏预览

点击「手机画布」预览窄布局。「保存草稿」主动写入浏览器本地存储，同一个 draftKey 只保留一份。用「恢复草稿」读取或「清除草稿」删除。未提供 draftKey 时仅支持文件导入导出。浏览器可能限制本地文件的存储，重要内容请下载 JSON。

### 用一句话选型

展开模板侧栏的选型框，或从 studio 导入 planProject。输入 1–1000 个字符，指定一套主题、明暗和密度。离线规则识别压力测试、知识库、数据中台、租户、内容管理、官网、PDF 复核、投研、万行、搭建器和看板等关键词。优先选专用模板。没有专用场景时，可用指标、趋势、柱状、环形、排名、进度、摘要、明细表按出现顺序各生成一个区块，中文引号内可指定看板标题。多场景或风格冲突时请拆分。示例数值只用于预览。

```sh
npx @foldlight/cli plan '深色投研'
npx @foldlight/cli create desk --prompt '石墨紧凑数据中台'
npx @foldlight/cli create report --prompt '「销售月报」看板，趋势、指标、排名'
```

plan 只返回建议。create --prompt 自动生成工程，不能同时指定主题、模板或配置。plan_project 返回含 page 的方案时，请将 page 对象单独保存为 page.json，再运行返回的 --spec 命令。网页会在搭建器内打开这些区块，可下载 JSON 和成品 TSX。复杂语义和多次重复区块可用 compose_page。

## 稳定入口

```tsx
import { PageBuilder, PageCanvas } from '@foldlight/ui/react'
import { parsePage, starterPage } from '@foldlight/ui/studio'
import '@foldlight/ui/style.css'

export function Report({ data }: { data: unknown }) {
  return <PageCanvas page={parsePage(data)} />
}

export function Editor() {
  return <PageBuilder initial={starterPage} onChange={page => console.log(page.title)} />
}
```

编辑器放在 Theme 内使用。initial 只在首次挂载时读取，onChange 在得到完整有效的页面时触发。PageCanvas 自带主题容器。studio 入口还导出 pageSource、pageCSS、kinds、defaults 和 PageSpec 类型，Node 端生成不依赖 React。

## 可直接导入的 page.json

```json
{
  "version": 1,
  "title": "客户分析 · 示例",
  "theme": "aurora",
  "mode": "light",
  "density": "regular",
  "accent": "#08675e",
  "radius": 12,
  "gap": 18,
  "blocks": [
    {"kind":"stat","title":"活跃客户","value":"542","span":1},
    {"kind":"trend","title":"近七天","value":"320,408,375,417,463,507,542","span":2},
    {"kind":"ranking","title":"区域","value":"华北:150,华东:300,华南:92","span":3}
  ]
}
```

- version 固定为 1。theme 支持库主题名或编号。mode 取 light 或 dark，density 取 regular 或 compact。可选 accent 是六位十六进制颜色，radius 为 0–32 的整数，gap 为 6–36 的整数。
- 一个页面含 1–36 个区块。span 取 1、2、3。标题最多 80 个字符，value 必须是非空字符串，最多 2000 个字符。浏览器配置文件上限 512 KiB。
- stat、text 显示文字。progress 接受 0–100。trend、bar、donut、ranking、table 接受 1–60 个逗号分隔的数值，可用「名称:数字」。柱状图、环形图和排名需要非负数，环形图总和须大于零。
- 直接导入 JSON 即可。不会执行配置中的脚本或 HTML。页面数据随 JSON 和 TSX 明文导出，请自行保护业务数据。

## 让 AI 助手生成页面

按[本地 MCP 配置](workspace.md)接入后，向有工具调用能力的助手提出要求，例如「做一个深色的客户分析看板，包含活跃客户、近七天趋势和区域排名，使用示例数据。调用 compose_page 验证并将 page 字段保存为 page.json。」

客户端模型负责理解需求和规划布局，再将上面的配置作为 page 参数传入 compose_page。工具返回 page、source、css，分别对应 JSON、TSX 和 CSS。工具自身没有文件写入权限。未接入模型时仍可离线手动搭建。

## 两个业务模板

- [PDF 联动复核](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-evidence)使用浏览器原生 PDF 阅读器。先导出样例字段了解格式，再载入自己的 PDF 和字段数组。每项含 name、source、value 三个非空字符串、从 1 开始的整数 page 和可选布尔值 done。PDF 上限 20 MiB，JSON 上限 2 MiB，最多 500 条记录。页面按已提供的页码定位，无法核验文档是否匹配。部分阅读器会忽略页码提示。没有内置 OCR 或自动提取。
- [投研对比](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio/page-research)使用本地虚构的月末样本。选择区间和标的，拖动时间轴核对同一时点的累计涨跌幅。CompareChart 使用同一纵轴，labels 与各序列的 values 需要等长。示例未接入真实行情。

## 升级与验证

v0.4 的组件名、模板名、工具和包入口保留。早期脚手架创建的项目使用 vendor 中的本地副本，升级需同时替换编译文件、包描述和 CSS。也可从 npm 安装 @foldlight/ui 和 @foldlight/cli。

源码仓库运行 npm ci、npm run build、npm test、npm run test:browser、npm run test:templates、npm run test:package 和 npm run test:cli。线上发布后，在相同提交下执行 npm run test:live，先比较公开 HTML 与本地预览的 SHA-256，再运行三个窗口宽度的浏览器回归。
