import { core, containers, type Layer, type CanvasDoc } from '@foldlight/ui/canvas'
import { sections, type Entry } from '../entries'
import { motions } from '../motions'
import { kinds as blocks, defaults, type BlockKind } from '@foldlight/ui/studio'
import projects from '../../projects/catalog.json'
import { direct } from './Runtime'
export const uid = () => 'n' + crypto.randomUUID().replaceAll('-', '')
export const demoGraph = JSON.stringify(
  {
    nodes: [
      { id: 'a', label: '澄海科技', group: '企业', fields: { 行业: '智能制造', 地区: '上海' } },
      { id: 'b', label: '光学模组', group: '产品', fields: { 型号: 'GL-200' } },
      { id: 'c', label: '森屿光电', group: '企业', fields: { 地区: '苏州' } },
      { id: 'd', label: '镜头组件', group: '产品' },
      { id: 'e', label: '北辰实验室', group: '研发机构' },
    ],
    edges: [
      { source: 'a', target: 'b', label: '生产' },
      { source: 'c', target: 'a', label: '供应' },
      { source: 'b', target: 'd', label: '包含' },
      { source: 'e', target: 'a', label: '合作' },
    ],
  },
  null,
  2,
)
const content: Record<string, string> = {
  Text: '输入一段文字',
  Metric: '128|条',
  Timeline: '09:30|开盘速览\n10:30|公司公告',
  Chart: '4,6,5,8,9,7,8,9,12,14,11,15',
  Select: '全部\n进行中\n已完成',
  DataTable: '新闻|已复核\n公告|待复核',
  Input: '请输入内容',
  Textarea: '请输入内容',
}
export function library(items: Entry[]) {
  const map = new Map<string, { label: string; group: string; mode: string }>()
  const labels = ['标题', '正文', '指标项', '面积趋势', '时间轴']
  core.slice(0, 5).forEach((k, i) => map.set(k, { label: labels[i], group: '排版', mode: '编辑' }))
  for (const e of items) {
    if (e.kind === 'components' && e.note === '基础用法')
      map.set(e.id, {
        label: e.title,
        group: e.group,
        mode: direct.includes(e.id) ? '编辑' : '组合示例',
      })
    if (motions.has(e.id) && ['effects', 'motion', 'particles'].includes(e.kind))
      map.set('fx:' + e.id, {
        label: e.title,
        group: sections[e.kind],
        mode: motions.get(e.id)!.name!,
      })
  }
  for (const [kind, label] of Object.entries(blocks))
    map.set('block:' + kind, { label, group: '数据区块', mode: '编辑' })
  for (const e of items) {
    if (e.kind === 'templates' && e.id !== 'builder')
      map.set('template:' + e.id, {
        label: e.title,
        group: '页面模板',
        mode: e.id === 'html' ? '静态 HTML' : '组合示例',
      })
    if (e.note === '组合用法')
      map.set('recipe:' + e.id, { label: e.title, group: '组合用法', mode: '组合示例' })
  }
  for (const p of projects)
    map.set('project:' + p.id, { label: p.name, group: '项目模板', mode: '组合示例' })
  return Object.fromEntries(map)
}
export function make(kind: string, label: string): Layer {
  if (kind.startsWith('block:')) {
    const b = defaults[kind.slice(6) as BlockKind]
    return { id: uid(), kind, title: b.title, text: b.value, span: b.span }
  }
  return {
    id: uid(),
    kind,
    title: kind === 'DataTable' ? '类型|状态' : label,
    ...(content[kind] ? { text: content[kind] } : {}),
    ...(containers.includes(kind) ? { children: [] } : {}),
  }
}
export function copy(n: Layer): Layer {
  const ids = new Map<string, string>()
  function clone(layer: Layer): Layer {
    const id = uid()
    ids.set(layer.id, id)
    return { ...layer, id, locked: false, children: layer.children?.map(clone) }
  }
  const copied = clone(n)
  function relink(layer: Layer) {
    if (layer.event === 'toggle' && layer.target)
      layer.target = ids.get(layer.target) ?? layer.target
    layer.children?.forEach(relink)
  }
  relink(copied)
  return copied
}
export const seed: CanvasDoc = {
  version: 2,
  pages: [
    {
      id: 'home',
      name: '研究概览',
      children: [
        { id: 'hero', kind: 'Heading', title: '迅研工作台' },
        { id: 'sub', kind: 'Text', title: '副标题', text: '市场研究 · 示例数据' },
        {
          id: 'metrics',
          kind: 'Grid',
          title: '指标区',
          children: [
            { id: 'news', kind: 'Metric', title: '新公告', text: '24|条（近7日）' },
            { id: 'firms', kind: 'Metric', title: '跟踪公司', text: '168|家' },
            { id: 'reports', kind: 'Metric', title: '研究报告', text: '332|篇' },
          ],
        },
        {
          id: 'trend',
          kind: 'Chart',
          title: '市场指数趋势',
          text: Array.from({ length: 360 }, (_, i) =>
            Math.round(
              2130 +
                7 * i +
                42 * Math.sin(i * 0.29) +
                16 * Math.cos(i * 1.3) +
                27 * Math.cos(i * 0.43),
            ),
          ).join(','),
        },
        {
          id: 'feed',
          kind: 'Timeline',
          title: '新闻时间轴',
          text: '01-16  09:30|上市公司信息披露规则更新，关注投资者保护\n01-15  16:20|多家半导体企业发布业绩预告，行业景气度回升\n01-15  10:05|公开市场操作保持流动性合理充裕',
        },
      ],
    },
  ],
}
