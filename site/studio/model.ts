import { core, containers, type Layer, type CanvasDoc } from '@foldlight/ui/canvas'
import { sections, type Entry } from '../entries'
import { motions } from '../motions'
import { direct } from './Runtime'
export const uid = () => 'n' + crypto.randomUUID().replaceAll('-', '')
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
  return Object.fromEntries(map)
}
export function make(kind: string, label: string): Layer {
  return {
    id: uid(),
    kind,
    title: kind === 'DataTable' ? '类型|状态' : label,
    ...(content[kind] ? { text: content[kind] } : {}),
    ...(containers.includes(kind) ? { children: [] } : {}),
  }
}
export function copy(n: Layer): Layer {
  return { ...n, id: uid(), locked: false, children: n.children?.map(copy) }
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
