import {
  transaction,
  pageOf,
  probe,
  type StudioState,
  type ToolOp,
  type Layer,
} from '@foldlight/ui/canvas'
import { uid, make, copy, seed } from './model'
export type Plan = { label: string; operations: ToolOp[] }
export function previewOptions(
  state: StudioState,
  baseRevision: number,
  plans: Plan[],
  kinds: string[],
) {
  probe(Array.isArray(plans) && plans.length > 0 && plans.length <= 3, '请选择 1–3 个方案')
  return plans.map(({ label, operations }) => {
    probe(typeof label === 'string' && label.trim() && label.length <= 60, '方案需简短名称')
    return { label, state: transaction(state, { baseRevision, operations }, kinds, true) }
  })
}
export function localOptions(s: StudioState, prompt: string, partial: boolean): Plan[] {
  const page = pageOf(s)
  const title =
    prompt.match(/[「“"](.+?)[」”"]/)?.[1] ||
    prompt.replace(/^(请|帮我|生成|一个|做|设计|创建|搭建)+/, '').slice(0, 36) ||
    '工作台'
  if (partial) {
    probe(s.id, '请先选中图层')
    const width = Number(prompt.match(/(\d+)\s*(?:px|像素)/)?.[1] || 0)
    const patch: Partial<Layer> = {}
    if (/改名|标题/.test(prompt)) patch.title = title
    if (/时间轴/.test(prompt)) patch.kind = 'Timeline'
    if (/淡入/.test(prompt)) patch.motion = 'fade'
    if (/上移淡入/.test(prompt)) patch.motion = 'rise'
    if (width || /自适应/.test(prompt)) patch.width = width
    probe(
      Object.keys(patch).length,
      '本地支持改名「标题」、400px、自适应、淡入或转成时间轴。更多需求请连接 MCP。',
    )
    return [{ label: '选区修改', operations: [{ action: 'update', id: s.id, patch }] }]
  }
  const shop = /订单|商城|电商|销售/.test(prompt)
  const project = /任务|项目|协作/.test(prompt)
  const base = seed.pages[0].children.map(copy)
  base[0].title = title
  base[1].text = (shop ? '销售运营' : project ? '任务进度' : '市场研究') + ' · 示例数据'
  if (shop || project) {
    base[2].children = (shop ? ['新订单', '已发货', '已签收'] : ['待办', '进行中', '已完成']).map(
      (t, i) => ({ ...make('Metric', t), text: [156, 102, 67][i] + '|项' }),
    )
    base[3].title = shop ? '成交趋势' : '交付趋势'
    base[4] = {
      ...make('Timeline', shop ? '订单动态' : '工作记录'),
      text: shop
        ? '10:25|订单 215 已出库\n09:00|订单 201 已签收'
        : '10:25|交互走查完成\n09:00|迭代计划已更新',
    }
  }
  const table = { ...make('DataTable', ''), title: '时间|' + base[4].title, text: base[4].text }
  const split = { ...make('Grid', '主次分栏'), columns: 2, children: [base[3], base[4]] }
  return [
    ['趋势优先', base],
    ['左右分栏', [base[0], base[1], base[2], split]],
    ['明细优先', [base[0], base[1], table, base[2], base[3]]],
  ].map(([label, nodes]) => ({
    label: String(label),
    operations: [
      ...page.children.map((n) => ({ action: 'remove' as const, id: n.id })),
      ...(nodes as Layer[]).map((node) => ({ action: 'insert' as const, parent: page.id, node })),
    ],
  }))
}
