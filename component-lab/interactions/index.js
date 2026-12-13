import { dragging } from './drag.js'
import { canvas } from './canvas.js'
import { selection } from './selection.js'
import { links } from './links.js'
import { gestures } from './gestures.js'
import { slug } from '../foundation/plan.js'
import { n, g, box, input } from '../foundation/kit.js'

export const sections = [
  ['拖拽', dragging],
  ['画布', canvas],
  ['选择', selection],
  ['连接', links],
  ['手势', gestures],
]
export const interactions = Object.fromEntries(
  sections.flatMap(([, items]) => items.map((item) => [slug(item.name), item])),
)

// Reuse the original component directory and restore each tab's scroll independently.
export function switchMenu(side) {
  const components = [...side.childNodes]
  const search = input('搜索基础交互', '', filter, { placeholder: '搜索交互', type: 'search' })
  const home = n(
    'a',
    { href: '#/interactions' },
    g('blocks'),
    '全部交互',
    n('small', {}, Object.keys(interactions).length),
  )
  const menu = [box('fl-search', g('search'), search), home]
  const groups = sections.map(([group, items]) => {
    const heading = n('p', {}, group, n('small', {}, items.length))
    const links = items.map(({ name, title, glyph }) =>
      n('a', { href: '#/' + slug(name) }, g(glyph), n('span', {}, title), n('small', {}, name)),
    )
    menu.push(heading, ...links)
    return { group, heading, links }
  })
  const empty = n('p', { hidden: true }, '无匹配交互')
  menu.push(empty)
  function filter() {
    let matches = 0
    for (const { group, heading, links } of groups) {
      for (const link of links) {
        link.hidden = !(group + link.textContent)
          .toLowerCase()
          .includes(search.value.trim().toLowerCase())
        if (!link.hidden) matches++
      }
      heading.hidden = links.every((link) => link.hidden)
    }
    empty.hidden = !!matches
  }
  search.onkeydown = (e) => {
    if (e.isComposing) return
    if (e.key === 'Escape') {
      search.value = ''
      filter()
    }
    if (e.key === 'Enter')
      groups
        .flatMap((g) => g.links)
        .find((l) => !l.hidden)
        ?.click()
  }
  const positions = new Map()
  let current = false
  return (on) => {
    if (current === on) return
    positions.set(current, [side.scrollLeft, side.scrollTop])
    current = on
    side.replaceChildren(...(on ? menu : components))
    side.setAttribute('aria-label', on ? '交互目录' : '组件目录')
    const [left, top] = positions.get(on) || [0, 0]
    side.scrollTo({ left, top, behavior: 'instant' })
  }
}
