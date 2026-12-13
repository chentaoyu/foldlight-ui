import * as lucide from '../src/icons.ts'
import notice from '../dist/LUCIDE-LICENSE?raw'

// Foldlight artwork on a 24-unit grid. The last stroke is the optional Aurora accent.
const frame = 'M3 6l3-3h14q1 0 1 1v16q0 1-1 1H4q-1 0-1-1Z'
const field = 'M2 9l3-3h15q2 0 2 2v8q0 2-2 2H4q-2 0-2-2Z'
const clock = 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z'
const artwork = [
  ['button', '按钮', field, 'M9 12h6M12 9v6'],
  ['button-group', '按钮组', field + 'M9 6v12', 'M15 6v12'],
  [
    'icon',
    '图标',
    'M3 7l4-4h4v8H3ZM3 15h8v6H3ZM15 15h6v6h-6Z',
    'M18 2l1.4 3.6L23 7l-3.6 1.4L18 12l-1.4-3.6L13 7l3.6-1.4Z',
  ],
  ['link', '链接', 'M10 7l2-2a5 5 0 0 1 7 7l-2 2M14 17l-2 2a5 5 0 0 1-7-7l2-2', 'M8 16l8-8'],
  ['typography', '文字排版', 'M3 19 9 4l6 15M5 14h8', 'M15 9h7M18.5 9v10'],
  ['container', '页面容器', frame, 'M8 7H7v10h1M16 7h1v10h-1'],
  ['app-shell', '应用框架', frame + 'M3 9h18', 'M9 9v12'],
  ['stack', '弹性排列', 'M3 5l2-2h16v4H3ZM3 17h18v4H3Z', 'M3 10h18v4H3Z'],
  ['grid', '栅格', 'M3 6l3-3h4v7H3ZM3 14h7v7H3ZM14 3h7v7h-7Z', 'M14 14h7v7h-7Z'],
  ['divider', '分割线', 'M6 5h12M6 19h12', 'M2 12h7l3-3 3 3h7'],
  ['split-pane', '分割面板', frame, 'M12 3v18M9 11v2M15 11v2'],
  ['scroll-area', '滚动区域', 'M14 4H6L3 7v13h11M20 3v18', 'M17 9v5M7 9h5M7 13h3'],
  ['menu', '导航菜单', 'M9 5h12M9 12h12M9 19h12', 'M3 6l2-2M3 13l2-2M3 20l2-2'],
  ['dropdown', '下拉菜单', 'M3 6l2-2h15v5H3ZM6 14h8M6 19h6', 'M16 15l3 3 3-3'],
  ['tabs', '标签页', 'M3 10h18v10H3ZM14 5h6', 'M3 10V7l3-3h5v6'],
  ['breadcrumb', '面包屑', 'M2 12h4M10 12h4M18 12h4', 'M9 8l-3 8M17 8l-3 8'],
  ['pagination', '分页', 'M5 9l-3 3 3 3M19 9l3 3-3 3', 'M9 7h6v10H9z'],
  ['steps', '步骤条', 'M2 10h4v4H2ZM6 12h4M14 12h4M18 10h4v4h-4Z', 'M10 9l2-2 2 2v6h-4Z'],
  ['segmented', '分段选择', field, 'M5 11l2-2h4v6H5ZM16 10v4'],
  ['anchor', '锚点', 'M9 5a3 3 0 1 1 6 0 3 3 0 0 1-6 0M12 8v13M7 12h10', 'M3 15l2 3 7 3 7-3 2-3'],
  ['form', '表单', frame + 'M10 8h7M10 13h7M10 17h4', 'M6 9l1-1M6 14l1-1M6 18l1-1'],
  ['input', '输入框', field, 'M7 10l2-2v8M7 16h4M13 12h4'],
  ['textarea', '多行输入', frame + 'M7 8h10M7 12h6', 'M15 18l3-3'],
  [
    'number-input',
    '数字输入',
    field + 'M6 10h7M6 14h7M9 8l-2 8M12 8l-2 8',
    'M16 11l1.5-2 1.5 2M16 14l1.5 2 1.5-2',
  ],
  [
    'auto-complete',
    '自动补全',
    'M13 5H5L2 8v8q0 2 2 2h16V12M6 11h5M6 14h3',
    'M18 2l1.4 3.6L23 7l-3.6 1.4L18 12l-1.4-3.6L13 7l3.6-1.4Z',
  ],
  ['select', '选择器', field + 'M6 10h5M6 14h3', 'M14 11l2.5 2.5L19 11'],
  ['cascader', '级联选择', 'M3 6l3-3h5v18H3zM14 7h7v12h-7', 'M6 9l2 2-2 2M16 11h2M16 15h2'],
  ['tree-select', '树形选择', 'M4 3v15h5M4 8h7M8 8v5h4', 'M14 15l3 3 5-6'],
  ['radio', '单选框', clock, 'M9 11l2-2h4v6H9Z'],
  ['checkbox', '复选框', frame, 'M7 12l3 3 7-7'],
  [
    'switch',
    '开关',
    'M8 5h8a7 7 0 1 1 0 14H8A7 7 0 0 1 8 5Z',
    'M12 12a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0',
  ],
  ['slider', '滑动选择', 'M2 12h8M18 12h4', 'M10 10l2-2h6v8h-8Z'],
  ['date-picker', '日期选择', frame + 'M3 9h18M8 2v3M16 2v3', 'M12 13h5v4h-5Z'],
  ['time-picker', '时间选择', clock, 'M12 6v6l4 3'],
  [
    'color-picker',
    '颜色选择',
    'M4 14 15 3l6 6-11 11-7 1ZM12 6l6 6',
    'M7 16l2-2M19 16l-2 3a2 2 0 0 0 4 0Z',
  ],
  ['upload', '文件上传', 'M3 12v8h18v-8', 'M12 15V3M7 8l5-5 5 5'],
  ['tag-input', '标签输入', field, 'M5 10h4l2 2-2 2H5ZM14 12h5M16.5 9.5v5'],
  ['rating', '评分', 'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1Z', 'M10 12l2-2v4'],
  ['avatar', '头像', clock, 'M9 10a3 3 0 1 1 6 0 3 3 0 0 1-6 0M6 18q6-8 12 0'],
  ['badge', '徽标', 'M11 5H6L3 8v13h16V13', 'M14 6a4 4 0 1 1 8 0 4 4 0 0 1-8 0'],
  ['tag', '标签', 'M3 6l3-3h7l9 9-10 10-9-9Z', 'M7 9l2-2M11 15l4-4'],
  ['card', '卡片', frame + 'M7 13h10M7 17h6', 'M3 9h18'],
  ['image', '图片', frame, 'M3 17l6-6 4 4 3-3 5 5M14 8h1'],
  ['list', '列表', 'M10 5h11M10 12h9M10 19h11', 'M3 4h3v3H3ZM3 11h3v3H3ZM3 18h3v3H3Z'],
  ['table', '表格', frame + 'M3 15h18M10 9v12', 'M3 9h18'],
  ['tree', '树形控件', 'M5 4v15h4M5 7h6M11 7v6h4', 'M15 5h5v4h-5ZM14 17h5v4h-5Z'],
  ['accordion', '折叠面板', frame + 'M3 10h18M7 14h10M7 17h6', 'M15 6l1.5 1.5L18 6'],
  ['descriptions', '描述列表', 'M12 5h9M12 12h9M12 19h9', 'M3 5h4M3 12h4M3 19h4'],
  ['statistic', '统计数值', 'M3 20v-5M9 20v-9M15 20v-6M21 20V9', 'M3 10l6-6 6 5 6-6M16 3h5v5'],
  ['empty', '空状态', 'M3 12l4-5h10l4 5v8H3ZM3 12h5l2 3h4l2-3h5', 'M8 3h8'],
  ['dialog', '对话框', 'M3 7l3-3h15v14H11l-5 4v-4H3Z', 'M7 10h.2M12 10h.2M17 10h.2'],
  ['drawer', '抽屉', frame + 'M15 3v18', 'M6 12h6M9 9l3 3-3 3'],
  ['popover', '气泡卡片', 'M3 6l3-3h15v12h-6l-3 3-3-3H3ZM10 22h4', 'M7 8h10M7 11h6'],
  ['tooltip', '文字提示', 'M3 8l3-3h15v11h-6l-3 4-3-4H3Z', 'M8 9h8M12 9v4'],
  ['alert', '警告提示', 'M12 3l10 17H2Z', 'M12 9v4M12 16v.2'],
  ['toast', '全局消息', field + 'M13 12h5', 'M5 12l2 2 3-4'],
  ['spinner', '加载指示', 'M21 12a9 9 0 1 1-9-9', 'M16 4l4 4h-4'],
  ['progress', '进度条', 'M2 12l2-3h18v6H2Z', 'M6 12h8'],
  ['skeleton', '骨架屏', 'M3 6l2-2h4v6H3ZM3 15h18M3 20h12', 'M13 5h8M13 9h5'],
  ['result', '结果提示', clock, 'M7 12l3 3 7-7'],
]
export const originals = artwork.map(([name, label, line, accent]) => ({
  name: 'ui-' + name,
  label,
  category: '折光组件',
  line,
  accent,
}))
export const library = [...originals, ...Object.values(lucide)]
export const iconMap = new Map(library.map((g) => [g.name, g]))
export const escape = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
export function icon(
  name,
  { size = 20, tone = 'currentColor', accent = tone, exported = false } = {},
) {
  const glyph = iconMap.get(name)
  if (!glyph) return ''
  const paths = glyph.nodes
    ? glyph.nodes
        .map(
          ([tag, atts], i) =>
            '<' +
            tag +
            ' ' +
            Object.entries(atts)
              .map(([key, v]) => key + '="' + escape(v) + '"')
              .join(' ') +
            (i > 0 ? ' stroke="' + escape(accent) + '"' : '') +
            '/>',
        )
        .join('')
    : '<path d="' +
      glyph.line +
      '"/><path stroke="' +
      escape(accent) +
      '" d="' +
      glyph.accent +
      '"/>'
  const copyright = exported && glyph.nodes ? '<metadata>' + escape(notice) + '</metadata>' : ''
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="' +
    escape(size) +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="' +
    escape(tone) +
    '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    copyright +
    paths +
    '</svg>'
  )
}
export { notice }
