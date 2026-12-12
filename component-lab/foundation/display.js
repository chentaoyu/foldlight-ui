import { playPart } from '../motion.js'
import {
  T,
  C,
  B,
  def,
  n,
  box,
  row,
  col,
  note,
  g,
  btn,
  ib,
  number,
  parts,
  options,
  value,
  tone,
  keys,
} from './kit.js'

import { copyText } from '../controls.js'
import mark from '../../brand/icon.svg?url'
const mode = C('图片状态', 'ready', { ready: '本地图像', error: '模拟失败', loading: '加载中' })
const items = options('设计规范,基础组件,发布记录')
const action = T('按钮文字', '查看详情')
const title = T('标题', '折光设计系统')
const description = T('描述', '统一界面的颜色、排版和交互。')
const size = C('像素尺寸', '48', ['32', '48', '72'])
const entry = (v) =>
  parts(v).map((label, i, all) => ({
    label,
    id: label + '-' + all.slice(0, i).filter((x) => x === label).length,
  }))
function collection({ p, update, fx }, list) {
  const container = list ? n('ul', { class: 'fl-col' }) : row()
  const entries = entry(p.items)
  function paint(focus) {
    const children = entries.map(({ label, id }, index) => {
      const remove = () => {
        entries.splice(index, 1)
        if (list && label === p.active)
          update('active', (entries[index] || entries[index - 1])?.label || '')
        update('items', entries.map((x) => x.label).join(','))
        paint(Math.min(index, entries.length - 1))
      }
      const close = p.closable && ib('x', '移除 ' + label, remove)
      if (list)
        return n(
          'li',
          { 'data-id': id, class: 'fl-between' },
          btn(
            [g('ui-list'), label],
            () => {
              update('active', label)
              paint(index)
            },
            { 'aria-pressed': label === p.active },
          ),
          close,
        )
      return n('span', { 'data-id': id, class: 'fl-tag ' + p.tone }, label, close)
    })
    container.replaceChildren(...children)
    if (!entries.length) container.append(n(list ? 'li' : 'span', { tabindex: -1 }, '暂无内容'))
    if (focus != null) {
      const next = container.children[Math.max(0, focus)]
      ;(next.querySelector('button') || next).focus()
      playPart(next, fx, 'selection')
    }
  }
  paint()
  return container
}
export const display = {
  Avatar: def(
    {
      name: T('姓名', '叶辰'),
      size,
      image: B('显示图片'),
      square: B('方形', false),
      fail: B('模拟加载失败', false),
    },
    { 图像头像: {}, 姓名缩写: { fail: true, square: true }, 默认占位: { name: '', image: false } },
    ({ p }) => {
      const label = p.name.trim()
      const el = n('span', {
        class: 'fl-avatar',
        role: 'img',
        'aria-label': label || '默认头像',
        style: {
          width: p.size + 'px',
          height: p.size + 'px',
          fontSize: +p.size * 0.35 + 'px',
          borderRadius: p.square ? '25%' : '50%',
        },
      })
      const fallback = () =>
        el.replaceChildren(
          label ? Array.from(label).slice(0, 2).join('').toUpperCase() : g('ui-avatar'),
        )
      if (p.image && !p.fail) el.append(n('img', { src: mark, alt: '', onerror: fallback }))
      else fallback()
      return el
    },
  ),
  Badge: def(
    {
      count: T('数量', '8'),
      max: C('显示上限', '99', ['9', '99', '999']),
      label: T('状态文字', '未读消息'),
      dot: B('仅显示圆点', false),
    },
    { 计数提示: {}, 数量溢出: { count: '108' }, 状态圆点: { dot: true, label: '同步中' } },
    ({ p }) => {
      const count = Math.trunc(number(p.count, 0, 1e9))
      return row(
        g('bell'),
        p.label,
        n(
          'span',
          { class: 'fl-badge', role: 'status', 'aria-label': p.dot ? p.label : String(count) },
          p.dot ? '' : count > +p.max ? p.max + '+' : count,
        ),
      )
    },
  ),
  Tag: def(
    { items: options('设计,开发,测试'), tone, closable: B('允许移除', false) },
    { 分类标签: {}, 可关闭标签: { closable: true, tone: 'info' } },
    (ctx) => collection(ctx, false),
  ),
  Card: def(
    { title, description, action, footer: B('显示操作区') },
    { 操作卡片: {}, 内容卡片: { footer: false } },
    ({ p, tell }) =>
      box(
        'fl-paper',
        col(
          n('strong', {}, p.title),
          note(p.description),
          p.footer && btn([p.action, g('arrow-right')], () => tell('已选择「' + p.title + '」')),
        ),
      ),
  ),
  Image: def(
    {
      alt: T('替代文本', '折光标志'),
      mode,
      ratio: C('宽高比', '2 / 1', ['1 / 1', '2 / 1', '16 / 9']),
      fit: C('适应模式', 'contain', ['contain', 'cover']),
    },
    { 正常图片: {}, 加载占位: { mode: 'loading' }, 加载失败: { mode: 'error' } },
    ({ p, set }) => {
      const frame = n('div', {
        class: 'fl-image',
        style: { aspectRatio: p.ratio },
        'aria-busy': p.mode === 'loading',
      })
      const fail = () =>
        frame.replaceChildren(
          note(p.alt + ' · 加载失败'),
          btn('重试', () => set('mode', 'ready')),
        )
      if (p.mode === 'loading') frame.append(btn('模拟加载完成', () => set('mode', 'ready')))
      else if (p.mode === 'error') fail()
      else
        frame.append(
          n('img', { alt: p.alt, src: mark, style: { objectFit: p.fit }, onerror: fail }),
        )
      return frame
    },
  ),
  List: def(
    { items, active: value('设计规范'), closable: B('允许移除') },
    { 可操作列表: {}, 空列表: { items: '' } },
    (ctx) => collection(ctx, true),
  ),
  Tree: def(
    { label: T('根节点', '折光'), items, open: B('展开'), active: value('基础组件') },
    { 展开节点: {}, 折叠节点: { open: false } },
    ({ p, set }) => {
      const tree = n('div', { role: 'tree', 'aria-label': p.label, class: 'fl-col' })
      const root = btn(
        [g(p.open ? 'chevron-down' : 'chevron-right'), p.label],
        () => set('open', !p.open),
        { role: 'treeitem', 'aria-expanded': p.open, 'aria-level': 1 },
      )
      tree.append(root)
      const children = box('fl-branch')
      children.setAttribute('role', 'group')
      if (p.open) {
        for (const { label, id } of entry(p.items))
          children.append(
            btn(label, () => set('active', label), {
              role: 'treeitem',
              'aria-selected': p.active === label,
              'aria-level': 2,
              'data-id': id,
            }),
          )
        tree.append(children)
      }
      tree.onkeydown = (e) => {
        if (e.key === 'ArrowLeft') {
          if (e.target !== root) root.focus()
          else if (p.open) root.click()
        }
        if (e.key === 'ArrowRight' && e.target === root) {
          if (p.open) children.firstChild?.focus()
          else root.click()
        }
      }
      tree.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
          const list = [...tree.querySelectorAll('button')]
          const index = list.indexOf(e.target)
          e.preventDefault()
          list[
            {
              ArrowUp: Math.max(index - 1, 0),
              ArrowDown: Math.min(list.length - 1, index + 1),
              Home: 0,
              End: list.length - 1,
            }[e.key]
          ].focus()
        }
      })
      return tree
    },
  ),
  Accordion: def(
    { items, multiple: B('允许多项展开', false), value: value('设计规范'), description },
    { 单项展开: {}, 多项展开: { multiple: true, value: '基础组件,发布记录' } },
    ({ p, set, host, update }) => {
      const root = col()
      const open = parts(p.value)
        .filter((v) => parts(p.items).includes(v))
        .slice(0, p.multiple ? undefined : 1)
      if (p.value !== open.join(',')) update('value', open.join(','))
      parts(p.items).forEach((label, i) => {
        const expanded = open.includes(label),
          id = host.closest('section').id + '-panel-' + i
        root.append(
          btn(
            [label, g(expanded ? 'chevron-up' : 'chevron-down')],
            () =>
              set(
                'value',
                (expanded
                  ? open.filter((v) => v !== label)
                  : p.multiple
                    ? [...open, label]
                    : [label]
                ).join(','),
              ),
            { 'aria-expanded': expanded, 'aria-controls': id },
          ),
          n('div', { hidden: !expanded, id, class: 'fl-fold' }, n('span', {}, p.description)),
        )
      })
      return keys(root, 'button', false)
    },
  ),
  Descriptions: def(
    {
      name: T('名称', '项目名称'),
      text: T('值', 'Foldlight UI'),
      version: T('版本', '本地预览'),
      copy: B('可复制'),
    },
    {
      键值说明: {},
      长值说明: { text: 'Foldlight-UI-Component-Foundation-Aurora-Design-System', copy: false },
    },
    ({ p, tell }) =>
      n(
        'dl',
        { class: 'fl-dl' },
        [
          [p.name, p.text],
          ['版本', p.version],
        ].flatMap(([label, v]) => [
          n('dt', {}, label),
          n('dd', {}, v, p.copy && ib('copy', '复制' + label, () => copyText(v, tell))),
        ]),
      ),
  ),
  Statistic: def(
    {
      label: T('指标', '本周访问'),
      value: value('12840'),
      precision: C('小数位', '0', ['0', '1', '2']),
      unit: T('单位', '次'),
      delta: T('每次增加', '16'),
    },
    { 数值更新: {}, 零值: { value: '0', precision: '2', unit: '元' }, 缺失值: { value: '' } },
    ({ p, set }) => {
      const valid = p.value.trim() && Number.isFinite(+p.value)
      return col(
        note(p.label),
        box(
          'fl-figure',
          valid
            ? Number(p.value).toLocaleString('zh-CN', {
                minimumFractionDigits: +p.precision,
                maximumFractionDigits: +p.precision,
              })
            : '—',
          valid && note(p.unit),
        ),
        btn(valid ? '更新数据' : '补录数据', () =>
          set(
            'value',
            String(((valid ? +p.value : 0) + number(p.delta, -1e8, 1e8, 0)).toFixed(8) * 1),
          ),
        ),
      )
    },
  ),
  Empty: def(
    {
      kind: C('状态', 'first', { first: '首次使用', search: '无结果', access: '无权限' }),
      text: T('补充说明', ''),
    },
    { 首次使用: {}, 无搜索结果: { kind: 'search' }, 访问受限: { kind: 'access' } },
    ({ p, tell }) => {
      const [label, action] = {
        first: ['暂无项目', '新建项目'],
        search: ['找不到匹配的项目', '清空筛选'],
        access: ['暂无查看权限', '申请权限'],
      }[p.kind]
      return box(
        'fl-center',
        g('ui-empty'),
        n('strong', {}, label),
        p.text && note(p.text),
        btn(action, () => tell('已模拟' + action)),
      )
    },
  ),
}
