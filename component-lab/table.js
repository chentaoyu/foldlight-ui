import { box, btn, input, n, g } from './foundation/kit.js'
import { replay, playPart } from './motion.js'
import './table.css'

const palette = [
  ['薄荷', '#A7F3D0', 1284],
  ['海洋', '#93C5FD', 982],
  ['霞光', '#FECACA', 768],
  ['月白', '#E2E8F0', 456],
  ['琥珀', '#FCD34D', 327],
]
const teams = ['产品设计', '内容运营', '用户增长', '品牌设计']
const nextOrder = { original: 'asc', asc: 'desc', desc: 'original' }
const overscan = 4
const visibleRows = 6

// IDs belong to records, not their current positions in the filtered, sorted viewport.
export function table({ host, p, extra, update, tell, fx, selection }) {
  const rows = p.rows,
    columns = p.columns
  const notify = () => selection?.([...selected].map((i) => rows[i]))
  const total = rows?.length ?? Number(p.rowCount)
  const virtual = !!rows || total > 3
  const height = { compact: 36, regular: 48, relaxed: 62 }[p.density]
  const amounts = (extra.amounts ??= new Map())
  const selected = (extra.selected ??= new Set())
  const cell = (id, col) => rows[id][col.key] ?? ''
  const name = (id) =>
    rows
      ? String(cell(id, columns[0]))
      : palette[id % palette.length][0] + (virtual ? ' ' + String(id + 1).padStart(5, '0') : '')
  const amount = (id) =>
    rows
      ? cell(id, columns.at(-1))
      : (id < 3 ? palette[id][2] : (id * 7919) % 50021) + (amounts.get(id) || 0)
  const wrap = box('demo-table ledger')
  wrap.dataset.fixed = p.fixed
  wrap.classList.toggle('windowed', virtual)
  wrap.style.setProperty('--row-h', height + 'px')
  const refresh = btn([g('refresh-cw'), '更新数据'], increment, { class: 'compact-btn' })
  const filter = input(
    rows ? '筛选首列' : '筛选色名或编号',
    extra.query || '',
    (e) => {
      if (!e.isComposing) search()
    },
    {
      placeholder: rows ? columns[0].title : '色名或编号',
      type: 'search',
      oncompositionend: search,
    },
  )
  const toolbar = box('ledger-tools', virtual && filter, !rows && refresh)
  const head = n('tr')
  const body = n('tbody')
  const grid = n('table', { 'aria-label': p.label || '色板使用量' }, n('thead', {}, head), body)
  const scroll = box('table-scroll', grid)
  scroll.tabIndex = 0
  scroll.setAttribute('role', 'region')
  scroll.setAttribute('aria-label', p.label || '色板数据，可滚动')
  const status = n('small', { class: 'ledger-range' })
  const clear = btn(
    '',
    () => {
      selected.clear()
      notify()
      renderRows(true)
      scroll.focus({ preventScroll: true })
    },
    { class: 'inline-action', hidden: true },
  )
  const jump = input('跳到第几行', '', null, { inputmode: 'numeric', placeholder: '行号' })
  const go = btn(
    '定位',
    () => {
      const index = Number(jump.value)
      if (!Number.isInteger(index) || index < 1 || index > ids.length) {
        tell('请输入 1 至 ' + ids.length + ' 之间的行号')
        return jump.focus({ preventScroll: true })
      }
      scroll.scrollTop = (index - 1) * height
      renderRows(true)
      body
        .querySelector('[data-id="' + ids[index - 1] + '"] button')
        ?.focus({ preventScroll: true })
      const cell = body.querySelector('[data-id="' + ids[index - 1] + '"] td:last-child span')
      playPart(cell, fx, 'value')
    },
    { class: 'inline-action' },
  )
  jump.onkeydown = (e) => {
    if (!e.isComposing && e.key === 'Enter') {
      e.preventDefault()
      go.click()
    }
  }
  const foot = box('ledger-tools', status, clear, ...(virtual ? [jump, go] : []))
  if (virtual) scroll.style.height = 40 + visibleRows * height + 'px'
  wrap.append(toolbar, scroll, foot)
  host.append(wrap)
  let ids = [],
    first = -1,
    last = -1,
    changed = null
  const sort = btn(
    '',
    () => {
      update('order', nextOrder[p.order])
      rebuild()
      replay(host)
    },
    { class: 'ledger-sort' },
  )
  const sortHeading = n('th', { scope: 'col' }, sort)
  for (const title of columns
    ? columns.slice(0, -1).map((c) => c.title)
    : ['名称', ...(p.showHex ? ['HEX 颜色'] : []), ...(virtual ? ['所属团队', '更新批次'] : [])])
    head.append(n('th', { scope: 'col' }, title))
  head.append(sortHeading)

  function search() {
    extra.query = filter.value
    rebuild()
  }
  function rebuild() {
    const ready = p.state === 'ready'
    filter.disabled = !ready
    grid.setAttribute('aria-busy', p.state === 'loading')
    const query = virtual ? filter.value.trim() : ''
    ids = ready ? Array.from({ length: total }, (_, i) => i) : []
    if (query) ids = ids.filter((id) => name(id).includes(query))
    if (p.order !== 'original') {
      const direction = p.order === 'asc' ? 1 : -1
      ids.sort(
        (a, b) =>
          direction *
          (typeof amount(a) === 'number' && typeof amount(b) === 'number'
            ? amount(a) - amount(b)
            : String(amount(a)).localeCompare(String(amount(b)), 'zh', { numeric: true })),
      )
    }
    sortHeading.setAttribute(
      'aria-sort',
      { asc: 'ascending', desc: 'descending', original: 'none' }[p.order],
    )
    sort.textContent =
      (columns?.at(-1).title ?? '使用次数') + ' ' + { asc: '↑', desc: '↓', original: '↕' }[p.order]
    scroll.scrollTop = 0
    changed = null
    sort.disabled = refresh.disabled = jump.disabled = go.disabled = !ids.length
    grid.setAttribute('aria-rowcount', ids.length + 1)
    renderRows(true)
  }
  function increment() {
    const pos = virtual
      ? Math.max(0, Math.min(ids.length - 1, Math.floor(scroll.scrollTop / height)))
      : (extra.next ?? 0) % 3
    const id = virtual ? ids[pos] : pos
    extra.next = pos + 1
    amounts.set(id, (amounts.get(id) || 0) + 16)
    const previous = scroll.scrollTop
    rebuild()
    changed = id
    if (virtual) scroll.scrollTop = p.order === 'original' ? previous : ids.indexOf(id) * height
    renderRows(true)
    const delta = body.querySelector('.jump')
    if (delta) {
      playPart(delta.previousElementSibling, fx, 'value')
      playPart(delta, fx, 'value', 1)
    }
    tell(name(id) + '使用次数增加了 16')
  }
  function spacer(rows) {
    if (rows <= 0) return null
    return n(
      'tr',
      { 'aria-hidden': true, class: 'ledger-gap' },
      n('td', { colspan: head.children.length, style: { height: rows * height + 'px' } }),
    )
  }
  function reflectSelection() {
    clear.hidden = !p.selectable || !selected.size
    clear.textContent = '清空已选 (' + selected.size + ')'
  }
  function renderRow(id, idx) {
    const tr = n('tr', { 'data-id': id, 'aria-rowindex': idx + 2 })
    tr.classList.toggle('stripe', p.striped && idx % 2 === 1)
    const label = n('td', {}, n('span', {}, name(id)))
    if (p.selectable) {
      const toggle = btn(
        '',
        () => {
          if (selected.has(id)) selected.delete(id)
          else selected.add(id)
          notify()
          sync()
          reflectSelection()
          playPart(toggle, fx, 'selection')
        },
        { class: 'ledger-choice', 'aria-label': '选择' + name(id) },
      )
      function sync() {
        tr.classList.toggle('marked', selected.has(id))
        toggle.setAttribute('aria-pressed', selected.has(id))
        toggle.replaceChildren(
          g(selected.has(id) ? 'ui-checkbox' : 'square'),
          n('span', {}, name(id)),
        )
      }
      sync()
      label.replaceChildren(toggle)
    }
    tr.append(label)
    if (rows) for (const col of columns.slice(1, -1)) tr.append(n('td', {}, String(cell(id, col))))
    else if (p.showHex) tr.append(n('td', {}, palette[id % palette.length][1]))
    if (virtual && !rows)
      tr.append(n('td', {}, teams[id % teams.length]), n('td', {}, 'R-' + String(100 + (id % 90))))
    tr.append(
      n(
        'td',
        {},
        n('span', {}, amount(id).toLocaleString('en-US')),
        changed === id && n('small', { class: 'jump' }, '+16'),
      ),
    )
    return tr
  }
  function renderRows(force = false) {
    const top = Math.max(0, Math.min(ids.length - 1, Math.floor(scroll.scrollTop / height)))
    const start = Math.max(0, top - overscan)
    const end = Math.min(ids.length, top + visibleRows + 1 + overscan)
    if (!force && start === first && end === last) return
    first = start
    last = end
    status.textContent =
      virtual && ids.length
        ? top + 1 + '–' + Math.min(ids.length, top + visibleRows) + ' / ' + ids.length
        : ''
    reflectSelection()
    if (!ids.length) {
      const empty = n(
        'td',
        { class: 'placeholder', colspan: head.children.length },
        { loading: '正在加载…', empty: '暂无数据', error: '加载失败', ready: '没有匹配记录' }[
          p.state
        ],
      )
      if (p.state === 'error')
        empty.append(
          btn(
            '重试',
            () => {
              update('state', 'ready')
              rebuild()
              replay(host)
              refresh.focus({ preventScroll: true })
            },
            { class: 'inline-action' },
          ),
        )
      body.replaceChildren(n('tr', {}, empty))
      return
    }
    const focus = body.contains(document.activeElement)
      ? document.activeElement.closest('tr')?.dataset.id
      : null
    const rows = ids.slice(start, end).map((id, i) => renderRow(id, start + i))
    // WebKit may clamp the offsets while tbody is temporarily empty.
    const { scrollLeft, scrollTop } = scroll
    body.replaceChildren(...[spacer(start), ...rows, spacer(ids.length - end)].filter(Boolean))
    if (scroll.scrollTop !== scrollTop) scroll.scrollTop = scrollTop
    if (scroll.scrollLeft !== scrollLeft) scroll.scrollLeft = scrollLeft
    if (focus != null)
      (body.querySelector('[data-id="' + focus + '"] button') || scroll).focus({
        preventScroll: true,
      })
  }
  if (virtual) scroll.onscroll = () => renderRows()
  rebuild()
}
