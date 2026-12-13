import { interactions } from './interactions/index.js'
import { groups, routeFor } from './foundation/plan.js'
import { motion } from './motion.js'
import { layout } from './foundation/layout.js'
import { navigation } from './foundation/navigation.js'
import { fields } from './foundation/fields.js'
import { pickers } from './foundation/pickers.js'
import { display } from './foundation/display.js'
import { overlay } from './foundation/overlay.js'
import { library } from './icons.js'

// Only the active theme supplies the menu and the inherited value for each component.
export const themes = {
  aurora: {
    label: '极光 Aurora',
    tokens: { teal: '#08675e', mint: '#dcfaf1', fill: '#f1f3f5', danger: '#ad263f', time: '180ms' },
    effects: {},
  },
}
const labels = {
  Button: ['按压回弹', '图文滑入', '图文聚合'],
  Input: ['聚焦回弹', '文字滑入', '字距收拢'],
  Switch: ['滑块回弹', '滑块伸展', '滑块收放'],
  Tabs: ['标签回弹', '面板滑移', '标签聚合'],
  Segmented: ['选项回弹', '横向滑移', '选项聚合'],
  Progress: ['进度回弹', '连续推进', '分段推进'],
  Table: ['数字回弹', '数字滚入', '数字聚合'],
  Dialog: ['弹性展开', '上滑进入', '内容聚合'],
  Drawer: ['侧滑回弹', '顺滑进出', '内容分步进入'],
  Rating: ['星标回弹', '星标滑入', '依次点亮'],
  Select: ['选项回弹', '选项滑入', '选项聚合'],
}
function auroraOptions(name) {
  const [ripple, sweep, particles] = labels[name] || ['弹性回弹', '顺滑移入', '分步聚合']
  return { ripple, sweep, particles }
}
const rippleDefaults = new Set([
  'Button',
  'ButtonGroup',
  'Radio',
  'Checkbox',
  'Switch',
  'Menu',
  'Dropdown',
  'Tabs',
  'Segmented',
  'Pagination',
  'Slider',
  'Tag',
  'Accordion',
  'Tree',
  'Popover',
])
const particleDefaults = new Set([
  'Icon',
  'Avatar',
  'Rating',
  'Result',
  'Badge',
  'Dialog',
  'Empty',
  'Toast',
])

