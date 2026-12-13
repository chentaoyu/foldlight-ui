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
  input,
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
const pageSizes = ['5', '10', '20', '50']
const navigationTargets = { b: '按钮', i: '输入框', s: '选择器', t: '表格' }
function tabs({ p, set, host, update }, isTabs) {
  const names = [...new Set(parts(p.items))]
  if (!names.length) return note('请添加选项')
  let selected = names.indexOf(p.active)
  const blocked = p.blockLast && names.length > 1 ? names.length - 1 : -1
  if (selected === blocked || selected === -1) {
    selected = 0
    update('active', names[selected])
  }
  const id = host.closest('section').id
  const nav = n('div', {
    class:
      'fl-group ' +
      (isTabs
        ? 'fl-tabs'
        : p.layout === 'column'
          ? 'fl-stacked'
          : p.layout === 'even'
            ? 'fl-even'
            : ''),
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
  const mayClose = isTabs && p.closable && names.length > (blocked < 0 ? 1 : 2)
  function remove() {
    if (!mayClose) return
    names.splice(selected, 1)
    const next = Math.min(selected, names.length - (blocked < 0 ? 1 : 2))
    update('active', names[next])
    set('items', names.join(','))
    host.querySelector('[aria-selected=true]')?.focus({ preventScroll: true })
  }
  if (mayClose)
    nav.addEventListener('keydown', (e) => {
      if (e.key === 'Delete' && e.target.getAttribute('aria-selected') === 'true') {
        e.preventDefault()
        remove()
      }
    })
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
        mayClose && row(btn('关闭当前标签', remove, { 'aria-keyshortcuts': 'Delete' })),
      )
    : nav
}
export const navigation = {
  Menu: def(
    {
      label: T('父级名称', '基础组件'),
      active: C('当前页面', 'b', navigationTargets),
      expanded: B('展开菜单'),
      filterable: B(
        '筛选子菜单',
        true,
        '输入子菜单名称，回车选择首个匹配项，Esc 清空。折叠时保留筛选。',
      ),
    },
    { 展开菜单: {}, 折叠菜单: { expanded: false, active: 'i' } },
    ({ p, set, extra }) => {
      const targets = p.targets ?? navigationTargets
      const links = Object.entries(targets).map(([k, v]) =>
        btn(v, () => set('active', k), { 'aria-current': p.active === k ? 'page' : null }),
      )
      const menu = keys(box('fl-menu', links), 'button', false)
      const empty = note('没有匹配的页面')
      const filter = input('筛选子菜单', extra.filter || '', apply, { placeholder: '筛选子菜单' })
      function apply() {
        extra.filter = filter.value
        for (const link of links)
          link.hidden = p.filterable && !link.textContent.includes(extra.filter.trim())
        empty.hidden = links.some((link) => !link.hidden)
      }
      filter.onkeydown = (e) => {
        if (e.isComposing) return
        if (e.key === 'Escape') {
          filter.value = ''
          apply()
        }
        const first = links.find((link) => !link.hidden)
        if (e.key === 'Enter') first?.click()
        if (e.key === 'ArrowDown') first?.focus()
      }
      apply()
      return col(
        btn(
          [g(p.expanded ? 'chevron-down' : 'chevron-right'), p.label, note(targets[p.active])],
          () => set('expanded', !p.expanded),
          { 'aria-expanded': p.expanded },
        ),
        p.expanded && p.filterable && filter,
        p.expanded && menu,
        p.expanded && empty,
        n(
          'a',
          { class: 'fl-link', href: '#/' + encodeURIComponent(p.active) },
          '打开' + targets[p.active],
          g('arrow-right'),
        ),
      )
    },
  ),
  Dropdown: def(
    {
      label: T('按钮文字', '更多操作'),
      disabled,
      search: B('可搜索', false),
      confirmArchive: B('归档确认', true, '选择归档后需再次确认。取消时不会执行操作。'),
    },
    { 操作菜单: {}, 搜索菜单: { search: true } },
    ({ p, tell, extra, fx }) => {
      const actions = { edit: '编辑', duplicate: '创建副本', archive: '归档' }
      const result = note(extra.result || '请选择操作')
      result.setAttribute('role', 'status')
      function execute(k) {
        pending.remove()
        extra.result = result.textContent = '已执行「' + actions[k] + '」'
        tell(result.textContent)
      }
      const confirm = btn('确认归档', () => {
        execute('archive')
        trigger.focus({ preventScroll: true })
      })
      function cancel() {
        pending.remove()
        result.textContent = extra.result || '请选择操作'
        trigger.focus({ preventScroll: true })
      }
      const pending = row(btn('取消', cancel), confirm)
      pending.onkeydown = (e) => {
        if (e.key === 'Escape') cancel()
      }
      const { btn: trigger } = selectControl(
        'action',
        { title: p.label, options: actions },
        () => p.label,
        (k) => {
          if (k === 'archive' && p.confirmArchive) {
            result.textContent = '确定要归档吗？'
            group.append(pending)
            pending.firstChild.focus({ preventScroll: true })
          } else execute(k)
        },
        {
          search: p.search,
          disabled: p.disabled,
          effect: fx,
        },
      )
      const group = col(trigger, result)
      return group
    },
  ),
  Tabs: def(
    {
      items: labels,
      active: value('介绍'),
      blockLast: B('禁用末项', false),
      closable: B(
        '关闭标签',
        true,
        '关闭当前项后选中相邻可用项，至少保留一个可用标签。焦点在标签上时也可按 Delete。',
      ),
    },
    { 基本标签: {}, 禁用末项: { active: '属性', blockLast: true } },
    (c) => tabs(c, true),
  ),
  Breadcrumb: def(
    {
      current: C('当前位置', 'i', navigationTargets),
      collapsed: B('折叠中间层', false, '隐藏父级目录。点击省略号展开完整路径。'),
      separator: C('分隔符', 'slash', { slash: '斜线', arrow: '右箭头' }),
    },
    { 斜线分隔: {}, 箭头分隔: { separator: 'arrow', current: 't', collapsed: true } },
    ({ p, set }) =>
      p.crumbs?.length
        ? n(
            'nav',
            { class: 'fl-row', 'aria-label': '面包屑' },
            ...p.crumbs.flatMap(({ label, href }, i) => [
              i > 0 && (p.separator === 'slash' ? '/' : g('chevron-right')),
              i === p.crumbs.length - 1
                ? n('span', { 'aria-current': 'page' }, label)
                : n('a', { href, class: 'fl-link' }, label),
            ]),
          )
        : n(
            'nav',
            { class: 'fl-row', 'aria-label': '面包屑' },
            n('a', { class: 'fl-link', href: '#/all' }, '总览'),
            p.separator === 'slash' ? '/' : g('chevron-right'),
            p.collapsed
              ? btn('…', () => set('collapsed', false), { 'aria-label': '展开完整路径' })
              : n('a', { class: 'fl-link', href: '#/directory' }, '组件目录'),
            p.separator === 'slash' ? '/' : g('chevron-right'),
            n('span', { 'aria-current': 'page' }, navigationTargets[p.current]),
          ),
  ),
  Pagination: def(
    {
      total: T('条目数', '86', '输入 0 到 99999 的整数。'),
      size: C('每页条数', '10', pageSizes),
      page: value('1'),
      compact: B('简洁模式', false),
      showQuickJumper: B(
        '快速跳页',
        true,
        '输入目标页，回车或点击跳转。超出范围时定位到最近有效页。',
      ),
      showSizeChanger: B(
        '切换每页条数',
        true,
        '从分页器切换每页容量后，保留原页面第一条记录所在的页。',
      ),
    },
    {
      数字分页: { page: '3' },
      简洁分页: { compact: true, showQuickJumper: false, showSizeChanger: false },
    },
    ({ p, set, update }) => {
      const total = Math.floor(number(p.total, 0, 99999)),
        max = Math.max(1, Math.ceil(total / p.size)),
        current = Math.floor(number(p.page, 1, max))
      if (String(current) !== p.page) update('page', String(current))
      const move = (v) => set('page', String(v))
      const picker = selectControl(
        'size',
        {
          title: '每页条数',
          options: Object.fromEntries(pageSizes.map((v) => [v, v + ' 条 / 页'])),
        },
        () => p.size,
        (v) => {
          update('page', String(1 + Math.floor(((current - 1) * +p.size) / +v)))
          set('size', v)
        },
        { disabled: !total },
      )
      const field = input('目标页', String(current), null, {
        inputmode: 'numeric',
        disabled: max === 1,
      })
      function jump() {
        const raw = field.value.trim()
        if (!/^\d+$/.test(raw)) {
          field.value = String(current)
          field.select()
          return
        }
        move(Math.max(1, Math.min(max, +raw)))
      }
      field.onkeydown = (e) => {
        if (e.isComposing) return
        if (e.key === 'Enter') jump()
        if (e.key === 'Escape') field.value = String(current)
      }
      const start = Math.max(1, Math.min(current - 1, max - 2))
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
        box(
          'fl-row fl-page-tools',
          p.showSizeChanger && picker.btn,
          p.showQuickJumper && field,
          p.showQuickJumper && btn('跳转', jump, { disabled: max === 1 }),
        ),
      )
    },
  ),
  Steps: def(
    {
      items: options('选择,确认,完成'),
      step: value('2'),
      failed: B('当前步失败', false),
      linear: B('按顺序推进', true, '仅允许进入下一步或返回已完成步骤。失败时须先重试。'),
    },
    { 步骤进度: {}, 失败恢复: { failed: true } },
    ({ p, set, update }) => {
      const names = parts(p.items)
      if (!names.length) return note('请添加步骤')
      const current = number(Math.floor(p.step), 1, names.length)
      if (p.step !== String(current)) update('step', String(current))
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
                disabled: p.linear && (p.failed ? i + 1 !== current : i + 1 > current + 1),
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
  ),
  Segmented: def(
    {
      items: options('日,周,月'),
      active: value('周'),
      blockLast: B('禁用末项', false),
      layout: C(
        '分段布局',
        'auto',
        { auto: '适应内容', even: '均分整行', column: '纵向排列' },
        '均分模式在窄屏自动换行。纵向也支持上下键选择。',
      ),
    },
    { 时间范围: {}, 显示模式: { items: '列表,卡片', active: '列表', layout: 'even' } },
    (c) => tabs(c, false),
  ),
  Anchor: def(
    {
      items: labels,
      active: value('介绍'),
      axis,
      snap: B(
        '章节吸附',
        true,
        '手动滚动停止后对齐最近的章节，当前章节同步高亮。方向键可切换锚点。',
      ),
    },
    { 水平锚点: {}, 垂直锚点: { axis: 'column' } },
    ({ p, update, fx }) => {
      const names = parts(p.items),
        viewport = n('div', {
          class: 'fl-anchor' + (p.snap ? ' fl-snap' : ''),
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
              behavior: fx() === 'none' ? 'instant' : 'smooth',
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
      return col(keys(nav, 'button'), viewport)
    },
  ),
}
