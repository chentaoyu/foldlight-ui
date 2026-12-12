import { catalog } from '../dist/catalog.js'
import { motionIds } from '../dist/motion.js'
import type { ComponentType } from 'react'
export interface Entry {
  id: string
  title: string
  subtitle: string
  kind: string
  section: string
  group: string
  note: string
  source: string
  Demo?: ComponentType
}
export const sections: Record<string, string> = {
  all: '全部示例',
  favorites: '收藏',
  components: '组件',
  templates: '页面模板',
  base: '基础',
  form: '表单',
  feedback: '反馈',
  navigation: '导航',
  data: '数据展示',
  charts: '图表',
  enterprise: '企业组件',
  lab:'动效实验室',
  motion: '动画',
  effects: '特效',
  particles: '粒子',
}
const groups: Record<string, string> = {
  base: 'Button 按钮 Badge 徽标 Card 卡片 Icon 图标 Avatar 头像 Stack 堆叠布局 Grid 网格布局 Row 行布局 Theme 主题',
  form: 'Select 下拉选择 Input 输入框 SearchField 搜索框 Checkbox 复选框 Switch 开关 RadioGroup 单选组 RangeField 滑块 TagEditor 标签输入 Textarea 多行文本 PasswordInput 密码框 DateRange 日期范围 FileDropzone 文件上传 ConditionalForm 条件表单 AuthForm 登录表单 FilterBuilder 筛选条件',
  feedback:
    'Alert 提示条 ConfirmDialog 确认对话框 Dialog 对话框 Drawer 抽屉 Popover 气泡卡片 Toast 消息提示 Progress 进度条 Skeleton 骨架屏 EmptyState 空状态',
  navigation:
    'ActionMenu 下拉菜单 Segmented 分段选择 Tabs 标签页 Breadcrumbs 面包屑 Pagination 分页 Steps 步骤条 Accordion 手风琴 TreeView 树形导航 AppShell 应用框架 PageHeader 页头 SplitPane 分栏布局',
  data: 'DataTable 数据表格 DataGrid 数据网格 SmartTable 智能表格 ActivityList 动态列表 KeyValues 键值对 Ranking 排行榜 Stat 统计卡片 SparkStat 趋势指标',
  charts:
    'BarChart 柱状图 DonutChart 环形图 CompareChart 对比图 CandleChart 蜡烛图 Trend 趋势图 Heatmap 热力图 Funnel 漏斗图 Gauge 仪表盘 SankeyChart 桑基图 DualAxisChart 双轴图 NetworkGraph 关系网络 TreeMap 矩形树图',
  enterprise:
    'PageBuilder 页面搭建器 PageCanvas 页面画布 PdfViewer 文档阅读器 FileManager 文件管理 PermissionMatrix 权限矩阵 WorkflowCanvas 工作流画布 RichTextEditor 富文本编辑器 NoteEditor 笔记编辑器 ChatComposer 消息编辑框 MessageList 消息列表 AgentTimeline 智能体时间线 BudgetCard 预算卡片 InvoiceSummary 账单摘要 PaymentCard 支付卡片',
}
const recipes: string[][] = [
  ['Area', 'charts', '交互面积图', 'Area Chart'],
  ['Views', 'navigation', '分段标签页', 'Segmented Tabs'],
  ['Overview', 'data', '数据仪表盘', 'Data Dashboard'],
  ['Actions', 'base', '主次操作与禁用态', 'Button Variants'],
  ['Saving', 'base', '提交中与重试', 'Loading Button'],
  ['Flags', 'form', '通知偏好', 'Switch & Checkbox'],
  ['Regions', 'form', '地区联动下拉', 'Dependent Select'],
  ['Checks', 'form', '邮箱即时校验', 'Input Validation'],
  ['Calendar', 'form', '安排发布日期', 'Date & Time'],
  ['Swatch', 'form', '选取品牌色', 'Color Picker'],
  ['Invite', 'form', '多人邀请', 'Multi Select'],
  ['Archive', 'feedback', '归档与撤销', 'Undo Action'],
  ['Batch', 'data', '全选与批量操作', 'Batch Actions'],
  ['Filter', 'data', '搜索与空结果', 'Filtered List'],
  ['Volume', 'charts', '切换指标', 'Metric Switcher'],
  ['Plan', 'enterprise', '按席位报价', 'Plan Calculator'],
]
const lights: Record<string, string[]> = {
  sphere: ['粒子', '点云球体', 'Point Cloud Sphere', '移动指针，让旋转的点云跟随光标。'],
  silk: ['特效', '流光波纹', 'Spectral Waves', '移动指针，改变七层渐变波纹的位置。'],
  atom: ['粒子', '原子轨道', 'Atomic Orbits', '观察三条不同轨道上的发光粒子。'],
  ocean: ['粒子', '粒子波峰', 'Particle Ocean', '移动指针改变波峰的位置。'],
  aurora: ['特效', '极光帷幕', 'Aurora Veil', '上下移动指针，控制光幕高度。'],
  warp: ['粒子', '星际穿梭', 'Star Tunnel', '移动指针，改变星轨的消失点。'],
}
const views = import.meta.glob<ComponentType>('./recipes/*.tsx', { eager: true, import: 'default' })
const source = import.meta.glob<string>('./recipes/*.tsx', {
  eager: true,
  import: 'default',
  query: '?raw',
})
export function entries(
  pages: { key: string; label: string; group: string; source: string; Component: ComponentType }[],
  demos: Record<string, ComponentType>,
  snippets: Record<string, string>,
) {
  const items: Entry[] = []
  for (const [section, words] of Object.entries(groups)) {
    const pairs = words.split(' ')
    for (let i = 0; i < pairs.length; i += 2) {
      const id = pairs[i],
        path = './examples/' + id + '.tsx'
      if (!demos[path]) throw new Error('Missing example ' + id)
      items.push({
        id,
        title: pairs[i + 1],
        subtitle: id,
        kind: 'components',
        section,
        group: sections[section],
        note: '基础用法',
        Demo: demos[path],
        source: snippets[path],
      })
    }
  }
  if (items.length !== Object.keys(demos).length) throw new Error('Missing component category')
  for (const [id, section, title, subtitle] of recipes) {
    const path = './recipes/' + id + '.tsx'
    items.push({
      id,
      title,
      subtitle,
      kind: 'components',
      section,
      group: sections[section],
      note: '组合用法',
      Demo: views[path],
      source: source[path],
    })
  }
  for (const p of pages)
    items.push({
      id: p.key,
      title: p.label,
      subtitle: p.key,
      kind: 'templates',
      section: 'templates',
      group: p.group,
      note: p.group + ' · ' + (p.key === 'html' ? 'HTML' : 'React'),
      Demo: p.Component,
      source: p.source,
    })
  for (const id of motionIds) {
    const light = lights[id],
      v = catalog.visuals[id]
    const section = light
      ? light[0] === '粒子'
        ? 'particles'
        : 'effects'
      : id.startsWith('P')
        ? 'particles'
        : /^(C[345689]\.|A(15|19|24|3[1289]))/.test(id)
          ? 'effects'
          : 'motion'
    items.push({
      id,
      title: light?.[1] ?? v.name,
      subtitle: light?.[2] ?? v.group + ' · ' + id,
      group: light ? '光影实验' : v.group,
      kind: section,
      section,
      note: light?.[3] ?? v.details.slice(0, id[0] === 'P' ? 2 : 1).join('。'),
      source: '',
    })
  }
  const featured = [
    'sphere',
    'Area',
    'silk',
    'Views',
    'atom',
    'Overview',
    'ocean',
    'Flags',
    'P02',
    'Regions',
    'C5.1',
    'dashboard',
    'ActionMenu',
    'A38',
    'warp',
    'A31',
    'C3.3',
    'aurora',
    'Select',
    'Volume',
    'P01',
    'Archive',
    'Calendar',
    'C1.7',
  ]
  const rank = (e: Entry) => (featured.includes(e.id) ? featured.indexOf(e.id) : 999)
  return items.sort((a, b) => rank(a) - rank(b))
}
