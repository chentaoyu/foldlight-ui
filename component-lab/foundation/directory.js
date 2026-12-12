import { groups, routeFor, slug } from './plan.js'
import { n, box, g, input, ib } from './kit.js'
export function directory(sidebar, grid) {
  const total = groups.reduce((sum, [, rows]) => sum + rows.length, 0)
  const area = n('div', { id: 'directory' })
  const sideSearch = input('搜索基础组件', '', () => filter(sideSearch.value), {
    placeholder: '搜索组件',
    type: 'search',
  })
  const search = input('筛选全部组件', '', () => filter(search.value), {
    placeholder: '中文或英文名称',
    type: 'search',
  })
  const open = ib(
    'search',
    '查找组件',
    () => {
      if (location.hash === '#directory') jump(true)
      else {
        window.addEventListener('hashchange', () => jump(true), { once: true })
        location.hash = 'directory'
      }
    },
    { class: 'mobile-find' },
  )
  function jump(focus) {
    area.scrollIntoView()
    if (focus) search.focus({ preventScroll: true })
  }
  const action = n(
    'a',
    { class: 'inline-action', href: '#directory', 'aria-label': '组件目录 · ' + total + ' 项' },
    g('ui-grid'),
    total + ' 项',
  )
  const head = (field) => box('fl-search', g('search'), field)
  const status = n('span', { role: 'status' })
  area.append(box('fl-between', n('h2', {}, '组件目录', status), head(search)))
  grid.after(area)
  sidebar.replaceChildren(
    open,
    head(sideSearch),
    n('a', { href: '#all' }, g('ui-grid'), '全部组件', n('small', {}, total)),
  )
  const records = groups.map(([group, rows]) => {
    const heading = n('p', {}, group, n('small', {}, rows.length))
    sidebar.append(heading)
    const tiles = box('fl-tiles')
    const panel = n(
      'section',
      { class: 'panel' },
      n('h2', {}, group, n('small', {}, rows.length)),
      tiles,
    )
    area.append(panel)
    const children = rows.map(([name, title]) => {
      const route = routeFor(name)
      const link = () =>
        n(
          'a',
          { href: '#' + route },
          g('ui-' + slug(name)),
          n('span', {}, title),
          n('small', {}, name),
        )
      const a = link(),
        b = link()
      sidebar.append(a)
      tiles.append(b)
      return { a, b, query: (name + title + group + slug(name)).toLowerCase() }
    })
    return { heading, panel, children }
  })
  const empty = n('p', { class: 'fl-empty' }, '无匹配组件')
  sidebar.append(empty)
  function filter(value) {
    let count = 0
    for (const { heading, panel, children } of records) {
      let any = false
      for (const { a, b, query } of children) {
        const show = query.includes(value.toLowerCase().trim())
        a.hidden = b.hidden = !show
        if (show) {
          count++
          any = true
        }
      }
      panel.hidden = heading.hidden = !any
    }
    empty.hidden = !!count
    status.textContent = count ? count + ' 项' : '无匹配组件'
    sideSearch.value = search.value = value
  }
  for (const field of [search, sideSearch])
    field.onkeydown = (e) => {
      if (e.isComposing) return
      if (e.key === 'Escape') filter('')
      if (e.key === 'Enter' && e.target.value.trim()) area.querySelector('a:not([hidden])')?.click()
    }
  return {
    action,
    jump,
    show(all) {
      area.hidden = !all
      filter('')
      const active = sidebar.querySelector('.on')
      if (active && innerWidth >= 986)
        sidebar.scrollTop = all ? 0 : Math.max(0, active.offsetTop - sidebar.clientHeight * 0.4)
    },
  }
}