export { motion }
export function resolved(theme, key, choice = 'theme') {
  const spec = theme.effects[key]
  return Object.hasOwn(spec.options, choice) || choice === 'none' ? choice : spec.default
}
export function activeEffect(theme, key, choice) {
  return motion.matches ? 'none' : resolved(theme, key, choice)
}
const text = (title, value, help) => ({ title, value, help })
const choice = (title, value, options, help) => ({ title, value, options, help })
const size = choice('尺寸', 'md', { sm: '小', md: '中', lg: '大' }, '调整控件高度和字体。')
const state = choice(
  '可用状态',
  'normal',
  { normal: '可用', disabled: '禁用' },
  '禁用时不响应操作。',
)
const toggle = (title, value, help) => choice(title, value, { true: '是', false: '否' }, help)
const glyphs = Object.fromEntries(library.map((g) => [g.name, g.label + ' · ' + g.name]))
const glyph = choice(
  '图标',
  'none',
  { none: '无图标', ...glyphs },
  '按名称或英文标识搜索图标。选择 none 隐藏图标。',
)
const colorOptions = {
  green: '松石绿',
  blue: '海洋蓝',
  rose: '霞光粉',
  violet: '紫藤色',
  gold: '琥珀黄',
}
export const colors = { ...colorOptions, gray: '雾灰色' }
export const catalog = {
  b: {
    title: '按钮',
    name: 'Button',
    usage: '用于触发操作。一个区域只突出一个主要操作，危险操作先请求确认。',
    props: {
      toggle: toggle(
        '持续选中',
        false,
        '点击切换按下状态，可用于收藏或工具栏。危险与重试操作优先。',
      ),
      block: toggle('占满行宽', false, '在可用区域内横向拉伸。'),
      label: text('按钮文字', '新建', '显示文字。纯图标按钮使用此值作为无障碍名称。'),
      variant: choice(
        '类型',
        'primary',
        {
          primary: '主要',
          soft: '次要',
          neutral: '普通',
          danger: '危险',
          text: '文字',
          icon: '纯图标',
        },
        '控制操作的强调程度。纯图标无指定图标时使用星形。',
      ),
      size,
      icon: glyph,
      shape: choice(
        '形状',
        'rounded',
        { rounded: '圆角', pill: '胶囊', square: '直角' },
        '胶囊形在纯图标模式下呈圆形。',
      ),
      state: choice(
        '可用状态',
        'normal',
        { normal: '可用', disabled: '禁用', loading: '加载中', retry: '模拟失败重试' },
        '加载中和禁用时防止重复触发。重试模式第一次点击模拟失败。',
      ),
    },
    samples: [
      ['主要按钮', { icon: 'plus' }],
      ['次要按钮', { variant: 'soft', label: '保存', icon: 'save' }],
      ['普通按钮', { variant: 'neutral', label: '取消' }],
      ['危险按钮', { variant: 'danger', label: '删除', icon: 'trash-2' }],
      ['文字按钮', { variant: 'text', label: '查看详情', icon: 'external-link' }],
      ['图标按钮', { variant: 'icon', icon: 'star', label: '收藏', shape: 'pill' }],
      ['加载按钮', { state: 'loading', label: '提交中' }],
      ['切换按钮', { label: '收藏', toggle: true, icon: 'star', variant: 'soft', block: true }],
      ['禁用按钮', { state: 'disabled', variant: 'neutral', label: '禁用' }],
    ],
  },
  i: {
    title: '输入框',
    name: 'Input',
    usage: '用于编辑单行文字。标签始终可读，中文选字结束后再校验。',
    props: {
      label: text('标签', '项目名称', '显示在输入框上方。'),
      value: text('当前值', '', '可在预览中直接输入，超限时保留原文。'),
      placeholder: text('占位文字', '请输入项目名称', '仅在字段为空时显示。'),
      icon: glyph,
      size,
      prefix: text('前缀', '', '在输入内容前显示，不计入字数。'),
      suffix: text('后缀', '', '在输入内容后显示，不计入字数。'),
      limit: choice(
        '字数限制',
        '12',
        { 0: '不限制', 12: '12 字', 24: '24 字', 50: '50 字' },
        '按可见字符计数，0 表示不限制。',
      ),
      state: choice(
        '可用状态',
        'normal',
        { normal: '可编辑', readonly: '只读', disabled: '禁用' },
        '只读允许选择和复制，禁用不可聚焦。',
      ),
      format: choice(
        '内容格式',
        'text',
        { text: '普通文本', email: '邮箱', url: '网页地址' },
        '输入邮箱或 HTTP(S) 网址时检查格式，空值允许。',
      ),
      trim: toggle('移除首尾空格', false, '编辑完成离开输入框时清理首尾空白。'),
      clearable: toggle('允许清空', true, '有值且可编辑时显示清空按钮。'),
    },
    samples: [
      ['基础输入', { icon: 'pencil' }],
      ['搜索输入', { icon: 'search', label: '关键词', placeholder: '搜索组件', limit: '0' }],
      ['超限提示', { value: '这一段文字已经超过十二个字了' }],
      ['只读输入', { state: 'readonly', value: 'Foldlight', prefix: '@', suffix: '.ui' }],
      [
        '邮箱校验',
        {
          label: '联系邮箱',
          placeholder: 'name@example.com',
          format: 'email',
          trim: true,
          limit: '50',
          icon: 'mail',
        },
      ],
      ['禁用输入', { state: 'disabled', value: '不可编辑' }],
    ],
  },
  s: {
    title: '选择器',
    name: 'Select',
    usage: '从示例色板选择标签。方向键浏览，回车确认，Esc 收起。多选可再次选择来移除。',
    props: {
      label: text('标签', '标签颜色', '标明选择内容。'),
      placeholder: text('占位文字', '选择颜色', '未选中任何项时显示。'),
      maxCount: choice(
        '多选上限',
        '0',
        { 0: '不限', 2: '2 项', 3: '3 项' },
        '达到上限后仅允许取消，调低上限保留先选的项。',
      ),
      clearable: toggle('允许清空', true, '清空已有选择，禁用状态不可用。'),
      multiple: toggle('允许多选', false, '切回单选时仅保留首项。'),
      value: {
        ...choice(
          '已选项',
          ['green'],
          colorOptions,
          '当前选择的颜色标识数组。编辑器中可取消选中，雾灰色为禁用示例。',
        ),
        multi: true,
      },
      searchable: toggle('允许搜索', true, '按名称或英文标识过滤选项。'),
      size,
      state,
    },
    samples: [
      ['单选', {}],
      ['多选', { multiple: true, value: ['green', 'blue'] }],
      ['仅浏览选项', { searchable: false, value: [] }],
      ['限选两项', { multiple: true, maxCount: '2', value: ['rose'] }],
      ['禁用选择', { state: 'disabled', value: ['violet'] }],
    ],
  },
  t: {
    title: '表格',
    name: 'Table',
    usage:
      '用于对照结构化数据。点击更新数据观察反馈，点击使用次数排序。切换到大数据集可横向查看固定列，纵向仅渲染可见行及缓冲行，定位按当前排序与筛选结果计算。',
    props: {
      state: choice(
        '数据状态',
        'ready',
        { ready: '有数据', empty: '空数据', loading: '加载中', error: '加载失败' },
        '非正常状态保留表头，占位区可在失败时重试。',
      ),
      density: choice(
        '行间距',
        'regular',
        { compact: '紧凑', regular: '常规', relaxed: '宽松' },
        '控制每行高度。',
      ),
      order: choice(
        '排序',
        'original',
        { original: '原始顺序', asc: '次数升序', desc: '次数降序' },
        '按使用次数排序，更新数值后再次排序。',
      ),
      rowCount: choice(
        '数据量',
        '3',
        { 3: '3 行', 1000: '1,000 行', 10000: '10,000 行', 50000: '50,000 行' },
        '超过三行使用固定行高虚拟滚动，表头随纵向滚动固定。',
      ),
      fixed: choice(
        '固定列',
        'none',
        { none: '不固定', left: '固定首列', right: '固定末列', both: '固定两侧' },
        '横向滚动时锁定名称或使用次数列。',
      ),
      selectable: toggle('允许勾选', false, '按行标识保存选择，排序和筛选不丢失。'),
      striped: toggle('斑马纹', false, '交替显示行底色。'),
      showHex: toggle('显示色值', true, '隐藏或显示 HEX 颜色列。'),
    },
    samples: [
      ['基础表格', {}],
      [
        '固定列与虚拟滚动',
        { rowCount: '10000', fixed: 'both', selectable: true, striped: true, density: 'compact' },
      ],
      ['紧凑表格', { striped: true, density: 'compact', order: 'desc' }],
      ['空数据', { state: 'empty' }],
      ['加载状态', { state: 'loading' }],
      ['错误重试', { state: 'error' }],
    ],
  },
  d: {
    title: '对话框',
    name: 'Dialog',
    usage: '需要用户做出决定时打开。左侧展示内容缩略图，点击打开对话框体验进出效果和还焦。',
    props: {
      title: text('标题', '保存修改？', '说明需要确认的操作。'),
      description: text('说明', '修改仅在当前预览中生效。', '解释操作的影响。'),
      confirm: text('确认文字', '保存', '使用明确的动作名称。'),
      variant: choice(
        '类型',
        'confirm',
        { confirm: '确认', info: '提示', danger: '危险' },
        '提示型隐藏取消键，危险操作使用警示色。',
      ),
      width: choice(
        '宽度',
        'md',
        { sm: '小', md: '中', lg: '大' },
        '最大宽度为 20、25 或 32 rem。小屏保留页边距。',
      ),
      confirmText: text('确认口令', '', '留空直接确认。填写后仅在输入完全一致时允许确认。'),
      maskClose: toggle('点击遮罩关闭', true, '仅控制背景点击。关闭键和 Esc 始终可用。'),
    },
    samples: [
      ['确认对话框', {}],
      [
        '提示对话框',
        {
          variant: 'info',
          title: '保存成功',
          description: '可以关闭窗口继续预览。',
          confirm: '知道了',
          width: 'sm',
        },
      ],
      [
        '危险操作',
        {
          variant: 'danger',
          title: '删除项目？',
          description: '这是模拟操作，不会删除文件。',
          confirm: '删除',
          confirmText: '删除',
          maskClose: false,
        },
      ],
    ],
  },
}

