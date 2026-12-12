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
  disabled,
  axis,
  keys,
} from './kit.js'
import { selectControl } from '../controls.js'
const labels = options('介绍,属性,示例')
const navigationTargets = { b: '按钮', i: '输入框', s: '选择器', t: '表格' }
function tabs({ p, set, host }, isTabs) {
  const names = parts(p.items)
  if (!names.length) return note('请添加选项')
  let selected = names.indexOf(p.active)
  const blocked = p.blockLast && names.length > 1 ? names.length - 1 : -1
  if (selected === blocked || selected === -1) selected = 0
  const id = host.closest('section').id
  const nav = n('div', {
    class: 'fl-group ' + (isTabs ? 'fl-tabs' : ''),
    role: isTabs ? 'tablist' : 'radiogroup',
    'aria-label': isTabs ? '切换标签' : '分段选择',
  })
  names.forEach((label, i) =>
    nav.append(
      btn(label, () => set('active', label), {
        role: isTabs ? 'tab' : 'radio',
        id: id + '-tab-' + i,
        tabindex: selected === i ? 0 : -1,
        disabled: i === blocked,
        [isTabs ? 'aria-selected' : 'aria-checked']: selected === i,
        'aria-controls': isTabs ? id + '-content-' + i : null,
      }),
    ),
  )
  keys(nav, 'button')
  return isTabs
    ? col(
        nav,
        names.map((label, i) =>
          n(
            'div',
            {
              id: id + '-content-' + i,
              role: 'tabpanel',
              'aria-labelledby': id + '-tab-' + i,
              hidden: i !== selected,
              tabindex: 0,
              class: 'fl-block',
            },
            label + ' · ' + (i + 1) + ' / ' + names.length,
          ),
        ),
      )
    : nav
}
export const navigation = {
  Menu: def(
    {
      label: T('父级名称', '基础组件'),
      active: C('当前页面', 'b', navigationTargets),
      expanded: B('展开菜单'),
    },
    { 展开菜单: {}, 折叠菜单: { expanded: false, active: 'i' } },
    ({ p, set }) => {
      const links = Object.entries(navigationTargets).map(([k, v]) =>
        btn(v, () => set('active', k), { 'aria-current': p.active === k ? 'page' : null }),
      )
      return col(
        btn(
          [
            g(p.expanded ? 'chevron-down' : 'chevron-right'),
            p.label,
            note(navigationTargets[p.active]),
          ],
          () => set('expanded', !p.expanded),
          { 'aria-expanded': p.expanded },
        ),
        p.expanded && keys(box('fl-menu', links), 'button', false),
        n(
          'a',
          { class: 'fl-link', href: '#' + p.active },
          '打开' + navigationTargets[p.active],
          g('arrow-right'),
        ),
      )
    },
  ),
  Dropdown: def(
    { label: T('按钮文字', '更多操作'), disabled, search: B('可搜索', false) },
    { 操作菜单: {}, 搜索菜单: { search: true } },
    ({ p, tell, extra, fx }) => {
      const actions = { edit: '编辑', duplicate: '创建副本', archive: '归档' }
      const result = note(extra.result || '请选择操作')
      const { btn: trigger } = selectControl(
        'action',
        { title: p.label, options: actions },
        () => p.label,
        (k) => {
          extra.result = result.textContent = '已执行「' + actions[k] + '」'
          tell(result.textContent)
        },
        {
          search: p.search,
          disabled: p.disabled,
          effect: fx === 'lift' ? 'slide' : fx === 'pop' ? 'zoom' : fx,
        },
      )
      return col(trigger, result)
    },
    'lift',
  ),
  Tabs: def(
    { items: labels, active: value('介绍'), blockLast: B('禁用末项', false) },
    { 基本标签: {}, 禁用末项: { active: '属性', blockLast: true } },
    (c) => tabs(c, true),
  ),
  Breadcrumb: def(
    {
      current: C('当前位置', 'i', navigationTargets),
      separator: C('分隔符', 'slash', { slash: '斜线', arrow: '右箭头' }),
    },
    { 斜线分隔: {}, 箭头分隔: { separator: 'arrow', current: 't' } },
    ({ p }) =>
      n(
        'nav',
        { class: 'fl-row', 'aria-label': '面包屑' },
        n('a', { class: 'fl-link', href: '#all' }, '全部组件'),
        p.separator === 'slash' ? '/' : g('chevron-right'),
        n('span', { 'aria-current': 'page' }, navigationTargets[p.current]),
      ),
  ),
  Pagination: def(
    {
      total: T('条目数', '86', '输入 0 到 99999 的整数。'),
      size: C('每页条数', '10', ['5', '10', '20', '50']),
      page: value('1'),
      compact: B('简洁模式', false),
    },
    { 数字分页: { page: '3' }, 简洁分页: { compact: true } },
    ({ p, set, update }) => {
      const total = Math.floor(number(p.total, 0, 99999)),
        max = Math.max(1, Math.ceil(total / p.size)),
        current = Math.floor(number(p.page, 1, max))
      if (String(current) !== p.page) update('page', String(current))
      const move = (v) => set('page', String(v))
      let start = Math.max(1, Math.min(current - 1, max - 2))
      return col(
        row(
          ib('arrow-left', '上一页', () => move(current - 1), { disabled: current === 1 }),
          p.compact
            ? current + ' / ' + max
            : Array.from({ length: Math.min(3, max) }, (_, i) =>
                btn(String(start + i), () => move(i + start), {
                  'aria-current': i + start === current ? 'page' : null,
                }),
              ),
          ib('arrow-right', '下一页', () => move(current + 1), { disabled: current === max }),
        ),
        note('共 ' + total + ' 条 · 第 ' + current + ' / ' + max + ' 页'),
      )
    },
  ),
  Steps: def(
    { items: options('选择,确认,完成'), step: value('2'), failed: B('当前步失败', false) },
    { 步骤进度: {}, 失败恢复: { failed: true } },
    ({ p, set, update }) => {
      const names = parts(p.items)
      const current = number(Math.floor(p.step), 1, names.length)
      return col(
        row(
          names.map((v, i) =>
            btn(
              [
                g(
                  i + 1 < current
                    ? 'circle-check'
                    : current === i + 1 && p.failed
                      ? 'circle-x'
                      : 'ui-radio',
                ),
                v,
              ],
              () => set('step', String(i + 1)),
              {
                'aria-current': i + 1 === current ? 'step' : null,
                'aria-label':
                  v +
                  (i + 1 < current
                    ? ' 已完成'
                    : i + 1 === current
                      ? p.failed
                        ? ' 失败'
                        : ' 当前'
                      : ' 待处理'),
              },
            ),
          ),
        ),
        p.failed ? btn('重试当前步骤', () => set('failed', false)) : note('第 ' + current + ' 步'),
      )
    },
    'pop',
  ),
  Segmented: def(
    { items: options('日,周,月'), active: value('周'), blockLast: B('禁用末项', false) },
    { 时间范围: {}, 显示模式: { items: '列表,卡片', active: '列表' } },
    (c) => tabs(c, false),
  ),
  Anchor: def(
    { items: labels, active: value('介绍'), axis },
    { 水平锚点: {}, 垂直锚点: { axis: 'column' } },
    ({ p, update, fx }) => {
      const names = parts(p.items),
        viewport = n('div', {
          class: 'fl-anchor',
          tabindex: 0,
          'aria-label': '章节',
          role: 'region',
        })
      const nav = n('nav', { class: 'fl-row', style: { flexDirection: p.axis } })
      const mark = (i) => {
        if (!names[i]) return
        update('active', names[i])
        Array.from(nav.children).forEach((a, j) =>
          a.setAttribute('aria-current', j === i ? 'location' : 'false'),
        )
      }
      names.forEach((name, i) => {
        const item = box('fl-block', name + ' · ' + (i + 1))
        viewport.append(item)
        nav.append(
          btn(name, () => {
            viewport.scrollTo({
              top: item.offsetTop,
              behavior: fx === 'none' ? 'instant' : 'smooth',
            })
            mark(i)
          }),
        )
      })
      viewport.onscroll = () => mark(Math.round(viewport.scrollTop / viewport.clientHeight))
      requestAnimationFrame(() => {
        if (viewport.isConnected) {
          const i = Math.max(0, names.indexOf(p.active))
          viewport.scrollTop = viewport.children[i]?.offsetTop || 0
          mark(i)
        }
      })
      return col(nav, viewport)
    },
  ),
}
