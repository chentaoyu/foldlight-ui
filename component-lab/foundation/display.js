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
  input,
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
function entry(v) {
  const counts = new Map()
  return parts(v).map((label) => {
    const i = counts.get(label) || 0
    counts.set(label, i + 1)
    return { label, id: label + '-' + i }
  })
}

const query = T('筛选关键词', '', '忽略大小写。清空关键词恢复全部条目。')
function filterField(p, update, change) {
  const field = input(
    '筛选条目',
    p.query,
    () => {
      update('query', field.value)
      change()
    },
    { type: 'search', placeholder: '输入关键词筛选' },
  )
  return field
}
function matches(label, query) {
  return label.toLowerCase().includes(query.trim().toLowerCase())
}
function collection({ p, update, fx, extra }, list) {
  const container = list ? n('ul', { class: 'fl-col' }) : row()
  if (extra.source !== p.items) {
    extra.source = p.items
    extra.entries = entry(p.items)
    extra.selected = new Set()
  }
  let entries = extra.entries
  const selected = (extra.selected ??= new Set())
  const batch = list && p.batch
  const toolbar = row()
  const visibleItems = () => entries.filter((x) => matches(x.label, p.query))
  const save = () => {
    extra.source = entries.map((x) => x.label).join(',')
    extra.entries = entries
    update('items', extra.source)
    if (list && !entries.some((x) => x.label === p.active))
      update('active', entries[0]?.label || '')
    if (!list && !entries.some((x) => x.label === p.selected)) update('selected', '')
  }
  const toggle = (id, include) => (include ? selected.add(id) : selected.delete(id))
  function tools() {
    if (!batch) return
    const visible = visibleItems()
    const all = visible.length && visible.every((x) => selected.has(x.id))
    const checkAll = btn(
      all ? '取消全选' : '全选结果',
      () => {
        for (const x of visible) toggle(x.id, !all)
        paint()
        toolbar.firstChild.focus()
      },
      { disabled: !visible.length },
    )
    const targets = new Set(visible.filter((x) => selected.has(x.id)))
    const count = targets.size
    const remove = btn(
      '移除所选',
      () => {
        entries = entries.filter((x) => !targets.has(x))
        for (const x of targets) selected.delete(x.id)
        save()
        paint(0)
      },
      { disabled: !count },
    )
    toolbar.replaceChildren(
      checkAll,
      ...(p.closable ? [remove] : []),
      note('当前已选 ' + count + ' 项'),
    )
  }
  function paint(focus) {
    const filtered = list ? visibleItems() : entries
    const children = filtered.map((item, index) => {
      const { label, id } = item
      const remove = () => {
        entries = entries.filter((x) => x !== item)
        selected.delete(id)
        save()
        paint(Math.min(index, filtered.length - 2))
      }
      const close = p.closable && ib('x', '移除 ' + label, remove)
      if (list)
        return n(
          'li',
          { 'data-id': id, class: 'fl-between' },
          batch &&
            n(
              'label',
              { class: 'fl-choice' },
              n('input', {
                type: 'checkbox',
                'aria-label': '选择 ' + label,
                checked: selected.has(id),
                onchange: (e) => {
                  toggle(id, e.target.checked)
                  tools()
                },
              }),
              n('span', { class: 'fl-mark' }, g('check')),
            ),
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
      const chosen = p.selected === label
      return n(
        'span',
        { 'data-id': id, class: 'fl-tag ' + p.tone },
        p.checkable
          ? btn(
              label,
              () => {
                update('selected', chosen ? '' : label)
                paint(index)
              },
              { 'aria-pressed': chosen },
            )
          : label,
        close,
      )
    })
    container.replaceChildren(...children)
    if (!filtered.length)
      container.append(
        n(list ? 'li' : 'span', { tabindex: -1 }, entries.length ? '无匹配条目' : '暂无内容'),
      )
    tools()
    if (focus != null) {
      const next = container.children[Math.max(0, focus)]
      ;(next.querySelector('button') || next).focus({ preventScroll: true })
      playPart(next, fx, 'selection')
    }
  }
  paint()
  return list
    ? col(
        filterField(p, update, () => paint()),
        toolbar,
        container,
      )
    : container
}

function treeView({ p, update }) {
  const tree = n('div', { role: 'tree', 'aria-label': p.label, class: 'fl-col' })
  const entries = [...new Set(parts(p.items))]
  const checked = new Set(parts(p.checked).filter((x) => entries.includes(x)))
  const summary = note('')
  function paint(focusIndex) {
    const visible = entries.filter((x) => matches(x, p.query))
    const expanded = !!p.query.trim() || p.open
    const count = checked.size
    const checkState = count === entries.length && count > 0 ? 'true' : count ? 'mixed' : 'false'
    const marker = (state) =>
      n(
        'span',
        { 'aria-hidden': true, class: 'fl-tree-check' },
        g(state === 'mixed' ? 'minus' : state === 'true' ? 'circle-check' : 'square'),
      )
    function toggle(label, index) {
      if (index === 0) {
        if (checkState === 'true') checked.clear()
        else entries.forEach((x) => checked.add(x))
      } else if (checked.has(label)) checked.delete(label)
      else checked.add(label)
      update('checked', entries.filter((x) => checked.has(x)).join(','))
      paint(index)
    }
    function node(label, index) {
      const parent = index === 0
      const state = parent ? checkState : String(checked.has(label))
      return btn(
        [
          parent && g(expanded ? 'chevron-down' : 'chevron-right'),
          p.checkable && marker(state),
          label,
        ],
        (e) => {
          if (p.checkable && (!parent || e.target.closest('.fl-tree-check'))) {
            if (!parent) update('active', label)
            toggle(label, index)
          } else if (parent) {
            if (p.query.trim()) {
              search.value = ''
              update('query', '')
            }
            update('open', !expanded)
            paint(0)
          } else {
            update('active', label)
            paint(index)
          }
        },
        {
          role: 'treeitem',
          'aria-expanded': parent ? expanded : null,
          'aria-level': parent ? 1 : 2,
          'aria-checked': p.checkable ? state : null,
          'aria-selected': parent ? null : p.active === label,
          'data-id': parent ? null : label,
          onkeydown: (e) => {
            if (e.key === ' ' && p.checkable) {
              e.preventDefault()
              toggle(label, index)
            }
          },
        },
      )
    }
    const root = node(p.label, 0)
    tree.replaceChildren(root)
    if (expanded)
      tree.append(
        n(
          'div',
          { class: 'fl-branch', role: 'group' },
          visible.map((x, i) => node(x, i + 1)),
        ),
      )
    const buttons = [...tree.querySelectorAll('button')]
    tree.onkeydown = (e) => {
      const i = buttons.indexOf(e.target)
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        if (e.key === 'ArrowLeft') {
          if (i > 0) root.focus()
          else if (expanded) root.click()
        } else if (i === 0) {
          if (expanded) buttons[1]?.focus()
          else root.click()
        }
        return
      }
      const offset = {
        ArrowDown: Math.min(i + 1, buttons.length - 1),
        ArrowUp: Math.max(0, i - 1),
        Home: 0,
        End: buttons.length - 1,
      }[e.key]
      if (offset != null) {
        e.preventDefault()
        buttons[offset].focus()
      }
    }
    summary.textContent =
      (visible.length ? '' : '无匹配节点。') +
      (p.checkable
        ? '已选 ' + count + ' / ' + entries.length + ' · 点击根节点勾选图标或按空格键切换全部子项'
        : '')
    if (focusIndex != null) buttons[focusIndex]?.focus({ preventScroll: true })
  }
  const search = filterField(p, update, () => paint())
  paint()
  return col(search, tree, summary)
}
export const display = {
  Avatar: def(
    {
      name: T('姓名', '叶辰'),
      size,
      image: B('显示图片'),
      square: B('方形', false),
      presence: C('在线状态', 'online', {
        online: '在线',
        busy: '忙碌',
        away: '离开',
        none: '不显示',
      }),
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
      if (p.image && !p.fail)
        el.append(n('img', { src: p.src || mark, alt: '', onerror: fallback }))
      else fallback()
      return p.presence === 'none'
        ? el
        : row(
            el,
            n(
              'span',
              {
                class:
                  'fl-tag ' + { online: 'success', busy: 'danger', away: 'warning' }[p.presence],
                role: 'status',
              },
              { online: '在线', busy: '忙碌', away: '离开' }[p.presence],
            ),
          )
    },
  ),
  Badge: def(
    {
      count: T('数量', '8'),
      max: C('显示上限', '99', ['9', '99', '999']),
      label: T('状态文字', '未读消息'),
      showZero: B('保留零值', false, '标为已读后可选择保留数字 0。'),
      dot: B('仅显示圆点', false),
    },
    { 计数提示: {}, 数量溢出: { count: '108' }, 状态圆点: { dot: true, label: '同步中' } },
    ({ p, set }) => {
      const count = Math.trunc(number(p.count, 0, 1e9))
      return row(
        g('bell'),
        p.label,
        n(
          'span',
          {
            class: 'fl-badge',
            hidden: !p.dot && !p.showZero && !count,
            role: 'status',
            'aria-label': p.dot ? p.label : String(count),
          },
          p.dot ? '' : count > +p.max ? p.max + '+' : count,
        ),
        !p.dot && btn(count ? '标为已读' : '模拟新消息', () => set('count', count ? '0' : '1')),
      )
    },
  ),
  Tag: def(
    {
      items: options('设计,开发,测试'),
      tone,
      closable: B('允许移除', false),
      checkable: B('可选标签'),
      selected: T('选中的标签', '设计', '再次点击取消选中。'),
    },
    { 分类标签: {}, 可关闭标签: { closable: true, tone: 'info', checkable: false } },
    (ctx) => collection(ctx, false),
  ),
  Card: def(
    {
      title,
      description,
      action,
      collapsed: B('收起内容', false, '保留标题并折叠操作区。'),
      footer: B('显示操作区'),
    },
    { 操作卡片: {}, 内容卡片: { footer: false } },
    ({ p, tell, set }) =>
      box(
        'fl-paper',
        col(
          box(
            'fl-between',
            n('strong', {}, p.title),
            ib(
              p.collapsed ? 'chevron-down' : 'chevron-up',
              p.collapsed ? '展开卡片' : '收起卡片',
              () => set('collapsed', !p.collapsed),
              { 'aria-expanded': !p.collapsed },
            ),
          ),
          !p.collapsed && note(p.description),
          !p.collapsed &&
            p.footer &&
            btn([p.action, g('arrow-right')], () => tell('已选择「' + p.title + '」')),
        ),
      ),
  ),
  Image: def(
    {
      alt: T('替代文本', '折光标志'),
      mode,
      ratio: C('宽高比', '2 / 1', ['1 / 1', '2 / 1', '16 / 9']),
      zoom: C('预览倍数', '1', ['1', '1.5', '2', '3'], '放大图像，可拖动滚动条查看细节。'),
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
      else {
        const zoom = +p.zoom * 100 + '%'
        frame.style.overflow = 'auto'
        frame.style.justifyContent = 'start'
        frame.style.alignItems = 'start'
        frame.append(
          n('img', {
            alt: p.alt,
            src: p.src || mark,
            style: { objectFit: p.fit, width: zoom, maxWidth: 'none', height: zoom, flex: 'none' },
            onerror: fail,
          }),
        )
        return col(
          frame,
          row(
            ...['1', '1.5', '2', '3'].map((v) =>
              btn(v + '×', () => set('zoom', v), { 'aria-pressed': v === p.zoom }),
            ),
          ),
        )
      }
      return frame
    },
  ),
  List: def(
    {
      items,
      active: value('设计规范'),
      closable: B('允许移除'),
      query,
      batch: B('批量选择', true, '全选与批量移除仅作用于筛选结果，隐藏项保留原选择。'),
    },
    { 可操作列表: {}, 空列表: { items: '' } },
    (ctx) => collection(ctx, true),
  ),
  Tree: def(
    {
      label: T('根节点', '折光'),
      items,
      open: B('展开'),
      active: value('基础组件'),
      query,
      checkable: B('父子联动', true, '空格键切换选中状态，根节点始终作用于全部子项。'),
      checked: T(
        '勾选子项',
        '基础组件',
        '按名称勾选，多个名称用逗号分隔。相同节点名称合并为一项。',
      ),
    },
    { 展开节点: {}, 折叠节点: { open: false, checkable: false } },
    treeView,
  ),
  Accordion: def(
    {
      items,
      multiple: B('允许多项展开', false),
      value: value('设计规范'),
      disabledItem: T('禁止切换项', '', '指定名称的标题按钮不可操作，键盘导航跳过此项。'),
      description,
    },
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
            { disabled: p.disabledItem === label, 'aria-expanded': expanded, 'aria-controls': id },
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
      stacked: B('纵向排列', false, '长字段名可独占一行。'),
      copy: B('可复制'),
    },
    {
      键值说明: {},
      长值说明: { text: 'Foldlight-UI-Component-Foundation-Aurora-Design-System', copy: false },
    },
    ({ p, tell }) =>
      n(
        'dl',
        { class: 'fl-dl', style: p.stacked ? { gridTemplateColumns: '1fr' } : null },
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
      previous: T('上期数值', '12000', '以上期的绝对值为分母计算变化幅度，零值或缺失不计算。'),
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
        valid &&
          p.previous.trim() &&
          Number.isFinite(+p.previous) &&
          +p.previous !== 0 &&
          note(
            '较上期 ' +
              ((+p.value - p.previous) / Math.abs(+p.previous)).toLocaleString('zh-CN', {
                style: 'percent',
                maximumFractionDigits: 2,
                signDisplay: 'exceptZero',
              }),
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
      keyword: T('搜索词', '极光', '无结果时显示当前查询，点击清空筛选恢复项目列表。'),
    },
    { 首次使用: {}, 无搜索结果: { kind: 'search' }, 访问受限: { kind: 'access' } },
    ({ p, tell, set }) => {
      if (p.kind === 'search' && !p.keyword.trim())
        return col(note('已清空筛选'), ...parts(items.value).map((v) => n('strong', {}, v)))
      const [label, action] = {
        first: ['暂无项目', '新建项目'],
        search: ['找不到匹配的项目', '清空筛选'],
        access: ['暂无查看权限', '申请权限'],
      }[p.kind]
      return box(
        'fl-center',
        g('ui-empty'),
        n('strong', {}, p.kind === 'search' ? label + '「' + p.keyword + '」' : label),
        p.text && note(p.text),
        btn(action, () => (p.kind === 'search' ? set('keyword', '') : tell('已模拟' + action))),
      )
    },
  ),
}
