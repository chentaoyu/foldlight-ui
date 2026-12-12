import { getTokens, themeId, themes } from './index.js'
import type { Mode, Density } from './types.js'
export { themes }
export const kinds = {
  stat: '指标',
  trend: '趋势图',
  bar: '柱状图',
  donut: '环形图',
  ranking: '排名',
  progress: '进度',
  text: '文字',
  table: '明细表',
}
export type BlockKind = keyof typeof kinds
export type PageBlock = { kind: BlockKind; title: string; value: string; span: 1 | 2 | 3 }
export type PageSpec = {
  version: 1
  title: string
  theme: string
  mode: Mode
  density: Density
  accent?: string
  radius?: number
  gap?: number
  blocks: PageBlock[]
}

export const defaults: Record<BlockKind, PageBlock> = {
  stat: { kind: 'stat', title: '新增客户', value: '3,204', span: 1 },
  trend: {
    kind: 'trend',
    title: '近两周成交趋势',
    value: '12,20,14,28,24,34,31,29,40,38,48,42,43,55',
    span: 2,
  },
  bar: { kind: 'bar', title: '渠道订单', value: '门店:92,线上:68,分销:45', span: 1 },
  donut: { kind: 'donut', title: '来源构成', value: '搜索:48,推荐:32,直接:20', span: 1 },
  ranking: { kind: 'ranking', title: '区域业绩', value: '华东:91,华北:65,华南:54', span: 1 },
  progress: { kind: 'progress', title: '目标完成率', value: '78', span: 1 },
  text: {
    kind: 'text',
    title: '工作摘要',
    value: '本周新增客户主要来自站内搜索，下一步复核转化率。',
    span: 2,
  },
  table: { kind: 'table', title: '订单明细', value: '待发货:12,配送中:31,已完成:286', span: 2 },
}
export const starterPage: PageSpec = {
  version: 1,
  title: '增长概览',
  theme: 'aurora',
  mode: 'light',
  density: 'regular',
  blocks: [
    { ...defaults.stat, title: '本周营收', value: '¥ 86,450' },
    defaults.stat,
    { ...defaults.stat, title: '订单转化率', value: '6.8%' },
    defaults.trend,
    defaults.ranking,
  ],
}