const definitions = { ...layout, ...navigation, ...fields, ...pickers, ...display, ...overlay }
for (const [, rows] of groups)
  for (const [name, title, usage] of rows) {
    const key = routeFor(name)
    const preferred = rippleDefaults.has(name)
      ? 'ripple'
      : particleDefaults.has(name)
        ? 'particles'
        : 'sweep'
    themes.aurora.effects[key] = { default: preferred, options: auroraOptions(name) }
    if (Object.hasOwn(catalog, key)) continue
    const spec = definitions[name]
    if (!spec) throw new Error('Missing component ' + name)
    catalog[key] = { name, title, usage, ...spec }
  }
for (const [key, spec] of Object.entries(interactions)) {
  catalog[key] = spec
  themes.aurora.effects[key] = { default: 'ripple', options: auroraOptions(spec.name) }
}
export function properties(key, theme) {
  const { options, default: base } = theme.effects[key]
  return {
    ...catalog[key].props,
    effect: choice(
      '交互动效',
      'theme',
      Object.fromEntries(
        Object.entries(options).map(([id, text]) => [id, text + (id === base ? ' · 默认' : '')]),
      ),
      '选中即预览，重播不会触发业务动作。theme 跟随主题，none 关闭效果。系统减少动态效果优先。',
    ),
  }
}
