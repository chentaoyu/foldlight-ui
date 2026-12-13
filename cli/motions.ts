import * as animation from '@foldlight/ui/animation'
import * as effects from '@foldlight/ui/effects'
import * as particles from '@foldlight/ui/particles'
import type { MotionProps } from '@foldlight/ui/animation'
export type { MotionProps }
export const motions = new Map(
  Object.entries({ animation, effects, particles }).flatMap(([pkg, group]) =>
    Object.values(group).map(
      (Component) => [Component.motionId, { Component, pkg, name: Component.displayName }] as const,
    ),
  ),
)
export const attributes = (id: string) => {
  const name = motions.get(id)?.name
  const rows = [
    ['theme / mode', 'string · light | dark', '默认跟随最近的 Theme'],
    ['color', '#RRGGBB', '主色，省略时使用主题色'],
    ['trigger', 'auto | hover | click | manual', '默认 auto，悬停也响应键盘聚焦'],
    ['speed / duration', 'number', '速度倍数和单轮时长（毫秒）'],
    ['direction', 'normal | reverse', '正向或反向'],
    ['loop / running', 'boolean', '循环或指定播放状态，点击默认只播放一次'],
    ['progress', '0 … 1', '暂停时定位到指定帧'],
    ['onProgress / onFinish', '(t: number) => void / () => void', '场景进度与单轮结束回调'],
    ['low', 'boolean', '降低画布分辨率和帧率'],
    ['className / style', 'string / CSSProperties', '外层元素样式'],
    ['label', 'string', '辅助技术使用的名称'],
  ]
  if (id.startsWith('C')) rows.push(['before', 'boolean', '切换交互研究的基础版'])
  if (motions.get(id)?.pkg === 'particles')
    rows.push(['density', '10 … 150', '粒子密度百分比，默认 100'])
  if (id === 'sphere')
    rows.push([
      'graph / selectedId / onEntity',
      '{ nodes, edges } · string · callback',
      '绑定数据后可旋转、搜索并沿连线查看实体字段',
    ])
  if (id === 'P02') rows.push(['flow', 'createFlow()', '按实际收发事件驱动，空闲时静止'])
  if (id === 'P09' || id === 'P10')
    rows.push([
      'open / scene / onExited',
      'boolean · string | number · callback',
      '传入 open 或 scene 后，子元素本身按轮廓聚散',
    ])
  if (name === 'CountUp')
    rows.push([
      'value / format',
      'number / (n: number) => string',
      '传入数值启用数字滚动，可自定义格式',
    ])
  rows.push([
    'children',
    'ReactNode',
    contentIds.has(id)
      ? '传入内容时直接作用于子元素'
      : '传入内容时作为装饰背景，opacity 调整透明度',
  ])
  return rows
}
export const contentIds = new Set([
  'A25',
  'A13',
  'A14',
  'A15',
  'A11',
  'A12',
  'A20',
  'A03',
  'A02',
  'C3.6',
])
export function snippet(id: string, options: MotionProps) {
  const { pkg, name } = motions.get(id)!
  const args = Object.entries(options)
    .filter(([, v]) => v !== undefined)
    .map(
      ([k, v]) =>
        k + '=' + (typeof v === 'string' ? JSON.stringify(v) : '{' + JSON.stringify(v) + '}'),
    )
    .join('\n      ')
  const usage =
    name === 'CountUp'
      ? '<CountUp value={128600} />'
      : contentIds.has(id)
        ? '<' + name + ' duration={600}><h2>本周销售额</h2></' + name + '>'
        : null
  return [
    "'use client'",
    'import { ' + name + " } from '@foldlight/ui/" + pkg + "'",
    '',
    'export default function Example() {',
    '  return (',
    '    <' + name,
    '      ' + args,
    '    />',
    '  )',
    '}',
    ...(usage ? ['', '// 用于真实内容', 'export const Content = () => ' + usage] : []),
  ].join('\n')
}