export function points(value: string) {
  return value.split(/[,，\n]/).map((entry, i) => {
    const parts = entry.trim().split(/[:：]/)
    const raw = parts.at(-1)!.trim()
    return {
      label: parts.length === 2 ? parts[0].trim() : String(i + 1),
      value: parts.length <= 2 && /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw) ? Number(raw) : NaN,
    }
  })
}
export function blockError(block: PageBlock) {
  if (!block.title.trim() || !block.value.trim()) return '请补齐标题和内容'
  if (block.kind === 'stat' || block.kind === 'text') return ''
  const items = points(block.value)
  if (
    items.length > 60 ||
    items.some((d) => !d.label || !Number.isFinite(d.value) || Math.abs(d.value) > 1e15)
  )
    return '请输入 1 至 60 项数字，用逗号隔开，可用 名称:数字'
  if (block.kind === 'progress' && (items.length !== 1 || items[0].value < 0 || items[0].value > 100))
    return '进度应为 0 到 100 之间的单个数字'
  if (['bar', 'donut', 'ranking'].includes(block.kind) && items.some((d) => d.value < 0))
    return '此图只接受非负数'
  if (block.kind === 'donut' && !items.some((d) => d.value > 0)) return '环形图需要至少一个正数'
  return ''
}
function object(raw: unknown, keys: string[]): Record<string, unknown> {
  if (
    !raw ||
    typeof raw !== 'object' ||
    Array.isArray(raw) ||
    Object.keys(raw).some((k) => !keys.includes(k))
  )
    throw Error('无法识别的配置字段')
  return raw as Record<string, unknown>
}
function text(value: unknown, max: number) {
  if (typeof value !== 'string' || !value.trim() || value.length > max)
    throw Error('文字不能为空且最多 ' + max + ' 个字符')
  return value
}
function number(value: unknown, min: number, max: number) {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max)
    throw Error('需要 ' + min + ' 至 ' + max + ' 的整数')
  return value
}
// Validate at all external boundaries, including AI tool calls and CLI input.
export function parsePage(input: unknown): PageSpec {
  const page = object(input, [
    'version',
    'title',
    'theme',
    'mode',
    'density',
    'accent',
    'radius',
    'gap',
    'blocks',
  ])
  if (page.version !== 1) throw Error('仅支持版本 1 的页面配置')
  if (
    (page.mode !== 'light' && page.mode !== 'dark') ||
    (page.density !== 'regular' && page.density !== 'compact')
  )
    throw Error('主题模式或密度无效')
  if (!Array.isArray(page.blocks) || page.blocks.length < 1 || page.blocks.length > 36)
    throw Error('页面需包含 1 至 36 个区块')
  const blocks = page.blocks.map((entry, i): PageBlock => {
    const raw = object(entry, ['kind', 'title', 'value', 'span'])
    if (typeof raw.kind !== 'string' || !Object.hasOwn(kinds, raw.kind))
      throw Error('第 ' + (i + 1) + ' 个区块类型无效')
    const block = {
      kind: raw.kind as BlockKind,
      title: text(raw.title, 80),
      value: text(raw.value, 2000),
      span: number(raw.span, 1, 3) as PageBlock['span'],
    }
    const issue = blockError(block)
    if (issue) throw Error('第 ' + (i + 1) + ' 个区块 · ' + issue)
    return block
  })
  const result: PageSpec = {
    version: 1,
    title: text(page.title, 80),
    theme: themes[themeId(text(page.theme, 30))].slug,
    mode: page.mode,
    density: page.density,
    blocks,
  }
  if (page.accent !== undefined) {
    if (typeof page.accent !== 'string' || !/^#[a-f0-9]{6}$/i.test(page.accent))
      throw Error('品牌色需要六位十六进制色值')
    result.accent = page.accent
  }
  if (page.radius !== undefined) result.radius = number(page.radius, 0, 32)
  if (page.gap !== undefined) result.gap = number(page.gap, 6, 36)
  return result
}
export function brandVars(page: PageSpec) {
  const v = getTokens(page)
  const accent = page.accent ?? v.accent
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(accent.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  const ink = 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#000000' : '#ffffff'
  return {
    '--vc-accent': accent,
    '--vc-on-accent': page.accent ? ink : v['on-accent'],
    '--vc-radius': page.radius === undefined ? v.radius : page.radius + 'px',
    '--vc-gap': page.gap === undefined ? v.gap : page.gap + 'px',
  }
}
export function pageCSS(input: unknown) {
  const page = parsePage(input)
  const vars: Record<string, string> = Object.fromEntries(
    Object.entries(getTokens(page)).map(([k, v]) => ['--vc-' + k, v]),
  )
  Object.assign(vars, brandVars(page))
  return (
    '.fl.foldlight-brand {\n  color-scheme: ' +
    page.mode +
    ' !important;\n' +
    Object.entries(vars)
      .map(([k, v]) => '  ' + k + ': ' + v + ' !important;')
      .join('\n') +
    '\n}\n'
  )
}
export function pageSource(input: unknown) {
  const json = JSON.stringify(parsePage(input), null, 2).replaceAll('<', '\\u003c')
  return (
    "'use client'\nimport { PageCanvas } from '@chentaoyu/foldlight-ui/react'\nimport type { PageSpec } from '@chentaoyu/foldlight-ui/studio'\nimport '@chentaoyu/foldlight-ui/style.css'\n\nconst page: PageSpec = " +
    json +
    '\n\nexport default function App() {\n  return <PageCanvas page={page} />\n}\n'
  )
}

const solutions: [RegExp, string, string[]][] = [
  [/压力测试|投资组合|portfolio|stress test/i, 'portfolio', ['CompareChart', 'Stat', 'Input']],
  [/知识库|问答|copilot|knowledge base/i, 'copilot', ['MessageList', 'ChatComposer', 'SplitPane']],
  [/数据中台|数据目录|字段字典|warehouse|data catalog/i, 'warehouse', ['TreeView', 'SmartTable']],
  [/租户|开通空间|saas|tenant/i, 'tenant', ['ConditionalForm', 'PermissionMatrix']],
  [/内容管理|内容发布|写文章|cms\b|publisher/i, 'publisher', ['RichTextEditor', 'FileManager']],
  [/官网|作品集|agency|landing page/i, 'agency', ['Segmented', 'Dialog', 'ConditionalForm']],
  [/pdf|原文复核|凭证核对/i, 'evidence', ['PdfViewer', 'SplitPane']],
  [/投研|金融|research/i, 'research', ['CompareChart', 'DataTable']],
  [/万行|大表格|ledger/i, 'ledger', ['DataGrid']],
  [/搭建器|页面编辑器|builder/i, 'builder', ['PageBuilder']],
]
const blockRules: [RegExp, BlockKind, string][] = [
  [/指标|kpi/i, 'stat', 'Stat'],
  [/趋势|折线|trend/i, 'trend', 'Trend'],
  [/柱状|条形|bar chart/i, 'bar', 'BarChart'],
  [/环形|占比|donut/i, 'donut', 'DonutChart'],
  [/排行|排名|ranking/i, 'ranking', 'Ranking'],
  [/进度|progress/i, 'progress', 'Progress'],
  [/文字|摘要|summary/i, 'text', 'Card'],
  [/明细表|数据表|data table/i, 'table', 'DataTable'],
]
export type ProjectPlan = {
  template: string
  components: string[]
  theme: string
  mode: Mode
  density: Density
  page?: PageSpec
  command: string
}
/** Offline, deterministic selection. Never interpolate user input in shell commands. */
export function planProject(prompt: string): ProjectPlan {
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 1000)
    throw Error('请填写 1 到 1000 个字符的页面需求')
  const dark = /深色|暗色|\bdark\b/i.test(prompt)
  const compact = /紧凑|\bcompact\b/i.test(prompt)
  const styles = Object.values(themes).filter(
    (t) => prompt.includes(t.name) || new RegExp('\\b' + t.slug + '\\b', 'i').test(prompt),
  )
  if (
    styles.length > 1 ||
    (dark && /浅色|亮色|\blight\b/i.test(prompt)) ||
    (compact && /宽松|常规|\bregular\b/i.test(prompt))
  )
    throw Error('主题或布局有冲突，请各选一种')
  const theme = styles[0]?.slug ?? 'aurora'
  const mode = dark ? 'dark' : 'light',
    density = compact ? 'compact' : 'regular'
  const hits = solutions.filter(([re]) => re.test(prompt))
  if (hits.length > 1)
    throw Error('匹配多个场景，请先选一个页面（' + hits.map(([, id]) => id).join('、') + '）')
  const blocks = blockRules
    .filter(([re]) => re.test(prompt))
    .sort(([a], [b]) => prompt.search(a) - prompt.search(b))
  if (!hits.length && !blocks.length && !/看板|仪表盘|dashboard/i.test(prompt))
    throw Error('未匹配场景，试试「深色数据中台」或「指标、趋势和排名」')
  const template = hits[0]?.[1] ?? (blocks.length ? 'builder' : 'dashboard')
  const page =
    !hits.length && blocks.length
      ? parsePage({
          version: 1,
          title: prompt.match(/[「“]([^」”]{1,40})[」”]/)?.[1] ?? '经营看板 · 示例',
          theme,
          mode,
          density,
          blocks: blocks.map(([, kind]) => ({ ...defaults[kind] })),
        })
      : undefined
  const components =
    hits[0]?.[2].slice() ??
    (page ? ['PageCanvas', ...blocks.map(([, , name]) => name)] : ['Stat', 'Trend', 'DataTable'])
  const command =
    'npx @foldlight/cli create my-app ' +
    (page
      ? '--spec page.json'
      : '--template ' +
        template +
        ' --theme ' +
        theme +
        (dark ? ' --dark' : '') +
        (compact ? ' --compact' : ''))
  return { template, components, theme, mode, density, page, command }
}
